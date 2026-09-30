import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FolderArchive, 
  Search, 
  Sparkles, 
  QrCode, 
  FileText, 
  Copy, 
  ArrowRight, 
  Calendar, 
  Layers, 
  Coins, 
  Recycle,
  Plus
} from 'lucide-react';
import { generateAnalysisId } from '../engine/calculationEngine';

export default function MyAnalysesView() {
  const { 
    savedAnalyses, 
    loadSavedAnalysis, 
    setActiveView, 
    setFoodProfile, 
    setIsReportModalOpen, 
    setActiveTraceabilityRecord, 
    setIsQrModalOpen 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Fresh Fruits & Vegetables', 'Processed & Snacks', 'Powders & Granules', 'Dairy & Liquids'];

  const filteredAnalyses = savedAnalyses.filter(item => {
    const matchesSearch = 
      item.commodityName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.materialName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;

    return matchesSearch && matchesCat;
  });

  const handleDuplicate = (item) => {
    if (!item.profile) return;
    const newId = generateAnalysisId(item.commodityName);
    const duplicatedProfile = {
      ...item.profile,
      analysisId: newId,
      commodityName: `${item.commodityName} (Copy)`
    };

    setFoodProfile(duplicatedProfile);
    setActiveView('review');
  };

  const handleViewQr = (item) => {
    if (item.traceabilityRecord) {
      setActiveTraceabilityRecord(item.traceabilityRecord);
    } else {
      setActiveTraceabilityRecord({
        analysisId: item.id,
        finalizedTimestamp: new Date().toISOString(),
        version: '1.0.4-PROD',
        commodity: { name: item.commodityName, form: item.profile?.productForm || 'standard' },
        storageConditions: {
          temperatureC: item.profile?.temperatureC || 20,
          relativeHumidity: item.profile?.relativeHumidity || 65,
          targetShelfLifeDays: parseInt(item.shelfLife, 10) || 30
        },
        packagingSolution: {
          materialName: item.materialName,
          structureCode: item.materialName,
          otr: 1.5,
          wvtr: 1.0,
          recyclabilityCode: 'RIC 4'
        },
        complianceStandards: ['FSSAI 2018 Registered', 'PWM Rules 2022 EPR Verified']
      });
    }
    setIsQrModalOpen(true);
  };

  const handleViewReport = (item) => {
    if (item.profile) {
      loadSavedAnalysis(item);
    }
    setIsReportModalOpen(true);
  };

  return (
    <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }} className="badge-emerald">
            <FolderArchive size={14} />
            <span>Digital Packaging Archive & Repository</span>
          </div>
          <h1 style={{ fontSize: '2.3rem', color: '#064E3B', marginBottom: '0.3rem' }}>
            My Verified Packaging Analyses
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Search, duplicate, export dossiers, and inspect QR traceability records for your finalized packaging formulations.
          </p>
        </div>

        <button 
          className="btn-primary" 
          onClick={() => setActiveView('manual_input')}
          style={{ padding: '0.65rem 1.25rem' }}
        >
          <Plus size={16} />
          <span>New Analysis</span>
        </button>
      </div>

      {/* Search and Category Filter Bar */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text"
              className="input-field"
              placeholder="Search by commodity, material structure, or analysis ID (e.g. FP-2026-TOM)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '38px' }}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-pill)',
                border: selectedCategory === cat ? '1px solid #059669' : '1px solid var(--border-medium)',
                background: selectedCategory === cat ? '#ECFDF5' : 'var(--bg-surface)',
                color: selectedCategory === cat ? '#064E3B' : 'var(--text-secondary)',
                fontWeight: selectedCategory === cat ? 700 : 500,
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Analyses Grid */}
      {filteredAnalyses.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
          <FolderArchive size={40} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '0.4rem' }}>No matching analyses found</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Try adjusting your search query or start a fresh packaging analysis.
          </p>
          <button className="btn-primary" onClick={() => setActiveView('manual_input')}>
            Start New Analysis
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {filteredAnalyses.map((item) => (
            <div 
              key={item.id}
              className="card"
              style={{
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'var(--transition-smooth)'
              }}
            >
              <div>
                {/* Card Top: ID & Date */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 800, color: '#047857' }}>
                    {item.id}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {item.date}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                  {item.commodityName}
                </h3>

                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                  Category: {item.category || 'Food Commodity'}
                </div>

                {/* Packaging Structure Box */}
                <div style={{ background: 'var(--bg-subtle)', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Selected Packaging Formulation:
                  </div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#064E3B', marginTop: '2px' }}>
                    {item.materialName}
                  </div>
                </div>

                {/* Attributes Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.78rem', marginBottom: '1.25rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Target Shelf Life:</span>
                    <div style={{ fontWeight: 700, color: '#059669' }}>{item.shelfLife}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Est. Packaging Cost:</span>
                    <div style={{ fontWeight: 700 }}>{item.costEst}</div>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Circularity:</span>
                    <div style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{item.sustainability}</div>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button 
                    className="btn-primary" 
                    onClick={() => loadSavedAnalysis(item)}
                    style={{ flex: 1, padding: '0.45rem', fontSize: '0.8rem' }}
                  >
                    <Sparkles size={14} />
                    <span>Open & Re-Simulate</span>
                  </button>

                  <button 
                    className="btn-secondary" 
                    onClick={() => handleDuplicate(item)}
                    style={{ padding: '0.45rem 0.65rem', fontSize: '0.8rem' }}
                    title="Duplicate into new analysis"
                  >
                    <Copy size={14} />
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button 
                    className="btn-secondary" 
                    onClick={() => handleViewQr(item)}
                    style={{ flex: 1, padding: '0.4rem', fontSize: '0.78rem' }}
                  >
                    <QrCode size={13} />
                    <span>QR Code</span>
                  </button>

                  <button 
                    className="btn-secondary" 
                    onClick={() => handleViewReport(item)}
                    style={{ flex: 1, padding: '0.4rem', fontSize: '0.78rem' }}
                  >
                    <FileText size={13} />
                    <span>Dossier</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
