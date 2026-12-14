import csv
import io
from datetime import datetime
from pathlib import Path
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from sqlalchemy import select, text
from sqlalchemy.orm import Session

from app.auth import create_access_token, get_current_user, hash_password, verify_password
from app.core.config import settings
from app.database import Base, DB_SCHEMA, engine, get_db
from app.models import Alert, Detection, Device, Packet, Simulation, User
from app.schemas import DeviceRequest, LoginRequest, PacketRequest, RegisterRequest
from app.services.severity import calculate_severity


app = FastAPI(
    title="Z-Wave Guardian API",
    version="1.0.0",
    description="Research-oriented synthetic Z-Wave intrusion monitoring API",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin, "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
if DB_SCHEMA:
    with engine.begin() as connection:
        connection.execute(text(f'CREATE SCHEMA IF NOT EXISTS "{DB_SCHEMA}"'))
Base.metadata.create_all(bind=engine)


@app.get("/api/health")
def health():
    return {"status": "ok", "database": "connected", "model": "not_loaded"}


@app.post("/api/auth/register")
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    existing = db.scalar(select(User).where(User.email == payload.email.lower()))
    if existing:
        raise HTTPException(status_code=409, detail="An account with this email already exists")
    user = User(name=payload.name, email=payload.email.lower(), password_hash=hash_password(payload.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return {
        "access_token": create_access_token(str(user.id)),
        "token_type": "bearer",
        "user": {"id": user.id, "name": user.name, "email": user.email},
    }


@app.post("/api/auth/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == payload.email.lower()))
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    return {
        "access_token": create_access_token(str(user.id)),
        "token_type": "bearer",
        "user": {"id": user.id, "name": user.name, "email": user.email},
    }


@app.get("/api/auth/me")
def me(user: User = Depends(get_current_user)):
    return {"id": user.id, "name": user.name, "email": user.email}


@app.get("/api/dashboard/overview")
def dashboard_overview(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    devices = db.query(Device).filter(Device.owner_id == user.id).count()
    packets = db.query(Packet).filter(Packet.owner_id == user.id).count()
    detections = db.query(Detection).filter(Detection.owner_id == user.id).count()
    alerts = db.query(Alert).filter(Alert.owner_id == user.id).all()
    return {
        "total_devices": devices,
        "packets_analyzed": packets,
        "normal_traffic": sum(1 for d in db.query(Detection).filter(Detection.owner_id == user.id).all() if d.attack_type == "Normal"),
        "suspicious_traffic": sum(1 for d in db.query(Detection).filter(Detection.owner_id == user.id).all() if d.attack_type != "Normal"),
        "detected_attacks": detections,
        "high_risk": sum(a.severity == "High" for a in alerts),
        "medium_risk": sum(a.severity == "Medium" for a in alerts),
        "low_risk": sum(a.severity == "Low" for a in alerts),
        "model_status": "Not evaluated",
        "demo_data": False,
    }


@app.get("/api/dashboard/traffic")
def dashboard_traffic(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return {"series": [], "message": "No packet traffic recorded yet"}


@app.get("/api/dashboard/attacks")
def dashboard_attacks(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    types = ["Normal", "Spoofing", "Replay", "Injection", "Jamming", "Flooding"]
    rows = db.query(Detection).filter(Detection.owner_id == user.id).all()
    return {"distribution": [{"name": t, "value": sum(r.attack_type == t for r in rows)} for t in types]}


@app.get("/api/dashboard/severity")
def dashboard_severity(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    rows = db.query(Alert).filter(Alert.owner_id == user.id).all()
    return {"distribution": [
        {"name": "Low", "value": sum(r.severity == "Low" for r in rows)},
        {"name": "Medium", "value": sum(r.severity == "Medium" for r in rows)},
        {"name": "High", "value": sum(r.severity == "High" for r in rows)},
    ]}


@app.get("/api/devices")
def list_devices(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Device).filter(Device.owner_id == user.id).order_by(Device.id.desc()).all()


@app.post("/api/devices")
def add_device(payload: DeviceRequest, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    device = Device(**payload.model_dump(), owner_id=user.id)
    db.add(device)
    db.commit()
    db.refresh(device)
    return device


@app.get("/api/devices/{device_id}")
def get_device(device_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    device = db.query(Device).filter(Device.id == device_id, Device.owner_id == user.id).first()
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    return device


@app.put("/api/devices/{device_id}")
def update_device(device_id: int, payload: DeviceRequest, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    device = db.query(Device).filter(Device.id == device_id, Device.owner_id == user.id).first()
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    for key, value in payload.model_dump().items():
        setattr(device, key, value)
    db.commit()
    db.refresh(device)
    return device


@app.delete("/api/devices/{device_id}")
def delete_device(device_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    device = db.query(Device).filter(Device.id == device_id, Device.owner_id == user.id).first()
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    db.delete(device)
    db.commit()
    return {"deleted": True}


@app.post("/api/detection/analyze")
def analyze_packet(payload: PacketRequest, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    packet = Packet(
        owner_id=user.id,
        src=payload.SRC,
        dst=payload.DST,
        cmd_class=payload.CMDCL,
        cmd=payload.CMD,
        synthetic=False,
    )
    db.add(packet)
    db.commit()
    db.refresh(packet)
    return {
        "packet_id": packet.id,
        "status": "model_unavailable",
        "prediction": None,
        "confidence": None,
        "top_candidates": [],
        "novelty": "Not evaluated",
        "severity": calculate_severity("Normal"),
        "explanation": "Model inference is unavailable because no trained and validated model is loaded.",
        "synthetic": False,
    }


@app.post("/api/detection/batch")
async def analyze_batch(file: UploadFile = File(...), user: User = Depends(get_current_user)):
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")
    content = await file.read()
    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="CSV exceeds the 5 MB limit")
    try:
        text = content.decode("utf-8")
        reader = csv.DictReader(io.StringIO(text))
        rows = list(reader)
    except UnicodeDecodeError:
        raise HTTPException(status_code=400, detail="CSV must be UTF-8 encoded")
    if len(rows) > 10000:
        raise HTTPException(status_code=413, detail="Batch is limited to 10,000 packets")
    return {"status": "model_unavailable", "processed": len(rows), "results": []}


@app.get("/api/detection/history")
def detection_history(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    rows = db.query(Detection).filter(Detection.owner_id == user.id).order_by(Detection.id.desc()).limit(100).all()
    return rows


@app.post("/api/simulation/start")
def start_simulation(payload: dict, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    attack_type = payload.get("attack_type", "Spoofing")
    if attack_type not in {"Spoofing", "Replay", "Injection", "Jamming", "Flooding"}:
        raise HTTPException(status_code=400, detail="Unsupported synthetic attack type")
    simulation = Simulation(owner_id=user.id, attack_type=attack_type, status="Running", packet_count=100)
    db.add(simulation)
    db.commit()
    db.refresh(simulation)
    return {
        "id": simulation.id,
        "attack_type": attack_type,
        "status": "Running",
        "synthetic": True,
        "packet_count": 100,
        "notice": "Synthetic local sample only; no Z-Wave radio packet is transmitted.",
    }


@app.post("/api/simulation/stop")
def stop_simulation(payload: dict, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    simulation = db.query(Simulation).filter(Simulation.owner_id == user.id).order_by(Simulation.id.desc()).first()
    if not simulation:
        raise HTTPException(status_code=404, detail="No active simulation")
    simulation.status = "Stopped"
    db.commit()
    return {"id": simulation.id, "status": "Stopped", "synthetic": True}


@app.get("/api/simulation/history")
def simulation_history(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Simulation).filter(Simulation.owner_id == user.id).order_by(Simulation.id.desc()).all()


@app.get("/api/alerts")
def alerts(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Alert).filter(Alert.owner_id == user.id).order_by(Alert.id.desc()).all()


@app.get("/api/alerts/{alert_id}")
def alert_detail(alert_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    alert = db.query(Alert).filter(Alert.id == alert_id, Alert.owner_id == user.id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    return alert


@app.patch("/api/alerts/{alert_id}/status")
def update_alert_status(alert_id: int, payload: dict, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    allowed = {"New", "Acknowledged", "Confirmed Attack", "False Alarm", "Resolved"}
    status_value = payload.get("status")
    if status_value not in allowed:
        raise HTTPException(status_code=400, detail="Invalid alert status")
    alert = db.query(Alert).filter(Alert.id == alert_id, Alert.owner_id == user.id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    alert.status = status_value
    alert.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(alert)
    return alert


@app.get("/api/alerts/export")
def export_alerts(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    rows = db.query(Alert).filter(Alert.owner_id == user.id).all()
    return [
        {
            "id": r.id,
            "timestamp": r.created_at.isoformat(),
            "attack_type": r.attack_type,
            "src": r.src,
            "dst": r.dst,
            "severity": r.severity,
            "severity_score": r.severity_score,
            "status": r.status,
        }
        for r in rows
    ]


@app.get("/api/model/status")
def model_status():
    return {
        "status": "Not trained",
        "model_available": False,
        "architecture": "128-64-6 MLP",
        "dataset": "ZENA dataset not found",
    }


@app.get("/api/model/metrics")
def model_metrics():
    return {"evaluated": False, "metrics": None, "message": "Not evaluated yet"}


@app.get("/api/model/confusion-matrix")
def confusion_matrix():
    return {"evaluated": False, "matrix": None, "message": "Not evaluated yet"}


@app.post("/api/model/train")
def model_train():
    raise HTTPException(status_code=409, detail="Training is unavailable: ZENA dataset and verified labels are not present")


@app.get("/api/settings")
def get_settings(user: User = Depends(get_current_user)):
    return {
        "packet_retention_days": 30,
        "alert_window_minutes": 10,
        "alert_cooldown_minutes": 5,
        "notification_preferences": {"email": False, "in_app": True},
    }


@app.put("/api/settings")
def put_settings(payload: dict, user: User = Depends(get_current_user)):
    return {"updated": True, "settings": payload}


frontend_dist = Path(__file__).resolve().parents[2] / "frontend" / "dist"
if frontend_dist.is_dir():
    @app.get("/", include_in_schema=False)
    def frontend_index():
        return FileResponse(frontend_dist / "index.html")

    @app.get("/{frontend_path:path}", include_in_schema=False)
    def frontend_fallback(frontend_path: str):
        if frontend_path == "api" or frontend_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="Not found")
        requested_file = (frontend_dist / frontend_path).resolve()
        resolved_dist = frontend_dist.resolve()
        if resolved_dist not in requested_file.parents and requested_file != resolved_dist:
            raise HTTPException(status_code=404, detail="Not found")
        if requested_file.is_file():
            return FileResponse(requested_file)
        if Path(frontend_path).suffix:
            raise HTTPException(status_code=404, detail="Not found")
        return FileResponse(frontend_dist / "index.html")
