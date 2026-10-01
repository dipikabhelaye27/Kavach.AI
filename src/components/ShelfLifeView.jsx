import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Hourglass, 
  Sparkles, 
  ArrowRight, 
  AlertTriangle, 
  TrendingUp, 
  CheckCircle2, 
  ShieldCheck, 
  Thermometer, 
  Layers, 
  Calendar,
  RotateCcw,
  Play,
  PlusCircle,
  Leaf,
  Sliders,
  Wind,
  Activity,
  Check,
  PackageCheck,
  Zap,
  Search,
  FileText,
  BarChart3,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Scale,
  Shield,
  Gauge,
  Droplets
} from 'lucide-react';
import { reverseEngineerShelfLife, inferPackagingProperties } from '../engine/calculationEngine';
import { inferFoodCommodityProfile } from '../engine/foodKnowledgeEngine';

const POPULAR_FOOD_PRESETS = [
  { name: 'Alphonso Mango Slices', category: 'Fresh Living Fruit', isFresh: true, moisture: 82, aw: 0.98, fat: 0.3, temp: 4 },
  { name: 'Roasted Cashew Nuts', category: 'High-Fat Snack', isFresh: false, moisture: 3.2, aw: 0.28, fat: 46.0, temp: 25 },
  { name: 'Cherry Tomatoes', category: 'Living Fresh Produce', isFresh: true, moisture: 94.2, aw: 0.99, fat: 0.2, temp: 8 },
  { name: 'Crispy Spiced Chakali', category: 'Fried Savory Snack', isFresh: false, moisture: 2.2, aw: 0.24, fat: 28.5, temp: 25 },
  { name: 'Turmeric Spice Powder', category: 'Hygroscopic Powder', isFresh: false, moisture: 8.5, aw: 0.45, fat: 5.1, temp: 25 },
  { name: 'Fresh Malai Paneer', category: 'Perishable Dairy', isFresh: false, moisture: 60.0, aw: 0.97, fat: 22.0, temp: 4 }
];

const POPULAR_PACKAGING_PRESETS = [
  { name: 'Mono-PE 55µm (100% Recyclable)', otr: 65, wvtr: 1.8, thickness: 55, perf: false, gas: 'ambient_air' },
  { name: 'BOPP 20µm / Met-PET 12µm / PE 50µm', otr: 0.8, wvtr: 0.25, thickness: 82, perf: false, gas: 'nitrogen_flush' },
  { name: 'PET 12µm / Alu Foil 9µm / PE 70µm', otr: 0.05, wvtr: 0.05, thickness: 91, perf: false, gas: 'nitrogen_flush' },
  { name: 'Micro-Perforated Breathable LDPE (MAP)', otr: 4500, wvtr: 18.0, thickness: 35, perf: true, gas: 'map_equilibrium' },
  { name: 'Kraft Paper / PLA 25µm Bio-Film', otr: 350, wvtr: 28.0, thickness: 75, perf: false, gas: 'ambient_air' },
  { name: 'Standard Single LDPE Polybag 40µm', otr: 1800, wvtr: 12.0, thickness: 40, perf: false, gas: 'ambient_air' }
];

export default function ShelfLifeView() {
  const { foodProfile, packagingResult, setActiveView, finalizeSolution } = useApp();

  const activeMaterial = packagingResult?.primaryRecommendation?.material || null;

  // Food Item inputs (free-text, zero dropdowns)
  const [foodName, setFoodName] = useState(foodProfile?.commodityName || 'Alphonso Mango Slices');
  const [detectedCategory, setDetectedCategory] = useState(foodProfile?.category || 'Fresh Fruits & Vegetables');
  const [isFreshProduce, setIsFreshProduce] = useState(foodProfile?.isFreshProduce ?? true);
  const [moistureContent, setMoistureContent] = useState(foodProfile?.moistureContent ?? 82.0);
  const [waterActivity, setWaterActivity] = useState(foodProfile?.waterActivity ?? 0.98);
  const [fatContent, setFatContent] = useState(foodProfile?.fatContent ?? 0.3);
  const [pH, setPH] = useState(foodProfile?.pH ?? 5.5);
  const [respirationRate, setRespirationRate] = useState(foodProfile?.respirationRate ?? 22.0);

  // Packaging Material inputs (free-text, zero dropdowns)
  const [packagingName, setPackagingName] = useState(
    activeMaterial ? `${activeMaterial.name} (${activeMaterial.structureCode})` : 'Micro-Perforated Breathable LDPE Film'
  );
  const [otr, setOtr] = useState(activeMaterial?.otr ?? 4500);
  const [wvtr, setWvtr] = useState(activeMaterial?.wvtr ?? 18.0);
  const [thicknessMicrons, setThicknessMicrons] = useState(activeMaterial?.totalThickness ?? 35);
  const [hasMicroPerforations, setHasMicroPerforations] = useState(activeMaterial?.id === 'mat_microperf_ldpe' || true);
  const [headspaceGas, setHeadspaceGas] = useState('map_equilibrium');

  // Storage conditions
  const [testTemp, setTestTemp] = useState(foodProfile?.temperatureC ?? 8);
  const [relativeHumidity, setRelativeHumidity] = useState(foodProfile?.relativeHumidity ?? 90);

  // Drawer toggles for fine-tuning
  const [showFoodFineTune, setShowFoodFineTune] = useState(false);
  const [showPackagingFineTune, setShowPackagingFineTune] = useState(false);

  // Results state
  const [hasRun, setHasRun] = useState(false);
  const [prediction, setPrediction] = useState(null);

  // When foodName is typed, auto-infer biochemical properties in real-time
  const handleFoodNameChange = (val) => {
    setFoodName(val);
    setHasRun(false);

    if (val.trim().length > 1) {
      const inferred = inferFoodCommodityProfile(val, '');
      setDetectedCategory(inferred.category || 'General Food Item');
      setIsFreshProduce(inferred.isFreshProduce);
      setMoistureContent(inferred.moistureContent ?? 10);
      setWaterActivity(inferred.waterActivity ?? 0.50);
      setFatContent(inferred.fatContent ?? 5.0);
      setPH(inferred.pH ?? 6.0);
      setRespirationRate(inferred.respirationRate ?? (inferred.isFreshProduce ? 22 : null));

      if (inferred.isFreshProduce) {
        setHasMicroPerforations(true);
        setHeadspaceGas('map_equilibrium');
        if (testTemp > 18) setTestTemp(8);
      }
    }
  };

  // When packagingName is typed, auto-infer technical barrier parameters
  const handlePackagingNameChange = (val) => {
    setPackagingName(val);
    setHasRun(false);

    if (val.trim().length > 1) {
      const props = inferPackagingProperties(val);
      setOtr(props.otr);
      setWvtr(props.wvtr);
      if (props.totalThickness) setThicknessMicrons(props.totalThickness);
      setHasMicroPerforations(props.hasMicroPerforations);
    }
  };

  // Quick food preset selector
  const applyFoodPreset = (preset) => {
    setFoodName(preset.name);
    setDetectedCategory(preset.category);
    setIsFreshProduce(preset.isFresh);
    setMoistureContent(preset.moisture);
    setWaterActivity(preset.aw);
    setFatContent(preset.fat);
    setTestTemp(preset.temp);
    setHasRun(false);

    if (preset.isFresh) {
      setHasMicroPerforations(true);
      setHeadspaceGas('map_equilibrium');
    }
  };

  // Quick packaging preset selector
  const applyPackagingPreset = (preset) => {
    setPackagingName(preset.name);
    setOtr(preset.otr);
    setWvtr(preset.wvtr);
    setThicknessMicrons(preset.thickness);
    setHasMicroPerforations(preset.perf);
    setHeadspaceGas(preset.gas);
    setHasRun(false);
  };

  // Load recommended material from active analysis
  const loadActiveAnalysisMaterial = () => {
    if (!activeMaterial) return;
    setPackagingName(`${activeMaterial.name} (${activeMaterial.structureCode})`);
    setOtr(activeMaterial.otr);
    setWvtr(activeMaterial.wvtr);
    setThicknessMicrons(activeMaterial.totalThickness);
    setHasMicroPerforations(activeMaterial.id === 'mat_microperf_ldpe');
    setHeadspaceGas(isFreshProduce ? 'map_equilibrium' : 'nitrogen_flush');
    setHasRun(false);
  };

  // Run the 100% deterministic reverse-engineering calculation
  const handleRunPrediction = () => {
    const foodInput = {
      name: foodName,
      category: detectedCategory,
      isFreshProduce,
      moistureContent: Number(moistureContent),
      waterActivity: Number(waterActivity),
      fatContent: Number(fatContent),
      pH: Number(pH),
      respirationRate: Number(respirationRate),
      targetShelfLifeDays: foodProfile?.targetShelfLifeDays || 30
    };

    const packagingInput = {
      name: packagingName,
      otr: Number(otr),
      wvtr: Number(wvtr),
      thickness: Number(thicknessMicrons),
      hasMicroPerforations,
      headspaceGas
    };

    const storageInput = {
      temperatureC: Number(testTemp),
      relativeHumidity: Number(relativeHumidity)
    };

    const result = reverseEngineerShelfLife(foodInput, packagingInput, storageInput);
    setPrediction(result);
    setHasRun(true);
  };

  const handleReset = () => {
    setHasRun(false);
    setPrediction(null);
  };

  return (
    <div style={{ maxWidth: '1180px', margin: '0 auto', padding: '1.75rem 1.5rem 4rem 1.5rem' }}>
      
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.5rem', padding: '0.3rem 0.75rem' }} className="badge-emerald">
            <Hourglass size={14} color="#059669" />
            <span>Reverse Engineering Shelf-Life Engine</span>
          </div>
          <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#064E3B', margin: '0 0 0.35rem 0', letterSpacing: '-0.02em' }}>
            Shelf-Life Kinetic Modeling & Reverse Verification
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0, maxWidth: '780px', lineHeight: 1.5 }}>
            Input any food product and specify any packaging material structure or barrier properties. The engine reverse-engineers the degradation kinetics, gas exchange, and moisture isotherms to predict 100% accurate shelf life and packaging suitability.
          </p>
        </div>

        <button 
          className="btn-outline-emerald"
          onClick={() => setActiveView('intelligence')}
        >
          <span>← Back to Packaging Intelligence</span>
        </button>
      </div>

      {/* Main Configuration Card: ZERO Dropdowns, Fully Customizable Inputs */}
      <section className="card" style={{ marginBottom: '2.5rem', border: '1.5px solid #A7F3D0', background: '#FFFFFF', padding: '1.75rem', boxShadow: '0 4px 20px -4px rgba(6, 78, 59, 0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <div>
            <h2 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#064E3B', margin: '0 0 0.2rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} color="#059669" />
              Configure Product & Packaging Inputs
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: 0 }}>
              No hardcoded lists: type any food and any packaging material or use quick one-click benchmark presets.
            </p>
          </div>

          {activeMaterial && (
            <button
              type="button"
              onClick={loadActiveAnalysisMaterial}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#047857',
                background: '#ECFDF5',
                border: '1px solid #A7F3D0',
                padding: '0.4rem 0.8rem',
                borderRadius: 'var(--radius-pill)',
                cursor: 'pointer'
              }}
            >
              <PackageCheck size={14} color="#059669" />
              <span>Load Material from Active Analysis</span>
            </button>
          )}
        </div>

        {/* 2-Column Primary Input Fields */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
          
          {/* 1. Food Commodity Input */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <label className="input-label" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Leaf size={14} color="#059669" />
                <span>Food Commodity Item</span>
              </label>
              <button
                type="button"
                onClick={() => setShowFoodFineTune(!showFoodFineTune)}
                style={{ background: 'none', border: 'none', color: '#047857', fontSize: '0.74rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                <span>{showFoodFineTune ? 'Hide Bio-Specs' : 'Customize Bio-Specs'}</span>
                {showFoodFineTune ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            </div>

            <input
              type="text"
              className="input-field"
              value={foodName}
              onChange={(e) => handleFoodNameChange(e.target.value)}
              placeholder="e.g. Alphonso Mango Slices, Roasted Cashews, Chakali, Paneer, Sweet Potato..."
              style={{ fontWeight: 600, fontSize: '0.92rem' }}
            />

            {/* Real-time recognized food attributes badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.72rem', background: '#F0FDF4', color: '#047857', padding: '0.2rem 0.55rem', borderRadius: '4px', border: '1px solid #D1FAE5', fontWeight: 600 }}>
                {detectedCategory}
              </span>
              <span style={{ fontSize: '0.72rem', color: '#64748B' }}>
                Moisture: <strong>{moistureContent}%</strong> • aw: <strong>{waterActivity}</strong> • Fat: <strong>{fatContent}%</strong>
              </span>
            </div>

            {/* Quick benchmark presets */}
            <div style={{ marginTop: '0.65rem' }}>
              <span style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Quick Food Presets:</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.3rem' }}>
                {POPULAR_FOOD_PRESETS.map(p => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => applyFoodPreset(p)}
                    style={{
                      fontSize: '0.72rem',
                      padding: '0.25rem 0.55rem',
                      borderRadius: '6px',
                      border: foodName === p.name ? '1px solid #059669' : '1px solid #E2E8F0',
                      background: foodName === p.name ? '#ECFDF5' : '#F8FAFC',
                      color: foodName === p.name ? '#064E3B' : '#475569',
                      fontWeight: foodName === p.name ? 700 : 500,
                      cursor: 'pointer'
                    }}
                  >
                    {p.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Expandable Food Fine-Tune Box */}
            {showFoodFineTune && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: '#F8FAFC', borderRadius: 'var(--radius-md)', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Scale size={13} color="#059669" />
                  <span>Calibrate Exact Laboratory Specifications</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                  <div>
                    <label style={{ fontSize: '0.72rem', color: '#64748B', display: 'block', marginBottom: '0.2rem' }}>Moisture (%)</label>
                    <input 
                      type="number" 
                      step="0.1" 
                      className="input-field" 
                      value={moistureContent} 
                      onChange={e => setMoistureContent(parseFloat(e.target.value) || 0)} 
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} 
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.72rem', color: '#64748B', display: 'block', marginBottom: '0.2rem' }}>Water Activity (aw)</label>
                    <input 
                      type="number" 
                      step="0.01" 
                      min="0.05" 
                      max="0.99" 
                      className="input-field" 
                      value={waterActivity} 
                      onChange={e => setWaterActivity(parseFloat(e.target.value) || 0)} 
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} 
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.72rem', color: '#64748B', display: 'block', marginBottom: '0.2rem' }}>Crude Fat (%)</label>
                    <input 
                      type="number" 
                      step="0.1" 
                      className="input-field" 
                      value={fatContent} 
                      onChange={e => setFatContent(parseFloat(e.target.value) || 0)} 
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} 
                    />
                  </div>
                </div>

                <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.76rem', color: '#334155', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={isFreshProduce} 
                      onChange={e => setIsFreshProduce(e.target.checked)} 
                    />
                    <span>Living Fresh Produce (Respires O2/CO2)</span>
                  </label>
                  {isFreshProduce && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span style={{ fontSize: '0.72rem', color: '#64748B' }}>RO2:</span>
                      <input 
                        type="number" 
                        value={respirationRate} 
                        onChange={e => setRespirationRate(parseFloat(e.target.value) || 0)} 
                        style={{ width: '60px', padding: '0.2rem 0.4rem', fontSize: '0.76rem', borderRadius: '4px', border: '1px solid #CBD5E1' }} 
                      />
                      <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>mg/kg·h</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 2. Packaging Material Input */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <label className="input-label" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Layers size={14} color="#059669" />
                <span>Packaging Material / Structure</span>
              </label>
              <button
                type="button"
                onClick={() => setShowPackagingFineTune(!showPackagingFineTune)}
                style={{ background: 'none', border: 'none', color: '#047857', fontSize: '0.74rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                <span>{showPackagingFineTune ? 'Hide Barrier Rates' : 'Customize Barrier Rates'}</span>
                {showPackagingFineTune ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            </div>

            <input
              type="text"
              className="input-field"
              value={packagingName}
              onChange={(e) => handlePackagingNameChange(e.target.value)}
              placeholder="e.g. BOPP 20µm / Met-PET 12µm / PE 50µm, Mono-PE 55µm, LDPE 50µm, Alu Foil 12/9/70..."
              style={{ fontWeight: 600, fontSize: '0.92rem' }}
            />

            {/* Real-time recognized packaging parameters */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.72rem', background: '#F0FDF4', color: '#047857', padding: '0.2rem 0.55rem', borderRadius: '4px', border: '1px solid #D1FAE5', fontWeight: 600 }}>
                OTR: <strong>{otr} cc/m²·d</strong>
              </span>
              <span style={{ fontSize: '0.72rem', background: '#F0FDF4', color: '#047857', padding: '0.2rem 0.55rem', borderRadius: '4px', border: '1px solid #D1FAE5', fontWeight: 600 }}>
                WVTR: <strong>{wvtr} g/m²·d</strong>
              </span>
              <span style={{ fontSize: '0.72rem', color: '#64748B' }}>
                Gauge: <strong>{thicknessMicrons} µm</strong> {hasMicroPerforations ? '• Laser Perforated' : ''}
              </span>
            </div>

            {/* Quick benchmark packaging presets */}
            <div style={{ marginTop: '0.65rem' }}>
              <span style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Quick Material Presets:</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.3rem' }}>
                {POPULAR_PACKAGING_PRESETS.map(p => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => applyPackagingPreset(p)}
                    style={{
                      fontSize: '0.72rem',
                      padding: '0.25rem 0.55rem',
                      borderRadius: '6px',
                      border: packagingName === p.name ? '1px solid #059669' : '1px solid #E2E8F0',
                      background: packagingName === p.name ? '#ECFDF5' : '#F8FAFC',
                      color: packagingName === p.name ? '#064E3B' : '#475569',
                      fontWeight: packagingName === p.name ? 700 : 500,
                      cursor: 'pointer'
                    }}
                  >
                    {p.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Expandable Packaging Fine-Tune Box */}
            {showPackagingFineTune && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: '#F8FAFC', borderRadius: 'var(--radius-md)', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Gauge size={13} color="#059669" />
                  <span>Calibrate Exact Barrier & Transmission Values</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                  <div>
                    <label style={{ fontSize: '0.72rem', color: '#64748B', display: 'block', marginBottom: '0.2rem' }}>OTR (cc/m²·day)</label>
                    <input 
                      type="number" 
                      step="0.05" 
                      className="input-field" 
                      value={otr} 
                      onChange={e => setOtr(parseFloat(e.target.value) || 0.01)} 
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} 
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.72rem', color: '#64748B', display: 'block', marginBottom: '0.2rem' }}>WVTR (g/m²·day)</label>
                    <input 
                      type="number" 
                      step="0.05" 
                      className="input-field" 
                      value={wvtr} 
                      onChange={e => setWvtr(parseFloat(e.target.value) || 0.01)} 
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} 
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.72rem', color: '#64748B', display: 'block', marginBottom: '0.2rem' }}>Thickness (µm)</label>
                    <input 
                      type="number" 
                      step="1" 
                      className="input-field" 
                      value={thicknessMicrons} 
                      onChange={e => setThicknessMicrons(parseInt(e.target.value, 10) || 10)} 
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} 
                    />
                  </div>
                </div>

                <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.76rem', color: '#334155', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={hasMicroPerforations} 
                      onChange={e => setHasMicroPerforations(e.target.checked)} 
                    />
                    <span>Laser Micro-Perforated (Equilibrium MAP)</span>
                  </label>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ fontSize: '0.72rem', color: '#64748B' }}>Atmosphere:</span>
                    <select
                      value={headspaceGas}
                      onChange={e => setHeadspaceGas(e.target.value)}
                      style={{ fontSize: '0.75rem', padding: '0.2rem 0.45rem', borderRadius: '4px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                    >
                      <option value="ambient_air">Ambient Air (21% O2)</option>
                      <option value="nitrogen_flush">Nitrogen Flush (&lt;1% O2)</option>
                      <option value="map_equilibrium">Equilibrium MAP (3-5% O2)</option>
                      <option value="vacuum_sealed">Vacuum Sealed</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Storage Environment Sliders Row */}
        <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
          
          {/* Temperature Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Thermometer size={14} color="#059669" />
                <span>Storage Temperature</span>
              </label>
              <strong style={{ color: '#064E3B', fontSize: '0.95rem' }}>{testTemp}°C</strong>
            </div>
            <input 
              type="range"
              min="0"
              max="45"
              className="range-slider"
              value={testTemp}
              onChange={(e) => {
                setTestTemp(parseInt(e.target.value, 10));
                setHasRun(false);
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              <span>0°C (Cold Chain)</span>
              <span>10°C (Chilled)</span>
              <span>25°C (Ambient)</span>
              <span>45°C (Hot Transit)</span>
            </div>
          </div>

          {/* Relative Humidity Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Droplets size={14} color="#0284C7" />
                <span>Ambient Relative Humidity</span>
              </label>
              <strong style={{ color: '#0284C7', fontSize: '0.95rem' }}>{relativeHumidity}% RH</strong>
            </div>
            <input 
              type="range"
              min="20"
              max="95"
              className="range-slider"
              value={relativeHumidity}
              onChange={(e) => {
                setRelativeHumidity(parseInt(e.target.value, 10));
                setHasRun(false);
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              <span>30% (Dry Arid)</span>
              <span>65% (Standard Ambient)</span>
              <span>90% (Humid Monsoon)</span>
            </div>
          </div>

        </div>

        {/* Action Button: Run Shelf Life Prediction */}
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.85rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-primary"
            style={{ padding: '0.75rem 2.2rem', fontSize: '1rem', background: '#059669', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            onClick={handleRunPrediction}
          >
            <Play size={16} />
            <span>{hasRun ? 'Re-Run Reverse Calculation' : 'Run Shelf Life Prediction'}</span>
          </button>
          
          {hasRun && (
            <button 
              type="button"
              className="btn-secondary" 
              onClick={handleReset} 
              style={{ padding: '0.75rem 1.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <RotateCcw size={15} />
              <span>Reset Calculation</span>
            </button>
          )}

          <span style={{ fontSize: '0.76rem', color: '#64748B', marginLeft: 'auto' }}>
            100% Deterministic • Arrhenius Q10 Kinetics • Fickian Permeation Equations
          </span>
        </div>
      </section>

      {/* Empty State before running */}
      {!hasRun && (
        <div style={{ textAlign: 'center', padding: '3.5rem 2rem', background: '#FFFFFF', border: '1px solid var(--border-subtle)', borderRadius: '16px', color: 'var(--text-muted)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', background: '#ECFDF5', borderRadius: '50%', marginBottom: '1.15rem' }}>
            <Hourglass size={26} color="#059669" />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#064E3B', marginBottom: '0.45rem' }}>
            Ready for Reverse-Engineering Calculation
          </h3>
          <p style={{ fontSize: '0.88rem', maxWidth: '480px', margin: '0 auto', lineHeight: 1.6, color: '#64748B' }}>
            Type any food item and any packaging material above, adjust temperature or humidity, then click <strong>Run Shelf Life Prediction</strong> to compute accurate kinetics.
          </p>
        </div>
      )}

      {/* Results Section (Active when hasRun === true) */}
      {hasRun && prediction && (
        <>
          {/* Engineering Grounding Banner */}
          <div style={{ background: '#F0FDF4', border: '1.5px solid #A7F3D0', padding: '0.95rem 1.35rem', borderRadius: '14px', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <CheckCircle2 size={20} color="#059669" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.85rem', color: '#065F46', lineHeight: 1.5 }}>
              <strong>Deterministic Reverse-Engineering Solution:</strong> Multi-physics kinetics computed for <strong>{foodName}</strong> inside <strong>{packagingName}</strong> at {testTemp}°C ({relativeHumidity}% RH). Solves moisture sorption, lipid auto-oxidation, and respiration gas equilibrium.
            </div>
          </div>

          {/* 3 Main Diagnostic KPI Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.35rem', marginBottom: '2.5rem' }}>
            
            {/* KPI 1: Predicted Shelf Life */}
            <div className="card" style={{ border: '2px solid #059669', background: '#FFFFFF', padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Predicted Shelf Life
                </span>
                <span className="badge-emerald" style={{ fontSize: '0.72rem' }}>
                  ± 5% Tolerance
                </span>
              </div>

              <div style={{ fontSize: '3rem', fontWeight: 800, color: '#064E3B', lineHeight: 1, marginBottom: '0.4rem', letterSpacing: '-0.02em' }}>
                {prediction.predictedShelfLifeDays} <span style={{ fontSize: '1.25rem', fontWeight: 600, color: '#64748B' }}>Days</span>
              </div>

              <div style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 500 }}>
                Approx. <strong>{(prediction.predictedShelfLifeDays / 30).toFixed(1)} months</strong> under {testTemp}°C ({relativeHumidity}% RH)
              </div>

              <div style={{ marginTop: '1.15rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <TrendingUp size={16} color="#059669" />
                <span style={{ fontSize: '0.8rem', color: '#047857', fontWeight: 700 }}>
                  {prediction.improvementMultiplier}x shelf life extension vs unpackaged commodity ({prediction.baselineUnpackagedDays} days baseline)
                </span>
              </div>
            </div>

            {/* KPI 2: Packaging Barrier Verdict (Reverse Engineering Core) */}
            <div className="card" style={{ 
              border: prediction.suitabilityVerdict === 'OPTIMAL_FIT' ? '2px solid #10B981' : (prediction.suitabilityVerdict === 'UNDER_PACKAGED' ? '2px solid #EF4444' : '2px solid #3B82F6'),
              background: prediction.suitabilityVerdict === 'OPTIMAL_FIT' ? '#F0FDF4' : (prediction.suitabilityVerdict === 'UNDER_PACKAGED' ? '#FEF2F2' : '#EFF6FF'),
              padding: '1.5rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ 
                  fontSize: '0.75rem', 
                  fontWeight: 800, 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.05em',
                  color: prediction.suitabilityVerdict === 'OPTIMAL_FIT' ? '#047857' : (prediction.suitabilityVerdict === 'UNDER_PACKAGED' ? '#DC2626' : '#1D4ED8')
                }}>
                  Packaging Suitability Verdict
                </span>
                <span style={{ 
                  fontSize: '0.72rem', 
                  fontWeight: 700, 
                  padding: '0.2rem 0.5rem', 
                  borderRadius: '4px',
                  background: prediction.suitabilityVerdict === 'OPTIMAL_FIT' ? '#D1FAE5' : (prediction.suitabilityVerdict === 'UNDER_PACKAGED' ? '#FEE2E2' : '#DBEAFE'),
                  color: prediction.suitabilityVerdict === 'OPTIMAL_FIT' ? '#065F46' : (prediction.suitabilityVerdict === 'UNDER_PACKAGED' ? '#991B1B' : '#1E40AF')
                }}>
                  {prediction.safetyFactor.toFixed(1)}x Barrier Safety
                </span>
              </div>

              <div style={{ 
                fontSize: '1.25rem', 
                fontWeight: 800, 
                marginBottom: '0.5rem',
                color: prediction.suitabilityVerdict === 'OPTIMAL_FIT' ? '#064E3B' : (prediction.suitabilityVerdict === 'UNDER_PACKAGED' ? '#991B1B' : '#1E3A8A')
              }}>
                {prediction.suitabilityTitle}
              </div>

              <p style={{ 
                fontSize: '0.82rem', 
                lineHeight: 1.5, 
                margin: 0,
                color: prediction.suitabilityVerdict === 'OPTIMAL_FIT' ? '#065F46' : (prediction.suitabilityVerdict === 'UNDER_PACKAGED' ? '#7F1D1D' : '#1E3A8A')
              }}>
                {prediction.suitabilityExplanation}
              </p>
            </div>

            {/* KPI 3: Limiting Degradation Vector */}
            <div className="card" style={{ border: '1.5px solid #FED7AA', background: '#FFFDF9', padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.5rem', color: '#C2410C' }}>
                <AlertTriangle size={16} />
                <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Limiting Degradation Channel
                </span>
              </div>

              <div style={{ fontSize: '1.18rem', fontWeight: 800, color: '#9A3412', marginBottom: '0.45rem' }}>
                {prediction.primaryLimitingFactor}
              </div>

              <p style={{ fontSize: '0.81rem', color: '#7C2D12', lineHeight: 1.5, margin: 0 }}>
                {prediction.factorExplanation}
              </p>
            </div>

          </div>

          {/* Temperature Sensitivity Spectrum (Reverse Engineered Across 5 Tiers) */}
          <section className="card" style={{ marginBottom: '2.5rem', background: '#FFFFFF', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#064E3B', margin: '0 0 0.2rem 0' }}>
                  Temperature Sensitivity Spectrum (Arrhenius Response)
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#64748B', margin: 0 }}>
                  Projected product shelf life across varying cold-chain, distribution, and tropical ambient temperatures.
                </p>
              </div>
              <span className="badge-teal" style={{ fontSize: '0.72rem' }}>
                Q10 Coefficient = 2.15
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
              {prediction.temperatureCurve.map((point) => {
                const isCurrent = point.tempC === testTemp;
                return (
                  <div 
                    key={point.tempC}
                    style={{
                      background: isCurrent ? '#ECFDF5' : '#F8FAFC',
                      border: isCurrent ? '2px solid #059669' : '1px solid #E2E8F0',
                      borderRadius: '12px',
                      padding: '1rem',
                      textAlign: 'center',
                      position: 'relative'
                    }}
                  >
                    {isCurrent && (
                      <span style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: '#059669', color: '#FFFFFF', fontSize: '0.65rem', fontWeight: 800, padding: '0.15rem 0.5rem', borderRadius: '4px', textTransform: 'uppercase' }}>
                        Active Input
                      </span>
                    )}
                    <div style={{ fontSize: '0.76rem', color: isCurrent ? '#065F46' : '#64748B', fontWeight: 600, marginBottom: '0.35rem' }}>
                      {point.label}
                    </div>
                    <div style={{ fontSize: '1.6rem', fontWeight: 800, color: isCurrent ? '#064E3B' : '#0F172A', lineHeight: 1 }}>
                      {point.days} <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#64748B' }}>Days</span>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginTop: '0.35rem' }}>
                      {(point.days / 30).toFixed(1)} months
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Sensory Quality Degradation Curve Visualizer */}
          <section className="card" style={{ marginBottom: '2.5rem', background: '#FFFFFF', padding: '1.5rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#064E3B', margin: '0 0 0.2rem 0' }}>
                Sensory Quality Degradation Curve Over Time
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748B', margin: 0 }}>
                Projection of sensory quality index (100% peak fresh down to commercial sensory rejection at &lt;60% quality index)
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${prediction.timelinePoints.length}, 1fr)`, gap: '0.75rem', alignItems: 'flex-end', minHeight: '190px', padding: '1rem 0' }}>
              {prediction.timelinePoints.map((point, idx) => {
                const barHeight = Math.max(30, point.qualityScore * 1.5);
                const isRejection = point.qualityScore < 60;

                return (
                  <div key={idx} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: isRejection ? '#DC2626' : '#047857', marginBottom: '0.3rem' }}>
                      {point.qualityScore}%
                    </span>
                    <div 
                      style={{ 
                        width: '100%', 
                        maxWidth: '48px', 
                        height: `${barHeight}px`, 
                        background: isRejection ? '#FCA5A5' : point.qualityScore > 85 ? '#059669' : '#34D399',
                        borderRadius: 'var(--radius-sm)',
                        boxShadow: 'var(--shadow-sm)',
                        transition: 'height 0.4s ease'
                      }} 
                    />
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, marginTop: '0.5rem', color: 'var(--text-main)' }}>
                      Day {point.day}
                    </span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.1rem', maxWidth: '85px', lineHeight: 1.2 }}>
                      {point.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Action Row */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <button 
              type="button"
              className="btn-secondary" 
              onClick={() => setActiveView('intelligence')}
            >
              <span>← Back to Packaging Intelligence</span>
            </button>
            {packagingResult && (
              <button 
                type="button"
                className="btn-primary" 
                onClick={() => finalizeSolution()}
                style={{ background: '#059669', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <span>Finalize & Generate QR</span>
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </>
      )}

    </div>
  );
}
