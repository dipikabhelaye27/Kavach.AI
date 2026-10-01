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
  HelpCircle,
  Zap
} from 'lucide-react';
import { generateAnalysisId } from '../engine/calculationEngine';
import { inferFoodCommodityProfile } from '../engine/foodKnowledgeEngine';

export default function ManualInputView() {
  const { foodProfile, setFoodProfile, setActiveView } = useApp();

  // Wizard Steps: 1: Food & Form, 2: Environment & Storage, 3: Priorities & Preferences
  const [currentStep, setCurrentStep] = useState(1);
  const [detectionNotice, setDetectionNotice] = useState(null);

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

  const handleCommodityNameChange = (name) => {
    handleFormChange('commodityName', name);

    if (name.trim().length >= 3) {
      const inferred = inferFoodCommodityProfile(name);
      if (inferred) {
        setFormData(prev => ({
          ...prev,
          commodityId: inferred.commodityId,
          category: inferred.category,
          productForm: inferred.productForm,
          isFreshProduce: inferred.isFreshProduce,
          moistureContent: inferred.moistureContent,
          waterActivity: inferred.waterActivity,
          fatContent: inferred.fatContent,
          pH: inferred.pH,
          respirationRate: inferred.respirationRate,
          storageType: inferred.storageType,
          temperatureC: inferred.temperatureC,
          relativeHumidity: inferred.relativeHumidity,
          targetShelfLifeDays: inferred.targetShelfLifeDays,
          transportCondition: inferred.transportCondition,
          existingPackaging: inferred.existingPackaging,
          packagingFormat: inferred.packagingFormat
        }));

        setDetectionNotice({
          name: inferred.commodityName,
          category: inferred.category,
          isFresh: inferred.isFreshProduce,
          moisture: inferred.moistureContent,
          fat: inferred.fatContent
        });
      }
    }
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
        <h1 style={{ fontSize: '2.2rem', color: '#064E3B', marginBottom: '0.4rem', fontWeight: 850, letterSpacing: '-0.025em' }}>
          Tell us what you're packaging
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.55 }}>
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
                fontWeight: 750,
                fontSize: '0.85rem',
                background: currentStep === s.step ? '#064E3B' : currentStep > s.step ? '#10B981' : 'var(--bg-muted)',
                color: currentStep >= s.step ? '#FFF' : 'var(--text-muted)',
                boxShadow: currentStep === s.step ? '0 3px 10px rgba(6, 78, 59, 0.25)' : 'none'
              }}>
                {currentStep > s.step ? '✓' : s.step}
              </div>
              <span style={{ 
                fontSize: '0.85rem', 
                fontWeight: currentStep === s.step ? 750 : 500,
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
            {/* Quick commodity selector pills */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Select Standard Commodity or Enter Any Custom Food</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.65rem' }}>
                {FOOD_COMMODITIES.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectPredefined(c.id)}
                    style={{
                      background: formData.commodityId === c.id ? '#ECFDF5' : 'var(--bg-muted)',
                      border: formData.commodityId === c.id ? '1.5px solid #059669' : '1px solid var(--border-medium)',
                      color: formData.commodityId === c.id ? '#064E3B' : 'var(--text-secondary)',
                      padding: '0.45rem 0.85rem',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.84rem',
                      fontWeight: 650,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Commodity Name Input */}
            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                <label className="form-question-label" style={{ marginBottom: 0 }}>Food Commodity Name</label>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: '#047857', fontWeight: 600 }}>
                  <Sparkles size={13} color="#059669" />
                  <span>Smart Auto-Fill: Type any fresh or processed food (e.g. rice, wheat, chicken, mango...)</span>
                </span>
              </div>
              <input
                type="text"
                className="input-field"
                value={formData.commodityName}
                onChange={(e) => handleCommodityNameChange(e.target.value)}
                placeholder="e.g. Rice, Wheat Grain, Sweet Potato, Fresh Chicken Fillet, Turmeric..."
              />
              {detectionNotice && (
                <div style={{
                  marginTop: '0.65rem',
                  padding: '0.65rem 0.95rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%)',
                  border: '1px solid #A7F3D0',
                  color: '#065F46',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
                }}>
                  <Sparkles size={16} color="#059669" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Recognized: {detectionNotice.name}</strong> ({detectionNotice.category})
                    <span style={{ marginLeft: '0.5rem', color: '#047857' }}>
                      • Moisture: {detectionNotice.moisture}% • Fat: {detectionNotice.fat}% • Type: {detectionNotice.isFresh ? 'Fresh Living Produce' : 'Processed / Ambient'}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.74rem', color: '#059669', marginTop: '0.2rem' }}>
                      <Zap size={12} color="#059669" />
                      <span>Biochemical and storage parameters calibrated automatically below.</span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Product Form Grid */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Physical Product Form</label>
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
                      <div style={{ fontWeight: 750, fontSize: '0.9rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.25rem' }}>
                        {pf.label}
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{pf.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Product Properties */}
            <div className="card-subtle" style={{ background: 'var(--bg-subtle)', marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <ShieldCheck size={18} color="#047857" />
                <label className="form-question-label" style={{ marginBottom: 0, fontSize: '0.96rem' }}>
                  Known Product Attributes (Optional / Auto-Estimated)
                </label>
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
            {/* Storage Type */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Storage Environment Type</label>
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
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <div style={{ fontWeight: 750, fontSize: '0.9rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.2rem' }}>
                        {st.label}
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{st.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Storage Temperature & RH Sliders */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '1.75rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <label className="form-question-label" style={{ marginBottom: 0 }}>Storage Temperature</label>
                  <span style={{ fontWeight: 750, color: '#064E3B' }}>{formData.temperatureC}°C</span>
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
                  <label className="form-question-label" style={{ marginBottom: 0 }}>Relative Humidity (RH)</label>
                  <span style={{ fontWeight: 750, color: '#064E3B' }}>{formData.relativeHumidity}%</span>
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
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Target Shelf Life (Days)</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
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
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {[14, 30, 90, 180, 365].map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => handleFormChange('targetShelfLifeDays', d)}
                      style={{
                        padding: '0.3rem 0.65rem',
                        fontSize: '0.78rem',
                        borderRadius: 'var(--radius-pill)',
                        border: '1px solid var(--border-medium)',
                        background: formData.targetShelfLifeDays === d ? '#ECFDF5' : 'var(--bg-surface)',
                        color: formData.targetShelfLifeDays === d ? '#064E3B' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        fontWeight: 650
                      }}
                    >
                      {d}d
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Transportation Conditions */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Transportation & Supply Chain Stress</label>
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
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <div style={{ fontWeight: 750, fontSize: '0.88rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.2rem' }}>
                        {tc.label}
                      </div>
                      <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', margin: 0 }}>{tc.desc}</p>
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
            {/* Cost Priority */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Cost Optimization Priority</label>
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
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <div style={{ fontWeight: 750, fontSize: '0.88rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.2rem' }}>
                        {cp.label}
                      </div>
                      <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', margin: 0 }}>{cp.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sustainability Preference */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Circularity & Sustainability Preference</label>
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
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <div style={{ fontWeight: 750, fontSize: '0.88rem', color: isSelected ? '#047857' : 'var(--text-main)', marginBottom: '0.2rem' }}>
                        {sp.label}
                      </div>
                      <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', margin: 0 }}>{sp.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Packaging Format & Local Material Toggle */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '1.75rem' }}>
              <div>
                <label className="form-question-label">Preferred Packaging Format</label>
                <select
                  className="select-field"
                  value={formData.packagingFormat}
                  onChange={(e) => handleFormChange('packagingFormat', e.target.value)}
                >
                  {PACKAGING_FORMATS.map(fmt => (
                    <option key={fmt.id} value={fmt.id}>
                      {fmt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-question-label">Existing Packaging in Use</label>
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
