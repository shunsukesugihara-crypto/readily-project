# Readily — AI Compliance Audit Copilot

An AI-powered web app that identifies compliance gaps between regulatory documents and internal policies. Built for healthcare compliance teams who need to quickly understand where their policies fall short of CMS guidelines, HIPAA rules, or other regulations.

---

## What it does

Paste any regulatory document alongside your organization's internal policy and click **Run AI Audit**. Within seconds you get:

- **Compliance score** — a 0–100 rating of how well your policy meets the regulation
- **Status** — Compliant, Partial, or Non-Compliant
- **Gap breakdown** — specific discrepancies with severity ratings (Critical / High / Medium / Low)
- **Remediation roadmap** — prioritized, actionable steps to close each gap
- **Audit history** — every past audit is saved so you can track progress over time

---

## How to use it

1. Open the app and enter your **OpenAI API key** when prompted (click **Add key** in the top-right at any time to update it). Your key is stored only in your browser and sent directly to OpenAI — it never touches this server.
2. Optionally give your audit a **title** (e.g. "CMS Telehealth Guidelines Q3 2025").
3. Paste the **regulatory document** on the left (CMS guideline, HIPAA rule, state regulation, etc.).
4. Paste your **internal policy** on the right.
5. Click **Run AI Audit** and wait a few seconds.
6. Review the score, gaps, and remediation steps. Browse past audits in the **History** tab.

> **No documents to hand?** Click **Load Demo** to prefill a sample CMS Telehealth regulation with a deliberately flawed internal policy and see a full audit in action.

---

## Running locally

### Prerequisites

- [Node.js](https://nodejs.org) v18 or later
- An [OpenAI API key](https://platform.openai.com/api-keys) (you'll enter this in the UI — no server config needed)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/your-username/readliy-project.git
cd readliy-project

# 2. Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 3. Initialise the database
cd ../backend
npx prisma db push
```

### Start

Open two terminals:

```bash
# Terminal 1 — backend (http://localhost:3001)
cd backend && npm run dev

# Terminal 2 — frontend (http://localhost:5173)
cd frontend && npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

---

## Tech stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React, Vite, Tailwind CSS           |
| Backend  | Node.js, Express                    |
| Database | SQLite (Prisma ORM, Postgres-ready) |
| AI       | OpenAI GPT-4o-mini                  |

---

## Project structure

```
readliy-project/
├── backend/
│   ├── src/
│   │   ├── index.js          # Express server
│   │   ├── routes/audit.js   # POST /api/audit, GET /api/audits
│   │   └── lib/openai.js     # Compliance audit prompt + OpenAI call
│   └── prisma/
│       └── schema.prisma     # Audit model
└── frontend/
    └── src/
        ├── App.jsx
        ├── api/audit.js
        └── components/
            ├── ApiKeyModal.jsx     # API key entry + localStorage
            ├── AuditInput.jsx      # Split-screen document input
            ├── AuditResults.jsx    # Score, gaps, remediation
            ├── AuditHistory.jsx    # Past audits table
            ├── CircularProgress.jsx
            ├── GapCard.jsx
            └── StatusBadge.jsx
```

---

## License

MIT
