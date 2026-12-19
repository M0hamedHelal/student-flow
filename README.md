# Student Flow

Student Flow is a React/Vite frontend with a small FastAPI and PostgreSQL backend.

## Run the full app with Docker

The Compose file uses the locally cached `postgres:16-alpine` image.

```sh
docker compose up --build
```

Open the app at <http://localhost:8081>. The API is available at
<http://localhost:8000/api>, with interactive documentation at
<http://localhost:8000/docs>.

The database is persisted in the `postgres_data` volume. The backend creates its
SQLAlchemy tables and inserts starter courses, tasks, and a profile on first
startup. Removing the volume with `docker compose down -v` permanently deletes
that local database.

The default credentials in `docker-compose.yml` are for local development only.
For local deployment, set your own values in `.env` (see `.env.example`) and keep
the PostgreSQL password and `DATABASE_URL` in sync.

## Run the frontend separately

Start the database and backend with `docker compose up --build db backend`, then
run the Vite frontend with:

```sh
cd frontend
npm install
npm run dev
```

Vite proxies `/api` to the backend at `http://localhost:8000`.

## Backend

The backend lives in `backend/`. It uses FastAPI, Pydantic request/response
schemas, SQLAlchemy ORM models, and PostgreSQL. Tables are created from the ORM
models at startup; a migration tool such as Alembic can be added when schema
changes need to be applied safely to existing databases.

The frontend lives in `frontend/`. The database schema and initial seed data are
owned by the backend ORM, so there is no separate `db/` source directory.

Available routes:

- `GET`, `POST` `/api/courses`; `GET`, `PUT`, `DELETE` `/api/courses/{id}`
- `GET`, `POST` `/api/tasks`; `GET`, `PUT`, `PATCH`, `DELETE` `/api/tasks/{id}`
- `GET`, `PUT` `/api/profile`
- `GET` `/api/health`
