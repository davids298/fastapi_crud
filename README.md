# fastapi_crud
A simple CRUD API for managing users, built with FastAPI, SQLAlchemy, and MySQL.

## Prerequisites
- Docker
- Docker Compose

## Run
Build and start the FastAPI and MySQL containers:
``` bash
docker compose up --build
```
**IMPORTANT NOTE:**
If for some reason FastAPI container is unable to connect to MySQL container `docker logs fastapi-app`, rebuild:
```bash
docker compose down
docker compose up --build
```

FastAPI will be available at `http://localhost:8000`

Text file `user-example-generator.txt` contains command you can paste into terminal to generate users for testing.
