import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PACKAGING_MATERIALS } from '../data/materialsDb';
import PackagingChamberVisualizer from './PackagingChamberVisualizer';
import { 
  AlertTriangle, 
  CheckCircle, 
  Leaf, 
  Coins, 
  Thermometer, 
  Hourglass,
  RotateCcw,
  Flame,
  Snowflake,
  Shield,
  Layers,
  Sparkles,
  Zap,
  Activity,
  Sliders,
  Gauge
} from 'lucide-react';

export default function WhatIfSimulator() {
  const { 
    foodProfile, 
    packagingResult, 
    whatIfParams, 
    whatIfResult, 
    updateWhatIf 
  } = useApp();

  const [activeChallengePreset, setActiveChallengePreset] = useState(null);

  if (!packagingResult || !whatIfParams || !whatIfResult) return null;

  const primaryMaterial = packagingResult.primaryRecommendation.material;
  const selectedMaterial = PACKAGING_MATERIALS.find(m => m.id === whatIfParams.materialId) || primaryMaterial;
  const isFresh = foodProfile.isFreshProduce;

  // Reset to Baseline
  const handleReset = () => {
    setActiveChallengePreset(null);
    updateWhatIf({
      temperatureC: foodProfile.temperatureC,
      targetShelfLifeDays: foodProfile.targetShelfLifeDays,
      thicknessMicrons: primaryMaterial.totalThickness,
      materialId: primaryMaterial.id,
      costPriority: foodProfile.costPriority,
      sustainabilityPreference: foodProfile.sustainabilityPreference
    });
  };

  // Game-Style Challenge Stress Test Presets
  const handleApplyPreset = (presetKey) => {
    setActiveChallengePreset(presetKey);

    switch (presetKey) {
      case 'heatwave':
        updateWhatIf({ temperatureC: 38 });
        break;
      case 'cold_vault':
        updateWhatIf({ temperatureC: 4 });
        break;
      case 'eco_downgauge':
        updateWhatIf({ thicknessMicrons: 25 });
        break;
      case 'airtight_foil':
        const foilMat = PACKAGING_MATERIALS.find(m => m.id === 'mat_alu_foil') || PACKAGING_MATERIALS[2];
        updateWhatIf({
          materialId: foilMat.id,
          thicknessMicrons: foilMat.totalThickness
        });
        break;
      case 'optimal_map':
        updateWhatIf({
          materialId: 'mat_microperf_ldpe',
          temperatureC: 15,
          thicknessMicrons: 40
        });
        break;
      default:
        break;
    }
  };

  // Calculate Arrhenius degradation speed
  const baseTemp = foodProfile.temperatureC || 20;
  const deltaT = whatIfParams.temperatureC - baseTemp;
  const arrheniusSpeed = Math.pow(2.2, deltaT / 10.0).toFixed(1);

  return (
    <div 
      className="card" 
      style={{ 
        border: '1.5px solid #A7F3D0', 
        background: '#FFFFFF', 
        borderRadius: '20px',
        boxShadow: '0 8px 30px rgba(6, 78, 59, 0.06)',
        padding: '1.5rem'
      }}
    >
      
      {/* Studio Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: '#ECFDF5', padding: '0.6rem', borderRadius: '12px', color: '#047857', border: '1px solid #A7F3D0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: '1.35rem', color: '#064E3B', margin: 0, fontWeight: 850, letterSpacing: '-0.02em' }}>
                Interactive Physics Packaging Simulator
              </h3>
              <span className="badge-emerald" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                Real-Time 3D Physics Engine
              </span>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: '0.2rem 0 0 0' }}>
              Simulate atmospheric gas permeation, thermal abuse, barrier thickness kinetics, and shelf-life in real-time.
            </p>
          </div>
        </div>

        <button 
          type="button"
          className="btn-secondary" 
          onClick={handleReset}
          style={{ padding: '0.45rem 1rem', fontSize: '0.82rem', borderRadius: '10px', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}
        >
          <RotateCcw size={14} />
          <span>Reset to Baseline</span>
        </button>
      </div>

      {/* Challenge Presets Strip */}
      <div style={{ marginBottom: '1.5rem', background: '#F8FAFC', padding: '0.75rem 1rem', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.5rem' }}>
          <Activity size={14} color="#059669" />
          <span style={{ fontSize: '0.76rem', fontWeight: 750, color: '#064E3B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Scenario Challenge Modes (1-Click Stress Tests):
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => handleApplyPreset('heatwave')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '20px',
              border: '1.5px solid',
              borderColor: activeChallengePreset === 'heatwave' || whatIfParams.temperatureC >= 35 ? '#EF4444' : '#E2E8F0',
              background: activeChallengePreset === 'heatwave' || whatIfParams.temperatureC >= 35 ? '#FEF2F2' : '#FFFFFF',
              color: activeChallengePreset === 'heatwave' || whatIfParams.temperatureC >= 35 ? '#991B1B' : '#475569',
              fontSize: '0.77rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Flame size={13} color="#EF4444" />
            <span>Highway Heatwave (38°C Spike)</span>
          </button>

          <button
            type="button"
            onClick={() => handleApplyPreset('cold_vault')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '20px',
              border: '1.5px solid',
              borderColor: activeChallengePreset === 'cold_vault' || whatIfParams.temperatureC <= 5 ? '#3B82F6' : '#E2E8F0',
              background: activeChallengePreset === 'cold_vault' || whatIfParams.temperatureC <= 5 ? '#EFF6FF' : '#FFFFFF',
              color: activeChallengePreset === 'cold_vault' || whatIfParams.temperatureC <= 5 ? '#1E40AF' : '#475569',
              fontSize: '0.77rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Snowflake size={13} color="#3B82F6" />
            <span>Cold Vault (4°C Chill)</span>
          </button>

          <button
            type="button"
            onClick={() => handleApplyPreset('eco_downgauge')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '20px',
              border: '1.5px solid',
              borderColor: activeChallengePreset === 'eco_downgauge' || whatIfParams.thicknessMicrons <= 25 ? '#10B981' : '#E2E8F0',
              background: activeChallengePreset === 'eco_downgauge' || whatIfParams.thicknessMicrons <= 25 ? '#ECFDF5' : '#FFFFFF',
              color: activeChallengePreset === 'eco_downgauge' || whatIfParams.thicknessMicrons <= 25 ? '#065F46' : '#475569',
              fontSize: '0.77rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Leaf size={13} color="#10B981" />
            <span>Eco-Downgauge (25µm Ultra-Thin)</span>
          </button>

          <button
            type="button"
            onClick={() => handleApplyPreset('airtight_foil')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '20px',
              border: '1.5px solid',
              borderColor: activeChallengePreset === 'airtight_foil' || whatIfParams.materialId.includes('foil') ? '#8B5CF6' : '#E2E8F0',
              background: activeChallengePreset === 'airtight_foil' || whatIfParams.materialId.includes('foil') ? '#F5F3FF' : '#FFFFFF',
              color: activeChallengePreset === 'airtight_foil' || whatIfParams.materialId.includes('foil') ? '#5B21B6' : '#475569',
              fontSize: '0.77rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Shield size={13} color="#8B5CF6" />
            <span>Airtight Hermetic Foil Shield</span>
          </button>

          <button
            type="button"
            onClick={() => handleApplyPreset('optimal_map')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '20px',
              border: '1.5px solid',
              borderColor: activeChallengePreset === 'optimal_map' ? '#059669' : '#E2E8F0',
              background: activeChallengePreset === 'optimal_map' ? '#F0FDF4' : '#FFFFFF',
              color: activeChallengePreset === 'optimal_map' ? '#065F46' : '#475569',
              fontSize: '0.77rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <Sparkles size={13} color="#059669" />
            <span>Equilibrium MAP Reset</span>
          </button>
        </div>
      </div>

      {/* FULL-WIDTH HERO CENTERPIECE: 3D Isometric Chamber & Docked Time-Lapse Scrubber */}
      <div style={{ marginBottom: '1.75rem' }}>
        <PackagingChamberVisualizer 
          temperatureC={whatIfParams.temperatureC}
          thicknessMicrons={whatIfParams.thicknessMicrons}
          targetShelfLifeDays={whatIfParams.targetShelfLifeDays}
          simulatedShelfLifeDays={whatIfResult.simulatedShelfLifeDays}
          materialName={selectedMaterial.name}
          structureCode={selectedMaterial.structureCode}
          adjustedOtr={whatIfResult.adjustedOtr}
          adjustedWvtr={whatIfResult.adjustedWvtr}
          suitabilityScore={whatIfResult.suitabilityScore}
          commodityName={foodProfile.commodityName}
          warnings={whatIfResult.warnings}
          insights={whatIfResult.insights}
          isFresh={isFresh}
          materialId={selectedMaterial.id}
        />
      </div>

      {/* BALANCED 2-COLUMN STUDIO: Left Interactive Parameters | Right Live Telemetry HUD */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))', gap: '1.5rem', alignItems: 'flex-start' }}>
        
        {/* Left Column: Interactive Controls Console */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
            <Sliders size={16} color="#059669" />
            <h4 style={{ margin: 0, fontSize: '0.92rem', color: '#064E3B', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Simulation Parameter Controls
            </h4>
          </div>

          {/* Slider 1: Storage Temperature */}
          <div className="card-subtle" style={{ background: '#FAFBF9', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '1rem 1.15rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Thermometer size={16} color="#047857" />
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>Storage Temperature</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.74rem', color: deltaT > 0 ? '#DC2626' : deltaT < 0 ? '#2563EB' : '#059669', fontWeight: 700, background: deltaT > 0 ? '#FEF2F2' : deltaT < 0 ? '#EFF6FF' : '#ECFDF5', padding: '0.15rem 0.45rem', borderRadius: '6px' }}>
                  {arrheniusSpeed}x kinetic rate
                </span>
                <span style={{ fontWeight: 850, color: '#064E3B', fontSize: '1.1rem' }}>
                  {whatIfParams.temperatureC}°C
                </span>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              className="range-slider"
              value={whatIfParams.temperatureC}
              onChange={(e) => {
                setActiveChallengePreset(null);
                updateWhatIf({ temperatureC: parseInt(e.target.value, 10) });
              }}
              style={{ accentColor: '#059669' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.35rem', fontWeight: 500 }}>
              <span>2°C (Refrigerated)</span>
              <span>12°C (Cool transit)</span>
              <span>25°C (Ambient)</span>
              <span>38°C (Extreme abuse)</span>
            </div>
          </div>

          {/* Slider 2: Target Shelf Life */}
          <div className="card-subtle" style={{ background: '#FAFBF9', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '1rem 1.15rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Hourglass size={16} color="#047857" />
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>Target Shelf Life Target</span>
              </div>
              <span style={{ fontWeight: 850, color: '#064E3B', fontSize: '1.1rem' }}>
                {whatIfParams.targetShelfLifeDays} Days
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="365"
              className="range-slider"
              value={whatIfParams.targetShelfLifeDays}
              onChange={(e) => {
                setActiveChallengePreset(null);
                updateWhatIf({ targetShelfLifeDays: parseInt(e.target.value, 10) });
              }}
              style={{ accentColor: '#059669' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.35rem', fontWeight: 500 }}>
              <span>7 Days</span>
              <span>30 Days</span>
              <span>90 Days</span>
              <span>180 Days</span>
              <span>365 Days</span>
            </div>
          </div>

          {/* Slider 3: Material Thickness Downgauging */}
          <div className="card-subtle" style={{ background: '#FAFBF9', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '1rem 1.15rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Layers size={16} color="#047857" />
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>Film Gauge / Thickness</span>
              </div>
              <span style={{ fontWeight: 850, color: '#064E3B', fontSize: '1.1rem' }}>
                {whatIfParams.thicknessMicrons} µm
              </span>
            </div>
            <input
              type="range"
              min="25"
              max="120"
              className="range-slider"
              value={whatIfParams.thicknessMicrons}
              onChange={(e) => {
                setActiveChallengePreset(null);
                updateWhatIf({ thicknessMicrons: parseInt(e.target.value, 10) });
              }}
              style={{ accentColor: '#059669' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.35rem', fontWeight: 500 }}>
              <span>25 µm (Ultra-thin)</span>
              <span>45 µm (Standard)</span>
              <span>75 µm (Heavy barrier)</span>
              <span>120 µm (Heavy duty)</span>
            </div>
          </div>

          {/* Material Selection Dropdown */}
          <div className="card-subtle" style={{ background: '#FAFBF9', border: '1px solid #E2E8F0', borderRadius: '14px', padding: '1rem 1.15rem' }}>
            <label className="input-label" style={{ fontSize: '0.84rem', fontWeight: 750, color: 'var(--text-main)', marginBottom: '0.45rem', display: 'block' }}>
              Simulate Alternative Packaging Structure:
            </label>
            <select
              className="select-field"
              value={whatIfParams.materialId}
              onChange={(e) => {
                setActiveChallengePreset(null);
                const newMatId = e.target.value;
                const found = PACKAGING_MATERIALS.find(m => m.id === newMatId);
                updateWhatIf({
                  materialId: newMatId,
                  thicknessMicrons: found ? found.totalThickness : whatIfParams.thicknessMicrons
                });
              }}
              style={{ borderRadius: '10px', fontSize: '0.85rem' }}
            >
              {PACKAGING_MATERIALS.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.structureCode})
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Right Column: Live Telemetry & Biochemical Diagnostics HUD */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
            <Gauge size={16} color="#059669" />
            <h4 style={{ margin: 0, fontSize: '0.92rem', color: '#064E3B', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Live Telemetry & Impact Diagnostics
            </h4>
          </div>

          {/* Main Score & Shelf Life Outcome HUD Card */}
          <div 
            className="card" 
            style={{ 
              background: 'linear-gradient(135deg, #FAFBF9 0%, #ECFDF5 100%)', 
              border: '1.5px solid #A7F3D0',
              borderRadius: '16px',
              boxShadow: '0 6px 20px rgba(5, 150, 105, 0.07)',
              padding: '1.25rem' 
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#064E3B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Simulated Compatibility
              </span>
              <span 
                className="badge-emerald" 
                style={{ 
                  fontSize: '0.95rem', 
                  fontWeight: 850, 
                  background: whatIfResult.suitabilityScore > 75 ? '#ECFDF5' : whatIfResult.suitabilityScore > 45 ? '#FFFBEB' : '#FEF2F2',
                  color: whatIfResult.suitabilityScore > 75 ? '#065F46' : whatIfResult.suitabilityScore > 45 ? '#B45309' : '#991B1B',
                  borderColor: whatIfResult.suitabilityScore > 75 ? '#A7F3D0' : whatIfResult.suitabilityScore > 45 ? '#FDE68A' : '#FECACA',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '12px'
                }}
              >
                {whatIfResult.suitabilityScore} / 100
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.15rem', marginBottom: '1.15rem' }}>
              <div style={{ background: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #D1FAE5' }}>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>Projected Shelf Life</span>
                <div style={{ fontSize: '1.6rem', fontWeight: 850, color: '#064E3B', lineHeight: 1.15, margin: '0.2rem 0' }}>
                  {whatIfResult.simulatedShelfLifeDays} Days
                </div>
                <div style={{ fontSize: '0.78rem', color: whatIfResult.shelfLifeDeltaDays >= 0 ? '#059669' : '#DC2626', fontWeight: 700 }}>
                  {whatIfResult.shelfLifeDeltaDays >= 0 ? `+${whatIfResult.shelfLifeDeltaDays}` : whatIfResult.shelfLifeDeltaDays} days vs target
                </div>
              </div>

              <div style={{ background: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #D1FAE5' }}>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>Adjusted Gas Flux</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                  OTR: <span style={{ color: '#059669' }}>{whatIfResult.adjustedOtr}</span> cc
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  WVTR: <span style={{ color: '#2563EB' }}>{whatIfResult.adjustedWvtr}</span> g
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                  Permeation index ~ 1/d
                </div>
              </div>
            </div>

            {/* Impact Metrics: Cost & Carbon Deltas */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', paddingTop: '0.85rem', borderTop: '1px solid #D1FAE5' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ background: whatIfResult.costDeltaPercent <= 0 ? '#ECFDF5' : '#FFFBEB', padding: '0.5rem', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Coins size={18} color={whatIfResult.costDeltaPercent <= 0 ? '#059669' : '#D97706'} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Cost Delta / Unit</div>
                  <div style={{ fontWeight: 850, fontSize: '0.92rem', color: whatIfResult.costDeltaPercent <= 0 ? '#059669' : '#B45309' }}>
                    {whatIfResult.costDeltaPercent <= 0 ? `${whatIfResult.costDeltaPercent}%` : `+${whatIfResult.costDeltaPercent}%`}
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 500 }}> (₹{whatIfResult.newEstimatedCostPerUnitInr})</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ background: whatIfResult.carbonDeltaPercent <= 0 ? '#ECFDF5' : '#FEF2F2', padding: '0.5rem', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Leaf size={18} color={whatIfResult.carbonDeltaPercent <= 0 ? '#059669' : '#DC2626'} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>Carbon Footprint</div>
                  <div style={{ fontWeight: 850, fontSize: '0.92rem', color: whatIfResult.carbonDeltaPercent <= 0 ? '#059669' : '#DC2626' }}>
                    {whatIfResult.carbonDeltaPercent <= 0 ? `${whatIfResult.carbonDeltaPercent}%` : `+${whatIfResult.carbonDeltaPercent}%`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Warnings or Insights */}
          {whatIfResult.warnings.length > 0 && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', padding: '0.95rem 1.15rem', borderRadius: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem', color: '#991B1B', fontWeight: 800, fontSize: '0.86rem' }}>
                <AlertTriangle size={16} />
                <span>Simulation Risk Alerts</span>
              </div>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.79rem', color: '#B91C1C', lineHeight: 1.55, margin: 0 }}>
                {whatIfResult.warnings.map((w, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {whatIfResult.insights.length > 0 && (
            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '0.95rem 1.15rem', borderRadius: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem', color: '#166534', fontWeight: 800, fontSize: '0.86rem' }}>
                <CheckCircle size={16} />
                <span>Scenario Advantages</span>
              </div>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.79rem', color: '#15803D', lineHeight: 1.55, margin: 0 }}>
                {whatIfResult.insights.map((ins, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>{ins}</li>
                ))}
              </ul>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
