Running the project (local)
===========================

Option A — Docker (recommended if you don't have Maven installed)

1. Build and start services:

```bash
docker compose up --build
```

2. Backend will be available at http://localhost:8080 and Postgres at port 5432.

Option B — Native (requires Maven and JDK 17)

1. Install Maven on Windows (Chocolatey):

```powershell
choco install maven -y
```

2. From repository root run:

```powershell
mvn -f backend/pom.xml spring-boot:run
```

Notes
- The default JWT secret and DB credentials are set in `docker-compose.yml` for convenience. Change them for production.
- Flyway migrations run automatically on startup.
