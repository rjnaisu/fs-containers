# Containers

This repository contains my submission work for the Containers chapter of
[Full Stack Open](https://fullstackopen.com/en/part12). The main project is a
containerized todo application with separate frontend and backend services,
Nginx reverse proxying, MongoDB persistence, Redis-backed statistics, and
Playwright end-to-end tests.

The repository also includes text answers for selected chapter exercises. The
second application required by Exercises 22 and 23 is kept in a separate
repository, linked below.

## Structure

```text
fs-containers
|-- README.md
|-- answers
|   |-- exercise1.txt
|   |-- exercise2.txt
|   |-- exercise3.txt
|   |-- exercise4.txt
|   |-- exercise8.txt
|   `-- exercise11.txt
|-- todo-app
|   |-- docker-compose.dev.yml
|   |-- docker-compose.yml
|   |-- nginx.dev.conf
|   |-- nginx.conf
|   |-- todo-backend
|   |   |-- Dockerfile
|   |   |-- dev.Dockerfile
|   |   |-- app.js
|   |   |-- bin/www
|   |   |-- mongo
|   |   |   |-- index.js
|   |   |   |-- mongo-init.js
|   |   |   `-- models/Todo.js
|   |   |-- package.json
|   |   |-- package-lock.json
|   |   |-- redis/index.js
|   |   |-- routes
|   |   |   |-- index.js
|   |   |   |-- statistics.js
|   |   |   `-- todos.js
|   |   `-- util/config.js
|   `-- todo-frontend
|       |-- Dockerfile
|       |-- dev.Dockerfile
|       |-- index.html
|       |-- package.json
|       |-- package-lock.json
|       |-- public
|       |-- src
|       |   |-- App.jsx
|       |   |-- Todos
|       |   |-- main.jsx
|       |   `-- util/apiClient.js
|       `-- vite.config.js
`-- todo-tests
    |-- package.json
    |-- package-lock.json
    |-- playwright.config.js
    `-- tests/todo-app.spec.js
```

Generated directories such as `node_modules`, frontend build output, Playwright
reports, and database volume data are intentionally omitted from the tree above.

## Todo App

The todo app is split into two Node.js services:

- `todo-app/todo-frontend` is a React and Vite frontend.
- `todo-app/todo-backend` is an Express API that stores todos in MongoDB and
  tracks the number of added todos in Redis.

Both development and production compose files expose the application through
Nginx at <http://localhost:8080>. Nginx routes browser traffic to the frontend
and proxies `/api/` requests to the backend.

### Development Stack

The development stack uses `dev.Dockerfile` files for the frontend and backend.
Source directories are mounted into the containers so changes can be picked up
without rebuilding every time.

```sh
cd todo-app
docker compose -f docker-compose.dev.yml up --build
```

Open <http://localhost:8080> after the containers are running.

### Production Stack

The production stack builds optimized images from `Dockerfile` files. The
frontend image runs its test suite during the image build, builds static assets,
and serves the generated `dist` directory.

```sh
cd todo-app
docker compose up --build
```

Open <http://localhost:8080> after the containers are running.

### Services

- `nginx`: reverse proxy exposed on host port `8080`
- `frontend` / `app`: React/Vite frontend served on container port `5173`
- `backend`: Express API served on container port `3000`
- `mongo`: MongoDB with initialization data from `todo-backend/mongo/mongo-init.js`
- `redis`: Redis with append-only persistence enabled

MongoDB is also mapped to host port `3456`, and Redis is mapped to host port
`6379` for local inspection.

## Tests

Frontend unit tests are run as part of the production frontend image build. The
separate `todo-tests` project contains Playwright end-to-end tests for the UI
and API. Start one of the compose stacks first, then run:

```sh
cd todo-tests
npm ci
npm run test:e2e
```

The Playwright tests use <http://localhost:8080> as their base URL.

## Other App Repository

Exercises 22 and 23 containerize a second app for development and production
environments. That work is in a separate repository:

[fs-containers-patientor](https://github.com/rjnaisu/fs-containers-patientor)
