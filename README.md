<div align="center">

# KAVACH — Food Packaging Material Recommendation & Shelf-Life Platform

**A full-stack decision-support application that translates food properties, storage conditions, and distribution constraints into barrier packaging specifications, shelf-life projections, and compliance dossiers.**

[![React](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%205-2563EB.svg)](frontend/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-059669.svg)](backend/)
[![Docker](https://img.shields.io/badge/Container-Docker%20Compose-0EA5E9.svg)](docker-compose.yml)
[![CI](https://img.shields.io/badge/CI-GitHub%20Actions-1E293B.svg)](.github/workflows/ci.yml)

</div>

---

## Overview

Food producers and packaging teams typically have to know low-level polymer metrics—such as Oxygen Transmission Rate (OTR) and Water Vapor Transmission Rate (WVTR)—before selecting a packaging film.

KAVACH inverts that workflow:
1. **Inputs:** Users enter practical product and supply-chain details (commodity, physical form, moisture/fat profile, storage temperature, target shelf life, and cost/sustainability priority) via a guided form or pre-configured lab specification sheets.
2. **Deterministic Engine:** A rule- and kinetics-based calculation engine computes required OTR, WVTR, seal integrity, and Modified Atmosphere Packaging (MAP) targets—including Arrhenius $Q_{10}$ respiration modeling for fresh produce.
3. **Material Matching:** Scores 8 real-world polymer and laminate structures against 11 indexed food commodities to recommend a primary structure alongside circularity, cost, and heavy-duty trade-off alternatives.

---

## Key Capabilities

- **Dual Entry & Provenance Tracking:** Supports both a step-by-step manual wizard and sample lab/specification document parsing, tagging each field as `User-Provided`, `Document-Derived`, or `Engine-Estimated`.
- **Packaging Intelligence & Laminate Visualizer:** Breaks down computed barrier targets, multi-layer film structures, unit cost estimates, Indian converter benchmarks, and FSSAI / PWM Rules 2022 alignment.
- **Interactive What-If Simulator:** Live sliders for storage temperature, target shelf life, and film gauge downgauging that recalculate suitability scores, cost/carbon deltas, and failure warnings in real time.
- **Shelf-Life Prediction:** Estimates expected shelf life, identifies the primary limiting degradation factor (moisture ingress, lipid oxidation, respiration senescence, or microbial growth), and plots a sensory quality timeline.
- **Contextual Packaging Copilot:** Rule-based domain assistant docked alongside results (and available as a standalone view) to answer questions on barrier physics, downgauging, MAP, and food-contact regulations.
- **QR Traceability & PDF Dossier:** Generates a scannable QR traceability record with an inspector preview and a print-ready PDF specification report via `jspdf` and `qrcode`.
- **Role-Based Views & Offline-First API:** Adapts metrics across 4 user roles (Food Manufacturer, Packaging Technologist, Researcher, Small Business / FPO). The frontend calls the Express REST API and automatically falls back to the client-side engine when offline.
- **Device Support:** Built for Desktop, Laptop, and Tablet viewports (`768px+`), with a dedicated notice screen for mobile phones.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite 5, Vanilla CSS (custom design system), Lucide React, `qrcode`, `jspdf` |
| **Backend** | Node.js, Express 4, CORS, `dotenv` |
| **DevOps & Hosting** | Docker, Docker Compose, Nginx, GitHub Actions CI, Vercel / Netlify configs |

---

## Repository Structure

```text
.
├── .github/workflows/ci.yml      # Automated build & syntax verification on push/PR
├── docker-compose.yml            # Multi-container setup for frontend + backend
├── vercel.json / netlify.toml    # Hosting build & SPA rewrite configuration
├── package.json                  # Root orchestration scripts
│
├── frontend/                     # React + Vite client application
│   ├── public/assets/            # Production logos, emblems, and static imagery
│   └── src/
│       ├── components/           # Views, simulators, visualizers, and modals
│       ├── context/              # Shared AppContext state & localStorage persistence
│       ├── data/                 # Commodity, material, role, and sample doc datasets
│       ├── engine/               # Client-side deterministic calculation & knowledge engines
│       ├── services/             # REST API client with automatic local-engine fallback
│       └── utils/                # Copilot knowledge matcher & PDF export helper
│
└── backend/                      # Express REST API server
    └── src/
        ├── config/               # Environment configuration
        ├── controllers/          # Request handlers for each domain
        ├── routes/               # /api/* route definitions
        ├── middlewares/          # Input validation & centralized error handling
        ├── services/             # Server-side calculation, knowledge & copilot engines
        └── data/                 # Commodity, material, and role datasets
```

---

## Getting Started

### Prerequisites
- **Node.js** v18+ (v20 recommended)
- **npm** v9+

### 1. Install Dependencies
```bash
git clone <repository-url>
cd <repository-folder>
npm run install:all
```

### 2. Run Locally

**Full-stack (Backend on `:5001` + Frontend on `:3000`):**
```bash
npm run dev:all
```

**Frontend only (uses built-in client-side engine fallback):**
```bash
npm run dev
```

**Production build:**
```bash
npm run build
npm run start
```

### 3. Run with Docker
```bash
docker-compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5001/api`

---

## REST API Endpoints

All endpoints are served under `/api` (proxied automatically from `/api` in Vite dev and Nginx):

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health check |
| `POST` | `/api/recommendation/calculate` | Compute barrier targets and ranked material recommendations |
| `POST` | `/api/recommendation/respiration` | Calculate temperature-adjusted produce respiration ($Q_{10}$) |
| `POST` | `/api/shelf-life/predict` | Predict shelf life and sensory degradation timeline |
| `POST` | `/api/what-if/simulate` | Simulate temperature, gauge, and duration changes |
| `POST` | `/api/copilot/query` | Query the packaging domain knowledge assistant |
| `GET` | `/api/commodities` | List indexed food commodities (`/:id` for single item) |
| `GET` | `/api/materials` | List packaging materials & barrier specs (`/:id` for single item) |
| `GET` | `/api/traceability/verify/:id` | Verify a generated packaging passport record |

---

## Engineering Notes

- **Zero-Downtime Fallback:** [`frontend/src/services/api.js`](frontend/src/services/api.js) attempts requests against the Express backend with a 4-second timeout and seamlessly falls back to the deterministic client-side engine if the backend is unavailable.
- **Persistence:** Saved analyses and session state are stored in browser `localStorage` (`kavach_analyses_v1`) rather than an external database, making the app easy to demo or self-host without database provisioning.
- **Deterministic Modeling:** All barrier targets and shelf-life estimates are computed from explicit physical equations and structured datasets rather than external LLM API calls, ensuring reproducible outputs.

---

## License

MIT
