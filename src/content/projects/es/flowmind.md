---
name: "FlowMind"
year: "2025"
type: "personal"
kind: "backend"
role: "Desarrollador backend"
summary: "Backend reactivo en Spring Boot para espacios de trabajo multi-tenant: PostgreSQL no bloqueante, Redis, RabbitMQ y autenticación JWT sin estado, orquestado con Docker Compose y health checks."
skills: ["Java", "Spring Boot", "WebFlux", "PostgreSQL", "Redis", "RabbitMQ", "Docker"]
repo: "https://github.com/cd-janz/FlowMind"
featured: true
order: 2
---
**Problema.** Una plataforma de espacios de trabajo donde los usuarios pertenecen a grupos, los grupos activan módulos y cada perfil tiene sus propios permisos, sin que la base de datos se vuelva el cuello de botella bajo carga concurrente.

**Enfoque.** Java 21 y Spring Boot 3 sobre WebFlux de punta a punta: R2DBC para acceso no bloqueante a PostgreSQL, Redis como caché de usuarios con un índice por email para búsquedas rápidas, y RabbitMQ listo para el trabajo asíncrono. La autenticación es sin estado (tokens JWT bearer) detrás de una cadena de filtros de seguridad reactiva, y el hash con BCrypt corre en un scheduler elástico acotado para no bloquear nunca el event loop. El esquema de PostgreSQL modela usuarios, roles, grupos, módulos y permisos por perfil con claves foráneas y restricciones explícitas.

**Operación.** Un solo `docker compose up` levanta PostgreSQL 17, Redis y RabbitMQ con health checks, y la API espera a que los tres estén sanos. Documentación OpenAPI, Actuator, métricas con OpenTelemetry y Sentry están integrados desde el primer día.

**Estado.** En curso: el registro y el login funcionan de punta a punta; los módulos del espacio de trabajo son lo siguiente.
