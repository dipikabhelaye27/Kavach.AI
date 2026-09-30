import React from 'react';
import { useApp, ROLES } from '../context/AppContext';
import { FOOD_COMMODITIES } from '../data/foodCommoditiesDb';
import { 
  ArrowRight, 
  UploadCloud, 
  Sparkles, 
  ShieldCheck, 
  Leaf, 
  Coins, 
  SlidersHorizontal, 
  QrCode, 
  FileText,
  Thermometer,
  Layers,
  Wind
} from 'lucide-react';

export default function HomeView() {
  const { 
    activeRole, 
    setActiveView, 
    setFoodProfile, 
    runIntelligenceAnalysis,
    savedAnalyses,
    loadSavedAnalysis 
  } = useApp();

  const currentRole = ROLES[activeRole] || ROLES.food_manufacturer;

  const handleQuickCommoditySelect = (commodity) => {
    const profile = {
      analysisId: `FP-2026-${commodity.id.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      commodityId: commodity.id,
      commodityName: commodity.name,
      category: commodity.category,
      productForm: commodity.defaultForm,
      isFreshProduce: commodity.isFreshProduce,
      moistureContent: commodity.typicalMoisture,
      waterActivity: commodity.waterActivity,
      fatContent: commodity.fatContent,
      pH: commodity.pH,
      respirationRate: commodity.respirationData?.respirationRate_4C || null,
      storageType: commodity.defaultStorage.type,
      temperatureC: commodity.defaultStorage.temperatureC,
      relativeHumidity: commodity.defaultStorage.relativeHumidity,
      targetShelfLifeDays: commodity.defaultStorage.targetShelfLifeDays,
      transportCondition: commodity.defaultStorage.transportCondition,
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: commodity.baselinePackaging,
      packagingFormat: commodity.isFreshProduce ? 'thermoformed_tray' : 'standup_pouch',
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
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
      
      {/* Hero Section */}
      <section style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }} className="badge-emerald">
          <Leaf size={14} />
          <span>Smart Food-Tech Packaging Decision Intelligence • SIH PS 326</span>
        </div>

        <h1 style={{ fontSize: '3.2rem', fontWeight: 800, color: '#064E3B', lineHeight: 1.18, marginBottom: '1.25rem' }}>
          KAVACH <br />
          <span style={{ color: '#059669', fontSize: '0.68em', display: 'block', marginTop: '0.4rem', fontWeight: 700 }}>
            Every food needs a Kavach suited to its properties and journey.
          </span>
        </h1>

        <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2.25rem' }}>
          Tell us what you're packaging. We translate food properties, respiration dynamics, storage conditions, and business priorities into an optimized, sustainable packaging solution.
        </p>

        {/* Two Prominent Entry Paths */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button 
            className="btn-primary" 
            style={{ padding: '0.85rem 1.85rem', fontSize: '1.02rem', borderRadius: 'var(--radius-lg)' }}
            onClick={() => setActiveView('manual_input')}
          >
            <Sparkles size={18} />
            <span>Start an Analysis</span>
            <ArrowRight size={16} />
          </button>

          <button 
            className="btn-secondary" 
            style={{ padding: '0.85rem 1.85rem', fontSize: '1.02rem', borderRadius: 'var(--radius-lg)' }}
            onClick={() => setActiveView('upload_input')}
          >
            <UploadCloud size={18} color="#047857" />
            <span>Upload Product Data (AI Extract)</span>
          </button>
        </div>

        {/* Role Persona Welcome Banner */}
        <div style={{ marginTop: '2.5rem', display: 'inline-block' }}>
          <div className="card-subtle" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 1.25rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Viewing workspace as:</span>
            <span style={{ fontWeight: 700, color: '#064E3B', fontSize: '0.88rem' }}>{currentRole.title}</span>
            <span style={{ color: 'var(--border-medium)' }}>•</span>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{currentRole.focusDesc}</span>
          </div>
        </div>
      </section>

      {/* Visual Journey: Product → Conditions → Requirements → Materials → Optimize → Finalize */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>The Intelligence Journey</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            From biological product vulnerabilities to verified traceability in six clear stages
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', 
          gap: '1rem' 
        }}>
          {[
            { step: '01', title: 'Product Profile', desc: 'Form, moisture, fat & respiration kinetics', icon: Leaf },
            { step: '02', title: 'Conditions', desc: 'Storage temp, RH & transport stress', icon: Thermometer },
            { step: '03', title: 'Requirements', desc: 'Engineered OTR, WVTR & seal specs', icon: ShieldCheck },
            { step: '04', title: 'Materials', desc: 'Polymer matching & multi-layer evaluation', icon: Layers },
            { step: '05', title: 'Optimize', desc: 'Cost, circularity & What-If simulation', icon: SlidersHorizontal },
            { step: '06', title: 'Finalize', desc: 'QR traceability & compliance dossier', icon: QrCode }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div 
                key={i} 
                className="card-subtle" 
                style={{ 
                  padding: '1.25rem 1rem', 
                  borderTop: '3px solid #059669',
                  background: 'var(--bg-surface)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#059669', letterSpacing: '0.05em' }}>
                    STEP {item.step}
                  </span>
                  <Icon size={18} color="#047857" />
                </div>
                <h3 style={{ fontSize: '0.98rem', marginBottom: '0.35rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Human Centered Quick Start: "What are we packaging today?" */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.6rem', color: '#064E3B' }}>What are we packaging today?</h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Select a pre-characterized commodity or initiate a custom analysis with your exact parameters.
            </p>
          </div>
          <button 
            className="btn-outline-emerald"
            onClick={() => setActiveView('manual_input')}
          >
            Custom Commodity Form →
          </button>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', 
          gap: '1.25rem' 
        }}>
          {FOOD_COMMODITIES.slice(0, 6).map((commodity) => (
            <div 
              key={commodity.id} 
              className="card"
              style={{ 
                cursor: 'pointer', 
                padding: '1.35rem',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
              onClick={() => handleQuickCommoditySelect(commodity)}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '2.2rem', lineHeight: 1 }}>{commodity.image}</span>
                  {commodity.isFreshProduce ? (
                    <span className="badge-emerald" style={{ fontSize: '0.7rem' }}>
                      <Wind size={12} /> Respiration Active
                    </span>
                  ) : (
                    <span className="badge-gray" style={{ fontSize: '0.7rem' }}>
                      {commodity.category.split('&')[0]}
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.08rem', color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  {commodity.name}
                </h3>

                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                  Default: {commodity.defaultStorage.temperatureC}°C • {commodity.defaultStorage.targetShelfLifeDays}d target
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                  {commodity.vulnerabilities.slice(0, 2).map((vuln, vIdx) => (
                    <span 
                      key={vIdx}
                      style={{ 
                        fontSize: '0.72rem', 
                        background: 'var(--bg-muted)', 
                        padding: '0.2rem 0.5rem', 
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      {vuln.length > 40 ? vuln.slice(0, 38) + '...' : vuln}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#047857' }}>
                  Run Packaging Intelligence
                </span>
                <ArrowRight size={14} color="#047857" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Analyses Showcase */}
      {savedAnalyses && savedAnalyses.length > 0 && (
        <section className="card" style={{ background: 'var(--bg-surface)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--text-main)' }}>Recent Verified Analyses</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Access previously optimized specifications, traceability QR codes, and downloadable dossiers.
              </p>
            </div>
            <button 
              className="btn-secondary" 
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
              onClick={() => setActiveView('my_analyses')}
            >
              View All ({savedAnalyses.length})
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
            {savedAnalyses.slice(0, 3).map((item) => (
              <div 
                key={item.id} 
                className="card-subtle"
                style={{ 
                  cursor: 'pointer',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-subtle)'
                }}
                onClick={() => loadSavedAnalysis(item)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, color: '#059669' }}>
                    {item.id}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.date}</span>
                </div>

                <h4 style={{ fontSize: '0.98rem', marginBottom: '0.35rem', color: 'var(--text-main)' }}>
                  {item.commodityName}
                </h4>

                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  Solution: {item.materialName}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                  <span className="badge-emerald" style={{ fontSize: '0.7rem' }}>Target: {item.shelfLife}</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{item.costEst}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
