# Z-Wave Guardian Architecture

The frontend communicates with FastAPI through Axios. FastAPI owns authentication, device CRUD, packet validation, detection status, simulation records, alerts, settings, and database persistence.

The default database is SQLite for local setup. PostgreSQL is the production target and can be selected with `DATABASE_URL`. On PostgreSQL, application tables are placed in the `zwave_guardian` schema so they do not collide with tables in other schemas of a reused database.

The ML layer is not claimed available until a validated model and preprocessing artifacts exist. Model, metrics, and confusion-matrix endpoints currently report explicit unavailable/not-evaluated states.
