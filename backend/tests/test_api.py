from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_model_is_explicitly_unavailable():
    response = client.get("/api/model/status")
    assert response.status_code == 200
    assert response.json()["model_available"] is False


def test_model_metrics_are_not_fabricated():
    response = client.get("/api/model/metrics")
    assert response.status_code == 200
    assert response.json()["evaluated"] is False
