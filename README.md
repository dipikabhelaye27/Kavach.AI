<div align="center">

# KAVACH — Intelligent Food Packaging Material Recommendation System
### *Next-Generation Autonomous Decision Platform for Protective, Sustainable & Compliant Food Packaging*

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Frontend: React 18](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%205-blue.svg)](frontend/)
[![Backend: Node.js / Express](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-green.svg)](backend/)
[![Standards: FSSAI & ASTM](https://img.shields.io/badge/Standards-FSSAI%202018%20%7C%20IS%209845-orange.svg)](#regulatory-standards--compliance-matrix)
[![Circularity: PWM EPR](https://img.shields.io/badge/Circularity-PWM%20Rules%202022-teal.svg)](#plastic-waste-management-pwm-rules-2022-epr)

> **"Every food needs a Kavach suited to its properties and journey."**  
> *Ask the user what they know — let deterministic science determine what the packaging needs to achieve.*

</div>

---

## Table of Contents

- [Quick Search & Reference Index](#quick-search--reference-index)
- [Platform Overview & Core Principles](#platform-overview--core-principles)
- [Enterprise Repository Architecture](#enterprise-repository-architecture)
- [Quick Start Guide](#quick-start-guide)
- [Scientific Calculation Engines](#scientific-calculation-engines)
- [Packaging Materials Knowledge Base](#packaging-materials-knowledge-base)
- [RESTful API Reference](#restful-api-reference)
- [Regulatory Standards & Compliance Matrix](#regulatory-standards--compliance-matrix)
- [QR Traceability & Digital Packaging Passport](#qr-traceability--digital-packaging-passport)
- [Role-Based Experience](#role-based-experience)
- [Contributing & License](#contributing--license)

---

## Quick Search & Reference Index

*Use `Ctrl + F` or `Cmd + F` with any keyword below to immediately jump to the relevant section or data.*

### 1. Food Commodity Lookup Table

| Commodity Name | Category | Primary Vulnerability | Target Storage | OTR Requirement ($cc/m^2\cdot day$) | WVTR Requirement ($g/m^2\cdot day$) | Recommended Structure |
|---|---|---|---|---|---|---|
| **Cherry Tomatoes** | Fresh Produce | Respiration / Condensation | Chilled (8–12°C) | $1,800 - 2,800$ (Breathable) | $12.0 - 18.0$ (Balanced) | Laser Micro-Perforated LDPE + Anti-Fog |
| **Roasted Spiced Cashews** | Snacks & Nuts | Lipid Rancidity / Moisture Softening | Ambient (25°C) | $< 1.0$ (Critical Barrier) | $< 0.8$ (Moisture Lock) | Recyclable Mono-PE Ultra-Barrier Laminate |
| **Turmeric Powder (Curcumin)** | Spices & Powders | Photodegradation / Caking | Ambient (25°C) | $< 0.5$ (Ultra-High Barrier) | $< 0.4$ (Zero Ingress) | Paper / Al-Foil / Sealant Triplex Laminate |
| **Fresh Paneer in Brine** | Dairy & Protein | Microbial Senescence / Anaerobic Spoilage | Chilled (4°C) | $< 0.2$ (Hermetic Vacuum) | $< 0.5$ (Desiccation Barrier) | Thermoformed Polyamide/EVOH/PE Vacuum Barrier Tray |
| **Potato Chips (Namkeen)** | Fried Foods | Auto-Oxidation / Loss of Crispness | Ambient (25°C) | $< 15.0$ (Nitrogen Flush) | $< 0.8$ (Crispness Shield) | Metallized BOPP / Cast Polypropylene (CPP) |
| **Ready-to-Eat Curry (Retort)** | Prepared Meals | Thermal Sterilization / Ambient Storage | Ambient (25°C) | $< 0.1$ (Aseptic Barrier) | $< 0.1$ (Zero Transmission) | Retortable Al-Foil / Cast Retort Polypropylene (R-CPP) |

### 2. Polymer & Barrier Material Quick-Index

- **Mono-Material Polyethylene (`BOPE / MDO-PE`)**: RIC Code 4, 100% circular, compliant with Plastic Waste Management Rules 2022 (Category I & III).
- **Metallized Polypropylene (`Met-BOPP / CPP`)**: Ultra-high moisture barrier ($<0.8\text{ g/m}^2\cdot\text{day}$), light barrier ($<0.1\%\text{ UV}$ transmission), low unit cost.
- **EVOH Co-extrusion (`PE / EVOH / PE`)**: Symmetrical high-oxygen barrier ($<0.5\text{ cc/m}^2\cdot\text{day}$), chlorine-free alternative to PVDC.
- **Bio-based Compostable Films (`PLA / PBAT / Bio-PBS`)**: Certified compostable under ISO 17088 / ASTM D6400, ideal for short-chain organics.
- **Aluminum Foil Laminates (`PET / Al-Foil / PE`)**: Absolute zero gas/light transmission barrier for multi-year ambient stability.

### 3. Industry Standards & Regulatory Codes

- **FSSAI (Packaging) Regulations 2018**: Mandatory overall migration limits ($\le 60\text{ mg/kg}$ or $\le 10\text{ mg/dm}^2$).
- **IS 9845**: Bureau of Indian Standards migration assessment protocol with food simulants (Distilled water, 3% Acetic acid, 15% Ethanol, n-Heptane).
- **Plastic Waste Management (PWM) Rules 2022**: Mandatory EPR compliance tiers (Category I: Rigid, Category II: Flexible single-layer, Category III: Multi-layered flexible, Category IV: Compostable).
- **ASTM D3985**: Standard Test Method for Oxygen Gas Transmission Rate (Coulometric sensor).
- **ASTM F1249**: Standard Test Method for Water Vapor Transmission Rate (Modulated infrared sensor).

---

## Platform Overview & Core Principles

Conventional food packaging systems force users to know complex technical barrier specifications—such as Oxygen Transmission Rate (OTR), Water Vapor Transmission Rate (WVTR), or tensile yield strength—upfront. 

**KAVACH reverses this paradigm:**
1. **User-Centric Input**: Ingests only everyday operational parameters (commodity, physical form, storage temperature, target shelf life, transit stresses, cost priorities, and circularity preferences).
2. **Deterministic Biophysical Modeling**: Uses verified Arrhenius degradation kinetics, respiratory $Q_{10}$ models, and moisture sorption isotherms to compute the exact physical barrier requirements.
3. **Multi-Objective Polymer Matching**: Searches an extensive materials database to select the optimal primary balanced structure alongside 2–3 meaningful trade-off alternatives (Circularity-focused, Cost-optimized, or Transit-hardened).
4. **End-to-End Integrity**: Provides interactive What-If scenario simulations, real-time packaging Copilot assistance, print-ready regulatory dossiers, and scannable QR Digital Product Passports.

---

## Enterprise Repository Architecture

The project is structured as a high-performance **Full-Stack Monorepo** separating the presentation layer from the core computation and REST API services:

```
KAVACH/
├── .gitignore                          # Clean git ignoring node_modules, dist, logs, and secrets
├── README.md                           # Comprehensive, SEO-optimized system documentation & quick-search matrix
├── package.json                        # Root orchestration scripts (dev, build, start, install)
│
├── frontend/                           # Client Application (React 18 + Vite 5 + Vanilla CSS Design System)
│   ├── .env.example                    # Frontend environment variables template
│   ├── index.html                      # HTML5 entrypoint with Google Fonts & responsive meta
│   ├── package.json                    # Frontend dependencies & Vite scripts
│   ├── vite.config.js                  # Vite configuration with API reverse proxy (/api -> :5001)
│   ├── public/                         # Production assets, emblems, and mascot imagery
│   │   └── assets/                     # Brand logos, hero graphics, and food commodity photography
│   └── src/
│       ├── App.jsx                     # Root application container, view routing & global modals
│       ├── main.jsx                    # React 18 DOM mount point
│       ├── index.css                   # Responsive CSS design system with custom properties & print styles
│       ├── components/                 # Structured modular component system
│       │   ├── index.js                # Barrel re-export module for clean imports
│       │   ├── Navbar.jsx              # Navigation header with role switcher & active view tabs
│       │   ├── HomeView.jsx            # Platform landing view with dual pathways & feature highlights
│       │   ├── ManualInputView.jsx     # Dynamic multi-step wizard for structured commodity profiling
│       │   ├── UploadInputView.jsx     # Document upload & instant lab certificate parsing engine
│       │   ├── ReviewScreen.jsx        # Data provenance validation ([User], [Document], [Engine])
│       │   ├── ProcessingAnimation.jsx # Step-by-step visual calculation pipeline
│       │   ├── PackagingIntelligenceView.jsx # Core multi-layer laminate recommendations & trade-offs
│       │   ├── PackagingChamberVisualizer.jsx # 3D/2D visual laminate cross-section gauge renderer
│       │   ├── WhatIfSimulator.jsx     # Real-time sliders for temperature, gauge & shelf-life delta
│       │   ├── LocalSupplyIntelligence.jsx # Indian converter benchmarking (Reliance, UFlex, Cosmo)
│       │   ├── ShelfLifeView.jsx       # Kinetic shelf-life decay curves & sensory cutoff timeline
│       │   ├── CopilotView.jsx         # Standalone conversational AI packaging technologist
│       │   ├── PackagingCopilot.jsx    # Contextual drawer assistant pinned to active recommendation
│       │   ├── MyAnalysesView.jsx      # Historical analysis archive with export & reload features
│       │   ├── AuthView.jsx            # Role-based workspace authentication & persona selector
│       │   ├── QrTraceabilityModal.jsx # Scannable digital passport & mobile inspector preview
│       │   └── ReportModal.jsx         # High-resolution print & PDF dossier generator
│       ├── context/
│       │   └── AppContext.jsx          # Unified state architecture (Profile, Results, Roles, Storage)
│       ├── data/
│       │   ├── foodCommoditiesDb.js    # Biological database across fruits, grains, dairy, snacks
│       │   ├── materialsDb.js          # Barrier polymers, laminates, gauges, costs, and carbon footprints
│       │   ├── rolesDb.js              # Role definitions (Manufacturer, Technologist, Researcher, Farmer)
│       │   └── sampleDocuments.js      # Realistic lab reports and product specifications for 1-click test
│       ├── engine/
│       │   ├── calculationEngine.js    # Client-side deterministic calculation & scoring engine
│       │   └── foodKnowledgeEngine.js  # Commodity parameter inference & vulnerability matrix
│       ├── services/
│       │   └── api.js                  # REST API client with zero-downtime offline fallback
│       └── utils/
│           ├── copilotBrain.js         # Domain knowledge base & natural language query matcher
│           └── pdfGenerator.js         # Browser print & PDF export formatting utility
│
└── backend/                            # Server Application (Node.js + Express REST API)
    ├── .env.example                    # Backend environment configuration template
    ├── package.json                    # Backend dependencies (Express, CORS, Dotenv)
    └── src/
        ├── server.js                   # Express server bootstrap, logging & graceful shutdown
        ├── config/
        │   └── index.js                # Environment configuration loader
        ├── controllers/
        │   ├── recommendationController.js # Recommendation & produce respiration calculations
        │   ├── shelfLifeController.js       # Shelf-life kinetics & sensory degradation forecasting
        │   ├── whatIfController.js          # What-if scenario modeling (temperature, gauge, shelf-life)
        │   ├── copilotController.js         # AI Packaging Copilot contextual Q&A handler
        │   ├── commoditiesController.js     # Commodity catalog & profile inference endpoints
        │   ├── materialsController.js       # Materials database & barrier property queries
        │   └── traceabilityController.js    # QR digital passport generation & verification
        ├── routes/
        │   ├── index.js                     # Master API router mounting all domain routes
        │   ├── recommendationRoutes.js      # /api/recommendation/*
        │   ├── shelfLifeRoutes.js           # /api/shelf-life/*
        │   ├── whatIfRoutes.js              # /api/what-if/*
        │   ├── copilotRoutes.js             # /api/copilot/*
        │   ├── commoditiesRoutes.js         # /api/commodities/*
        │   ├── materialsRoutes.js           # /api/materials/*
        │   └── traceabilityRoutes.js        # /api/traceability/*
        ├── middlewares/
        │   ├── errorHandler.js              # Standardized JSON error response handler & 404 catcher
        │   └── requestValidator.js          # Input validation for profiles & query payloads
        ├── services/
        │   ├── calculationEngine.js         # Deterministic calculations, ranking & respiration models
        │   ├── foodKnowledgeEngine.js       # Food vulnerability inference rules
        │   └── copilotEngine.js             # Conversational domain knowledge matcher
        └── data/
            ├── foodCommoditiesDb.js         # Server-side commodity database
            ├── materialsDb.js               # Server-side polymer materials database
            └── rolesDb.js                   # Persona & permission matrices
```

---

## Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher

### 1. Installation
Clone the repository and install all dependencies for both frontend and backend using the root orchestration script:

```bash
git clone https://github.com/your-org/kavach-foodpack.git
cd kavach-foodpack

# Install dependencies across all workspaces
npm run install:all
```

### 2. Environment Setup
Configure the environment files (default values work out of the box for local development):

```bash
# Frontend
cp frontend/.env.example frontend/.env

# Backend
cp backend/.env.example backend/.env
```

### 3. Running the Development Environment

#### Option A: Run Full Stack (Frontend + Backend)
```bash
# Terminal 1: Start Backend API (Port 5001)
npm run dev:backend

# Terminal 2: Start Frontend Application (Port 3000)
npm run dev:frontend
```

#### Option B: Run Frontend in Standalone Mode
The frontend contains an integrated client-side calculation engine fallback. You can run the frontend completely standalone:
```bash
npm run dev
# Open your browser at http://localhost:3000
```

#### Option C: Run with Docker Compose
Run both frontend and backend in isolated production-ready containers:
```bash
docker-compose up --build
# Frontend: http://localhost:3000
# Backend API: http://localhost:5001/api
```

### 4. Production Build
```bash
# Builds optimized production bundle in frontend/dist
npm run build

# Runs backend server in production
npm run start
```

---

## Scientific Calculation Engines

KAVACH replaces guesswork with deterministic biophysical equations across three core pillars:

### 1. Fresh Produce Respiration Kinetics ($Q_{10}$ Arrhenius Model)
Living horticultural crops consume oxygen and release carbon dioxide according to temperature:

$$R(T) = R_{\text{ref}} \cdot Q_{10}^{\frac{T - T_{\text{ref}}}{10}}$$

- $R_{\text{ref}}$: Respiration rate at reference temperature ($4^\circ\text{C}$), in $\text{mg CO}_2 / \text{kg}\cdot\text{h}$.
- $Q_{10} \approx 2.2$: Respiratory temperature coefficient for fresh horticultural produce.
- **Equilibrium Modified Atmosphere Packaging (EMAP)**: Targets $3\%\text{ to }5\%\text{ O}_2$ and $3\%\text{ to }6\%\text{ CO}_2$. Micro-perforations ($50 - 70\ \mu\text{m}$) are dimensioned to match oxygen ingress to cellular consumption, preventing anaerobic fermentation ($< 2\%\text{ O}_2$).

### 2. Moisture Vapor & Water Activity Isotherm Dynamics
For moisture-sensitive dry snacks ($a_w < 0.3$) and hygroscopic powders, critical moisture gain triggers textural softening and caking:

$$\frac{dm}{dt} = \frac{\text{WVTR} \cdot A}{100} \cdot \frac{p_{\text{sat}}(T) \cdot (\text{RH}_{\text{amb}} - \text{RH}_{\text{pkg}})}{100}$$

Where $\text{WVTR}$ is determined according to ASTM F1249 at $38^\circ\text{C} / 90\%\ \text{RH}$.

### 3. Lipid Auto-Oxidation Kinetics
For high-fat commodities ($>20\%$ lipid fraction), oxygen flux directly dictates hydroperoxide accumulation:

$$\text{Oxidation Rate} = k \cdot [\text{Lipid}] \cdot (p\text{O}_2)^n \cdot \exp\left(-\frac{E_a}{RT}\right)$$

Requires ultra-high barrier films with $\text{OTR} < 0.5\ \text{cc}/\text{m}^2\cdot\text{day}\cdot\text{atm}$ to guarantee a 180–365 day rancidity-free shelf life.

---

## Packaging Materials Knowledge Base

| Material Code | Structure Layers | Total Gauge | OTR ($cc/m^2\cdot d$) | WVTR ($g/m^2\cdot d$) | Circularity & EPR | Approx. Cost ($₹/\text{unit}$) |
|---|---|---|---|---|---|---|
| **`MONO-PE-BARRIER`** | BOPE 25µm / Barrier Tie / MDO-PE 40µm | $65\ \mu\text{m}$ | $0.8$ | $0.7$ | Category III (Mono-PE, RIC 4) | ₹2.10 |
| **`MET-BOPP-CHIPS`** | Matt BOPP 18µm / Extrusion / Met-BOPP 15µm / CPP 25µm | $58\ \mu\text{m}$ | $12.0$ | $0.6$ | Category II (Flexible Multi) | ₹1.45 |
| **`BIO-COMPOST-01`** | Bio-based PLA 20µm / PBAT-PBS Sealant 40µm | $60\ \mu\text{m}$ | $45.0$ | $18.0$ | Category IV (ISO 17088 Compostable) | ₹3.40 |
| **`RETORT-TRIPLEX`** | PET 12µm / Al-Foil 9µm / BOPA 15µm / R-CPP 70µm | $106\ \mu\text{m}$ | $< 0.05$ | $< 0.05$ | Multi-material (Al-Barrier) | ₹4.20 |
| **`PERF-PRODUCE-PE`** | Laser Micro-Perforated LDPE with Anti-Fog | $35\ \mu\text{m}$ | $2,200$ | $15.0$ | Category II (100% Recyclable PE) | ₹0.95 |
| **`THERMO-TRAY-MAP`**| Rigid APET 300µm // EVOH Top-Lid Film 45µm | $345\ \mu\text{m}$ | $0.4$ | $0.8$ | Category I (Rigid APET base) | ₹6.50 |

---

## RESTful API Reference

The backend exposes a clean, self-documenting REST API under the `/api` prefix:

### 1. Platform Health
```http
GET /api/health
```
**Response (200 OK):**
```json
{
  "status": "healthy",
  "timestamp": "2026-11-10T10:00:00.000Z",
  "service": "KAVACH Food Packaging Intelligence API",
  "version": "1.0.0"
}
```

---

### 2. Run Packaging Recommendation Analysis
```http
POST /api/recommendation/calculate
Content-Type: application/json
```
**Request Body:**
```json
{
  "foodProfile": {
    "commodityName": "Roasted Spiced Cashews",
    "commodityId": "roasted_cashews",
    "productForm": "processed",
    "moistureContent": 2.8,
    "fatContent": 46.5,
    "temperatureC": 25,
    "relativeHumidity": 65,
    "targetShelfLifeDays": 180,
    "transportCondition": "long_haul_ambient",
    "costPriority": "balanced",
    "sustainabilityPreference": "recyclable_mono"
  }
}
```
**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "analysisId": "FP-2026-CSH-4190",
    "requirements": {
      "otr": { "target": "< 0.5", "importance": "Critical (Ultra-High Barrier)" },
      "wvtr": { "target": "< 0.8", "importance": "Critical (Ultra-Low WVTR)" },
      "sealIntegrity": "Hermetic Barrier Weld (>25 N/15mm)"
    },
    "primaryRecommendation": {
      "suitabilityScore": 96,
      "material": {
        "id": "mono_pe_high_barrier",
        "name": "Circular Mono-Material High-Barrier PE Laminate",
        "structure": "BOPE 25µm / Ultra-Thin Barrier / MDO-PE 40µm",
        "otr": 0.8,
        "wvtr": 0.7,
        "estimatedCostPerUnitInr": 2.10,
        "recyclabilityCategory": "Mono-PE Recyclable (RIC 4)"
      }
    },
    "alternatives": [ ... ]
  }
}
```

---

### 3. Shelf-Life Kinetics Prediction
```http
POST /api/shelf-life/predict
Content-Type: application/json
```
**Request Body:**
```json
{
  "foodProfile": { "commodityId": "roasted_cashews", "moistureContent": 2.8, "fatContent": 46.5, "targetShelfLifeDays": 180 },
  "material": { "id": "mono_pe_high_barrier", "otr": 0.8, "wvtr": 0.7 }
}
```
**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "predictedShelfLifeDays": 210,
    "primaryLimitingDegradation": "Lipid Oxidation (Peroxide Accumulation)",
    "targetDays": 180,
    "baselineUnpackagedDays": 14,
    "sensoryTimeline": [
      { "day": 0, "qualityIndex": 100, "stage": "Peak Freshness" },
      { "day": 60, "qualityIndex": 92, "stage": "Prime Commercial State" },
      { "day": 180, "qualityIndex": 76, "stage": "Target Shelf Life Reached" },
      { "day": 210, "qualityIndex": 60, "stage": "Sensory Rejection Threshold" }
    ]
  }
}
```

---

### 4. What-If Scenario Simulation
```http
POST /api/what-if/simulate
Content-Type: application/json
```
Simulate live adjustments to temperature, film thickness downgauging, and storage duration.

---

### 5. Packaging Copilot Knowledge Assistant
```http
POST /api/copilot/query
Content-Type: application/json
```
**Request Body:**
```json
{
  "query": "Why can't I use single-layer LDPE for packing roasted cashews?",
  "context": { "commodityName": "Roasted Cashews", "fatContent": 46.5 }
}
```

---

### 6. Commodities & Materials Catalogs
- `GET /api/commodities`: List all indexed food commodities and biophysical profiles.
- `GET /api/commodities/:id`: Fetch specific commodity specification.
- `GET /api/materials`: List all packaging polymers and laminates with barrier ratings.
- `GET /api/materials/:id`: Fetch detailed material engineering datasheet.
- `GET /api/traceability/verify/:id`: Verify public digital packaging passport.

---

## Regulatory Standards & Compliance Matrix

Every recommendation produced by KAVACH is vetted against Indian and International regulatory standards:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        REGULATORY HARMONIZATION                        │
├──────────────────────────┬─────────────────────────────────────────────┤
│ Regulation / Directive   │ Scope & Engineering Thresholds              │
├──────────────────────────┼─────────────────────────────────────────────┤
│ FSSAI (Packaging) 2018   │ Overall migration limit ≤ 60 mg/kg food     │
│ IS 9845:2020 Protocol    │ Simulants A (Water), B (Acid), C (Alcohol)  │
│ PWM Rules 2022 (MoEFCC)  │ EPR plastic categorisation (Cat I to IV)    │
│ ASTM D3985 / ISO 15105-2 │ Coulometric oxygen transmission (OTR)       │
│ ASTM F1249 / ISO 15106-2 │ Infrared modulated water vapor flux (WVTR)  │
│ ASTM D4169               │ Distribution cycle vibration & drop testing │
└──────────────────────────┴─────────────────────────────────────────────┘
```

---

## QR Traceability & Digital Packaging Passport

Each analysis is assigned an immutable **Traceability Identification Hash** (e.g., `FP-2026-TOM-0842`). The system generates a scannable QR code containing:
- Authenticated commodity biological parameters
- Exact laminate multilayer gauge specification ($\mu\text{m}$)
- Verified OTR / WVTR lab limits
- FSSAI migration compliance sign-off
- Environmental recyclability code (RIC 1–7)
- Direct link to digital verification dossier: `https://kavach.foodpack.gov.in/verify?id=FP-2026-TOM-0842`

---

## Role-Based Experience

KAVACH dynamically tailors the analytical depth and metrics according to the user's operational role:

1. **Food Manufacturer**: Emphasizes shelf-life extension, scale packaging costs, machine throughput, and FSSAI audit compliance.
2. **Packaging Technologist**: Direct access to barrier curves, laminate gauge calculations, ASTM test methods, and What-If simulation modeling.
3. **Researcher & Scientist**: Delivers detailed respiration kinetics, Arrhenius activation energies, lipid degradation isotherms, and polymer comparative matrices.
4. **Small Business / Farmer / FPO**: Highlights affordable local Indian converter alternatives, practical packaging formats, and cost-effective shelf-life extension.

---

## Contributing & License

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/barrier-extension`)
3. Commit your changes (`git commit -m 'Add bio-based barrier polymer'`)
4. Push to the branch (`git push origin feature/barrier-extension`)
5. Open a Pull Request

Distributed under the **MIT License**. See `LICENSE` for details.

---

<div align="center">
  <sub>Developed for Sustainable, High-Performance Food Packaging Intelligence.</sub>
</div>
