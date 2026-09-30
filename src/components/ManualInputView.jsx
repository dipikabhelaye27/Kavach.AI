import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FOOD_COMMODITIES, 
  PRODUCT_FORMS, 
  STORAGE_TYPES, 
  TRANSPORT_CONDITIONS, 
  COST_PRIORITIES, 
  SUSTAINABILITY_PREFERENCES,
  PACKAGING_FORMATS 
} from '../data/foodCommoditiesDb';
import { 
  Leaf, 
  Thermometer, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  Sliders,
  HelpCircle
} from 'lucide-react';
import { generateAnalysisId } from '../engine/calculationEngine';

export default function ManualInputView() {
  const { foodProfile, setFoodProfile, setActiveView } = useApp();

  // Wizard Steps: 1: Food & Form, 2: Environment & Storage, 3: Priorities & Preferences
  const [currentStep, setCurrentStep] = useState(1);

  // Local form state initialized from current foodProfile
  const [formData, setFormData] = useState({
    commodityName: foodProfile.commodityName || 'Cherry Tomatoes',
    commodityId: foodProfile.commodityId || 'cherry_tomato',
    category: foodProfile.category || 'Fresh Fruits & Vegetables',
    productForm: foodProfile.productForm || 'fresh',
    isFreshProduce: foodProfile.isFreshProduce ?? true,
    moistureContent: foodProfile.moistureContent ?? 94.2,
    waterActivity: foodProfile.waterActivity ?? 0.99,
    fatContent: foodProfile.fatContent ?? 0.2,
    pH: foodProfile.pH ?? 4.4,
    respirationRate: foodProfile.respirationRate ?? 18.5,
    storageType: foodProfile.storageType || 'chilled',
    temperatureC: foodProfile.temperatureC ?? 8,
    relativeHumidity: foodProfile.relativeHumidity ?? 90,
    targetShelfLifeDays: foodProfile.targetShelfLifeDays ?? 16,
    transportCondition: foodProfile.transportCondition || 'cold_chain',
    costPriority: foodProfile.costPriority || 'balanced',
    sustainabilityPreference: foodProfile.sustainabilityPreference || 'recyclable_mono',
    existingPackaging: foodProfile.existingPackaging || 'Plastic clamshell with large punch holes',
    packagingFormat: foodProfile.packagingFormat || 'thermoformed_tray',
    localMaterialPreference: foodProfile.localMaterialPreference ?? true
  });

  // When user selects a known commodity, auto-populate estimated baseline values
  const handleSelectPredefined = (comId) => {
    const found = FOOD_COMMODITIES.find(c => c.id === comId);
    if (!found) return;

    setFormData(prev => ({
      ...prev,
      commodityId: found.id,
      commodityName: found.name,
      category: found.category,
      productForm: found.defaultForm,
      isFreshProduce: found.isFreshProduce,
      moistureContent: found.typicalMoisture,
      waterActivity: found.waterActivity,
      fatContent: found.fatContent,
      pH: found.pH,
      respirationRate: found.respirationData?.respirationRate_4C || null,
      storageType: found.defaultStorage.type,
      temperatureC: found.defaultStorage.temperatureC,
      relativeHumidity: found.defaultStorage.relativeHumidity,
      targetShelfLifeDays: found.defaultStorage.targetShelfLifeDays,
      transportCondition: found.defaultStorage.transportCondition,
      existingPackaging: found.baselinePackaging
    }));
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'productForm') {
        const isFresh = value === 'fresh' || value === 'cut_minimally_processed';
        updated.isFreshProduce = isFresh;
        if (!isFresh) {
          updated.respirationRate = null;
        }
      }
      return updated;
    });
  };

  const handleSubmitToReview = () => {
    const newAnalysisId = generateAnalysisId(formData.commodityName);
    
    // Mark provenance: user-provided vs engine-estimated
    const provenance = {
      commodityName: 'user-provided',
      productForm: 'user-provided',
      moistureContent: 'user-provided',
      waterActivity: 'engine-estimated',
      fatContent: 'user-provided',
      pH: 'engine-estimated',
      respirationRate: formData.isFreshProduce ? 'engine-estimated' : null,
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
    };

    setFoodProfile({
      ...formData,
      analysisId: newAnalysisId,
      provenance
    });

    setActiveView('review');
  };

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      
      {/* Step Header */}
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <span className="badge-emerald" style={{ marginBottom: '0.75rem' }}>
          Manual Input Mode • Guided Setup
        </span>
        <h1 style={{ fontSize: '2.2rem', color: '#064E3B', marginBottom: '0.4rem' }}>
          Tell us what you're packaging
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
          Enter only practical details you know. The engine calculates all technical parameters like OTR, WVTR and gas permeation automatically.
        </p>

        {/* Wizard Progress Indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', marginTop: '1.75rem' }}>
          {[
            { step: 1, label: 'Product & Form' },
            { step: 2, label: 'Storage & Transit' },
            { step: 3, label: 'Priorities & Format' }
          ].map((s) => (
            <div 
              key={s.step} 
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
              onClick={() => setCurrentStep(s.step)}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.85rem',
                background: currentStep === s.step ? '#064E3B' : currentStep > s.step ? '#10B981' : 'var(--bg-muted)',
                color: currentStep >= s.step ? '#FFF' : 'var(--text-muted)'
              }}>
                {currentStep > s.step ? '✓' : s.step}
              </div>
              <span style={{ 
                fontSize: '0.85rem', 
                fontWeight: currentStep === s.step ? 700 : 500,
                color: currentStep === s.step ? '#064E3B' : 'var(--text-muted)'
              }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Wizard Card */}
      <div className="card">

        {/* STEP 1: Product & Form */}
        {currentStep === 1 && (
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#064E3B' }}>
              Step 1: Product Identity & Physical Form
            </h2>

            {/* Quick commodity selector pills */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="input-label">Select standard commodity or type custom name:</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {FOOD_COMMODITIES.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectPredefined(c.id)}
                    style={{
                      background: formData.commodityId === c.id ? '#ECFDF5' : 'var(--bg-muted)',
                      border: formData.commodityId === c.id ? '1.5px solid #059669' : '1px solid var(--border-medium)',
                      color: formData.commodityId === c.id ? '#064E3B' : 'var(--text-secondary)',
                      padding: '0.4rem 0.8rem',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <span>{c.image}</span>
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Commodity Name Input */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="input-label">Food Commodity Name</label>
              <input
                type="text"
                className="input-field"
                value={formData.commodityName}
                onChange={(e) => handleFormChange('commodityName', e.target.value)}
                placeholder="e.g. Organic Alphonso Mango, Roasted Cashews, Turmeric Powder"
              />
            </div>

            {/* Product Form Grid */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="input-label">Product Form</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
                {PRODUCT_FORMS.map(pf => {
                  const isSelected = formData.productForm === pf.id;
                  return (
                    <div
                      key={pf.id}
                      onClick={() => handleFormChange('productForm', pf.id)}
                      style={{
                        padding: '0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid #047857' : '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--bg-accent-soft)' : 'var(--bg-surface)',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                        <span style={{ fontSize: '1.2rem' }}>{pf.icon}</span>
                        <span style={{ fontWeight: 700, fontSize: '0.88rem', color: isSelected ? '#047857' : 'var(--text-main)' }}>
                          {pf.label}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pf.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Product Properties (Only relevant properties asked) */}
            <div className="card-subtle" style={{ background: 'var(--bg-subtle)', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <ShieldCheck size={18} color="#047857" />
                <h3 style={{ fontSize: '0.95rem', color: '#064E3B' }}>Known Product Attributes (Optional / Auto-Estimated)</h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="input-label" style={{ fontSize: '0.8rem' }}>Approx. Moisture (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="input-field"
                    value={formData.moistureContent}
                    onChange={(e) => handleFormChange('moistureContent', parseFloat(e.target.value) || 0)}
                  />
                  <span className="input-helper">Fresh: 80-95%, Snacks: 2-5%</span>
                </div>

                <div>
                  <label className="input-label" style={{ fontSize: '0.8rem' }}>Approx. Fat / Oil (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="input-field"
                    value={formData.fatContent}
                    onChange={(e) => handleFormChange('fatContent', parseFloat(e.target.value) || 0)}
                  />
                  <span className="input-helper">Nuts/Chips: 25-50%, Produce: &lt;1%</span>
                </div>

                {formData.isFreshProduce && (
                  <div>
                    <label className="input-label" style={{ fontSize: '0.8rem' }}>Respiration Level</label>
                    <select
                      className="select-field"
                      value={formData.respirationRate > 30 ? 'high' : 'moderate'}
                      onChange={(e) => handleFormChange('respirationRate', e.target.value === 'high' ? 45 : 20)}
                    >
                      <option value="moderate">Moderate (Tomatoes, Mangoes)</option>
                      <option value="high">High (Cut greens, Mushrooms, Berries)</option>
                    </select>
                    <span className="input-helper">Triggers breathable film logic</span>
                  </div>
                )}
              </div>
            </div>

            {/* Next Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn-primary" onClick={() => setCurrentStep(2)}>
                <span>Next: Storage & Transit</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Storage & Transit */}
        {currentStep === 2 && (
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#064E3B' }}>
              Step 2: Storage Conditions & Target Shelf Life
            </h2>

            {/* Storage Type */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="input-label">Storage Environment Type</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
                {STORAGE_TYPES.map(st => {
                  const isSelected = formData.storageType === st.id;
                  return (
                    <div
                      key={st.id}
                      onClick={() => {
                        handleFormChange('storageType', st.id);
                        if (st.id === 'chilled') handleFormChange('temperatureC', 6);
                        if (st.id === 'ambient') handleFormChange('temperatureC', 25);
                        if (st.id === 'frozen') handleFormChange('temperatureC', -18);
                      }}
                      style={{
                        padding: '0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid #047857' : '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--bg-accent-soft)' : 'var(--bg-surface)',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.2rem' }}>
                        {st.label}
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{st.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Storage Temperature & RH Sliders */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <label className="input-label">Storage Temperature</label>
                  <span style={{ fontWeight: 700, color: '#064E3B' }}>{formData.temperatureC}°C</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="45"
                  className="range-slider"
                  value={formData.temperatureC}
                  onChange={(e) => handleFormChange('temperatureC', parseInt(e.target.value, 10))}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  <span>-20°C (Frozen)</span>
                  <span>4°C (Chilled)</span>
                  <span>25°C (Ambient)</span>
                  <span>40°C (Hot)</span>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <label className="input-label">Relative Humidity (RH)</label>
                  <span style={{ fontWeight: 700, color: '#064E3B' }}>{formData.relativeHumidity}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="98"
                  className="range-slider"
                  value={formData.relativeHumidity}
                  onChange={(e) => handleFormChange('relativeHumidity', parseInt(e.target.value, 10))}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  <span>30% (Dry)</span>
                  <span>65% (Standard)</span>
                  <span>90%+ (High produce RH)</span>
                </div>
              </div>
            </div>

            {/* Target Shelf Life Days */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="input-label">Target Shelf Life (Days)</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input
                  type="number"
                  min="1"
                  max="730"
                  className="input-field"
                  style={{ width: '140px' }}
                  value={formData.targetShelfLifeDays}
                  onChange={(e) => handleFormChange('targetShelfLifeDays', parseInt(e.target.value, 10) || 1)}
                />
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  ≈ {(formData.targetShelfLifeDays / 30).toFixed(1)} months
                </span>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  {[14, 30, 90, 180, 365].map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => handleFormChange('targetShelfLifeDays', d)}
                      style={{
                        padding: '0.25rem 0.6rem',
                        fontSize: '0.78rem',
                        borderRadius: 'var(--radius-pill)',
                        border: '1px solid var(--border-medium)',
                        background: formData.targetShelfLifeDays === d ? '#ECFDF5' : 'var(--bg-surface)',
                        color: formData.targetShelfLifeDays === d ? '#064E3B' : 'var(--text-secondary)',
                        cursor: 'pointer'
                      }}
                    >
                      {d}d
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Transportation Conditions */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="input-label">Transportation & Supply Chain Stress</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
                {TRANSPORT_CONDITIONS.map(tc => {
                  const isSelected = formData.transportCondition === tc.id;
                  return (
                    <div
                      key={tc.id}
                      onClick={() => handleFormChange('transportCondition', tc.id)}
                      style={{
                        padding: '0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid #047857' : '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--bg-accent-soft)' : 'var(--bg-surface)',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.85rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.2rem' }}>
                        {tc.label}
                      </div>
                      <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{tc.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Wizard Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
              <button className="btn-secondary" onClick={() => setCurrentStep(1)}>
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>
              <button className="btn-primary" onClick={() => setCurrentStep(3)}>
                <span>Next: Priorities & Format</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Priorities & Preferences */}
        {currentStep === 3 && (
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#064E3B' }}>
              Step 3: Business Constraints, Sustainability & Format
            </h2>

            {/* Cost Priority */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="input-label">Cost Optimization Priority</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
                {COST_PRIORITIES.map(cp => {
                  const isSelected = formData.costPriority === cp.id;
                  return (
                    <div
                      key={cp.id}
                      onClick={() => handleFormChange('costPriority', cp.id)}
                      style={{
                        padding: '0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid #047857' : '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--bg-accent-soft)' : 'var(--bg-surface)',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.2rem' }}>
                        {cp.label}
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cp.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sustainability Preference */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="input-label">Circularity & Sustainability Preference</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
                {SUSTAINABILITY_PREFERENCES.map(sp => {
                  const isSelected = formData.sustainabilityPreference === sp.id;
                  return (
                    <div
                      key={sp.id}
                      onClick={() => handleFormChange('sustainabilityPreference', sp.id)}
                      style={{
                        padding: '0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid #047857' : '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--bg-accent-soft)' : 'var(--bg-surface)',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.2rem' }}>
                        {sp.label}
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{sp.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Packaging Format & Local Material Toggle */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div>
                <label className="input-label">Preferred Packaging Format</label>
                <select
                  className="select-field"
                  value={formData.packagingFormat}
                  onChange={(e) => handleFormChange('packagingFormat', e.target.value)}
                >
                  {PACKAGING_FORMATS.map(fmt => (
                    <option key={fmt.id} value={fmt.id}>
                      {fmt.icon} {fmt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="input-label">Existing Packaging in Use</label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.existingPackaging}
                  onChange={(e) => handleFormChange('existingPackaging', e.target.value)}
                  placeholder="e.g. Single layer LDPE pouch, None, Plastic clamshell"
                />
              </div>
            </div>

            {/* Regional / Local Material Preference Checkbox */}
            <div className="card-subtle" style={{ background: 'var(--bg-subtle)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <input
                type="checkbox"
                id="localMatPref"
                checked={formData.localMaterialPreference}
                onChange={(e) => handleFormChange('localMaterialPreference', e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: '#047857', cursor: 'pointer' }}
              />
              <label htmlFor="localMatPref" style={{ cursor: 'pointer', fontSize: '0.88rem', color: 'var(--text-main)' }}>
                <strong>Prioritize domestically converted & regionally available materials</strong>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Filters for Indian converter resins (IOCL, Reliance, Cosmo, UFlex) with short lead times and EPR compliance.
                </span>
              </label>
            </div>

            {/* Wizard Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
              <button className="btn-secondary" onClick={() => setCurrentStep(2)}>
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>
              <button className="btn-primary" onClick={handleSubmitToReview}>
                <span>Review & Verify Profile</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
