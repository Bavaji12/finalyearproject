# Z-Wave Guardian

A research-oriented 2D cybersecurity dashboard for Z-Wave smart-home intrusion detection.

## Current implementation state

- React, TypeScript, Vite, Tailwind, Recharts, and Axios frontend.
- FastAPI backend with SQLAlchemy, JWT authentication, bcrypt password hashing, and SQLite fallback.
- PostgreSQL is supported by setting `DATABASE_URL` to a PostgreSQL URL.
- No ZENA dataset or trained model is included in this workspace. The application therefore explicitly reports model-unavailable and not-evaluated states.
- The attack simulation generates synthetic local records only. It does not transmit Z-Wave packets or target real devices.

## Run

```powershell
cd frontend
npm install
npm run dev
```

```powershell
python -m venv .venv
.\\.venv\\Scripts\\python.exe -m pip install -r backend\\requirements.txt
.\\.venv\\Scripts\\python.exe -m uvicorn app.main:app --app-dir backend --reload
```

Open `http://localhost:5173` and API docs at `http://localhost:8000/docs`.

## Environment

Copy `.env.example` to `.env`. Set `DATABASE_URL` to PostgreSQL for deployment. Keep `JWT_SECRET_KEY` private and change it from the development fallback.

## Deploy to Render

The root `render.yaml` defines a single full-stack web service and PostgreSQL database. In Render, choose **New → Blueprint**, connect this GitHub repository, and approve the generated services. Render generates the JWT secret and configures the database connection. After the deploy completes, use the `onrender.com` service URL for the application and append `/docs` for the API documentation.

The free PostgreSQL plan may have provider-specific storage and lifetime limits; review Render's current plan terms before using this setup for persistent research data.

## Machine learning

Training requires a validated ZENA dataset and verified six-class labels or a documented label reconstruction procedure. Do not interpret missing binary labels as the six required attack classes.
