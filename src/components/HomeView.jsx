import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FOOD_COMMODITIES } from '../data/foodCommoditiesDb';
import { 
  ArrowRight, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2,
  Check,
  ShieldCheck, 
  Leaf, 
  Sliders, 
  FileText,
  Thermometer,
  Layers,
  Wind,
  Factory,
  FlaskConical,
  Microscope,
  Sprout,
  Clock,
  Shield,
  Cpu,
  FileSpreadsheet,
  Recycle,
  QrCode,
  Activity,
  Zap,
  AlertTriangle,
  BarChart3,
  TrendingDown,
  Award,
  ChevronDown,
  ArrowUpRight,
  X,
  Bot
} from 'lucide-react';

const MATERIAL_SPECS = [
  {
    id: 'spec-produce',
    title: 'Micro-Perforated Breathable Film',
    category: 'Fresh Harvest & Produce Wrap',
    badgeColor: '#65A30D',
    structure: 'BOPP Anti-Fog / Laser Micro-Perforated Polyethylene',
    thickness: '25 – 35 µm',
    otr: '1,200 – 4,500 cc/m²/day (Laser Perforated)',
    wvtr: '15 – 22 g/m²/day',
    compliance: 'FSSAI Schedule IV (Food Contact Migration Safe)',
    sustainability: '100% Mono-Polyolefin Recyclable (PWM Category II)',
    description: 'Specifically engineered for fresh vegetables, leafy greens, and climacteric fruits. Maintains an optimal micro-atmosphere of 3–5% O₂ and 5–8% CO₂ to inhibit anaerobic decay, control water vaporization, and eliminate condensation rot.',
    bestFor: ['Cherry Tomatoes', 'Alphonso Mangoes', 'Mushrooms', 'Broccoli & Leafy Greens'],
    benchmarkId: 'mango'
  },
  {
    id: 'spec-industrial',
    title: 'High-Barrier Mono-PE Laminate',
    category: 'Industrial Food & Spices',
    badgeColor: '#166534',
    structure: 'MDO-BOPE / EVOH Nanocoat / Recyclable PE Sealer',
    thickness: '65 – 85 µm',
    otr: '< 0.5 cc/m²/day',
    wvtr: '< 0.8 g/m²/day',
    compliance: 'FSSAI Schedule IV & BIS 10141 Direct Food Contact',
    sustainability: '100% Pure Polyethylene Recyclable Stream (Category II EPR)',
    description: 'Replaces multi-material PET/Alu-foil/PE pouches with an all-polyethylene ultra-barrier laminate. Engineered with supreme barrier resistance against atmospheric moisture uptake and lipid rancidity for shelf-stable dairy and spice powders.',
    bestFor: ['Whole Milk Powder', 'Turmeric & Masalas', 'Gourmet Roasted Coffee', 'Cashews & Dry Fruits'],
    benchmarkId: 'milk_powder'
  },
  {
    id: 'spec-compostable',
    title: 'Bio-Degradable PLA & Bio-Polymer Film',
    category: 'Compostable Solution',
    badgeColor: '#059669',
    structure: 'Bio-PLA / PBAT / Bio-Mineral Barrier Blend',
    thickness: '30 – 45 µm',
    otr: '15 – 40 cc/m²/day',
    wvtr: '12 – 25 g/m²/day',
    compliance: 'Central Pollution Control Board (CPCB) Verified & FSSAI Safe',
    sustainability: '100% Certified Industrially Compostable (IS/ISO 17088)',
    description: 'Plant-derived polymer blend formulated from corn starch and cassava bagasse. Naturally breaks down into nutrient-rich biomass within 90 days in industrial composting facilities without shedding persistent synthetic microplastics.',
    bestFor: ['Organic Granola & Snacks', 'Artisanal Bakery & Biscuits', 'Dehydrated Fruit Packs', 'Confectionery'],
    benchmarkId: 'chakali'
  }
];

export default function HomeView() {
  const { 
    setActiveView, 
    setFoodProfile, 
    savedAnalyses, 
    loadSavedAnalysis, 
    currentUser, 
    openAuth,
    resetFoodProfile
  } = useApp();

  const [selectedMaterialSpec, setSelectedMaterialSpec] = useState(null);

  return (
    <div className="home-view-wrapper">
      
      {/* ========================================================================= */}
      {/* HERO SECTION: FULL-BLEED FULLSCREEN PACKAGING BACKGROUND                   */}
      {/* ========================================================================= */}
      <section className="home-hero-fullscreen">
        <div className="home-hero-content-wrap">
          {/* LEFT COLUMN: BRAND, PUNCHLINE & CALL-TO-ACTIONS */}
          <div className="home-hero-left">
            
            <h1 className="home-hero-brand-heading">
              KAVACH
            </h1>

            <h2 className="home-hero-punchline">
              Every food needs a Kavach suited to its properties and journey.
            </h2>

            <p className="home-hero-description">
              Tell us what you're packaging. We translate food properties, respiration dynamics, storage conditions, and business priorities into an optimized, sustainable packaging solution.
            </p>

            {/* Primary Action Buttons: Start Manually & Upload Doc */}
            <div className="home-hero-actions-row">
              <button 
                type="button"
                className="home-btn-start-manually" 
                onClick={() => {
                  resetFoodProfile?.();
                  setActiveView('manual_input');
                }}
              >
                <Sparkles size={18} />
                <span>Start Manually</span>
                <ArrowRight size={16} />
              </button>

              <button 
                type="button"
                className="home-btn-upload-doc" 
                onClick={() => setActiveView('upload_input')}
              >
                <UploadCloud size={18} color="#0D3320" />
                <span>Upload Product Data</span>
              </button>
            </div>

            {/* Value Highlights Chips: Text-only Short Form */}
            <div className="home-hero-trust-bar">
              <div className="home-trust-item" title="Comprehensive life-cycle eco-impact and recyclability ranking">
                <span>Eco-Impact Ranking</span>
              </div>
              <span className="home-trust-separator">•</span>
              <div className="home-trust-item" title="Bridges the sourcing gap by identifying locally available materials, their specifications, and potential">
                <span>Local Material Intelligence</span>
              </div>
              <span className="home-trust-separator">•</span>
              <div className="home-trust-item" title="Interactive What-If barrier, shelf-life, cost, and temperature simulation">
                <span>What-If Simulator</span>
              </div>
              <span className="home-trust-separator">•</span>
              <div className="home-trust-item" title="AI Packaging Assistant for technical queries and standards guidance">
                <span>Packaging Assistant</span>
              </div>
            </div>

          </div>
        </div>

        {/* Scroll Cue at Bottom of Hero */}
        <div className="home-hero-scroll-cue-container">
          <a 
            href="#innovation-engine" 
            className="home-hero-scroll-cue"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('innovation-engine')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Explore Platform</span>
            <ChevronDown size={16} className="bounce-cue" />
          </a>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECOND SECTION: SCROLLED CONTENT (DISTINCT CRISP WHITE STUDIO ENVIRONMENT) */}
      {/* ========================================================================= */}
      <div id="innovation-engine" className="home-scrolled-section">
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '3.5rem 1.5rem 4rem 1.5rem' }}>
          
          {/* ========================================================================= */}
          {/* PROBLEM IN NUMBERS: THE PACKAGING CHALLENGE WE'RE SOLVING                  */}
          {/* ========================================================================= */}
          <section className="problem-numbers-section">
            
            {/* Header */}
            <div className="problem-numbers-header">
              <h2 className="problem-numbers-title">
                The Packaging Reality
              </h2>
              <div className="problem-numbers-badge">
                National Baseline
              </div>
            </div>

            {/* 3 Stat Columns Grid */}
            <div className="problem-numbers-grid">
              
              {/* Stat 1: 83% */}
              <div className="problem-stat-col">
                <div className="problem-scale-container">
                  <div className="problem-scale-ticks">
                    <span>0%</span>
                    <span className="problem-scale-pointer" style={{ left: '83%' }}>▼</span>
                    <span>100%</span>
                  </div>
                  <div className="problem-dual-capsule-bar">
                    <div 
                      className="problem-capsule-segment" 
                      style={{ 
                        width: '83%', 
                        background: 'linear-gradient(90deg, #F87171 0%, #FB923C 60%, #F59E0B 100%)' 
                      }} 
                    />
                    <div 
                      className="problem-capsule-segment" 
                      style={{ 
                        width: '17%', 
                        background: '#FBBF24' 
                      }} 
                    />
                  </div>
                </div>

                <div className="problem-stat-number">
                  83<span>%</span>
                </div>

                <p className="problem-stat-desc">
                  Indian food processors and MSMEs currently rely on trial-and-error guesswork for barrier specs, resulting in premature post-harvest spoilage and retail rejection.
                </p>
              </div>

              {/* Stat 2: 58% */}
              <div className="problem-stat-col">
                <div className="problem-scale-container">
                  <div className="problem-scale-ticks">
                    <span>0%</span>
                    <span className="problem-scale-pointer" style={{ left: '58%' }}>▼</span>
                    <span>100%</span>
                  </div>
                  <div className="problem-dual-capsule-bar">
                    <div 
                      className="problem-capsule-segment" 
                      style={{ 
                        width: '58%', 
                        background: 'linear-gradient(90deg, #EAB308 0%, #84CC16 100%)' 
                      }} 
                    />
                    <div 
                      className="problem-capsule-segment" 
                      style={{ 
                        width: '42%', 
                        background: 'linear-gradient(90deg, #2DD4BF 0%, #38BDF8 100%)' 
                      }} 
                    />
                  </div>
                </div>

                <div className="problem-stat-number">
                  58<span>%</span>
                </div>

                <p className="problem-stat-desc">
                  Flexible food pouches utilize non-recyclable multi-layer foils (PET/Alu/PE) that fail CPCB Plastic Waste circularity guidelines and attract heavy EPR tax penalties.
                </p>
              </div>

              {/* Stat 3: 47% */}
              <div className="problem-stat-col">
                <div className="problem-scale-container">
                  <div className="problem-scale-ticks">
                    <span>0%</span>
                    <span className="problem-scale-pointer" style={{ left: '47%' }}>▼</span>
                    <span>100%</span>
                  </div>
                  <div className="problem-dual-capsule-bar">
                    <div 
                      className="problem-capsule-segment" 
                      style={{ 
                        width: '47%', 
                        background: 'linear-gradient(90deg, #38BDF8 0%, #0284C7 100%)' 
                      }} 
                    />
                    <div 
                      className="problem-capsule-segment" 
                      style={{ 
                        width: '53%', 
                        background: 'linear-gradient(90deg, #34D399 0%, #84CC16 100%)' 
                      }} 
                    />
                  </div>
                </div>

                <div className="problem-stat-number">
                  47<span>%</span>
                </div>

                <p className="problem-stat-desc">
                  Average packaging material over-spend incurred by brands over-engineering barrier thicknesses due to a lack of deterministic kinetic shelf-life models.
                </p>
              </div>

            </div>
          </section>

          {/* ========================================================================= */}
          {/* SECTION 1: WE'VE ORCHESTRATED PACKAGING INTELLIGENCE (IMAGE 2 STYLE)       */}
          {/* ========================================================================= */}
          <section className="orchestrated-section">
            
            {/* Header Row */}
            <div className="orchestrated-header-row">
              <div>
                <h2 className="orchestrated-heading">
                  We’ve orchestrated <br />
                  <span className="text-teal-gradient">Packaging Intelligence.</span>
                </h2>
              </div>

              <div className="orchestrated-desc-col">
                <p className="orchestrated-desc-text">
                  KAVACH brings scientific precision, not guesswork — uniting food respiration kinetics, polymer barrier physics, and domestic converters into one adaptive system that formulates, verifies, and scales across your enterprise.
                </p>
                <button 
                  type="button"
                  className="orchestrated-explore-btn"
                  onClick={() => {
                    resetFoodProfile?.();
                    setActiveView('manual_input');
                  }}
                >
                  <span>Explore Intelligence</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            {/* 4-Card Deck */}
            <div className="orchestrated-grid">
              
              {/* Card 01 */}
              <div 
                className="orchestrated-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveView('shelf_life')}
              >
                <div className="orchestrated-card-number">01.</div>
                <div className="orchestrated-card-bottom">
                  <div className="orchestrated-card-icon-wrap">
                    <Activity size={19} color="#059669" />
                  </div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Biological Profiling
                  </div>
                  <h3 className="orchestrated-card-title">
                    Food Respiration Kinetics
                  </h3>
                  <p className="orchestrated-card-desc">
                    Dynamic modeling of O₂ consumption, CO₂ evolution, and moisture sorption isotherms across fluctuating logistics temperatures.
                  </p>
                </div>
              </div>

              {/* Card 02 (The Elevated Hero Card) */}
              <div 
                className="orchestrated-hero-card"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  resetFoodProfile?.();
                  setActiveView('manual_input');
                }}
              >
                {/* Fluid 3D Wave Vector Artwork (Image 2 style) */}
                <div style={{ width: '100%', background: '#F0FDFA', position: 'relative' }}>
                  <svg viewBox="0 0 400 160" width="100%" height="135" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
                    <defs>
                      <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#065F46" stopOpacity="0.85" />
                        <stop offset="50%" stopColor="#0D9488" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.85" />
                      </linearGradient>
                      <linearGradient id="waveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.75" />
                        <stop offset="100%" stopColor="#0284C7" stopOpacity="0.45" />
                      </linearGradient>
                      <linearGradient id="cardMeshBg" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F0FDF4" />
                        <stop offset="100%" stopColor="#F0FDFA" />
                      </linearGradient>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#cardMeshBg)" />
                    {/* Precision technical grid */}
                    <path d="M0 35 H400 M0 70 H400 M0 105 H400 M0 140 H400 M60 0 V160 M140 0 V160 M220 0 V160 M300 0 V160 M380 0 V160" stroke="#CCFBF1" strokeWidth="0.8" strokeDasharray="3 3" />
                    {/* Fluid 3D Ribbon Curves */}
                    <path d="M-20 85 C 80 25, 160 145, 260 65 C 320 15, 380 95, 420 55" stroke="url(#waveGrad1)" strokeWidth="4.5" strokeLinecap="round" />
                    <path d="M-20 95 C 70 40, 170 150, 270 75 C 330 30, 370 85, 420 70" stroke="url(#waveGrad2)" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M-20 105 C 60 55, 180 155, 280 85 C 340 45, 360 75, 420 85" stroke="#0D9488" strokeWidth="1.5" strokeOpacity="0.4" />
                    <path d="M-20 75 C 90 15, 150 135, 250 55 C 310 5, 390 105, 420 45" stroke="#34D399" strokeWidth="2" strokeOpacity="0.5" />
                  </svg>
                </div>
                <div className="orchestrated-hero-body">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: '#ECFDF5', border: '1px solid #A7F3D0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669' }}>
                        <Sparkles size={16} />
                      </div>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Engine Core
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 850, color: '#0F172A', margin: '0 0 0.65rem 0', lineHeight: 1.25 }}>
                      Autonomous Barrier Calibration
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                      Simulates exact OTR, WVTR, and headspace gas equilibrium to engineer recyclable mono-material and high-barrier structures with zero over-engineering.
                    </p>
                  </div>
                  <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.65rem 0.85rem', borderRadius: '10px', fontSize: '0.78rem', color: '#065F46', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <CheckCircle2 size={15} color="#059669" />
                    <span>Mono-PE & Multi-Layer Optimization</span>
                  </div>
                </div>
              </div>

              {/* Card 03 */}
              <div 
                className="orchestrated-card"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  const comm = FOOD_COMMODITIES[0];
                  const profile = {
                    analysisId: `FP-2026-${comm.id.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
                    commodityId: comm.id,
                    commodityName: comm.name,
                    category: comm.category,
                    productForm: comm.defaultForm,
                    isFreshProduce: comm.isFreshProduce,
                    moistureContent: comm.typicalMoisture,
                    waterActivity: comm.waterActivity,
                    fatContent: comm.fatContent,
                    pH: comm.pH,
                    respirationRate: comm.respirationData?.respirationRate_4C || null,
                    storageType: comm.defaultStorage.type,
                    temperatureC: comm.defaultStorage.temperatureC,
                    relativeHumidity: comm.defaultStorage.relativeHumidity,
                    targetShelfLifeDays: comm.defaultStorage.targetShelfLifeDays,
                    transportCondition: comm.defaultStorage.transportCondition,
                    costPriority: 'balanced',
                    sustainabilityPreference: 'recyclable_mono',
                    existingPackaging: comm.baselinePackaging,
                    packagingFormat: comm.isFreshProduce ? 'thermoformed_tray' : 'standup_pouch',
                    localMaterialPreference: true,
                    provenance: { commodityName: 'user-provided' }
                  };
                  setFoodProfile(profile);
                  setActiveView('review');
                }}
              >
                <div className="orchestrated-card-number">03.</div>
                <div className="orchestrated-card-bottom">
                  <div className="orchestrated-card-icon-wrap">
                    <Factory size={19} color="#0D9488" />
                  </div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0D9488', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Converter Network
                  </div>
                  <h3 className="orchestrated-card-title">
                    Domestic Supply Matching
                  </h3>
                  <p className="orchestrated-card-desc">
                    Direct routing to verified Indian polymer converters, certified BIS specifications, and live mill roll minimums.
                  </p>
                </div>
              </div>

              {/* Card 04 */}
              <div 
                className="orchestrated-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedMaterialSpec(MATERIAL_SPECS[0])}
              >
                <div className="orchestrated-card-number">04.</div>
                <div className="orchestrated-card-bottom">
                  <div className="orchestrated-card-icon-wrap">
                    <ShieldCheck size={19} color="#2563EB" />
                  </div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Regulatory Assurance
                  </div>
                  <h3 className="orchestrated-card-title">
                    CPCB & FSSAI Seal
                  </h3>
                  <p className="orchestrated-card-desc">
                    Automated compliance verification against Plastic Waste Management circularity and Schedule IV food contact standards.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* ========================================================================= */}
          {/* SECTION 2: GOOD PACKAGING FOR THE GREEN PLANET (IMAGE 1 STYLE)             */}
          {/* ========================================================================= */}
          <section className="good-packaging-section">
            
            {/* Header Row */}
            <div className="good-packaging-header-row">
              <div>
                <div className="good-packaging-eyebrow">Our Solutions</div>
                <h2 className="good-packaging-heading">
                  <span style={{ color: '#0F172A', display: 'block' }}>GOOD PACKAGING</span>
                  <span style={{ color: '#65A30D' }}>FOR THE GREEN PLANET</span>
                </h2>
              </div>

              <button 
                type="button" 
                className="good-packaging-readmore-link"
                onClick={() => setSelectedMaterialSpec(MATERIAL_SPECS[0])}
              >
                <span>READ MORE</span>
                <div className="good-packaging-link-icon">
                  <ArrowUpRight size={17} />
                </div>
              </button>
            </div>

            {/* 3-Card Showcase Grid */}
            <div className="good-packaging-grid">
              
              {/* Card 1: Featured Fresh Produce Film (Split Image Layout) */}
              <div className="good-packaging-card-featured">
                <div className="good-packaging-featured-content">
                  <div>
                    <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#65A30D', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
                      Fresh Harvest & Produce Wrap
                    </div>
                    <h3 className="good-packaging-card-title">
                      Micro-Perforated Breathable Film
                    </h3>
                    <p className="good-packaging-card-desc">
                      Ensure freshness by using food-safe polymers engineered for active respiration. Prevent water evaporation and condensation for vegetables, fruits, and mushrooms.
                    </p>
                  </div>
                  <button 
                    type="button"
                    className="good-packaging-btn-lime"
                    onClick={() => setSelectedMaterialSpec(MATERIAL_SPECS[0])}
                  >
                    <span>Read More</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
                <div className="good-packaging-featured-img-wrap">
                  <img 
                    src="/assets/packaging-tomatoes.jpg" 
                    alt="Micro-perforated breathable packaging for fresh produce" 
                    className="good-packaging-featured-img"
                  />
                </div>
              </div>

              {/* Card 2: Soft Lime/Sage Gradient Card (Industrial High-Barrier) */}
              <div 
                className="good-packaging-card-gradient"
                onClick={() => setSelectedMaterialSpec(MATERIAL_SPECS[1])}
              >
                <div className="good-packaging-watermark-1" />
                <div className="good-packaging-watermark-2" />
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#166534', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                    Industrial & Dry Foods
                  </div>
                  <h3 className="good-packaging-card-gradient-title">
                    Circular Mono-PE High Barrier
                  </h3>
                  <p className="good-packaging-card-gradient-desc">
                    High-barrier mono-material laminate engineered for dry foods, spices, and dairy powders. Fully recyclable under Category II circularity rules.
                  </p>
                </div>
                <div className="good-packaging-card-gradient-footer">
                  <span className="good-packaging-gradient-footer-text">Read More</span>
                  <div className="good-packaging-gradient-footer-btn">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </div>

              {/* Card 3: Soft Sage/Mint Gradient Card (Compostable Bio-Polymer) */}
              <div 
                className="good-packaging-card-gradient good-packaging-card-gradient-subtle"
                onClick={() => setSelectedMaterialSpec(MATERIAL_SPECS[2])}
              >
                <div className="good-packaging-watermark-1" />
                <div className="good-packaging-watermark-2" />
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#065F46', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                    Compostable Circularity
                  </div>
                  <h3 className="good-packaging-card-gradient-title">
                    Bio-Degradable Film for Organic Foods
                  </h3>
                  <p className="good-packaging-card-gradient-desc">
                    100% certified industrially compostable barrier film for organic bakery and snacks. Leaves zero microplastic residue with crystal-clear clarity.
                  </p>
                </div>
                <div className="good-packaging-card-gradient-footer">
                  <span className="good-packaging-gradient-footer-text">Read More</span>
                  <div className="good-packaging-gradient-footer-btn">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </div>

            </div>
          </section>

      {/* ========================================================================= */}
      {/* THIRD SECTION: PRELOADED BENCHMARK COMMODITIES                             */}
      {/* ========================================================================= */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Preloaded Benchmark Commodities
            </h2>
            <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
              Select a benchmark food profile to explore calibrated barrier targets and shelf-life predictions.
            </p>
          </div>
          <button 
            type="button" 
            className="btn-outline-emerald"
            onClick={() => setActiveView('manual_input')}
          >
            <span>Custom Food Analysis</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="commodities-grid">
          {FOOD_COMMODITIES.slice(0, 6).map(comm => (
            <div 
              key={comm.id} 
              className="commodity-card"
              onClick={() => {
                const profile = {
                  analysisId: `FP-2026-${comm.id.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
                  commodityId: comm.id,
                  commodityName: comm.name,
                  category: comm.category,
                  productForm: comm.defaultForm,
                  isFreshProduce: comm.isFreshProduce,
                  moistureContent: comm.typicalMoisture,
                  waterActivity: comm.waterActivity,
                  fatContent: comm.fatContent,
                  pH: comm.pH,
                  respirationRate: comm.respirationData?.respirationRate_4C || null,
                  storageType: comm.defaultStorage.type,
                  temperatureC: comm.defaultStorage.temperatureC,
                  relativeHumidity: comm.defaultStorage.relativeHumidity,
                  targetShelfLifeDays: comm.defaultStorage.targetShelfLifeDays,
                  transportCondition: comm.defaultStorage.transportCondition,
                  costPriority: 'balanced',
                  sustainabilityPreference: 'recyclable_mono',
                  existingPackaging: comm.baselinePackaging,
                  packagingFormat: comm.isFreshProduce ? 'thermoformed_tray' : 'standup_pouch',
                  localMaterialPreference: true,
                  provenance: {
                    commodityName: 'user-provided',
                    productForm: 'user-provided',
                    moistureContent: 'engine-estimated',
                    waterActivity: 'engine-estimated',
                    fatContent: 'engine-estimated',
                    pH: 'engine-estimated',
                    respirationRate: 'engine-estimated',
                    storageType: 'user-provided',
                    temperatureC: 'user-provided',
                    relativeHumidity: 'user-provided',
                    targetShelfLifeDays: 'user-provided',
                    transportCondition: 'user-provided',
                    costPriority: 'user-provided',
                    sustainabilityPreference: 'user-provided',
                    existingPackaging: 'user-provided',
                    packagingFormat: 'user-provided',
                    localMaterialPreference: 'user-provided'
                  }
                };
                setFoodProfile(profile);
                setActiveView('review');
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.65rem' }}>
                <span className="badge-emerald" style={{ fontSize: '0.72rem' }}>{comm.category}</span>
                <span style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 600 }}>{comm.defaultStorage.targetShelfLifeDays}d target</span>
              </div>
              
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                {comm.name}
              </h3>
              
              <p style={{ fontSize: '0.78rem', color: '#64748B', lineHeight: 1.4, margin: '0 0 0.85rem 0' }}>
                Baseline: {comm.baselinePackaging}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.35rem', background: '#F8FAFC', padding: '0.5rem', borderRadius: '8px', marginBottom: '0.75rem' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>Moisture</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A' }}>{comm.typicalMoisture}%</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>Water Act.</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A' }}>{comm.waterActivity} aw</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>Storage</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A' }}>{comm.defaultStorage.temperatureC}°C</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.35rem', color: '#059669', fontSize: '0.8rem', fontWeight: 700 }}>
                <span>Launch Analysis</span>
                <ArrowRight size={13} />
              </div>
            </div>
          ))}
        </div>
      </section>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* MATERIAL SPECIFICATION MODAL PREVIEW                                      */}
      {/* ========================================================================= */}
      {selectedMaterialSpec && (
        <div 
          className="spec-modal-backdrop"
          onClick={() => setSelectedMaterialSpec(null)}
        >
          <div 
            className="spec-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ padding: '1.75rem 2rem 1.25rem 2rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', background: '#F8FAFC' }}>
              <div>
                <span 
                  style={{ 
                    display: 'inline-block',
                    fontSize: '0.74rem', 
                    fontWeight: 800, 
                    color: selectedMaterialSpec.badgeColor, 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.06em', 
                    marginBottom: '0.35rem',
                    background: '#FFFFFF',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '9999px',
                    border: '1px solid #E2E8F0'
                  }}
                >
                  {selectedMaterialSpec.category}
                </span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 850, color: '#0F172A', margin: 0, lineHeight: 1.25 }}>
                  {selectedMaterialSpec.title}
                </h3>
              </div>
              <button 
                type="button"
                onClick={() => setSelectedMaterialSpec(null)}
                style={{ background: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748B', transition: 'all 0.15s ease' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.75rem 2rem', maxHeight: '70vh', overflowY: 'auto' }}>
              <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>
                {selectedMaterialSpec.description}
              </p>

              {/* Technical Specifications Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Polymer Structure
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F172A' }}>
                    {selectedMaterialSpec.structure}
                  </div>
                </div>

                <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Caliper / Gauge
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F172A' }}>
                    {selectedMaterialSpec.thickness}
                  </div>
                </div>

                <div style={{ background: '#ECFDF5', padding: '1rem', borderRadius: '12px', border: '1px solid #A7F3D0' }}>
                  <div style={{ fontSize: '0.72rem', color: '#047857', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Oxygen Transmission (OTR)
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#064E3B' }}>
                    {selectedMaterialSpec.otr}
                  </div>
                </div>

                <div style={{ background: '#ECFDF5', padding: '1rem', borderRadius: '12px', border: '1px solid #A7F3D0' }}>
                  <div style={{ fontSize: '0.72rem', color: '#047857', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Moisture Transmission (WVTR)
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#064E3B' }}>
                    {selectedMaterialSpec.wvtr}
                  </div>
                </div>
              </div>

              {/* Regulatory & Circularity Seals */}
              <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.84rem', color: '#065F46', background: '#F0FDF4', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #BBF7D0' }}>
                  <ShieldCheck size={18} color="#059669" />
                  <span><strong>Food Safety:</strong> {selectedMaterialSpec.compliance}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.84rem', color: '#0F766E', background: '#F0FDFA', padding: '0.65rem 0.85rem', borderRadius: '10px', border: '1px solid #99F6E4' }}>
                  <Recycle size={18} color="#0D9488" />
                  <span><strong>Circularity:</strong> {selectedMaterialSpec.sustainability}</span>
                </div>
              </div>

              {/* Recommended Commodities */}
              <div>
                <div style={{ fontSize: '0.74rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
                  Recommended Applications
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {selectedMaterialSpec.bestFor.map((item, idx) => (
                    <span 
                      key={idx}
                      style={{ fontSize: '0.8rem', background: '#F1F5F9', color: '#334155', padding: '0.3rem 0.7rem', borderRadius: '9999px', fontWeight: 600 }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div style={{ padding: '1.25rem 2rem', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', background: '#F8FAFC' }}>
              <button 
                type="button"
                onClick={() => setSelectedMaterialSpec(null)}
                className="btn-outline-emerald"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.88rem' }}
              >
                Close
              </button>
              <button 
                type="button"
                className="btn-primary-emerald"
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.88rem' }}
                onClick={() => {
                  const comm = FOOD_COMMODITIES.find(c => c.id === selectedMaterialSpec.benchmarkId) || FOOD_COMMODITIES[0];
                  const profile = {
                    analysisId: `FP-2026-${comm.id.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
                    commodityId: comm.id,
                    commodityName: comm.name,
                    category: comm.category,
                    productForm: comm.defaultForm,
                    isFreshProduce: comm.isFreshProduce,
                    moistureContent: comm.typicalMoisture,
                    waterActivity: comm.waterActivity,
                    fatContent: comm.fatContent,
                    pH: comm.pH,
                    respirationRate: comm.respirationData?.respirationRate_4C || null,
                    storageType: comm.defaultStorage.type,
                    temperatureC: comm.defaultStorage.temperatureC,
                    relativeHumidity: comm.defaultStorage.relativeHumidity,
                    targetShelfLifeDays: comm.defaultStorage.targetShelfLifeDays,
                    transportCondition: comm.defaultStorage.transportCondition,
                    costPriority: 'balanced',
                    sustainabilityPreference: 'recyclable_mono',
                    existingPackaging: comm.baselinePackaging,
                    packagingFormat: comm.isFreshProduce ? 'thermoformed_tray' : 'standup_pouch',
                    localMaterialPreference: true,
                    provenance: {
                      commodityName: 'user-provided',
                      productForm: 'user-provided',
                      moistureContent: 'engine-estimated',
                      waterActivity: 'engine-estimated',
                      fatContent: 'engine-estimated',
                      pH: 'engine-estimated',
                      respirationRate: 'engine-estimated',
                      storageType: 'user-provided',
                      temperatureC: 'user-provided',
                      relativeHumidity: 'user-provided',
                      targetShelfLifeDays: 'user-provided',
                      transportCondition: 'user-provided',
                      costPriority: 'user-provided',
                      sustainabilityPreference: 'user-provided',
                      existingPackaging: 'user-provided',
                      packagingFormat: 'user-provided',
                      localMaterialPreference: 'user-provided'
                    }
                  };
                  setFoodProfile(profile);
                  setSelectedMaterialSpec(null);
                  setActiveView('review');
                }}
              >
                <span>Launch Analysis with this Formulation</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
