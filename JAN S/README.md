# JAN-SAMADHAN

JAN-SAMADHAN is an AI-assisted civic innovation and problem-solving platform for Jharkhand. It converts community problems into a structured, traceable lifecycle from reporting and validation through matching, project execution, impact measurement, verification and resolution.

> **Important:** This repository preserves the existing JAN-SAMADHAN application. The cleanup in this package is limited to local/generated files, developer documentation, environment templates and cross-platform run setup. The website UI and application source have not been redesigned.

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

The current application implements the first ten stages in code and has the data needed for verified outcomes. A persistent automated feedback/learning loop is not claimed as an implemented ML training system.

## Requirements

Install the following on your development machine:

1. **Node.js 22 LTS**
2. **pnpm 10**
3. **MySQL 8.x** (or Docker Desktop if you prefer the included MySQL container)
4. **VS Code**
5. Git, if you will push the project to GitHub

Check versions:

```bash
node -v
pnpm -v
git --version
```

## First-time setup in VS Code

### 1. Open the project

Extract the ZIP and open the folder containing `package.json` in VS Code.

### 2. Install dependencies

```bash
pnpm install
```

Do **not** upload `node_modules` to GitHub. It is intentionally ignored.

### 3. Configure environment variables

Copy `.env.example` to `.env` and fill in the values for your environment.

On PowerShell:

```powershell
Copy-Item .env.example .env
```

The existing application uses Manus/Forge services for some authentication, storage, map, AI, image and voice features. Those service credentials are not included in this GitHub-ready package. If you have an existing working `.env` from the original project, keep it locally and do not commit it.

### 4. Create the MySQL database

Create a database named `jan_samadhan`. Example:

```sql
CREATE DATABASE jan_samadhan;
```

Then set `DATABASE_URL` in `.env`.

### Optional: MySQL with Docker

If Docker Desktop is installed:

```bash
docker compose up -d db
```

The included `docker-compose.yml` creates a development MySQL database using the credentials documented there. Make sure your `.env` `DATABASE_URL` matches it.

### 5. Apply the Drizzle schema

```bash
pnpm db:push
```

### 6. Type-check

```bash
pnpm check
```

### 7. Start development mode

```bash
pnpm dev
```

Open the URL printed by the terminal, normally:

`http://localhost:3000`

The server automatically looks for the next available port if 3000 is already in use.

## Production build

```bash
pnpm build
pnpm start
```

The production build creates `dist/`. This directory is generated and is intentionally ignored by Git.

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

## GitHub checklist

Before pushing:

```bash
git status
```

Confirm that these are **not** staged:

```text
.env
node_modules/
dist/
.manus-logs/
```

Then:

```bash
git add .
git commit -m "Prepare JAN-SAMADHAN for local development"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

## Important: external service configuration

This project is not a completely self-contained offline application. The source contains existing integrations for Manus OAuth/Forge services, S3-compatible storage, map proxying and AI-related helpers. GitHub stores the source code, but it does not store service credentials. Configure those services through `.env` on the machine/deployment where the app runs.

## Security

Never commit:

- API keys
- OAuth secrets
- database passwords
- JWT secrets
- `.env` files
- private certificates

If a real credential has ever been pushed to a public repository, rotate it immediately.
