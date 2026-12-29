# Hiast

Personal planner and context-aware learning prototype. Hiast connects tasks and appointments to relevant micro-lessons, explains recommendations, and schedules accepted preparation in available time before an event.

## Run locally

Requires Node.js 20+ for tests and Python 3 for the development server.

```sh
npm test
npm start
```

Open http://localhost:8080. No dependencies or API keys are required.

## Architecture

- `dist/planner.js` – deterministic scheduling, time windows, priorities, fixed events, conflict and deadline handling.
- `dist/knowledge.js` – curated concept graph, contextual keyword matches, profile-based ranking, knowledge-level feedback, preparation deadlines and educational calculators.
- `dist/app.js` – responsive browser UI, local persistence, task CRUD, backup import/export, interactive lessons and quizzes.
- `dist/seed.js` – empty starting state. User data is never committed.
- `planner.test.mjs`, `knowledge.test.mjs` – independent regression tests and synthetic examples.

## Privacy and limitations

This is a local-first prototype: data stays in browser localStorage unless manually exported. No cloud account syncing, LLM/RAG, live calendar or mail integration is implemented. No real personal data or production credentials are included in this repository. Exported JSON backups may contain sensitive information; never commit them. The heuristic recommendations are explainable and omit unknown contexts instead of fabricating content. Knowledge check results are not validated competency assessments.

The knowledge engine currently has a small curated concept graph. A future backend could support per-user accounts, secure persistence, source-grounded expanded retrieval, and user-approved calendar integrations.
