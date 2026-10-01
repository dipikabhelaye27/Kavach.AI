import React, { useState } from 'react';
import { useApp, ROLES } from '../context/AppContext';
import { 
  Sparkles, 
  ShieldCheck, 
  Leaf, 
  Layers, 
  Coins, 
  Recycle, 
  Hourglass, 
  QrCode, 
  Download, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Wind, 
  ChevronRight, 
  MapPin, 
  ArrowRight,
  TrendingDown,
  Info,
  PlusCircle,
  UploadCloud,
  PackageCheck,
  ChevronDown
} from 'lucide-react';
import WhatIfSimulator from './WhatIfSimulator';
import PackagingCopilot from './PackagingCopilot';

export default function PackagingIntelligenceView() {
  const { 
    activeRole, 
    foodProfile, 
    packagingResult, 
    runIntelligenceAnalysis,
    setActiveView,
    finalizeSolution,
    setIsReportModalOpen,
    savedAnalyses,
    loadSavedAnalysis,
    resetFoodProfile
  } = useApp();

  const roleMeta = ROLES[activeRole] || ROLES.food_manufacturer;

  // Show empty state if no analysis result exists — do NOT auto-run with defaults
  if (!packagingResult) {
    return (
      <div className="pi-empty-wrapper">
        {/* SCREEN 1: Single-screen viewport container with zero vertical overflow */}
        <div className="pi-empty-screen-hero">
          {/* Top Brand Block */}
          <div style={{ textAlign: 'center', width: '100%', maxWidth: '720px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '54px', height: '54px', background: '#ECFDF5', borderRadius: '50%', marginBottom: '0.75rem', border: '1.5px solid #A7F3D0', boxShadow: '0 4px 12px rgba(6, 78, 59, 0.08)' }}>
              <Sparkles size={26} color="#059669" />
            </div>
            <h1 style={{ fontSize: '2.45rem', color: '#064E3B', margin: '0 0 0.6rem 0', fontWeight: 850, letterSpacing: '-0.03em', lineHeight: 1.15 }}>
              Packaging Intelligence
            </h1>
            <p style={{ fontSize: '1.02rem', color: '#43554A', lineHeight: 1.6, maxWidth: '640px', margin: '0 auto 1.85rem auto' }}>
              No active analysis yet. Tell KAVACH what you're packaging and we'll determine the optimal material, barrier requirements, shelf-life projection, and sustainability impact.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
              <button className="pi-btn-start-hero" onClick={() => {
                resetFoodProfile();
                setActiveView('manual_input');
              }}>
                <PlusCircle size={20} />
                <span>Start New Analysis</span>
              </button>
              <button className="pi-btn-upload-hero" onClick={() => setActiveView('upload_input')}>
                <UploadCloud size={20} color="#059669" />
                <span>Upload Product Spec</span>
              </button>
            </div>
          </div>

          {/* How it works: Cardless Connected Process Flow */}
          <div style={{ width: '100%', maxWidth: '1240px', margin: '3.25rem 0 1rem 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0A2617', margin: 0, letterSpacing: '-0.02em' }}>
                How Packaging Intelligence Works
              </h2>
            </div>

            <div className="intelligence-connected-flow">
              {[
                { step: '1', title: 'Define Food Profile', desc: 'Enter or upload food properties — form, moisture, fat, pH, and respiration data.' },
                { step: '2', title: 'Derive Requirements', desc: 'Engine calculates OTR, WVTR, seal strength and MAP gas mix from food biology.' },
                { step: '3', title: 'Match Materials', desc: 'ASTM-graded packaging structures ranked by technical compatibility and cost.' },
                { step: '4', title: 'Finalize & Trace', desc: 'QR code + compliance dossier generated for your final specification.' },
              ].map((item, idx) => (
                <div key={item.step} className="connected-step-col">
                  <div className="connected-step-header">
                    <div className="connected-step-badge">
                      <span className="step-number-tag">STEP 0{item.step}</span>
                    </div>
                    {idx < 3 && <div className="connected-step-line-segment" />}
                  </div>

                  <div className="connected-step-body">
                    <h3 className="connected-step-title">{item.title}</h3>
                    <p className="connected-step-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* If saved analyses exist, subtle cue to scroll */}
          {savedAnalyses && savedAnalyses.length > 0 && (
            <div style={{ marginTop: 'auto', paddingTop: '0.75rem', textAlign: 'center' }}>
              <a 
                href="#saved-analyses-section" 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '0.35rem', 
                  fontSize: '0.78rem', 
                  fontWeight: 600, 
                  color: '#059669', 
                  textDecoration: 'none',
                  cursor: 'pointer' 
                }}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('saved-analyses-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Or view saved analyses</span>
                <ChevronDown size={14} className="bounce-cue" />
              </a>
            </div>
          )}
        </div>

        {/* SCREEN 2 / SCROLLED CONTENT: Load previous analysis, cleanly visible on scroll */}
        {savedAnalyses && savedAnalyses.length > 0 && (
          <div id="saved-analyses-section" style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem 6rem 1.5rem', borderTop: '1px solid #E2D9CC', scrollMarginTop: '80px' }}>
            <div className="card" style={{ background: 'var(--bg-surface)' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#064E3B', marginBottom: '0.4rem' }}>Or load a previous analysis</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>Pick up where you left off with a saved packaging specification.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {savedAnalyses.slice(0, 4).map((item) => (
                  <div key={item.id} onClick={() => loadSavedAnalysis(item)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem 1rem', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', cursor: 'pointer', background: 'var(--bg-subtle)' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-main)', marginBottom: '0.15rem' }}>{item.commodityName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.date} • {item.materialName?.slice(0, 40)}...</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span className="badge-emerald" style={{ fontSize: '0.7rem' }}>{item.shelfLife}</span>
                      <ArrowRight size={14} color="#047857" />
                    </div>
                  </div>
                ))}
              </div>
              {savedAnalyses.length > 4 && (
                <button className="btn-outline-emerald" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }} onClick={() => setActiveView('my_analyses')}>
                  View All {savedAnalyses.length} Analyses
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  const { requirements, primaryRecommendation, alternatives } = packagingResult;
  const isFresh = requirements.isFresh;

  // Role-based visibility flags
  const showTechnicalDeep = activeRole === 'packaging_pro' || activeRole === 'researcher';
  const showSimplifiedView = activeRole === 'farmer_smallbiz';
  const showCostFocus = activeRole === 'food_manufacturer' || activeRole === 'farmer_smallbiz';

  const [activeAlternativeId, setActiveAlternativeId] = useState(null);

  // Switch primary solution with an alternative
  const handleSelectAlternativeAsPrimary = (alt) => {
    const updatedAlternatives = alternatives.filter(a => a.material.id !== alt.material.id);
    updatedAlternatives.push(primaryRecommendation);

    const updatedResult = {
      ...packagingResult,
      primaryRecommendation: {
        ...alt,
        roleTag: 'User Selected Solution',
        whyRecommended: `Selected by user as optimal solution balancing ${alt.tagline || 'circularity and economics'}.`
      },
      alternatives: updatedAlternatives
    };

    // Update in context
    runIntelligenceAnalysis({
      ...foodProfile,
      sustainabilityPreference: alt.material.recyclabilityCode.includes('RIC 4') ? 'recyclable_mono' : foodProfile.sustainabilityPreference
    });
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      
      {/* Top Header: Analysis ID & Role Context */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
            <span className="badge-emerald">Packaging Intelligence Dossier</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#047857', fontWeight: 700 }}>
              ID: {foodProfile.analysisId}
            </span>
          </div>
          <h1 style={{ fontSize: '2.4rem', color: '#064E3B', marginBottom: '0.3rem' }}>
            {foodProfile.commodityName}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            {foodProfile.productForm?.replace(/_/g, ' ')} • {foodProfile.storageType} ({foodProfile.temperatureC}°C, {foodProfile.relativeHumidity}% RH) • Target: <strong>{foodProfile.targetShelfLifeDays} Days</strong>
          </p>
        </div>

        {/* Action Header Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button 
            className="btn-secondary" 
            onClick={() => setActiveView('shelf_life')}
          >
            <Hourglass size={16} color="#047857" />
            <span>Predict Shelf Life</span>
          </button>

          <button 
            className="btn-secondary" 
            onClick={() => setIsReportModalOpen(true)}
          >
            <FileText size={16} />
            <span>View Dossier Report</span>
          </button>

          <button 
            className="btn-primary" 
            onClick={() => finalizeSolution()}
            style={{ background: '#059669' }}
          >
            <QrCode size={16} />
            <span>Finalize & Generate QR</span>
          </button>
        </div>
      </div>

      {/* Role-Specific Perspective Bar */}
      <div className="card-subtle" style={{ background: 'var(--bg-accent-soft)', border: '1px solid #A7F3D0', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="role-pill-tag">{roleMeta.title}</span>
          <span style={{ fontSize: '0.85rem', color: '#064E3B', fontWeight: 600 }}>
            {activeRole === 'packaging_pro' && 'Displaying deep polymer layer kinetics, ASTM barrier metrics, and What-If simulation.'}
            {activeRole === 'food_manufacturer' && 'Emphasizing shelf-life extension, scale costs, packaging line throughput, and FSSAI compliance.'}
            {activeRole === 'researcher' && 'Highlighting Arrhenius Q10 respiration curves, permeation physics, and degradation factors.'}
            {activeRole === 'farmer_smallbiz' && 'Presenting practical packaging recommendations, local Indian material options, and plain explanations.'}
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Shared Profile Sync Active
        </span>
      </div>

      {/* SECTION 1: What this packaging needs to achieve */}
      <section style={{ marginBottom: '2.5rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.4rem', color: '#064E3B', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={22} color="#059669" />
            <span>What this packaging needs to achieve</span>
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Physical requirements determined by commodity biological vulnerabilities, storage temperature, and transport stress:
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          
          {/* Oxygen Barrier Requirement */}
          <div className="card-subtle" style={{ borderLeft: '3px solid #059669' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Oxygen Barrier (OTR)
              </span>
              <span className="badge-emerald" style={{ fontSize: '0.7rem' }}>
                {requirements.otrRequirement.importance}
              </span>
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#064E3B', marginBottom: '0.35rem' }}>
              {requirements.otrRequirement.target} <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>cc/m²·day·atm</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              {requirements.otrRequirement.reason}
            </p>
          </div>

          {/* Moisture Barrier Requirement */}
          <div className="card-subtle" style={{ borderLeft: '3px solid #0D9488' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Moisture Barrier (WVTR)
              </span>
              <span className="badge-teal" style={{ fontSize: '0.7rem' }}>
                {requirements.wvtrRequirement.importance}
              </span>
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0D9488', marginBottom: '0.35rem' }}>
              {requirements.wvtrRequirement.target} <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>g/m²·day</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              {requirements.wvtrRequirement.reason}
            </p>
          </div>

          {/* Sealability & Mechanical Protection */}
          <div className="card-subtle" style={{ borderLeft: '3px solid #D97706' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Seal & Mechanical Integrity
              </span>
              <span className="badge-gray" style={{ fontSize: '0.7rem' }}>
                {requirements.mechanicalReq.punctureResistance}
              </span>
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
              {requirements.sealReq.strength}
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              {requirements.sealReq.reason}
            </p>
          </div>

          {/* MAP & Atmosphere Management */}
          <div className="card-subtle" style={{ borderLeft: '3px solid #2563EB' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Atmosphere & MAP
              </span>
              <span className="badge-gray" style={{ fontSize: '0.7rem' }}>
                {requirements.mapReq.recommended ? 'Recommended' : 'Standard'}
              </span>
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#1E40AF', marginBottom: '0.35rem' }}>
              {requirements.mapReq.gasMix}
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              {requirements.mapReq.primaryBenefit}
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 2: PRIMARY RECOMMENDED PACKAGING SOLUTION */}
      <section style={{ marginBottom: '3rem' }}>
        <div className="card" style={{ border: '2px solid #059669', boxShadow: 'var(--shadow-hover)' }}>
          
          {/* Solution Banner */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }} className="badge-emerald">
                <Sparkles size={14} />
                <span>Primary Recommended Packaging Solution</span>
              </div>
              <h2 style={{ fontSize: '1.8rem', color: '#064E3B', marginBottom: '0.2rem' }}>
                {primaryRecommendation.material.name}
              </h2>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: '#047857', fontWeight: 600 }}>
                Structure Code: {primaryRecommendation.material.structureCode}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Algorithm Match Score</div>
              <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#059669', lineHeight: 1.1 }}>
                {primaryRecommendation.suitabilityScore}<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/100</span>
              </div>
              <span className="badge-emerald" style={{ fontSize: '0.72rem' }}>
                High Technical Compatibility
              </span>
            </div>
          </div>

          {/* Visual Multi-Layer Cross-Section Illustration */}
          <div style={{ margin: '1.25rem 0' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Laminate Cross-Section Architecture ({primaryRecommendation.material.totalThickness} µm total):
            </span>

            <div className="material-cross-section">
              {primaryRecommendation.material.layers.map((layer, lIdx) => {
                // Color bands depending on layer type
                const layerColors = [
                  { bg: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF' },
                  { bg: '#F0FDF4', border: '#BBF7D0', text: '#166534' },
                  { bg: '#FFFBEB', border: '#FDE68A', text: '#92400E' },
                  { bg: '#F5F3FF', border: '#DDD6FE', text: '#5B21B6' }
                ];
                const c = layerColors[lIdx % layerColors.length];

                return (
                  <div 
                    key={lIdx}
                    className="layer-bar"
                    style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontWeight: 800, fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                        Layer {lIdx + 1}
                      </span>
                      <strong style={{ fontSize: '0.88rem' }}>{layer.name}</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ fontSize: '0.78rem', opacity: 0.9 }}>{layer.role}</span>
                      <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                        {layer.thickness}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Specifications Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Oxygen Barrier (OTR)</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                {primaryRecommendation.material.otr} <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>cc/m²·day</span>
              </div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Moisture Barrier (WVTR)</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                {primaryRecommendation.material.wvtr} <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>g/m²·day</span>
              </div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Estimated Cost</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#047857' }}>
                ₹{primaryRecommendation.material.estimatedCostPerUnitInr} <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>/ pack</span>
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>₹{primaryRecommendation.material.estimatedCostPerKgInr}/kg converter base</div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Circularity Stream</div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                {primaryRecommendation.material.recyclabilityCode}
              </div>
              <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: 600 }}>{primaryRecommendation.material.recyclabilityCategory}</div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Carbon Footprint</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                {primaryRecommendation.material.carbonFootprintKgCO2ePerKg} <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>kg CO2e/kg</span>
              </div>
            </div>
          </div>

          {/* "Why this recommendation?" Section */}
          <div style={{ background: 'var(--bg-accent-soft)', border: '1px solid #A7F3D0', padding: '1.25rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', color: '#064E3B', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Info size={18} color="#059669" />
              <span>Why this recommendation?</span>
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              {primaryRecommendation.whyRecommended}
            </p>
          </div>

          {/* Key Advantages & Technical Trade-offs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            <div style={{ background: '#F0FDF4', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #BBF7D0' }}>
              <div style={{ fontWeight: 700, color: '#166534', fontSize: '0.88rem', marginBottom: '0.3rem' }}>
                Key Technical Advantages
              </div>
              <p style={{ fontSize: '0.8rem', color: '#15803D', lineHeight: 1.45 }}>
                {primaryRecommendation.material.tradeoffs.advantages}
              </p>
            </div>

            <div style={{ background: '#FFFBEB', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #FDE68A' }}>
              <div style={{ fontWeight: 700, color: '#92400E', fontSize: '0.88rem', marginBottom: '0.3rem' }}>
                Known Engineering Boundaries & Trade-offs
              </div>
              <p style={{ fontSize: '0.8rem', color: '#B45309', lineHeight: 1.45 }}>
                {primaryRecommendation.material.tradeoffs.limitations}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: 2-3 MEANINGFUL ALTERNATIVES WITH TRADE-OFFS */}
      {alternatives && alternatives.length > 0 && (
        <section style={{ marginBottom: '3rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.4rem', color: '#064E3B' }}>
              Meaningful Alternatives & Trade-Offs
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              No single material is universal. Explore viable alternative formulations optimized for circularity, cost, or heavy-duty transit:
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            {alternatives.map((alt, idx) => (
              <div 
                key={idx}
                className="card"
                style={{ 
                  border: '1px solid var(--border-medium)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'var(--bg-surface)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className="badge-emerald" style={{ fontSize: '0.72rem' }}>
                      {alt.roleTag}
                    </span>
                    <span style={{ fontWeight: 800, color: '#047857', fontSize: '1.1rem' }}>
                      {alt.suitabilityScore}/100
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                    {alt.material.name}
                  </h3>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    {alt.material.structureCode}
                  </div>

                  <div style={{ background: 'var(--bg-muted)', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', marginBottom: '0.85rem' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#064E3B' }}>
                      Trade-Off Comparison:
                    </span>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      {alt.keyComparison}
                    </p>
                  </div>

                  {/* Property pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem', fontSize: '0.75rem' }}>
                    <span className="badge-gray">OTR: {alt.material.otr} cc</span>
                    <span className="badge-gray">WVTR: {alt.material.wvtr} g</span>
                    <span className="badge-gray">₹{alt.material.estimatedCostPerUnitInr} / unit</span>
                    <span className="badge-gray">{alt.material.recyclabilityCode}</span>
                  </div>
                </div>

                <button 
                  className="btn-outline-emerald"
                  onClick={() => handleSelectAlternativeAsPrimary(alt)}
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem' }}
                >
                  <span>Select this Formulation as Primary</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: FRESH PRODUCE INTELLIGENCE LAYER (Conditional for Fresh Produce) */}
      {isFresh && requirements.respirationReq && (
        <section style={{ marginBottom: '3rem' }}>
          <div className="card" style={{ border: '2px solid #10B981', background: 'var(--bg-surface)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{ background: '#ECFDF5', padding: '0.5rem', borderRadius: 'var(--radius-md)', color: '#047857' }}>
                <Wind size={22} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.35rem', color: '#064E3B' }}>
                  Fresh Produce Intelligence Layer (Active Respiration)
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Living produce respiration kinetics, equilibrium gas exchange, and micro-perforation calculations
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Respiration at {foodProfile.temperatureC}°C</span>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#064E3B' }}>
                  {requirements.respirationReq.respirationRateAtStorage} <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>mg CO2/kg·h</span>
                </div>
                <span className="badge-emerald" style={{ fontSize: '0.7rem', marginTop: '0.3rem' }}>
                  {requirements.respirationReq.riskLevel}
                </span>
              </div>

              <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target EMAP Equilibrium Gas</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                  O2: {requirements.respirationReq.recommendedAtmosphere.o2}
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  CO2: {requirements.respirationReq.recommendedAtmosphere.co2}
                </div>
              </div>

              <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Breathability Mechanism</span>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#064E3B', marginTop: '0.2rem' }}>
                  {requirements.respirationReq.microPerforationNeed}
                </div>
              </div>

              <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Condensation Control</span>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0D9488', marginTop: '0.2rem' }}>
                  {requirements.respirationReq.antiFogNeed}
                </div>
              </div>
            </div>

            <div style={{ background: '#F0FDFA', border: '1px solid #99F6E4', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.82rem', color: '#0F766E' }}>
              <strong>Scientific Note on Fresh Produce Permeability:</strong> Fresh produce continues living aerobic metabolism after harvest. Zero-barrier multi-layer films cause fatal oxygen starvation below 2% O2, inducing anaerobic ethanol production, cell lysis, and foul odors. The calculated micro-perforation density sustains safe aerobic homeostasis.
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5: LOCAL MATERIAL INTELLIGENCE (Indian Supply Chain) */}
      <section style={{ marginBottom: '3rem' }}>
        <div className="card" style={{ background: 'var(--bg-surface)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <div style={{ background: '#FFFBEB', padding: '0.5rem', borderRadius: 'var(--radius-md)', color: '#D97706' }}>
              <MapPin size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.35rem', color: '#064E3B' }}>
                Local Material Intelligence & Domestic Supply Ecosystem
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Indian flexible converting feasibility, resin supply lead times, and regulatory compliance
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#064E3B', marginBottom: '0.3rem' }}>
                Converter Ecosystem Feasibility
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {primaryRecommendation.material.localConverterAvailability}
              </p>
              <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Domestic resin sources: Reliance Polymers, IOCL, GAIL, Cosmo Films, UFlex.
              </div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#064E3B', marginBottom: '0.3rem' }}>
                FSSAI & BIS Standards Compliance
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                Formulation meets <strong>FSSAI Food Safety and Standards (Packaging) Regulations 2018</strong> and overall migration test standards (IS 9845).
              </p>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#064E3B', marginBottom: '0.3rem' }}>
                EPR & PWM Rules 2022 Circularity
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                Mono-material PE (RIC 4) and PP (RIC 5) structures qualify for Category I & II recyclability credits, minimizing EPR plastic tax liability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: INTERACTIVE WHAT-IF PACKAGING SIMULATOR — Advanced Roles Only */}
      {showTechnicalDeep && (
        <section style={{ marginBottom: '3rem' }}>
          <WhatIfSimulator />
        </section>
      )}

      {/* SECTION 6b: FARMER / SMALL BIZ SIMPLIFIED SUMMARY PANEL */}
      {showSimplifiedView && (
        <section style={{ marginBottom: '3rem' }}>
          <div className="card" style={{ border: '2px solid #10B981', background: '#F0FDF4' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{ background: '#ECFDF5', padding: '0.5rem', borderRadius: 'var(--radius-md)', color: '#047857' }}>
                <CheckCircle2 size={22} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.25rem', color: '#064E3B' }}>Your Packaging Recommendation — Plain Summary</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Simple, actionable guidance written for small producers and farm-gate businesses</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #A7F3D0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: '#064E3B', marginBottom: '0.5rem' }}>
                  <CheckCircle2 size={16} color="#059669" />
                  <span>What to Buy</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {primaryRecommendation.material.name} — available at Indian packaging converters (Cosmo Films, UFlex, Uflex dealers).
                </p>
              </div>
              <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #A7F3D0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: '#064E3B', marginBottom: '0.5rem' }}>
                  <Coins size={16} color="#059669" />
                  <span>Estimated Cost</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  About ₹{primaryRecommendation.material.estimatedCostPerUnitInr} per package. Suitable for small batch and FPO-scale procurement.
                </p>
              </div>
              <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #A7F3D0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: '#064E3B', marginBottom: '0.5rem' }}>
                  <PackageCheck size={16} color="#059669" />
                  <span>How to Store</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Keep at {foodProfile.temperatureC}°C, {foodProfile.relativeHumidity}% humidity. Expected shelf life: {foodProfile.targetShelfLifeDays} days.
                </p>
              </div>
              <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #A7F3D0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: '#064E3B', marginBottom: '0.5rem' }}>
                  <Recycle size={16} color="#059669" />
                  <span>Is it Eco-Friendly?</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {primaryRecommendation.material.recyclabilityCategory} — {primaryRecommendation.material.recyclabilityCode}
                </p>
              </div>
            </div>

            <div style={{ marginTop: '1.25rem', padding: '0.85rem 1rem', background: '#ECFDF5', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', color: '#065F46', lineHeight: 1.55 }}>
              <strong>Next step:</strong> {primaryRecommendation.whyRecommended}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 7: CONTEXTUAL PACKAGING COPILOT */}
      <section style={{ marginBottom: '3rem' }}>
        <PackagingCopilot />
      </section>

      {/* Final Action Bar */}
      <div className="card" style={{ background: '#064E3B', color: '#FFFFFF', padding: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.2rem' }}>
            Finalize this packaging specification?
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#A7F3D0' }}>
            Generates a tamper-evident QR traceability record, updates your dashboard archive, and prepares the official compliance dossier.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className="btn-secondary" 
            onClick={() => setActiveView('shelf_life')}
            style={{ padding: '0.7rem 1.25rem', background: '#FFFFFF', color: '#064E3B' }}
          >
            <Hourglass size={16} />
            <span>Dedicated Shelf Life Prediction</span>
          </button>

          <button 
            className="btn-primary" 
            onClick={() => finalizeSolution()}
            style={{ padding: '0.7rem 1.6rem', background: '#10B981', color: '#064E3B', fontWeight: 800 }}
          >
            <QrCode size={18} />
            <span>Finalize & Generate QR Traceability</span>
          </button>
        </div>
      </div>

    </div>
  );
}
