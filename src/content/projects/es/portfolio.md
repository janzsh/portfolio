---
name: "Este portfolio"
year: "2026"
type: "personal"
kind: "fullstack"
role: "Autor"
summary: "Sitio Astro bilingüe y de código abierto con 100 en las cuatro categorías de Lighthouse, cero violaciones en axe-core y más de 120 pruebas unitarias."
skills: ["TypeScript", "Astro", "Preact", "Zod", "Vitest", "Vercel"]
repo: "https://github.com/janzsh/portfolio"
live: "https://janzsh.com/es/"
order: 4
---
**Problema.** Un portfolio es el primer código que ve un equipo de contratación, así que debe cumplir estándares de producción en vez de parecer una plantilla.

**Enfoque.** HTML estático por defecto, con islas de Preact solo donde la interactividad lo exige. Todo el contenido vive en colecciones tipadas y validadas con Zod en el build, así una fecha mal escrita rompe el build y no la página. El endpoint de contacto es un pequeño servicio hexagonal: un puerto `Mailer` con un adaptador de Resend, honeypot, límite de peticiones y correos escapados, todo con pruebas unitarias sin tocar la red.

**Resultado.** Lighthouse 100 · 100 · 100 · 100 en móvil, CLS 0, y una auditoría con axe-core y Lighthouse que corre en CI en cada pull request. Cambiar contenido es editar un JSON o un Markdown.
