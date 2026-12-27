---
name: "Oniricat"
year: "2026"
type: "personal"
kind: "fullstack"
role: "Autor"
summary: "Plataforma propia para una suite de productos SaaS: identidad, organizaciones, permisos y planes compartidos por todos los servicios. En desarrollo, aún sin abrir al público."
skills: ["Go", "PostgreSQL", "Redis / Valkey", "gRPC", "Chi", "Docker", "TypeScript", "React", "Next.js"]
score: 90
---
**Problema.** Todo producto SaaS necesita lo mismo: registro, inicio de sesión, organizaciones, permisos y suscripciones. Construirlo en cada producto es lento y arriesgado; Oniricat lo construye una vez y lo comparten todos.

**Enfoque.** Backend en Go en un solo binario, con REST para el frontend y gRPC para servicios internos, organizado en módulos que no se importan entre sí; el linter y la CI hacen cumplir esas fronteras. PostgreSQL con sqlc y migraciones que no se modifican una vez creadas, y Valkey para límites de peticiones y caché. Refresh token rotativo con detección de reutilización, contraseñas con Argon2id y un JWT por proyecto firmado con EdDSA que cada servicio verifica con la clave pública, sin compartir secretos. Los borrados se avisan a los demás servicios con webhooks firmados, outbox y reintentos. El frontend, en Next.js, llama a la API solo desde el servidor: el navegador nunca ve un JWT.

**Estado.** Ya funcionan el registro, las sesiones, las organizaciones, los permisos y los planes, con más de 600 pruebas entre backend y frontend y cada decisión registrada como ADR. Falta la preparación para producción. Repositorios privados.
