import React from 'react';
import { useApp } from '../context/AppContext';
import { PACKAGING_MATERIALS } from '../data/materialsDb';
import { 
  SlidersHorizontal, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown, 
  Leaf, 
  Coins, 
  Thermometer, 
  Hourglass,
  RotateCcw
} from 'lucide-react';

export default function WhatIfSimulator() {
  const { 
    foodProfile, 
    packagingResult, 
    whatIfParams, 
    whatIfResult, 
    updateWhatIf 
  } = useApp();

  if (!packagingResult || !whatIfParams || !whatIfResult) return null;

  const primaryMaterial = packagingResult.primaryRecommendation.material;

  const handleReset = () => {
    updateWhatIf({
      temperatureC: foodProfile.temperatureC,
      targetShelfLifeDays: foodProfile.targetShelfLifeDays,
      thicknessMicrons: primaryMaterial.totalThickness,
      materialId: primaryMaterial.id,
      costPriority: foodProfile.costPriority,
      sustainabilityPreference: foodProfile.sustainabilityPreference
    });
  };

  return (
    <div className="card" style={{ border: '2px solid #D5DAD0', background: 'var(--bg-surface)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ background: '#ECFDF5', padding: '0.5rem', borderRadius: 'var(--radius-md)', color: '#047857' }}>
            <SlidersHorizontal size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', color: '#064E3B' }}>Interactive What-If Packaging Simulator</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Simulate temperature abuse, thickness downgauging, material substitutions, and cost/carbon trade-offs in real-time.
            </p>
          </div>
        </div>

        <button 
          className="btn-secondary" 
          onClick={handleReset}
          style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
        >
          <RotateCcw size={14} />
          <span>Reset to Baseline</span>
        </button>
      </div>

      {/* Simulator Controls & Live Output Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        
        {/* Left Column: Interactive Sliders & Substitutions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Slider 1: Storage Temperature */}
          <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Thermometer size={16} color="#047857" />
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Storage Temperature</span>
              </div>
              <span style={{ fontWeight: 800, color: '#064E3B', fontSize: '1rem' }}>
                {whatIfParams.temperatureC}°C
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              className="range-slider"
              value={whatIfParams.temperatureC}
              onChange={(e) => updateWhatIf({ temperatureC: parseInt(e.target.value, 10) })}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              <span>2°C (Refrigerated)</span>
              <span>12°C (Cool transit)</span>
              <span>25°C (Ambient)</span>
              <span>38°C (Extreme abuse)</span>
            </div>
          </div>

          {/* Slider 2: Target Shelf Life */}
          <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Hourglass size={16} color="#047857" />
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Target Shelf Life Target</span>
              </div>
              <span style={{ fontWeight: 800, color: '#064E3B', fontSize: '1rem' }}>
                {whatIfParams.targetShelfLifeDays} Days
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="365"
              className="range-slider"
              value={whatIfParams.targetShelfLifeDays}
              onChange={(e) => updateWhatIf({ targetShelfLifeDays: parseInt(e.target.value, 10) })}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              <span>7 Days</span>
              <span>30 Days</span>
              <span>90 Days</span>
              <span>180 Days</span>
              <span>365 Days</span>
            </div>
          </div>

          {/* Slider 3: Material Thickness Downgauging */}
          <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Film Gauge / Thickness</span>
              </div>
              <span style={{ fontWeight: 800, color: '#064E3B', fontSize: '1rem' }}>
                {whatIfParams.thicknessMicrons} µm
              </span>
            </div>
            <input
              type="range"
              min="25"
              max="120"
              className="range-slider"
              value={whatIfParams.thicknessMicrons}
              onChange={(e) => updateWhatIf({ thicknessMicrons: parseInt(e.target.value, 10) })}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              <span>25 µm (Ultra-thin)</span>
              <span>45 µm (Standard)</span>
              <span>75 µm (Heavy barrier)</span>
              <span>120 µm (Heavy duty)</span>
            </div>
          </div>

          {/* Material Selection Dropdown */}
          <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
            <label className="input-label" style={{ fontSize: '0.82rem' }}>Simulate Alternative Packaging Structure:</label>
            <select
              className="select-field"
              value={whatIfParams.materialId}
              onChange={(e) => {
                const newMatId = e.target.value;
                const found = PACKAGING_MATERIALS.find(m => m.id === newMatId);
                updateWhatIf({
                  materialId: newMatId,
                  thicknessMicrons: found ? found.totalThickness : whatIfParams.thicknessMicrons
                });
              }}
            >
              {PACKAGING_MATERIALS.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.structureCode})
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Right Column: Live Calculated Simulation Impact */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Score & Shelf Life Outcome Card */}
          <div className="card" style={{ background: 'linear-gradient(135deg, #FAFBF9 0%, #ECFDF5 100%)', border: '1.5px solid #A7F3D0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#064E3B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Simulated Compatibility
              </span>
              <span className="badge-emerald" style={{ fontSize: '0.85rem', fontWeight: 800 }}>
                {whatIfResult.suitabilityScore} / 100
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Projected Shelf Life</span>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#064E3B' }}>
                  {whatIfResult.simulatedShelfLifeDays} Days
                </div>
                <div style={{ fontSize: '0.75rem', color: whatIfResult.shelfLifeDeltaDays >= 0 ? '#059669' : '#DC2626', fontWeight: 600 }}>
                  {whatIfResult.shelfLifeDeltaDays >= 0 ? `+${whatIfResult.shelfLifeDeltaDays}` : whatIfResult.shelfLifeDeltaDays} days vs target
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Adjusted OTR / WVTR</span>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  OTR: {whatIfResult.adjustedOtr} cc
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  WVTR: {whatIfResult.adjustedWvtr} g
                </div>
              </div>
            </div>

            {/* Impact Metrics: Cost & Carbon Deltas */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #D1FAE5' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Coins size={18} color={whatIfResult.costDeltaPercent <= 0 ? '#059669' : '#D97706'} />
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Cost Delta / Unit</div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: whatIfResult.costDeltaPercent <= 0 ? '#059669' : '#B45309' }}>
                    {whatIfResult.costDeltaPercent <= 0 ? `${whatIfResult.costDeltaPercent}%` : `+${whatIfResult.costDeltaPercent}%`}
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}> (₹{whatIfResult.newEstimatedCostPerUnitInr})</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Leaf size={18} color={whatIfResult.carbonDeltaPercent <= 0 ? '#059669' : '#DC2626'} />
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Carbon Footprint</div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: whatIfResult.carbonDeltaPercent <= 0 ? '#059669' : '#DC2626' }}>
                    {whatIfResult.carbonDeltaPercent <= 0 ? `${whatIfResult.carbonDeltaPercent}%` : `+${whatIfResult.carbonDeltaPercent}%`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Warnings or Insights */}
          {whatIfResult.warnings.length > 0 && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.4rem', color: '#991B1B', fontWeight: 700, fontSize: '0.85rem' }}>
                <AlertTriangle size={16} />
                <span>Simulation Risk Alerts</span>
              </div>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.78rem', color: '#B91C1C', lineHeight: 1.45 }}>
                {whatIfResult.warnings.map((w, idx) => (
                  <li key={idx}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {whatIfResult.insights.length > 0 && (
            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.4rem', color: '#166534', fontWeight: 700, fontSize: '0.85rem' }}>
                <CheckCircle size={16} />
                <span>Scenario Advantages</span>
              </div>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.78rem', color: '#15803D', lineHeight: 1.45 }}>
                {whatIfResult.insights.map((ins, idx) => (
                  <li key={idx}>{ins}</li>
                ))}
              </ul>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
