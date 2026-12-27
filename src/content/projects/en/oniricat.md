---
name: "Oniricat"
year: "2026"
type: "personal"
kind: "fullstack"
role: "Author"
summary: "My own platform for a suite of SaaS products: identity, organizations, permissions and plans shared by every service. In development, not open to the public yet."
skills: ["Go", "PostgreSQL", "Redis / Valkey", "gRPC", "Chi", "Docker", "TypeScript", "React", "Next.js"]
score: 90
---
**Problem.** Every SaaS product needs the same things: sign-up, login, organizations, permissions and subscriptions. Building them again in each product is slow and risky; Oniricat builds them once and every product shares them.

**Approach.** A single-binary Go backend, with REST for the frontend and gRPC for internal services, split into modules that never import each other; the linter and CI enforce those boundaries. PostgreSQL with sqlc and migrations that are never edited once created, and Valkey for rate limiting and caching. Rotating refresh tokens with reuse detection, Argon2id password hashing, and a per-project JWT signed with EdDSA that each service verifies with the public key, so no secrets are shared. Deletions reach the other services through signed webhooks with an outbox and retries. The Next.js frontend calls the API only from the server: the browser never sees a JWT.

**Status.** Sign-up, sessions, organizations, permissions and plans already work, with more than 600 tests across backend and frontend and every decision recorded as an ADR. Production readiness is still in progress. Private repositories.
