import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  ArrowRight, 
  Edit3 
} from 'lucide-react';

export default function ReviewScreen() {
  const { foodProfile, setFoodProfile, setActiveView, uploadedDocMeta } = useApp();

  const handleStartAnalysis = () => {
    setActiveView('processing');
  };

  const provenance = foodProfile.provenance || {};

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '1.25rem 1.5rem 2rem 1.5rem' }}>
      
      {/* Review Header (Clean, badge removed, top buttons moved below preview) */}
      <div style={{ marginBottom: '1.25rem' }}>
        <h1 style={{ fontSize: '2.1rem', color: '#064E3B', margin: '0 0 0.25rem 0', fontWeight: 850, letterSpacing: '-0.025em' }}>
          Verify Food Profile & Storage Conditions
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: 0 }}>
          Analysis ID: <strong style={{ fontFamily: 'var(--font-mono)', color: '#047857' }}>{foodProfile.analysisId}</strong>
          {uploadedDocMeta && (
            <span> • Extracted from <strong style={{ color: 'var(--text-main)' }}>{uploadedDocMeta.fileName}</strong></span>
          )}
        </p>
      </div>

      {/* Main Review Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.15rem', marginBottom: '1.5rem' }}>
        
        {/* Section 1: Food Commodity Profile */}
        <div className="card" style={{ padding: '1.35rem 1.35rem' }}>
          <div style={{ marginBottom: '0.95rem' }}>
            <h3 style={{ fontSize: '1.05rem', color: '#064E3B', fontWeight: 800, margin: '0 0 0.2rem 0' }}>
              Food Commodity Profile
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Biological & Chemical Characteristics
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Commodity</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{foodProfile.commodityName}</span>
                <div style={{ marginTop: '2px' }}>
                  <span className={`provenance-tag ${provenance.commodityName || 'user-provided'}`}>
                    {provenance.commodityName || 'User Provided'}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Physical Form</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 600, fontSize: '0.88rem', textTransform: 'capitalize' }}>
                  {foodProfile.productForm?.replace(/_/g, ' ')}
                </span>
                <div style={{ marginTop: '2px' }}>
                  <span className={`provenance-tag ${provenance.productForm || 'user-provided'}`}>
                    {provenance.productForm || 'User Provided'}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Moisture Content</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{foodProfile.moistureContent}%</span>
                <div style={{ marginTop: '2px' }}>
                  <span className={`provenance-tag ${provenance.moistureContent || 'engine-estimated'}`}>
                    {provenance.moistureContent || 'Engine Estimated'}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Respiration Flux</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                  {foodProfile.isFreshProduce ? `${foodProfile.respirationRate || 20} mg CO2/kg·h` : 'Non-Living (Inactive)'}
                </span>
                {foodProfile.isFreshProduce && (
                  <div style={{ marginTop: '2px' }}>
                    <span className="badge-emerald" style={{ fontSize: '0.68rem' }}>Living Tissue</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Storage & Environmental Conditions */}
        <div className="card" style={{ padding: '1.35rem 1.35rem' }}>
          <div style={{ marginBottom: '0.95rem' }}>
            <h3 style={{ fontSize: '1.05rem', color: '#1E3A8A', fontWeight: 800, margin: '0 0 0.2rem 0' }}>
              Storage & Environment
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Target shelf life & ambient factors
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Storage Regime</span>
              <span style={{ fontWeight: 700, fontSize: '0.9rem', textTransform: 'capitalize' }}>
                {foodProfile.storageType} ({foodProfile.temperatureC}°C)
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Relative Humidity</span>
              <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{foodProfile.relativeHumidity}% RH</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Target Shelf Life</span>
              <span className="badge-emerald" style={{ fontSize: '0.85rem', fontWeight: 750 }}>
                {foodProfile.targetShelfLifeDays} Days ({Math.round(foodProfile.targetShelfLifeDays / 30 * 10) / 10} mo)
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Transport Channel</span>
              <span style={{ fontWeight: 600, fontSize: '0.88rem', textTransform: 'capitalize' }}>
                {foodProfile.transportCondition?.replace(/_/g, ' ')}
              </span>
            </div>
          </div>
        </div>

        {/* Section 3: Priorities & Circularity */}
        <div className="card" style={{ padding: '1.35rem 1.35rem' }}>
          <div style={{ marginBottom: '0.95rem' }}>
            <h3 style={{ fontSize: '1.05rem', color: '#14532D', fontWeight: 800, margin: '0 0 0.2rem 0' }}>
              Priorities & Packaging Format
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Business constraints and circularity
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Cost Strategy</span>
              <span style={{ fontWeight: 700, fontSize: '0.9rem', textTransform: 'capitalize' }}>
                {foodProfile.costPriority}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Circularity Preference</span>
              <span style={{ fontWeight: 600, fontSize: '0.88rem', textTransform: 'capitalize' }}>
                {foodProfile.sustainabilityPreference?.replace(/_/g, ' ')}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Packaging Format</span>
              <span style={{ fontWeight: 600, fontSize: '0.88rem', textTransform: 'capitalize' }}>
                {foodProfile.packagingFormat?.replace(/_/g, ' ')}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Local Indian Sourcing</span>
              <span className="badge-emerald" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                {foodProfile.localMaterialPreference ? 'Prioritized' : 'Standard Global'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Action Bar: Prominent, Highlighted Hero CTA without Scrolling */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingTop: '1.25rem', 
        borderTop: '1px solid #E2D9CC' 
      }}>
        <button 
          type="button"
          className="btn-secondary" 
          onClick={() => setActiveView('manual_input')}
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            padding: '0.75rem 1.4rem', 
            minHeight: '48px', 
            fontSize: '0.92rem', 
            fontWeight: 700, 
            borderRadius: '12px' 
          }}
        >
          <Edit3 size={16} />
          <span>Modify Inputs</span>
        </button>

        <button 
          type="button"
          className="btn-run-intelligence-hero" 
          onClick={handleStartAnalysis}
        >
          <Sparkles size={19} />
          <span>Run Packaging Intelligence</span>
          <ArrowRight size={18} />
        </button>
      </div>

    </div>
  );
}
