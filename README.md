# Containers

This repository contains my submission work for the Containers chapter of
[Full Stack Open](https://fullstackopen.com/en/part12). The main project is a
containerized todo application with separate frontend and backend services,
Nginx reverse proxying, MongoDB persistence and Redis caching.

## Other App Repository

Exercises 22 and 23 containerize a second app for development and production
environments. That work is in a separate repository:

[fs-containers-patientor](https://github.com/rjnaisu/fs-containers-patientor)

## This Repo Structure

```text
fs-containers
|-- answers
|-- todo-app
|   |-- docker-compose.dev.yml
|   |-- docker-compose.yml
|   |-- nginx.dev.conf
|   |-- nginx.conf
|   |-- todo-backend
|   |   |-- Dockerfile
|   |   |-- dev.Dockerfile
|   `-- todo-frontend
|       |-- Dockerfile
|       |-- dev.Dockerfile
`-- todo-tests
```
