import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Edit3, 
  Leaf, 
  Thermometer, 
  Truck, 
  Coins, 
  Recycle,
  CheckCircle2,
  FileText
} from 'lucide-react';

export default function ReviewScreen() {
  const { foodProfile, setFoodProfile, setActiveView, uploadedDocMeta } = useApp();

  const handleStartAnalysis = () => {
    setActiveView('processing');
  };

  const provenance = foodProfile.provenance || {};

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      
      {/* Review Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }} className="badge-emerald">
            <ShieldCheck size={14} />
            <span>Analysis Verification Gateway</span>
          </div>
          <h1 style={{ fontSize: '2.2rem', color: '#064E3B', marginBottom: '0.2rem' }}>
            Verify Food Profile & Storage Conditions
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Analysis ID: <strong style={{ fontFamily: 'var(--font-mono)', color: '#047857' }}>{foodProfile.analysisId}</strong>
            {uploadedDocMeta && (
              <span> • Extracted from <strong style={{ color: 'var(--text-main)' }}>{uploadedDocMeta.fileName}</strong></span>
            )}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className="btn-secondary" 
            onClick={() => setActiveView('manual_input')}
            style={{ padding: '0.6rem 1.1rem' }}
          >
            <Edit3 size={16} />
            <span>Modify Inputs</span>
          </button>
          <button 
            className="btn-primary" 
            onClick={handleStartAnalysis}
            style={{ padding: '0.6rem 1.4rem' }}
          >
            <Sparkles size={16} />
            <span>Run Packaging Intelligence</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Main Review Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
        
        {/* Section 1: Food Commodity Profile */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <div style={{ background: '#ECFDF5', padding: '0.45rem', borderRadius: 'var(--radius-sm)', color: '#047857' }}>
              <Leaf size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', color: '#064E3B' }}>Food Commodity Profile</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Biological & Chemical Characteristics</span>
            </div>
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
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <div style={{ background: '#EFF6FF', padding: '0.45rem', borderRadius: 'var(--radius-sm)', color: '#2563EB' }}>
              <Thermometer size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', color: '#1E3A8A' }}>Storage & Environment</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target shelf life & ambient factors</span>
            </div>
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
              <span className="badge-emerald" style={{ fontSize: '0.85rem', fontWeight: 700 }}>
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
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <div style={{ background: '#F0FDF4', padding: '0.45rem', borderRadius: 'var(--radius-sm)', color: '#16A34A' }}>
              <Recycle size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', color: '#14532D' }}>Priorities & Packaging Format</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Business constraints and circularity</span>
            </div>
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
              <span className="badge-emerald" style={{ fontSize: '0.75rem' }}>
                {foodProfile.localMaterialPreference ? 'Prioritized' : 'Standard Global'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Confirmation & Journey Banner */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)', color: '#FFFFFF', padding: '1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '0.3rem' }}>
            Ready to compute physical packaging requirements?
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#D1FAE5', maxWidth: '600px' }}>
            The engine will calculate required OTR, WVTR, seal integrity, and evaluate the packaging material knowledge base to determine the primary solution and trade-off alternatives.
          </p>
        </div>

        <button 
          className="btn-primary" 
          style={{ background: '#FFFFFF', color: '#064E3B', fontWeight: 700, padding: '0.8rem 1.6rem', boxShadow: '0 4px 14px rgba(0,0,0,0.15)' }}
          onClick={handleStartAnalysis}
        >
          <Sparkles size={18} color="#059669" />
          <span>Execute Intelligence Engine</span>
          <ArrowRight size={18} />
        </button>
      </div>

    </div>
  );
}
