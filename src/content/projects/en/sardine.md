---
name: "Sardine"
year: "2026"
type: "personal"
kind: "fullstack"
role: "Author"
summary: "Everyday finances, alone or shared: accounts, cards, loans, monthly payments and common expenses, on top of a double-entry ledger. In development."
skills: ["Go", "PostgreSQL", "Chi", "Docker", "TypeScript", "React", "Next.js"]
score: 85
---
**Problem.** Knowing how much you owe, what is due this month and who paid for what usually ends up scattered across spreadsheets and banking apps that do not talk to each other.

**Approach.** A Go and PostgreSQL service that uses Oniricat's identity and permissions without sharing secrets with it. Underneath there is a double-entry ledger the person never sees: every entry goes through a single write path, is voided by reversal, and closed months are audited. Amounts are integers in each currency's minor unit, never floats. It computes loan schedules, card cycles and debt payoff strategies, and always shows its assumptions. The frontend is built with Next.js and React, in Spanish and English.

**Status.** Transactions, monthly payments, debts and shared spaces already work, with more than 450 tests across backend and frontend. Tax-return documents and the production release come next. Private repositories.
