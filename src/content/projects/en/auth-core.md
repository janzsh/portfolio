---
name: "Auth core in Rust"
year: "2026"
type: "personal"
kind: "backend"
role: "Author"
summary: "Authentication service in Rust that serves gRPC (tonic) and REST (Axum) from one process, with SeaORM on PostgreSQL and generated OpenAPI docs."
skills: ["Rust", "gRPC", "Axum", "PostgreSQL", "Docker"]
repo: "https://github.com/cd-janz/rs-auth-core"
featured: true
order: 3
---
**Problem.** Internal services need to talk to auth over a fast, typed contract, while web clients still expect plain REST. Running two services for that doubles the work.

**Approach.** One Tokio runtime runs an Axum REST server and a tonic gRPC server side by side. Protobuf contracts live in `proto/` and are compiled at build time, so client and server can never drift apart. SeaORM entities, generated database-first, cover users, roles, phone numbers and refresh tokens. Swagger UI is generated from the code with utoipa.

**Quality.** Integration tests start a real gRPC server and call it through the generated client, run with cargo-nextest; a Makefile and a Dockerfile make it one command to build, test or ship.

**Status.** Early stage: both servers, the gRPC health check and the PostgreSQL layer are in place; the user and token flows are next.
