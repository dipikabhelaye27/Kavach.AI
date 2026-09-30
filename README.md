# KAVACH — Intelligent Food Packaging Material Recommendation System
### Smart India Hackathon (SIH PS 326) • Ministry of Food Processing Industries (MoFPI)

> **"Every food needs a Kavach suited to its properties and journey."**

**KAVACH** is a food-tech intelligence platform designed to help food manufacturers, packaging technologists, researchers, farmers, and startups translate product properties, storage conditions, and business constraints into optimized, sustainable, and cost-effective protective packaging solutions.

---

## 🌟 Core Value & Design Principles

> **"Every food needs a Kavach suited to its properties and journey."**
> 
> *Principle: Ask the user what they know. Let the system determine what else it needs.*

Conventional systems force users to know technical packaging parameters (such as Oxygen Transmission Rate, Water Vapor Transmission Rate, or tensile yield strength) upfront. In contrast, **KAVACH**:
1. Captures only practical information known to the user (commodity, product form, storage temperature, relative humidity, target shelf life, transit conditions, cost and circularity preferences).
2. Uses deterministic food science models, Arrhenius kinetics, and a structured polymer database to compute **what the packaging needs to achieve** (OTR, WVTR, seal integrity, breathability, and MAP gas mixtures).
3. Evaluates real-world flexible, rigid, and bio-based packaging materials to find the primary balanced solution and 2–3 meaningful trade-off alternatives.

---

## 🚀 Key Platform Features

### 1. Dual Entry Pathways
* **Manual Input Mode**: Guided wizard asking only relevant questions based on product form (fresh produce, powders, snacks, liquids, or ready-to-eat meals).
* **Document Upload Mode (AI Extraction)**: Drag-and-drop or 1-click test with pre-configured laboratory certificates and product specification sheets (PDF, Excel, Word). Automatically extracts values, populates the structured **Food Profile**, and tags every field with its provenance:
  - `[User-Provided]`
  - `[Document-Derived]`
  - `[Engine-Estimated]`

### 2. Central Shared Architecture
* Every analysis is assigned a unique **Food Profile & Packaging Analysis ID** (e.g., `FP-2026-TOM-0842`).
* Data is entered once and synchronized across **Packaging Intelligence**, **What-If Simulation**, **Cost Optimization**, **Sustainability Analysis**, **Contextual Copilot**, **Shelf-Life Prediction**, **QR Traceability**, and **PDF Dossier Reports**.

### 3. Visual Processing Journey
* Animated stage-by-stage computation showing:
  1. Ingesting Food Profile
  2. Analyzing biological vulnerabilities & lipid oxidation
  3. Calculating respiration kinetics & gas exchange (for fresh produce)
  4. Determining physical packaging requirements (OTR, WVTR, seal integrity)
  5. Evaluating material knowledge base & compatibility
  6. Optimizing cost, circularity, and local Indian supply
  7. Generating primary recommendation & alternatives

### 4. Comprehensive Packaging Intelligence Results
* **Requirements Breakdown**: Plain-language explanations of why specific OTR, WVTR, seal strength, and MAP conditions are needed.
* **Recommended Packaging Solution**:
  - Material name and structure code (e.g., `BOPE 25µm / Ultra-Thin Barrier / MDO-PE 40µm`)
  - **Visual Laminate Cross-Section Diagram** with color-coded layers, gauges, and functional roles
  - Key technical properties (OTR, WVTR, sealability, recyclability code, carbon footprint, unit cost)
  - Clear **“Why this recommendation?”** section linking food vulnerability directly to material physics.
* **2–3 Meaningful Trade-Off Alternatives**:
  - Recyclability / Circularity-focused (Mono-material PE / Bio-films)
  - Lower material cost option (Economical downgauged structures)
  - Heavy-duty / Extended transit option
* **Fresh Produce Intelligence Layer**: Automatically activated for living fruits & vegetables. Computes Arrhenius $Q_{10}$ respiration rates at storage temperature, O2/CO2 flux, recommended gas mix (3-5% O2, 3-5% CO2), micro-perforation density, and anti-fog requirements.
* **Local Material Intelligence**: Benchmarks regional Indian converters (Reliance, IOCL, Cosmo Films, UFlex, Pakka), lead times, FSSAI 2018 packaging regulations, and Plastic Waste Management Rules 2022 (PWM) EPR credits.

### 5. Interactive What-If Packaging Simulator
* Directly integrated inside the Packaging Intelligence result.
* Live sliders for **Storage Temperature** (0°C to 40°C), **Target Shelf Life** (5 to 365 days), and **Film Gauge / Thickness Downgauging** (25µm to 120µm).
* Instant recalculation of suitability score, projected shelf-life delta, cost impact (+/- %), carbon impact (+/- %), and real-time failure warnings.

### 6. Contextual Packaging Copilot
* Context-aware AI assistant docked on the results page that knows the active commodity, storage temperature, and recommended material.
* Quick prompt pills and natural conversation regarding WVTR significance, downgauging consequences, biodegradable suitability, and MAP vs vacuum packaging.
* Standalone general Copilot view for broader learning on FSSAI standards, IS 9845 migration limits, and polymer barrier physics.

### 7. Dedicated Shelf-Life Prediction
* Kinetic prediction model answering: *“How long will the product remain acceptable in this packaging?”*
* Identifies the **Primary Limiting Degradation Factor** (e.g., moisture sorption, lipid oxidation, respiration senescence, microbial growth).
* Displays an interactive **Sensory Quality Degradation Timeline** from Day 0 peak freshness to the &lt;60% quality index sensory rejection threshold.
* Side-by-side comparison between unpackaged baseline, target shelf life, and engineered packaging.

### 8. Finalization & QR Traceability
* **Finalize This Packaging Solution** locks and archives the complete specification.
* Generates an interactive, scannable **QR-Based Traceability Record** containing commodity metadata, material structure, barrier ratings, storage instructions, and verification hash.
* Features a **Simulate Mobile Scan (Inspector View)** to preview what consumers or quality auditors see upon scanning the packaging tag.

### 9. Downloadable Packaging Intelligence Dossier
* Complete print-ready multi-page report containing Executive Summary, Food Profile, Packaging Requirements Matrix, Material Cross-Section Table, Cost & Circularity Metrics, and FSSAI Compliance Sign-Off.
* One-click browser print and PDF export with dedicated `@media print` layout.

### 10. Role-Based Adaptation (Personalization)
* Dynamically adapts depth and presentation across 4 roles:
  1. **Food Manufacturer** (Shelf-life extension, scale costs, throughput, compliance)
  2. **Packaging Technologist** (Barrier values, polymer multi-layers, ASTM standards, What-If simulation)
  3. **Researcher / Student** (Respiration kinetics, polymer comparative tables, degradation chemistry)
  4. **Small Business / Farmer / FPO** (Practical recommendations, local materials, cost-conscious alternatives)

---

## 🛠️ Technology Stack

* **Frontend**: React 18 with modern component architecture
* **Build Tool**: Vite 5 (Ultra-fast HMR and optimized production bundle)
* **Styling**: Vanilla CSS design system with custom CSS variables, warm white aesthetic (`#FAF9F5`), subtle emerald/teal sustainability accents (`#064E3B`, `#059669`, `#0D9488`), and print stylesheet
* **Icons**: Lucide React
* **QR Generation**: QRCode (Canvas rendering)
* **Execution**: Deterministic scientific food-packaging calculation engine (zero hallucinated parameters)

---

## 💻 Running the Platform Locally

The application dev server is already running:
```bash
npm run dev
# App is accessible at http://localhost:3000/
```

To build for production:
```bash
npm run build
```

---

## 🏛️ Government & Regulatory Alignment
* **Smart India Hackathon (SIH) Problem Statement 326**
* **FSSAI**: Food Safety and Standards (Packaging) Regulations 2018 (IS 9845 migration compliance)
* **BIS**: Bureau of Indian Standards virgin polymer and bio-packaging specifications
* **MoEFCC / CPCB**: Plastic Waste Management (PWM) Rules 2022 Extended Producer Responsibility (EPR) classification
