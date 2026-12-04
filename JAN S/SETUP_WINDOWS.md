# JAN-SAMADHAN — Windows / VS Code setup

## Install once

1. Node.js 22 LTS
2. Git
3. VS Code
4. pnpm 10
5. MySQL 8.x **or** Docker Desktop

### Install pnpm

Open PowerShell as a normal user:

```powershell
corepack enable
corepack prepare pnpm@10.4.1 --activate
pnpm -v
```

If Corepack is unavailable:

```powershell
npm install -g pnpm@10.4.1
```

## Project setup

```powershell
cd path\to\JAN-SAMADHAN
pnpm install
Copy-Item .env.example .env
```

Edit `.env` with your real database and external-service configuration.

### Using local MySQL

Create `jan_samadhan` in MySQL and set, for example:

```env
DATABASE_URL=mysql://root:YOUR_PASSWORD@127.0.0.1:3306/jan_samadhan
```

### Using Docker

```powershell
docker compose up -d db
```

Then use:

```env
DATABASE_URL=mysql://jan_samadhan:jan_samadhan_dev@127.0.0.1:3306/jan_samadhan
```

## Initialize and run

```powershell
pnpm db:push
pnpm check
pnpm dev
```

Then open `http://localhost:3000`.

## If login / AI / uploads / maps do not work

Those features use the existing Manus/Forge integration. This is expected if the corresponding environment variables are blank. Put the valid values from your original deployment into the local `.env`; never put them in GitHub.

## GitHub

```powershell
git init
git status
git add .
git commit -m "Prepare JAN-SAMADHAN for GitHub"
```

Before `git push`, make sure `.env`, `node_modules`, `dist` and `.manus-logs` are not tracked.
