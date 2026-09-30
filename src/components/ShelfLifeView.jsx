import React, { useState } from 'react';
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
  Leaf
} from 'lucide-react';
import { predictProductShelfLife } from '../engine/calculationEngine';
import { PACKAGING_MATERIALS } from '../data/materialsDb';
import { FOOD_COMMODITIES } from '../data/foodCommoditiesDb';

export default function ShelfLifeView() {
  const { foodProfile, packagingResult, setActiveView, finalizeSolution } = useApp();

  const activeMaterial = packagingResult?.primaryRecommendation?.material || null;
  
  // Local state for shelf life experimentation
  const [testTemp, setTestTemp] = useState(foodProfile?.temperatureC ?? 20);
  const [selectedMaterialId, setSelectedMaterialId] = useState(activeMaterial?.id || PACKAGING_MATERIALS[0].id);
  const [selectedCommodityId, setSelectedCommodityId] = useState(foodProfile?.commodityId || FOOD_COMMODITIES[0].id);
  
  // Prediction only runs once user explicitly clicks "Run"
  const [hasRun, setHasRun] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const handleRunPrediction = () => {
    const commodity = FOOD_COMMODITIES.find(c => c.id === selectedCommodityId) || FOOD_COMMODITIES[0];
    const material = PACKAGING_MATERIALS.find(m => m.id === selectedMaterialId) || PACKAGING_MATERIALS[0];

    const profileForPrediction = {
      ...foodProfile,
      commodityId: commodity.id,
      commodityName: commodity.name,
      moistureContent: commodity.typicalMoisture,
      waterActivity: commodity.waterActivity,
      fatContent: commodity.fatContent,
      pH: commodity.pH,
      isFreshProduce: commodity.isFreshProduce,
      respirationRate: commodity.respirationData?.respirationRate_4C || null,
      temperatureC: testTemp,
    };

    const result = predictProductShelfLife(profileForPrediction, material);
    setPrediction(result);
    setHasRun(true);
  };

  const handleReset = () => {
    setHasRun(false);
    setPrediction(null);
  };

  const selectedCommodity = FOOD_COMMODITIES.find(c => c.id === selectedCommodityId) || FOOD_COMMODITIES[0];

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }} className="badge-emerald">
            <Hourglass size={14} />
            <span>Dedicated Shelf-Life Prediction Engine</span>
          </div>
          <h1 style={{ fontSize: '2.3rem', color: '#064E3B', marginBottom: '0.3rem' }}>
            Shelf-Life Kinetic Modeling
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Configure your food commodity, packaging material, and storage temperature — then run the prediction.
          </p>
        </div>

        <button 
          className="btn-outline-emerald"
          onClick={() => setActiveView('intelligence')}
        >
          <span>← Back to Packaging Intelligence</span>
        </button>
      </div>

      {/* Input Configuration Panel */}
      <section className="card" style={{ marginBottom: '2rem', border: '2px solid #A7F3D0', background: 'var(--bg-surface)' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.2rem', color: '#064E3B', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={20} color="#059669" />
            Configure Shelf Life Prediction
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Select or adjust the food commodity, target storage temperature, and packaging material to model.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          
          {/* Commodity Selection */}
          <div>
            <label className="input-label">
              <Leaf size={14} color="#059669" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.3rem' }} />
              Food Commodity
            </label>
            <select
              className="select-field"
              value={selectedCommodityId}
              onChange={(e) => {
                setSelectedCommodityId(e.target.value);
                setHasRun(false);
              }}
            >
              {FOOD_COMMODITIES.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              Moisture: {selectedCommodity.typicalMoisture}% • Aw: {selectedCommodity.waterActivity}
            </div>
          </div>

          {/* Packaging Material */}
          <div>
            <label className="input-label">
              <Layers size={14} color="#059669" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.3rem' }} />
              Packaging Material
            </label>
            <select
              className="select-field"
              value={selectedMaterialId}
              onChange={(e) => {
                setSelectedMaterialId(e.target.value);
                setHasRun(false);
              }}
            >
              {PACKAGING_MATERIALS.map(mat => (
                <option key={mat.id} value={mat.id}>{mat.name}</option>
              ))}
            </select>
            {activeMaterial && (
              <div style={{ fontSize: '0.75rem', color: '#047857', marginTop: '0.3rem' }}>
                ✓ Recommended material from active analysis
              </div>
            )}
          </div>

          {/* Temperature slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
              <label className="input-label">
                <Thermometer size={14} color="#059669" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.3rem' }} />
                Distribution Temperature
              </label>
              <strong style={{ color: '#064E3B' }}>{testTemp}°C</strong>
            </div>
            <input 
              type="range"
              min="0"
              max="40"
              className="range-slider"
              value={testTemp}
              onChange={(e) => {
                setTestTemp(parseInt(e.target.value, 10));
                setHasRun(false);
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              <span>0°C (Freeze)</span>
              <span>4°C (Cold)</span>
              <span>25°C (Ambient)</span>
              <span>40°C (Hot)</span>
            </div>
          </div>
        </div>

        {/* Run button */}
        <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            className="btn-primary"
            style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}
            onClick={handleRunPrediction}
          >
            <Play size={16} />
            <span>{hasRun ? 'Re-Run Prediction' : 'Run Shelf Life Prediction'}</span>
          </button>
          {hasRun && (
            <button className="btn-secondary" onClick={handleReset} style={{ padding: '0.75rem 1.25rem' }}>
              <RotateCcw size={15} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </section>

      {/* Empty State — before user runs */}
      {!hasRun && (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', background: '#F0FDF4', borderRadius: '50%', marginBottom: '1.25rem' }}>
            <Hourglass size={28} color="#059669" />
          </div>
          <h3 style={{ fontSize: '1.25rem', color: '#064E3B', marginBottom: '0.5rem' }}>
            Configure and Run a Prediction
          </h3>
          <p style={{ fontSize: '0.9rem', maxWidth: '440px', margin: '0 auto', lineHeight: 1.6 }}>
            Select your food commodity, packaging material, and storage temperature above, then click <strong>Run Shelf Life Prediction</strong> to see the kinetic model results.
          </p>
          {!packagingResult && (
            <div style={{ marginTop: '1.75rem' }}>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                Tip: Run a Packaging Intelligence analysis first to pre-load the optimal material.
              </p>
              <button className="btn-outline-emerald" onClick={() => setActiveView('manual_input')}>
                <PlusCircle size={15} />
                <span>Start a Packaging Analysis</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Results — only shown after user runs prediction */}
      {hasRun && prediction && (
        <>
          {/* Model Estimate Label Alert */}
          <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <CheckCircle2 size={18} color="#059669" />
            <span style={{ fontSize: '0.84rem', color: '#166534' }}>
              <strong>Scientifically Grounded Model Estimate:</strong> Kinetic predictions calculated via Arrhenius temperature dependency (Q10=2.2) and steady-state Fickian barrier permeation models. Clearly labeled as engineering projections.
            </span>
          </div>

          {/* Main KPI Row: Predicted Days, Limiting Factor, Improvement */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
            
            {/* KPI 1: Predicted Shelf Life */}
            <div className="card" style={{ border: '2px solid #059669', background: 'var(--bg-surface)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Predicted Acceptable Shelf Life
                </span>
                <span className="badge-emerald">{prediction.confidence}</span>
              </div>

              <div style={{ fontSize: '2.8rem', fontWeight: 800, color: '#064E3B', lineHeight: 1.1, marginBottom: '0.35rem' }}>
                {prediction.predictedShelfLifeDays} <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Days</span>
              </div>

              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Approx. {(prediction.predictedShelfLifeDays / 30).toFixed(1)} months under {testTemp}°C storage
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={16} color="#059669" />
                <span style={{ fontSize: '0.8rem', color: '#047857', fontWeight: 700 }}>
                  {prediction.improvementMultiplier}x shelf life extension vs unpackaged commodity
                </span>
              </div>
            </div>

            {/* KPI 2: Primary Limiting Factor */}
            <div className="card" style={{ border: '1.5px solid #FDE68A', background: '#FFFDF5' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#B45309' }}>
                <AlertTriangle size={18} />
                <span style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  Primary Limiting Degradation Factor
                </span>
              </div>

              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#92400E', marginBottom: '0.5rem' }}>
                {prediction.primaryLimitingFactor}
              </div>

              <p style={{ fontSize: '0.82rem', color: '#78350F', lineHeight: 1.45 }}>
                {prediction.factorExplanation}
              </p>
            </div>

            {/* KPI 3: Side-by-Side Comparison */}
            <div className="card" style={{ background: 'var(--bg-surface)' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                Packaging Performance Comparison
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Unpackaged / Ambient Baseline:</span>
                    <span style={{ fontWeight: 700, color: '#DC2626' }}>{prediction.baselineUnpackagedDays} Days</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: '#FEE2E2', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${Math.min(100, (prediction.baselineUnpackagedDays / prediction.predictedShelfLifeDays) * 100)}%`, height: '100%', background: '#EF4444' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Target Shelf Life:</span>
                    <span style={{ fontWeight: 700 }}>{foodProfile.targetShelfLifeDays} Days</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: '#E2E8F0', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${Math.min(100, (foodProfile.targetShelfLifeDays / prediction.predictedShelfLifeDays) * 100)}%`, height: '100%', background: '#64748B' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                    <span style={{ color: '#064E3B', fontWeight: 700 }}>Engineered Packaging Solution:</span>
                    <span style={{ fontWeight: 800, color: '#059669' }}>{prediction.predictedShelfLifeDays} Days</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: '#D1FAE5', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: '100%', height: '100%', background: '#059669' }} />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Degradation Timeline Curve Visualizer */}
          <section className="card" style={{ marginBottom: '2.5rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#064E3B' }}>
                Sensory Quality Degradation Curve Over Time
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Projection of sensory quality index (100% fresh down to commercial sensory rejection at &lt;60% quality index)
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${prediction.timelinePoints.length}, 1fr)`, gap: '0.75rem', alignItems: 'flex-end', minHeight: '180px', padding: '1rem 0' }}>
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
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.1rem', maxWidth: '80px', lineHeight: 1.2 }}>
                      {point.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <button 
              className="btn-secondary" 
              onClick={() => setActiveView('intelligence')}
            >
              <span>← Back to Intelligence</span>
            </button>
            {packagingResult && (
              <button 
                className="btn-primary" 
                onClick={() => finalizeSolution()}
                style={{ background: '#059669' }}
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
