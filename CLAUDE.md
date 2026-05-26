# CLAUDE.md

## Project Overview

This is a **corporate holding company website** designed to present the parent company and its subsidiary portfolio to investors, partners, job seekers, and the public. The site must communicate authority, transparency, and trust.

## Famdova is a purpose-driven mission word coined from "Family Dove". In purpose, family dove is synonymous to "Komen", the original name of the company's founder Josephus Komen Bartuah. Komen (Ko-men) is a name in the local language of the Gio Tribe of Nimba County, Liberia, West Africa. As a household name, Komen implies shared values (one-household), a purpose which is very synonymous to the "dove" assembly.
As doves, we embrace the culture of shared connectedness which creates a peaceful and happier global community. We are engrained in the ideology that a world of total peace is possible with shared commitment in purpose. We can work together to ensure that everyone thrive to achieve a dignified and justifiable rights.
Our Purpose:
Who we are:Mission: We are working toward igniting shared values in dignity through alternative actions.Vision: We want to see a world where dignity justifies rights!Core Value: We uphold tripartite values: Commitment, Inclusivity, Authenticity
---

## Tech Stack

- **Frontend:** Vue.js, Tailwind, Vite
- **Backend:** Python, FastAPI
- **Testing:** Vitest (frontend), Pytest (backend)

---

## Commands

```bash
# Frontend
npm run dev        # Start Vite dev server
npm test           # Run Vitest frontend tests
npm run lint       # Lint check

# Backend
uvicorn main:app --reload   # Start FastAPI dev server
pytest                      # Run backend tests
```

---

## Code Style

- Use ES modules (`import`/`export`), never CommonJS (`require`)
- Functional components only — no class components
- Prefer named exports over default exports
- TypeScript strict mode — avoid `any` types
- Keep components small and single-purpose

---

## Workflow

- Create feature branches before making any changes
- Run tests before every commit
- Keep PRs focused on a single concern
- Never commit directly to `main`

---

## Project Goals

- Present a clear and professional corporate identity for the holding company
- Showcase all owned brands and subsidiaries in a structured portfolio
- Provide investors with easy access to financial and governance information
- Centralize job opportunities across all subsidiary brands
- Keep stakeholders informed with timely news and press updates

---

## Site Structure

### 1. Home / Corporate Overview
- Clear description of the holding company's purpose, mission, and values
- Brief introduction to the subsidiary portfolio
- Key highlights (number of subsidiaries, industries covered, years in operation)
- Call-to-action links to Investor Relations and Careers

### 2. Subsidiary Portfolio
- Dedicated page listing all owned brands and subsidiaries
- Each subsidiary card should include:
  - Brand logo
  - Short description
  - Industry/sector
  - Link to subsidiary website (if applicable)
- Filter or categorize by industry where possible

### 3. Investor Relations
- Financial reports (annual, quarterly)
- Stock information and performance data
- Corporate governance documents
- Board of directors and leadership bios
- ESG (Environmental, Social, Governance) reports if applicable
- Downloadable PDFs for key documents

### 4. Careers Portal
- Unified job listing page pulling opportunities from all subsidiary brands
- Filter by subsidiary, location, department, and job type
- Each listing should clearly indicate which brand/subsidiary is hiring
- Link to apply directly or redirect to subsidiary careers page

### 5. News & Press
- Company announcements and press releases
- Updates on acquisitions and mergers
- Major leadership changes and appointments
- Media kit or press contact information
- Categorized and searchable by date or topic

---

## Frontend Architecture

- Use **vue.js** functional components with hooks
- All components written in **Tailwind** — no `.js` or `.jsx` files
- **Vite** for bundling and dev server
- Component structure:
  ```
  src/
  ├── components/       # Reusable UI components
  ├── pages/            # Top-level route pages
  ├── hooks/            # Custom React hooks
  ├── types/            # Shared TypeScript types/interfaces
  ├── utils/            # Helper functions
  └── assets/           # Static assets (images, fonts, icons)
  ```
- Use named exports for all components:
  ```ts
  // ✅ Correct
  export const SubsidiaryCard = () => { ... }

  // ❌ Avoid
  export default function SubsidiaryCard() { ... }
  ```

---

## Backend Architecture

- **Python + FastAPI** REST API
- Modular router structure — one file per resource (e.g. `routers/careers.py`, `routers/news.py`)
- Use **Pydantic** models for all request and response validation
- Follow Python PEP 8 style — clean, readable, typed code
- All functions must include type hints
- All API responses follow a consistent JSON structure:
  ```json
  {
    "success": true,
    "data": {},
    "message": ""
  }
  ```
- Folder structure:
  ```
  backend/
  ├── main.py              # App entry point
  ├── routers/             # One router per resource
  ├── models/              # Pydantic request/response models
  ├── services/            # Business logic layer
  ├── utils/               # Helper functions
  └── tests/               # Pytest test files
  ```

---

## Testing

| Layer | Tool | Command |
|-------|------|---------|
| Frontend | Vitest | `npm test` |
| Backend | Pytest | `pytest` |

- Write tests for every new component or API route
- Run full test suite before every commit — no exceptions
- Aim for meaningful coverage, not just high percentages

---

## Design Guidelines

- **Tone:** Professional, authoritative, and trustworthy
- **Style:** Clean, minimal corporate design
- **Typography:** Clear hierarchy — strong headings, readable body text
- **Color Palette:** To be defined by brand guidelines
- **Responsive:** Must be fully mobile and desktop compatible
- **Accessibility:** Follow WCAG 2.1 AA standards
- Use semantic HTML elements (`<nav>`, `<main>`, `<section>`, `<article>`)
- All images must have descriptive `alt` attributes

---

## Technical Notes

- Keep content modular — each section should be independently updatable
- Investor documents should be version-controlled and dated
- Careers portal should be easy to update as listings change across subsidiaries
- News section should support pagination or infinite scroll for older articles
- All external subsidiary links must open in a new tab (`target="_blank"` with `rel="noopener noreferrer"`)

---

## Content Priorities

| Priority | Section | Notes |
|----------|---------|-------|
| High | Corporate Overview | First impression — must be clear and compelling |
| High | Investor Relations | Critical for stakeholder trust |
| High | Subsidiary Portfolio | Core identity of a holding company |
| Medium | Careers Portal | Important for talent acquisition |
| Medium | News & Press | Keeps site current and credible |

---

## Out of Scope

- Individual subsidiary product pages (handled by each subsidiary's own site)
- E-commerce functionality
- Customer support portals

---

## Notes for Claude

- Always maintain a formal, corporate tone across all copy
- Use TypeScript — never write plain JavaScript files for the frontend
- Backend is Python + FastAPI — never use Node.js or Express for backend code
- Always include type hints in Python functions — no untyped code
- Use Pydantic models for all data validation — never raw dicts
- When generating content for the Subsidiary Portfolio, treat each brand consistently
- Investor Relations content must be accurate, clearly dated, and never fabricated
- Careers Portal listings should clearly attribute which subsidiary is hiring
- News entries should include a date, headline, and short summary
- Always use named exports on the frontend — never default exports
- Run `npm run lint` and `pytest` mentally before suggesting any code