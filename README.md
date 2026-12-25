# JAN-SAMADHAN

JAN-SAMADHAN is an AI-assisted civic innovation and problem-solving platform for Jharkhand.
It converts community problems into a structured, traceable lifecycle from reporting and validation through matching, project execution, impact measurement, verification and resolution.


## 📌 Project Vision

**"One Platform. One Community. Countless Solutions."**

Jan Samadhan aims to transform how societal problems are identified and solved by bringing citizens, researchers, industries, and government departments together through technology and innovation.

---

**Developed as an initiative to promote collaborative problem-solving and sustainable societal development.**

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

The current application implements the first ten stages in code and has the data needed for verified outcomes.
A persistent automated feedback/learning loop is not claimed as an implemented ML training system.

### Feel Free to use the website .
### ** I request you to all that DON'T PUT ANY KIND OF AMBIGUOUS , UNCERTAIN , IRRELATIVE , IRRELIVANT information or DATA on the site . ** 
**Don't * MISUSE * it !! **


## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| React.js | User interface development |
| TypeScript | Type-safe development |
| Node.js | Backend runtime |
| tRPC | Type-safe API communication |
| Zod | Data validation |
| Drizzle ORM | Database interaction |
| MySQL | Database management |
| AI Integration | Problem classification and intelligent matching |
| Git & GitHub | Version control and collaboration |

*The technologies listed represent the planned/target architecture; adjust them to match the actual implemented codebase.*

---


## 🏗️ System Architecture

Jan Samadhan follows a modular architecture:

```text
              USER INTERFACE
               (React + TS)
                    |
                    v
             API COMMUNICATION
                  (tRPC)
                    |
                    v
             BACKEND SERVER
                 (Node.js)
                    |
          +---------+---------+
          |         |         |
          v         v         v
       VALIDATION  DATABASE   AI ENGINE
         (Zod)    (MySQL)   (Analysis)
          |         |         |
          +---------+---------+
                    |
                    v
             MATCHING ENGINE
                    |
                    v
          PROJECT MANAGEMENT
                    |
                    v
             IMPACT TRACKING
                    |
                    v
               SAMADHAN AI
```

---

## 💡 Our Solution

Jan Samadhan provides a centralized platform where:

- Citizens can report real-world problems with photographs, videos, documents, and location details.
- AI analyzes and categorizes submitted problems based on their nature, severity, and priority.
- Research institutions and universities can collaborate on finding innovative solutions.
- Startups and industries can contribute funding, technology, equipment, and expertise.
- Government departments can monitor and coordinate problem-solving activities.
- An impact dashboard tracks the progress and effectiveness of implemented solutions.

---

## Requirements

Install the following on your development machine:

1. **Node.js 22 LTS**
2. **pnpm 10**
3. **MySQL 8.x** (or Docker Desktop if you prefer the included MySQL container)
4. **VS Code**
5. Git, if you will push the project to GitHub


### LOCAL HOST LINK :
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

## GIT cmd

```bash
git add .
git commit -m "Prepare JAN-SAMADHAN for local development"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

## Important: External Service Configuration

This project is not a completely self-contained offline application. The source contains existing integrations for Manus OAuth/Forge services, S3-compatible storage, map proxying and AI-related helpers.

- This website or APP is built with the help of my knowledge and MANUS + other AI and then deployed & uploaded on GitHub .
- Learned about the SURFACE Knowledge of the  technology , languages , libraries used in making the website . 
- This site is a prototype built by me for Smart India Hackathon 2026 Competition . *DON'T MISUSE THE WEBSITE*

## THANK YOU


## AUTHOR
  **ARNAVA ANAND**


