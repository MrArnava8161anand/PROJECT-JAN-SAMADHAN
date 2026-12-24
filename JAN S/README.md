# JAN-SAMADHAN

JAN-SAMADHAN is an AI-assisted civic innovation and problem-solving platform for Jharkhand. It converts community problems into a structured, traceable lifecycle from reporting and validation through matching, project execution, impact measurement, verification and resolution.

## Technology stack

- React 19 + TypeScript + Vite
- Zod validation
- tRPC API
- Node.js + Express
- Drizzle ORM
- MySQL
- Samadhan AI / existing LLM integration
- S3-compatible storage integration
- Google Maps proxy integration

## Lifecycle

```text
INPUT → VALIDATE → STORE → ANALYZE → MATCH → ROUTE → EXECUTE → MEASURE → VERIFY → SOLVE → LEARN
```

## Requirements

Install the following on your development machine:

1. **Node.js 22 LTS**
2. **pnpm 10**
3. **MySQL 8.x** (or Docker Desktop if you prefer the included MySQL container)
4. **VS Code**
5. Git, if you will push the project to GitHub



### LOCAL HOST
Open the URL printed by the terminal, normally:

`http://localhost:3000`

The server automatically looks for the next available port if 3000 is already in use.

## Useful commands

| Command | Purpose |
|---|---|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Run local development server |
| `pnpm check` | TypeScript check |
| `pnpm db:push` | Generate/apply Drizzle migrations |
| `pnpm build` | Build frontend and backend |
| `pnpm start` | Run production build |
| `pnpm test` | Run tests |
| `pnpm format` | Format source files |


## Important: external service configuration

This project is not a completely self-contained offline application. The source contains existing integrations for Manus OAuth/Forge services, S3-compatible storage, map proxying and AI-related helpers.

