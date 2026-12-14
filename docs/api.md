# API Summary

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- Dashboard: `/api/dashboard/overview`, `/api/dashboard/traffic`, `/api/dashboard/attacks`, `/api/dashboard/severity`
- Device CRUD: `/api/devices`
- Detection: `/api/detection/analyze`, `/api/detection/batch`, `/api/detection/history`
- Simulation: `/api/simulation/start`, `/api/simulation/stop`, `/api/simulation/history`
- Alerts: `/api/alerts`, `/api/alerts/{id}`, `/api/alerts/{id}/status`, `/api/alerts/export`
- Model: `/api/model/status`, `/api/model/metrics`, `/api/model/confusion-matrix`, `/api/model/train`
- Settings: `/api/settings`

Swagger/OpenAPI documentation is available at `/docs` when the backend runs.
