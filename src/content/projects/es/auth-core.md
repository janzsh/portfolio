---
name: "Auth core en Rust"
year: "2026"
type: "personal"
kind: "backend"
role: "Autor"
summary: "Servicio de autenticación en Rust que sirve gRPC (tonic) y REST (Axum) desde un solo proceso, con SeaORM sobre PostgreSQL y documentación OpenAPI generada."
skills: ["Rust", "gRPC", "Axum", "PostgreSQL", "Docker"]
repo: "https://github.com/cd-janz/rs-auth-core"
featured: true
order: 3
---
**Problema.** Los servicios internos necesitan hablar con autenticación mediante un contrato rápido y tipado, mientras los clientes web siguen esperando REST. Mantener dos servicios para eso duplica el trabajo.

**Enfoque.** Un solo runtime de Tokio ejecuta un servidor REST con Axum y un servidor gRPC con tonic en paralelo. Los contratos Protobuf viven en `proto/` y se compilan en el build, así cliente y servidor nunca se desalinean. Las entidades de SeaORM, generadas desde la base de datos, cubren usuarios, roles, teléfonos y refresh tokens. Swagger UI se genera desde el código con utoipa.

**Calidad.** Las pruebas de integración levantan un servidor gRPC real y lo llaman con el cliente generado, y corren con cargo-nextest; un Makefile y un Dockerfile dejan compilar, probar o desplegar con un solo comando.

**Estado.** Etapa temprana: ambos servidores, el health check por gRPC y la capa de PostgreSQL están listos; los flujos de usuarios y tokens son lo siguiente.
