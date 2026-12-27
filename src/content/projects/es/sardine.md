---
name: "Sardine"
year: "2026"
type: "personal"
kind: "fullstack"
role: "Autor"
summary: "Finanzas del día a día, solo o compartidas: cuentas, tarjetas, préstamos, pagos del mes y gastos en común, sobre un libro contable de partida doble. En desarrollo."
skills: ["Go", "PostgreSQL", "Chi", "Docker", "TypeScript", "React", "Next.js"]
score: 85
---
**Problema.** Saber cuánto se debe, qué hay que pagar este mes y quién puso qué suele terminar repartido entre hojas de cálculo y aplicaciones de bancos que no se hablan.

**Enfoque.** Un servicio en Go y PostgreSQL que usa la identidad y los permisos de Oniricat sin compartir secretos con él. Por dentro lleva partida doble, invisible para la persona: todos los asientos pasan por un único punto de escritura, se anulan por reversión y los meses cerrados quedan auditados. Los montos son enteros en la unidad menor de cada moneda, sin decimales flotantes. Calcula planes de cuotas, ciclos de tarjeta y estrategias para pagar deudas, y siempre muestra los supuestos. El frontend está hecho con Next.js y React, en español e inglés.

**Estado.** Ya funcionan los movimientos, los pagos del mes, las deudas y los espacios compartidos, con más de 450 pruebas entre backend y frontend. Siguen los documentos para la declaración de renta y la salida a producción. Repositorios privados.
