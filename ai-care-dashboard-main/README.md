# AI Resume Analyzer Frontend

This directory contains the React and TypeScript frontend for the AI Resume Analyzer, including role-based user, admin, and superadmin pages. For the full repository overview and backend location, see the [root README](../README.md).

## Run locally

Requires Node.js and npm. Run from this directory:

    npm install
    npm run dev

Available scripts include `npm run build`, `npm run lint`, and `npm test`.

## Main areas

- `src/pages/user/` — resume builder, analyzer, ATS templates, dashboard, and profile.
- `src/pages/` — sign-in, registration, and administrator pages.
- `src/contexts/` — authentication context.
- `../resume-analyzer-backend/` — separate backend application.
