# AI Resume Analyzer

A role-based resume platform built with React and TypeScript. The application includes user tools for building and analyzing resumes, along with admin views for managing users, templates, and skills.

## Features

- User registration and sign-in with protected, role-based routes.
- Resume builder, resume analyzer, ATS template pages, and profile views.
- Admin dashboards for users, reports, templates, skills, and settings.
- Superadmin pages for managing admins and users.
- Separate Node.js backend in `ai-care-dashboard-main/resume-analyzer-backend`.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, and TanStack Query. The backend is a separate Node.js application.

## Run the frontend

Requires Node.js and npm. From the frontend directory:

    cd ai-care-dashboard-main
    npm install
    npm run dev

Other available scripts include `npm run build`, `npm run lint`, and `npm test`.

## Backend

The backend lives in `ai-care-dashboard-main/resume-analyzer-backend`. See its [README](ai-care-dashboard-main/resume-analyzer-backend/README.md) for setup and API routes. Configure required service credentials in a local environment file; do not commit secrets.

## Repository layout

- `ai-care-dashboard-main/` — React frontend and backend folder.
- `ai-care-dashboard-main/src/pages/` — user and admin application pages.
