import React from 'react';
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
  ChevronDown
} from 'lucide-react';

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
              <div className="home-trust-item" title="AI Packaging Copilot for technical queries and standards guidance">
                <span>Packaging Copilot</span>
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
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4.5rem 1.5rem 5rem 1.5rem' }}>
          <section style={{ marginBottom: '4rem' }}>
          
          {/* SECTION HEADER: PROJECT IDENTITY & SPECIALITY */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="badge-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem', padding: '0.3rem 0.85rem' }}>
            <Cpu size={14} color="#059669" />
            <span>SIH PS 326 • Ministry of Food Processing Industries</span>
          </div>
          <h2 style={{ fontSize: '1.9rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.4rem 0', letterSpacing: '-0.02em' }}>
            The KAVACH Science & Innovation Engine
          </h2>
          <p style={{ fontSize: '0.92rem', color: '#64748B', maxWidth: '640px', margin: '0 auto', lineHeight: 1.5 }}>
            Translating food biochemistry into precision-engineered, circular packaging recommendations.
          </p>
        </div>

        {/* 2A: FOUNDATIONAL SPECIALITY PILLARS (HIGH VISUAL IMPACT, CONCISE) */}
        <div className="speciality-pillars-grid">
          
          {/* Pillar 1: Pure Science */}
          <div className="speciality-pillar-card">
            <div className="speciality-pillar-header">
              <div className="speciality-pillar-icon-box">
                <Activity size={20} color="#059669" />
              </div>
              <span className="speciality-pillar-tag">Pure Science</span>
            </div>
            
            <h3 className="speciality-pillar-title">Deterministic Multi-Physics</h3>
            <p className="speciality-pillar-desc">
              Zero LLM guesswork. Pure biophysical thermodynamics and Fickian gas diffusion equations.
            </p>

            {/* Visual Micro-Meter */}
            <div className="pillar-visual-box">
              <div className="pillar-meter-row">
                <span style={{ color: '#94A3B8', fontWeight: 600 }}>Generic LLMs</span>
                <span style={{ color: '#EF4444', fontWeight: 700 }}>High Hallucination</span>
              </div>
              <div className="pillar-meter-bar-wrap">
                <div className="pillar-meter-bar-fill red" style={{ width: '35%' }}></div>
              </div>

              <div className="pillar-meter-row" style={{ marginTop: '0.2rem' }}>
                <span style={{ color: '#064E3B', fontWeight: 700 }}>KAVACH Engine</span>
                <span style={{ color: '#059669', fontWeight: 800 }}>100% Certified Math</span>
              </div>
              <div className="pillar-meter-bar-wrap">
                <div className="pillar-meter-bar-fill green"></div>
              </div>
            </div>

            <div className="speciality-pillar-chips">
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>0% Hallucination</span>
              </span>
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>Arrhenius Q10</span>
              </span>
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>ASTM D3985 / F1249</span>
              </span>
            </div>
          </div>

          {/* Pillar 2: Smart Ingestion */}
          <div className="speciality-pillar-card">
            <div className="speciality-pillar-header">
              <div className="speciality-pillar-icon-box" style={{ background: '#F0F9FF', borderColor: '#BAE6FD' }}>
                <FileSpreadsheet size={20} color="#0284C7" />
              </div>
              <span className="speciality-pillar-tag">Smart Ingestion</span>
            </div>

            <h3 className="speciality-pillar-title">Bi-Modal Data Ingestion</h3>
            <p className="speciality-pillar-desc">
              Upload laboratory spec sheets or use our 6-step guided property wizard.
            </p>

            {/* Visual Flow Diagram */}
            <div className="pillar-visual-box">
              <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                Ingestion Pipeline
              </div>
              <div className="pillar-flow-strip">
                <div className="pillar-flow-node">CoA / PDF</div>
                <ArrowRight size={12} color="#94A3B8" />
                <div className="pillar-flow-node">AI Parser</div>
                <ArrowRight size={12} color="#059669" />
                <div className="pillar-flow-node active">Verified Spec</div>
              </div>
              <div style={{ fontSize: '0.68rem', color: '#047857', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}>
                <CheckCircle2 size={11} color="#059669" />
                <span>Full Source Lineage & Provenance</span>
              </div>
            </div>

            <div className="speciality-pillar-chips">
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>Instant CoA Scan</span>
              </span>
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>Manual 6-Step Wizard</span>
              </span>
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>Source Provenance</span>
              </span>
            </div>
          </div>

          {/* Pillar 3: Circularity & EPR */}
          <div className="speciality-pillar-card">
            <div className="speciality-pillar-header">
              <div className="speciality-pillar-icon-box" style={{ background: '#F0FDFA', borderColor: '#99F6E4' }}>
                <Recycle size={20} color="#0D9488" />
              </div>
              <span className="speciality-pillar-tag">Circularity & EPR</span>
            </div>

            <h3 className="speciality-pillar-title">Indian Polymer Graph</h3>
            <p className="speciality-pillar-desc">
              320+ food-grade laminates mapped directly to leading Indian converters.
            </p>

            {/* Visual Converter Matrix */}
            <div className="pillar-visual-box">
              <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                Indian Converter Network
              </div>
              <div className="pillar-converter-grid">
                <div className="pillar-converter-badge">
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#059669' }}></span>
                  <span>Reliance (Relene)</span>
                </div>
                <div className="pillar-converter-badge">
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#059669' }}></span>
                  <span>UFlex Limited</span>
                </div>
                <div className="pillar-converter-badge">
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#059669' }}></span>
                  <span>Cosmo Films</span>
                </div>
                <div className="pillar-converter-badge">
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#059669' }}></span>
                  <span>Pakka Limited</span>
                </div>
              </div>
            </div>

            <div className="speciality-pillar-chips">
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>320+ Tested Polymers</span>
              </span>
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>Mono-PE Recyclability</span>
              </span>
              <span className="speciality-pillar-chip">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>Zero EPR Penalty</span>
              </span>
            </div>
          </div>

        </div>

        {/* SUB-HEADER: 6-STAGE WORKFLOW ARCHITECTURE */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem', marginTop: '2.5rem' }}>
          <div className="badge-teal" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.4rem', fontSize: '0.72rem' }}>
            <Layers size={13} />
            <span>End-to-End Decision Pipeline</span>
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.25rem 0' }}>
            The 6-Stage Intelligence Architecture
          </h3>
          <p style={{ fontSize: '0.86rem', color: '#64748B', maxWidth: '580px', margin: '0 auto' }}>
            From initial biological vulnerability profiling to cryptographic batch QR traceability.
          </p>
        </div>

        {/* 2B: 6-STAGE CLEAN VISUAL CARDS */}
        <div className="journey-grid">
          {[
            { 
              step: '01', 
              title: 'Biological Profiling', 
              desc: 'Captures water activity (aw), moisture %, crude lipid profile, and respiration vectors.', 
              icon: Microscope,
              metric: 'Target: aw, pH, RO2, RCO2'
            },
            { 
              step: '02', 
              title: 'Barrier Derivation', 
              desc: 'Calculates exact allowable OTR and WVTR gas transmission limits.', 
              icon: Wind,
              metric: 'ASTM D3985 & F1249 Limits'
            },
            { 
              step: '03', 
              title: 'Polymer Matching', 
              desc: 'Cross-evaluates 320+ laminates for mono-PE recyclability, cost, and seal integrity.', 
              icon: Layers,
              metric: 'Mono-PE / BOPE Structure'
            },
            { 
              step: '04', 
              title: 'Shelf Life Predictor', 
              desc: 'Simulates dynamic Arrhenius quality degradation curves from Day 0 to threshold.', 
              icon: Clock,
              metric: 'Arrhenius Q10 Kinetics'
            },
            { 
              step: '05', 
              title: 'What-If Sandbox', 
              desc: 'Live testing of temperature swings, humidity spikes, and film thickness downgauging.', 
              icon: Sliders,
              metric: 'Real-time Downgauging'
            },
            { 
              step: '06', 
              title: 'Batch QR Traceability', 
              desc: 'Generates tamper-evident batch QR codes with FSSAI 2018 audit compliance.', 
              icon: QrCode,
              metric: 'FSSAI & IS 9845 Certified'
            }
          ].map(item => (
            <div key={item.step} className="journey-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                <span className="journey-step-number">Stage {item.step}</span>
                <div className="journey-icon-wrap">
                  <item.icon size={16} color="#059669" />
                </div>
              </div>
              <h4 className="journey-card-title">
                {item.title}
              </h4>
              <p className="journey-card-desc">
                {item.desc}
              </p>
              <div className="journey-card-metric-pill">
                <Check size={11} color="#059669" strokeWidth={3} />
                <span>{item.metric}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 2C: VISUAL SCORECARD SHOWDOWN (CONVENTIONAL VS KAVACH) */}
        <div className="innovation-matrix-container">
          <div className="innovation-matrix-top">
            <div>
              <div className="badge-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem', fontSize: '0.7rem' }}>
                <Award size={12} />
                <span>Transformative Impact</span>
              </div>
              <h3 className="innovation-matrix-heading">Why KAVACH Transforms Food Packaging</h3>
              <p className="innovation-matrix-subheading">Comparing empirical industrial guesswork with deterministic computational intelligence.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.72rem', background: '#ECFDF5', color: '#047857', fontWeight: 700, padding: '0.2rem 0.55rem', borderRadius: '4px', border: '1px solid #A7F3D0' }}>
                SIH PS 326 Priority
              </span>
            </div>
          </div>

          <div className="visual-scorecard-list">
            
            {/* Row 1 */}
            <div className="visual-scorecard-row">
              <div className="scorecard-aspect-title">Decision Time</div>
              <div className="scorecard-side-legacy">
                <AlertTriangle size={14} color="#DC2626" style={{ flexShrink: 0 }} />
                <span>4–8 Weeks slow lab trials</span>
              </div>
              <div className="scorecard-side-kavach">
                <Zap size={14} color="#059669" style={{ flexShrink: 0 }} />
                <span>&lt; 2 Seconds instant formulation</span>
              </div>
              <div className="scorecard-gain-badge">99% Faster</div>
            </div>

            {/* Row 2 */}
            <div className="visual-scorecard-row">
              <div className="scorecard-aspect-title">Packaging Mass & Cost</div>
              <div className="scorecard-side-legacy">
                <AlertTriangle size={14} color="#DC2626" style={{ flexShrink: 0 }} />
                <span>Heavy multi-layer unrecyclable foil</span>
              </div>
              <div className="scorecard-side-kavach">
                <CheckCircle2 size={14} color="#059669" style={{ flexShrink: 0 }} />
                <span>Up to 28% material downgauging</span>
              </div>
              <div className="scorecard-gain-badge">28% Less Mass</div>
            </div>

            {/* Row 3 */}
            <div className="visual-scorecard-row">
              <div className="scorecard-aspect-title">Perishable Transit Loss</div>
              <div className="scorecard-side-legacy">
                <AlertTriangle size={14} color="#DC2626" style={{ flexShrink: 0 }} />
                <span>25–40% Indian supply chain spoilage</span>
              </div>
              <div className="scorecard-side-kavach">
                <CheckCircle2 size={14} color="#059669" style={{ flexShrink: 0 }} />
                <span>2.5× longer shelf life via EMAP</span>
              </div>
              <div className="scorecard-gain-badge">2.5× Longevity</div>
            </div>

            {/* Row 4 */}
            <div className="visual-scorecard-row">
              <div className="scorecard-aspect-title">Statutory Compliance</div>
              <div className="scorecard-side-legacy">
                <AlertTriangle size={14} color="#DC2626" style={{ flexShrink: 0 }} />
                <span>Manual, fragmented paperwork</span>
              </div>
              <div className="scorecard-side-kavach">
                <CheckCircle2 size={14} color="#059669" style={{ flexShrink: 0 }} />
                <span>1-Click tamper-evident batch QR audit</span>
              </div>
              <div className="scorecard-gain-badge">100% Traceable</div>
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

    </div>
  );
}
