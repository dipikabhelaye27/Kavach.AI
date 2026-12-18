<div align="center">

# KAVACH — Intelligent Food Packaging Recommendation System

**A full-stack web application that helps food producers and packaging teams pick the right packaging material based on food properties, storage conditions, and shelf-life goals.**

**[Live Demo](https://kavach-website-phi.vercel.app/)**

[![React](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite-2563EB.svg)](frontend/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-059669.svg)](backend/)
[![Live](https://img.shields.io/badge/Demo-Vercel-000000.svg)](https://kavach-website-phi.vercel.app/)

</div>

---

## The Idea

Most packaging tools expect users to already know technical polymer specs like Oxygen Transmission Rate (OTR) and Water Vapor Transmission Rate (WVTR). In reality, food makers only know practical details about their product—like moisture level, fat content, storage temperature, and how long it needs to stay fresh.

**KAVACH bridges that gap.** You enter what you know about the food, and the calculation engine figures out the barrier requirements, scores 8 real-world packaging structures against 11 food commodities, and recommends the best fit along with cost and sustainability trade-offs.

---

## What It Does

- **Manual Wizard & Lab Sheet Parsing:** Enter product details step by step or test with pre-configured lab specification sheets. Every field tracks whether it was `User-Provided`, `Document-Derived`, or `Engine-Estimated`.
- **Packaging Intelligence & Laminate Visualizer:** Computes target OTR, WVTR, seal strength, and Modified Atmosphere Packaging (MAP) gas mixes, with a visual breakdown of multi-layer film structures, unit cost estimates, and local converter options.
- **Interactive What-If Simulator:** Adjust storage temperature, target shelf life, and film thickness with live sliders to see how suitability scores, cost, carbon footprint, and failure risks change in real time.
- **Shelf-Life Prediction:** Identifies the primary limiting factor (moisture gain, lipid oxidation, respiration, or microbial spoilage) and plots a sensory quality timeline from Day 0 to the rejection threshold.
- **Contextual Packaging Copilot:** A built-in domain assistant that answers questions about barrier physics, downgauging, MAP, and food-contact compliance based on the active product.
- **QR Traceability & PDF Dossier:** Generates a scannable QR passport with a mobile-scan inspector preview and a printable PDF specification report.
- **Role-Based Views:** Adapts the presentation across 4 personas (Food Manufacturer, Packaging Technologist, Researcher, and Small Business / FPO).
- **Offline-Ready Architecture:** The frontend connects to the Express REST API and automatically falls back to the client-side calculation engine if the backend is unavailable.
- **Device Support:** Designed for Desktop, Laptop, and Tablet screens (`768px+`), with a dedicated notice screen for mobile phones.

---

## Tech Stack

- **Frontend:** React 18, Vite 5, Vanilla CSS, Lucide React, `qrcode`, `jspdf`
- **Backend:** Node.js, Express 4, CORS, `dotenv`
- **Hosting:** Vercel (`https://kavach-website-phi.vercel.app/`)

---

## Project Structure

```text
.
├── package.json                  # Root scripts to run frontend and backend together
├── vercel.json / netlify.toml    # Deployment build configuration
│
├── frontend/                     # React + Vite app
│   ├── public/assets/            # Logos, emblems, and static images
│   └── src/
│       ├── components/           # Views, simulators, visualizers, and modals
│       ├── context/              # AppContext state & localStorage persistence
│       ├── data/                 # Commodity, material, role, and sample doc datasets
│       ├── engine/               # Deterministic packaging & respiration calculations
│       ├── services/             # API client with client-side fallback
│       └── utils/                # Copilot query matcher & PDF generator
│
└── backend/                      # Express REST API
    └── src/
        ├── config/               # Environment config
        ├── controllers/          # Route handlers
        ├── routes/               # /api/* endpoints
        ├── middlewares/          # Request validation & error handling
        ├── services/             # Calculation, knowledge & copilot logic
        └── data/                 # Commodity, material, and role datasets
```

---

## Run Locally

### 1. Install dependencies
```bash
git clone https://github.com/dipikabhelaye27/Kavach.AI.git
cd Kavach.AI
npm run install:all
```

### 2. Start the app
```bash
# Run both frontend (port 3000) and backend (port 5001)
npm run dev:all
```

Or run only the frontend (uses the built-in client-side engine fallback):
```bash
npm run dev
```

---

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/recommendation/calculate` | Compute barrier targets and rank packaging materials |
| `POST` | `/api/recommendation/respiration` | Calculate temperature-adjusted produce respiration ($Q_{10}$) |
| `POST` | `/api/shelf-life/predict` | Predict shelf life and sensory degradation timeline |
| `POST` | `/api/what-if/simulate` | Simulate temperature, gauge, and duration changes |
| `POST` | `/api/copilot/query` | Query the packaging knowledge assistant |
| `GET` | `/api/commodities` | List food commodities (`/:id` for one) |
| `GET` | `/api/materials` | List packaging materials (`/:id` for one) |
| `GET` | `/api/traceability/verify/:id` | Verify a packaging passport record |

---

## License

MIT
