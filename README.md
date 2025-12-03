# Recruitment Progress Tracker (Visual Prototype)

This repository contains a lightweight single-page prototype that showcases the new Manager Pass experience for Baynunah’s recruitment process. The goal is to keep hiring managers in the loop while giving solo HR a clean console for tracking approvals, sample profiles, shortlisting, interviews, and reporting.

## Features

- **Apple-inspired UI shell** with sidebar navigation (Dashboard / Manager Pass / Reporting) and a persistent top bar showing pass status, auto-save indicator, and quick export/share controls.
- **Dashboard view** with live metrics (active requisitions, pending approvals, JD progress, average days open), quick filters, pipeline snapshot, requisition table, and recent activity timeline.
- **Manager Pass view** that aggregates every open requisition for the active hiring manager, including:
  - Requirement status, document attachments, assessment and availability chips.
  - Sample profile table with color-coded scores and CV/LinkedIn links.
  - Shortlisting toggles, talent-pool markers, and inline interview evaluation cards (slider controls update scores in real time).
  - Profile automation area highlighting CV uploads and LinkedIn auto-fill.
- **Reporting view** with batch export/upload cards, automation summary, and rolling stats (candidates tracked, shortlisted, interviews logged).
- **LocalStorage-backed seed data** to simulate real requisitions, activity entries, and candidate evaluations. Edits (shortlist toggles, slider values) persist automatically.
- **Utility touches** such as toasts, auto-save ticker, JSON export, placeholder batch download/upload actions, and responsive layouts.

## Running the Prototype

No build tools or dependencies are required.

```bash
# From the repo root
python -m http.server 4173
```

Then open `http://localhost:4173` in your browser, or simply use any static server / Replit “HTML, CSS, JS” template and point it to `index.html`.

## Project Structure

```
index.html   # SPA layout and sections
style.css    # Design system, responsive layout, card/table styles
script.js    # Sample data, render functions, interactions, persistence
```

## Next Steps

- Wire the UI to real CRUD actions (new pass creation, requisition cloning, import wizard).
- Extend exports to CSV/PDF, add archive/deactivate flows, and hook candidate portal links.
- Layer in analytics, reminders, and change history once the core flows are validated with HR.