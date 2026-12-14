from datetime import datetime
from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base, DB_SCHEMA


USER_FK = f"{DB_SCHEMA + '.' if DB_SCHEMA else ''}users.id"
PACKET_FK = f"{DB_SCHEMA + '.' if DB_SCHEMA else ''}packets.id"
DETECTION_FK = f"{DB_SCHEMA + '.' if DB_SCHEMA else ''}detections.id"


class User(Base):
    __tablename__ = "users"
    __table_args__ = {"schema": DB_SCHEMA} if DB_SCHEMA else {}
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class Device(Base):
    __tablename__ = "devices"
    __table_args__ = {"schema": DB_SCHEMA} if DB_SCHEMA else {}
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    device_type: Mapped[str] = mapped_column(String(80))
    room: Mapped[str] = mapped_column(String(80), default="")
    source_node_id: Mapped[int] = mapped_column(Integer)
    criticality: Mapped[str] = mapped_column(String(20), default="Medium")
    connection_status: Mapped[str] = mapped_column(String(20), default="Online")
    security_status: Mapped[str] = mapped_column(String(20), default="Secure")
    last_activity: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    owner_id: Mapped[int] = mapped_column(ForeignKey(USER_FK), index=True)


class Packet(Base):
    __tablename__ = "packets"
    __table_args__ = {"schema": DB_SCHEMA} if DB_SCHEMA else {}
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    owner_id: Mapped[int] = mapped_column(ForeignKey(USER_FK), index=True)
    src: Mapped[int] = mapped_column(Integer)
    dst: Mapped[int] = mapped_column(Integer)
    cmd_class: Mapped[int] = mapped_column(Integer)
    cmd: Mapped[int] = mapped_column(Integer)
    synthetic: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class Detection(Base):
    __tablename__ = "detections"
    __table_args__ = {"schema": DB_SCHEMA} if DB_SCHEMA else {}
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    owner_id: Mapped[int] = mapped_column(ForeignKey(USER_FK), index=True)
    packet_id: Mapped[int | None] = mapped_column(ForeignKey(PACKET_FK), nullable=True)
    attack_type: Mapped[str] = mapped_column(String(40))
    confidence: Mapped[float] = mapped_column(Float)
    severity: Mapped[str] = mapped_column(String(20))
    severity_score: Mapped[int] = mapped_column(Integer)
    explanation: Mapped[str] = mapped_column(Text)
    synthetic: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class Alert(Base):
    __tablename__ = "alerts"
    __table_args__ = {"schema": DB_SCHEMA} if DB_SCHEMA else {}
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    owner_id: Mapped[int] = mapped_column(ForeignKey(USER_FK), index=True)
    detection_id: Mapped[int | None] = mapped_column(ForeignKey(DETECTION_FK), nullable=True)
    attack_type: Mapped[str] = mapped_column(String(40))
    src: Mapped[int] = mapped_column(Integer)
    dst: Mapped[int] = mapped_column(Integer)
    severity: Mapped[str] = mapped_column(String(20))
    severity_score: Mapped[int] = mapped_column(Integer)
    status: Mapped[str] = mapped_column(String(30), default="New")
    explanation: Mapped[str] = mapped_column(Text)
    packet_count: Mapped[int] = mapped_column(Integer, default=1)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class Simulation(Base):
    __tablename__ = "simulations"
    __table_args__ = {"schema": DB_SCHEMA} if DB_SCHEMA else {}
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    owner_id: Mapped[int] = mapped_column(ForeignKey(USER_FK), index=True)
    attack_type: Mapped[str] = mapped_column(String(40))
    status: Mapped[str] = mapped_column(String(20), default="Stopped")
    packet_count: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
