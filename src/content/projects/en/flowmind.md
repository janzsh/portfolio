---
name: "FlowMind"
year: "2025"
type: "personal"
kind: "backend"
role: "Backend developer"
summary: "Reactive Spring Boot backend for multi-tenant workspaces: non-blocking PostgreSQL, Redis, RabbitMQ and stateless JWT auth, wired with health-checked Docker Compose."
skills: ["Java", "Spring Boot", "WebFlux", "PostgreSQL", "Redis", "RabbitMQ", "Docker"]
repo: "https://github.com/cd-janz/FlowMind"
featured: true
order: 2
---
**Problem.** A workspace platform where users belong to groups, groups enable modules and each profile gets its own permissions, without the database becoming the bottleneck under concurrent load.

**Approach.** Java 21 and Spring Boot 3 on WebFlux end to end: R2DBC for non-blocking PostgreSQL access, Redis caching users plus an email index for fast lookups, and RabbitMQ provisioned for asynchronous work. Authentication is stateless (JWT bearer tokens) behind a reactive security filter chain, and BCrypt hashing runs on a bounded elastic scheduler so it never blocks the event loop. The PostgreSQL schema models users, roles, groups, modules and per-profile module grants with explicit foreign keys and check constraints.

**Operations.** One `docker compose up` brings up PostgreSQL 17, Redis and RabbitMQ with health checks, and the API waits until all three are healthy. OpenAPI docs, Actuator, OpenTelemetry metrics and Sentry are wired in from day one.

**Status.** In progress: sign-up and login work end to end; the workspace modules are next.
