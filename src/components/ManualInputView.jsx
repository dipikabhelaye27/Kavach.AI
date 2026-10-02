import React, { useState, useEffect } from 'react';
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
  Check,
  Sliders,
  HelpCircle,
  Zap,
  Info
} from 'lucide-react';
import { generateAnalysisId } from '../engine/calculationEngine';
import { inferFoodCommodityProfile } from '../engine/foodKnowledgeEngine';

export default function ManualInputView() {
  const { foodProfile, setFoodProfile, setActiveView } = useApp();

  // Wizard Steps: 1: Food & Form, 2: Environment & Storage, 3: Priorities & Preferences
  const [currentStep, setCurrentStep] = useState(1);
  const [detectionNotice, setDetectionNotice] = useState(null);
  const [step1Error, setStep1Error] = useState(null);

  // Scroll to top whenever step changes so user starts at the top of the next page/step
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [currentStep]);

  // Clean form state: start empty unless user previously edited this session
  const [formData, setFormData] = useState({
    commodityName: foodProfile?.userEdited ? (foodProfile.commodityName || '') : '',
    commodityId: foodProfile?.userEdited ? (foodProfile.commodityId || null) : null,
    category: foodProfile?.userEdited ? (foodProfile.category || '') : '',
    productForm: foodProfile?.userEdited ? (foodProfile.productForm || '') : '',
    isFreshProduce: foodProfile?.userEdited ? (foodProfile.isFreshProduce ?? false) : false,
    moistureContent: foodProfile?.userEdited ? (foodProfile.moistureContent ?? '') : '',
    waterActivity: foodProfile?.userEdited ? (foodProfile.waterActivity ?? '') : '',
    fatContent: foodProfile?.userEdited ? (foodProfile.fatContent ?? '') : '',
    pH: foodProfile?.userEdited ? (foodProfile.pH ?? '') : '',
    respirationRate: foodProfile?.userEdited ? (foodProfile.respirationRate ?? null) : null,
    storageType: foodProfile?.userEdited ? (foodProfile.storageType || '') : '',
    temperatureC: foodProfile?.userEdited ? (foodProfile.temperatureC ?? 25) : 25,
    relativeHumidity: foodProfile?.userEdited ? (foodProfile.relativeHumidity ?? 65) : 65,
    targetShelfLifeDays: foodProfile?.userEdited ? (foodProfile.targetShelfLifeDays ?? '') : '',
    transportCondition: foodProfile?.userEdited ? (foodProfile.transportCondition || '') : '',
    costPriority: foodProfile?.userEdited ? (foodProfile.costPriority || 'balanced') : 'balanced',
    sustainabilityPreference: foodProfile?.userEdited ? (foodProfile.sustainabilityPreference || 'recyclable_mono') : 'recyclable_mono',
    existingPackaging: foodProfile?.userEdited ? (foodProfile.existingPackaging || '') : '',
    packagingFormat: foodProfile?.userEdited ? (foodProfile.packagingFormat || 'standup_pouch') : 'standup_pouch',
    localMaterialPreference: foodProfile?.userEdited ? (foodProfile.localMaterialPreference ?? true) : true
  });

  // When user selects a known commodity, auto-populate estimated baseline values
  const handleSelectPredefined = (comId) => {
    const found = FOOD_COMMODITIES.find(c => c.id === comId);
    if (!found) return;

    setStep1Error(null);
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

    setDetectionNotice({
      name: found.name,
      category: found.category,
      isFresh: found.isFreshProduce,
      moisture: found.typicalMoisture,
      fat: found.fatContent
    });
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
    if (step1Error) setStep1Error(null);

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
    } else {
      setDetectionNotice(null);
      setFormData(prev => ({
        ...prev,
        commodityId: null
      }));
    }
  };

  const handleNextToStep2 = () => {
    if (!formData.commodityName || !formData.commodityName.trim()) {
      setStep1Error('Please enter a food commodity name or select one above to proceed.');
      return;
    }
    setStep1Error(null);
    setCurrentStep(2);
  };

  const handleSubmitToReview = () => {
    if (!formData.commodityName || !formData.commodityName.trim()) {
      setCurrentStep(1);
      setStep1Error('Please enter a food commodity name.');
      return;
    }

    const resolvedProductForm = formData.productForm || 'processed';
    const resolvedStorageType = formData.storageType || 'ambient';
    const resolvedTransport = formData.transportCondition || 'ambient_dry';
    const resolvedShelfLife = formData.targetShelfLifeDays ? Number(formData.targetShelfLifeDays) : 90;
    const resolvedMoisture = formData.moistureContent !== '' ? Number(formData.moistureContent) : 12;
    const resolvedFat = formData.fatContent !== '' ? Number(formData.fatContent) : 2;

    const newAnalysisId = generateAnalysisId(formData.commodityName);
    
    // Mark provenance: user-provided vs engine-estimated
    const provenance = {
      commodityName: 'user-provided',
      productForm: formData.productForm ? 'user-provided' : 'engine-estimated',
      moistureContent: formData.moistureContent !== '' ? 'user-provided' : 'engine-estimated',
      waterActivity: 'engine-estimated',
      fatContent: formData.fatContent !== '' ? 'user-provided' : 'engine-estimated',
      pH: 'engine-estimated',
      respirationRate: formData.isFreshProduce ? 'engine-estimated' : null,
      storageType: formData.storageType ? 'user-provided' : 'engine-estimated',
      temperatureC: 'user-provided',
      relativeHumidity: 'user-provided',
      targetShelfLifeDays: formData.targetShelfLifeDays ? 'user-provided' : 'engine-estimated',
      transportCondition: formData.transportCondition ? 'user-provided' : 'engine-estimated',
      costPriority: formData.costPriority || 'balanced',
      sustainabilityPreference: formData.sustainabilityPreference || 'recyclable_mono',
      existingPackaging: formData.existingPackaging || 'None / Not Specified',
      packagingFormat: formData.packagingFormat || 'standup_pouch',
      localMaterialPreference: formData.localMaterialPreference ?? true
    };

    setFoodProfile({
      ...formData,
      productForm: resolvedProductForm,
      storageType: resolvedStorageType,
      transportCondition: resolvedTransport,
      targetShelfLifeDays: resolvedShelfLife,
      moistureContent: resolvedMoisture,
      fatContent: resolvedFat,
      analysisId: newAnalysisId,
      provenance,
      isUserInitiated: true,
      userEdited: true
    });

    setActiveView('review');
  };

  // Helper active descriptors
  const selectedProductFormObj = PRODUCT_FORMS.find(pf => pf.id === formData.productForm);
  const selectedStorageTypeObj = STORAGE_TYPES.find(st => st.id === formData.storageType);
  const selectedTransportObj = TRANSPORT_CONDITIONS.find(tc => tc.id === formData.transportCondition);
  const selectedCostPriorityObj = COST_PRIORITIES.find(cp => cp.id === formData.costPriority);
  const selectedSustainabilityObj = SUSTAINABILITY_PREFERENCES.find(sp => sp.id === formData.sustainabilityPreference);

  return (
    <div style={{ maxWidth: '1020px', margin: '0 auto', padding: '1.5rem 1.5rem 3rem 1.5rem' }}>
      
      {/* Top Left Navigation Back Button: Glassmorphic Normal Back Arrow */}
      <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'flex-start' }}>
        <button 
          type="button" 
          className="glass-back-arrow-btn" 
          onClick={() => {
            if (currentStep > 1) {
              setCurrentStep(currentStep - 1);
            } else {
              setActiveView('intelligence');
            }
          }}
          title={currentStep > 1 ? 'Go to previous step' : 'Return to Packaging Intelligence'}
          aria-label="Go back"
        >
          <ArrowLeft size={20} strokeWidth={2.4} />
        </button>
      </div>

      {/* Top Header */}
      <div style={{ marginBottom: '1.75rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#064E3B', marginBottom: '0.4rem', fontWeight: 850, letterSpacing: '-0.025em' }}>
          Tell us what you're packaging
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.55 }}>
          Enter only practical details you know. The engine calculates all technical parameters like OTR, WVTR and gas permeation automatically.
        </p>

        {/* Wizard Progress Indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', marginTop: '1.5rem' }}>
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
                background: currentStep === s.step ? '#064E3B' : currentStep > s.step ? '#10B981' : '#E2E8F0',
                color: currentStep >= s.step ? '#FFF' : '#64748B',
                boxShadow: currentStep === s.step ? '0 3px 10px rgba(6, 78, 59, 0.25)' : 'none'
              }}>
                {currentStep > s.step ? <Check size={14} /> : s.step}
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

      {/* Main Wizard Canvas (Clean, modern, non-box layout) */}
      <div className="wizard-clean-canvas">

        {/* ========================================================================= */}
        {/* STEP 1: Product & Form                                                    */}
        {/* ========================================================================= */}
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
                      background: formData.commodityId === c.id ? '#ECFDF5' : '#F8FAFC',
                      border: formData.commodityId === c.id ? '1.5px solid #059669' : '1px solid #E2E8F0',
                      color: formData.commodityId === c.id ? '#064E3B' : '#475569',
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
                  <span>Smart Auto-Fill: Type any food (e.g. rice, wheat, chicken, mango...)</span>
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
                  borderRadius: '10px',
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
                      <span>Biochemical parameters calibrated automatically.</span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Physical Product Form - Sleek Segmented Ribbon (No box box) */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Physical Product Form</label>
              <div className="flow-segmented-ribbon">
                {PRODUCT_FORMS.map(pf => {
                  const isSelected = formData.productForm === pf.id;
                  return (
                    <button
                      key={pf.id}
                      type="button"
                      className={`flow-segmented-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => handleFormChange('productForm', pf.id)}
                    >
                      {isSelected && <span className="flow-active-indicator-dot" />}
                      <span>{pf.label}</span>
                    </button>
                  );
                })}
              </div>
              {selectedProductFormObj && (
                <div className="flow-selection-summary">
                  <Sparkles size={14} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>{selectedProductFormObj.label}:</strong> {selectedProductFormObj.desc}</span>
                </div>
              )}
            </div>

            {/* Dynamic Product Properties (Clean inline layout) */}
            <div style={{ marginBottom: '1.75rem', paddingTop: '0.5rem', borderTop: '1px dashed #E2E8F0' }}>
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
                    placeholder="e.g. 14.0"
                    onChange={(e) => handleFormChange('moistureContent', e.target.value === '' ? '' : parseFloat(e.target.value))}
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
                    placeholder="e.g. 2.5"
                    onChange={(e) => handleFormChange('fatContent', e.target.value === '' ? '' : parseFloat(e.target.value))}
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

            {/* Error notice if needed */}
            {step1Error && (
              <p style={{ color: '#DC2626', fontSize: '0.85rem', fontWeight: 600, margin: '0 0 0.75rem 0', textAlign: 'right' }}>
                {step1Error}
              </p>
            )}

            {/* Step 1 Navigation Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={() => setActiveView('intelligence')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.4rem', minHeight: '48px', fontSize: '0.92rem', fontWeight: 600 }}
              >
                <ArrowLeft size={16} />
                <span>Back to Packaging Intelligence</span>
              </button>
              
              <button 
                type="button" 
                className="btn-primary" 
                onClick={handleNextToStep2} 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', padding: '0.85rem 1.85rem', minHeight: '48px', fontSize: '0.96rem', fontWeight: 750 }}
              >
                <span>Next: Storage & Transit</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 2: Storage & Transit                                                 */}
        {/* ========================================================================= */}
        {currentStep === 2 && (
          <div>
            {/* Storage Type - Sleek Segmented Ribbon (No box box) */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Storage Environment Type</label>
              <div className="flow-segmented-ribbon">
                {STORAGE_TYPES.map(st => {
                  const isSelected = formData.storageType === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      className={`flow-segmented-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => {
                        handleFormChange('storageType', st.id);
                        if (st.id === 'chilled') handleFormChange('temperatureC', 6);
                        if (st.id === 'ambient') handleFormChange('temperatureC', 25);
                        if (st.id === 'frozen') handleFormChange('temperatureC', -18);
                      }}
                    >
                      {isSelected && <span className="flow-active-indicator-dot" />}
                      <span>{st.label}</span>
                    </button>
                  );
                })}
              </div>
              {selectedStorageTypeObj && (
                <div className="flow-selection-summary">
                  <Sparkles size={14} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>{selectedStorageTypeObj.label}:</strong> {selectedStorageTypeObj.desc}</span>
                </div>
              )}
            </div>

            {/* Storage Temperature & RH Sliders */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '1.75rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <label className="form-question-label" style={{ marginBottom: 0 }}>Storage Temperature</label>
                  <span style={{ fontWeight: 800, color: '#064E3B' }}>{formData.temperatureC}°C</span>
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
                  <span style={{ fontWeight: 800, color: '#064E3B' }}>{formData.relativeHumidity}%</span>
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
                  placeholder="e.g. 90"
                  onChange={(e) => handleFormChange('targetShelfLifeDays', e.target.value === '' ? '' : parseInt(e.target.value, 10))}
                />
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {formData.targetShelfLifeDays ? `≈ ${(formData.targetShelfLifeDays / 30).toFixed(1)} months` : '≈ — months'}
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
                        border: '1px solid #CBD5E1',
                        background: formData.targetShelfLifeDays === d ? '#ECFDF5' : '#FFFFFF',
                        color: formData.targetShelfLifeDays === d ? '#064E3B' : '#475569',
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

            {/* Transportation Conditions - Sleek Segmented Ribbon (No box box) */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Transportation & Supply Chain Stress</label>
              <div className="flow-segmented-ribbon">
                {TRANSPORT_CONDITIONS.map(tc => {
                  const isSelected = formData.transportCondition === tc.id;
                  return (
                    <button
                      key={tc.id}
                      type="button"
                      className={`flow-segmented-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => handleFormChange('transportCondition', tc.id)}
                    >
                      {isSelected && <span className="flow-active-indicator-dot" />}
                      <span>{tc.label}</span>
                    </button>
                  );
                })}
              </div>
              {selectedTransportObj && (
                <div className="flow-selection-summary">
                  <Sparkles size={14} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>{selectedTransportObj.label}:</strong> {selectedTransportObj.desc}</span>
                </div>
              )}
            </div>

            {/* Step 2 Navigation Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={() => setCurrentStep(1)} 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.4rem', minHeight: '48px', fontSize: '0.92rem', fontWeight: 600 }}
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>
              <button 
                type="button" 
                className="btn-primary" 
                onClick={() => setCurrentStep(3)} 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', padding: '0.85rem 1.85rem', minHeight: '48px', fontSize: '0.96rem', fontWeight: 750 }}
              >
                <span>Next: Priorities & Format</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 3: Priorities & Preferences                                          */}
        {/* ========================================================================= */}
        {currentStep === 3 && (
          <div>
            {/* Cost Priority - Sleek Segmented Ribbon (No box box) */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Cost Optimization Priority</label>
              <div className="flow-segmented-ribbon">
                {COST_PRIORITIES.map(cp => {
                  const isSelected = formData.costPriority === cp.id;
                  return (
                    <button
                      key={cp.id}
                      type="button"
                      className={`flow-segmented-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => handleFormChange('costPriority', cp.id)}
                    >
                      {isSelected && <span className="flow-active-indicator-dot" />}
                      <span>{cp.label}</span>
                    </button>
                  );
                })}
              </div>
              {selectedCostPriorityObj && (
                <div className="flow-selection-summary">
                  <Sparkles size={14} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>{selectedCostPriorityObj.label}:</strong> {selectedCostPriorityObj.desc}</span>
                </div>
              )}
            </div>

            {/* Sustainability Preference - Modern Flowing Chips (No box box) */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-question-label">Circularity & Sustainability Preference</label>
              <div className="flow-chips-wrap">
                {SUSTAINABILITY_PREFERENCES.map(sp => {
                  const isSelected = formData.sustainabilityPreference === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      className={`flow-chip-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => handleFormChange('sustainabilityPreference', sp.id)}
                    >
                      {isSelected && <span className="flow-active-indicator-dot" />}
                      <span>{sp.label}</span>
                    </button>
                  );
                })}
              </div>
              {selectedSustainabilityObj && (
                <div className="flow-selection-summary">
                  <Sparkles size={14} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>{selectedSustainabilityObj.label}:</strong> {selectedSustainabilityObj.desc}</span>
                </div>
              )}
            </div>

            {/* Packaging Format & Existing Packaging */}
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
            <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '1rem 1.15rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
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

            {/* Step 3 Navigation Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={() => setCurrentStep(2)} 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.4rem', minHeight: '48px', fontSize: '0.92rem', fontWeight: 600 }}
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>
              <button 
                type="button" 
                className="btn-primary" 
                onClick={handleSubmitToReview} 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', padding: '0.85rem 1.85rem', minHeight: '48px', fontSize: '0.96rem', fontWeight: 750 }}
              >
                <span>Review & Verify Profile</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
