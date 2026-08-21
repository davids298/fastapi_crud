# fastapi_crud
A simple CRUD API for some regular functions for a user (register, login, user details, update user details, and delete user), built with FastAPI, SQLAlchemy, PyJWT and MySQL.

## Prerequisites
- Docker
- Docker Compose
- Python
- Node 20+

## Run
Build and start the FastAPI and MySQL containers:
``` bash
docker compose up --build
```
IMPORTANT NOTE: If for some reason FastAPI container is unable to connect to MySQL container docker logs fastapi-app, rebuild:
```bash
docker compose down
docker compose up --build
```

**Optional:** Serve the HTML page by running the command in the `frontend/` directory:
```bash
python3 -m http.server 5500
```
Run Next.js frontend in `/frontend/fastapi-app` directory:
```bash
npm run dev
```

**Note:** 
FastAPI will be available at `http://localhost:8000`

Home Page is available at `http://localhost:3000`

Text file `user-example-generator.txt` contains command you can paste into terminal to generate users for testing.

Use Swagger UI 'Authorize' button to test logging in.