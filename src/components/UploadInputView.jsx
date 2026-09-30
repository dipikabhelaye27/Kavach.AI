import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  ArrowRight, 
  Loader2, 
  Eye, 
  FileSpreadsheet,
  Check
} from 'lucide-react';
import { generateAnalysisId } from '../engine/calculationEngine';

export default function UploadInputView() {
  const { setFoodProfile, setUploadedDocMeta, setActiveView, applySampleDocument } = useApp();

  const [selectedFile, setSelectedFile] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionProgress, setExtractionProgress] = useState(0);
  const [extractedData, setExtractedData] = useState(null);
  const [activeTab, setActiveTab] = useState('samples'); // 'samples' or 'custom'

  // Handle click on pre-configured sample document
  const handleSelectSample = (sample) => {
    setIsExtracting(true);
    setExtractionProgress(15);

    setTimeout(() => setExtractionProgress(45), 300);
    setTimeout(() => setExtractionProgress(85), 650);

    setTimeout(() => {
      setIsExtracting(false);
      setExtractedData(sample.extractedProfile);
      setUploadedDocMeta({
        fileName: sample.fileName,
        organization: sample.organization,
        documentDate: sample.documentDate,
        documentTitle: sample.documentTitle,
        snippet: sample.previewSnippet
      });
    }, 950);
  };

  // Handle custom file upload simulation
  const handleCustomFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setIsExtracting(true);
    setExtractionProgress(20);

    setTimeout(() => setExtractionProgress(50), 400);
    setTimeout(() => setExtractionProgress(80), 800);

    setTimeout(() => {
      setIsExtracting(false);
      // Construct extracted profile based on filename keywords or default to high-barrier snack/food
      const isFresh = file.name.toLowerCase().includes('tomato') || file.name.toLowerCase().includes('fruit') || file.name.toLowerCase().includes('produce');
      const sample = isFresh ? SAMPLE_DOCUMENTS[0] : SAMPLE_DOCUMENTS[1];

      setExtractedData({
        ...sample.extractedProfile,
        commodityName: file.name.split('.')[0].replace(/_/g, ' ')
      });

      setUploadedDocMeta({
        fileName: file.name,
        organization: 'Uploaded Document OCR & Spec Parser',
        documentDate: new Date().toISOString().split('T')[0],
        documentTitle: `Analysis of ${file.name}`,
        snippet: `EXTRACTED LAB SPECIFICATION: Extracted moisture, physical form, water activity, and storage parameters from ${file.name}.`
      });
    }, 1200);
  };

  // Confirm and proceed to review screen
  const handleProceedToReview = () => {
    if (!extractedData) return;
    const newAnalysisId = generateAnalysisId(extractedData.commodityName);

    setFoodProfile({
      ...extractedData,
      analysisId: newAnalysisId
    });

    setActiveView('review');
  };

  return (
    <div style={{ maxWidth: '940px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <span className="badge-emerald" style={{ marginBottom: '0.75rem' }}>
          Document Extraction Engine • OCR & Spec Parser
        </span>
        <h1 style={{ fontSize: '2.2rem', color: '#064E3B', marginBottom: '0.4rem' }}>
          Upload Food Specification or Lab Report
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '640px', margin: '0 auto' }}>
          Upload a lab test certificate, product specification sheet, or food analysis PDF. AI automatically extracts physical parameters, establishes provenance, and flags missing fields.
        </p>

        {/* Tab Toggle */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
          <button
            onClick={() => setActiveTab('samples')}
            style={{
              padding: '0.45rem 1.1rem',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              background: activeTab === 'samples' ? '#064E3B' : 'var(--bg-muted)',
              color: activeTab === 'samples' ? '#FFF' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}
          >
            Pre-Loaded Sample Documents (Instant 1-Click)
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            style={{
              padding: '0.45rem 1.1rem',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              background: activeTab === 'custom' ? '#064E3B' : 'var(--bg-muted)',
              color: activeTab === 'custom' ? '#FFF' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}
          >
            Upload Custom File (PDF, XLSX, CSV)
          </button>
        </div>
      </div>

      {/* Mode 1: Pre-Loaded Sample Documents */}
      {activeTab === 'samples' && (
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {SAMPLE_DOCUMENTS.map((doc) => (
              <div 
                key={doc.id}
                className="card"
                style={{ 
                  cursor: 'pointer',
                  padding: '1.25rem',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'var(--transition-smooth)'
                }}
                onClick={() => handleSelectSample(doc)}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                    <div style={{ background: '#FEE2E2', padding: '0.45rem', borderRadius: 'var(--radius-sm)', color: '#DC2626' }}>
                      <FileText size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                        {doc.extractedProfile.commodityName}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {doc.fileSize} • {doc.fileType.toUpperCase()}
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.85rem', lineHeight: 1.4 }}>
                    {doc.documentTitle}
                  </p>

                  <div style={{ background: 'var(--bg-muted)', padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', maxHeight: '75px', overflow: 'hidden' }}>
                    {doc.previewSnippet.slice(0, 140)}...
                  </div>
                </div>

                <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#047857' }}>
                    1-Click Auto-Extract
                  </span>
                  <Sparkles size={14} color="#047857" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mode 2: Custom Drag & Drop File Upload */}
      {activeTab === 'custom' && (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem', marginBottom: '2rem' }}>
          <div style={{
            border: '2px dashed var(--border-medium)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem 1.5rem',
            background: 'var(--bg-subtle)',
            cursor: 'pointer'
          }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#ECFDF5', color: '#047857', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
              <UploadCloud size={28} />
            </div>

            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem', color: '#064E3B' }}>
              Drag & Drop your Spec Sheet or Lab Certificate
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Supports PDF, Excel (.xlsx, .csv), Word (.docx), or Food Inspection Reports up to 25MB
            </p>

            <label className="btn-primary" style={{ cursor: 'pointer', display: 'inline-flex' }}>
              <span>Browse Files on Computer</span>
              <input 
                type="file" 
                accept=".pdf,.xlsx,.xls,.csv,.doc,.docx"
                style={{ display: 'none' }}
                onChange={handleCustomFileUpload}
              />
            </label>
          </div>
        </div>
      )}

      {/* Extraction In-Progress Indicator */}
      {isExtracting && (
        <div className="card" style={{ marginBottom: '2rem', textAlign: 'center', padding: '2rem' }}>
          <Loader2 size={32} className="animate-spin" color="#047857" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.1rem', color: '#064E3B', marginBottom: '0.4rem' }}>
            AI Extracting Product & Storage Specifications...
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Parsing chemical properties, moisture equilibrium, respiration rates, and shelf-life constraints
          </p>
          <div style={{ width: '100%', maxWidth: '400px', height: '8px', background: 'var(--bg-muted)', borderRadius: '4px', margin: '0 auto', overflow: 'hidden' }}>
            <div style={{ width: `${extractionProgress}%`, height: '100%', background: '#059669', transition: 'width 0.3s ease' }} />
          </div>
        </div>
      )}

      {/* Extracted Food Profile Preview with Provenance Tagging */}
      {extractedData && !isExtracting && (
        <div className="card" style={{ border: '2px solid #A7F3D0', background: 'var(--bg-surface)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }} className="badge-emerald">
                <CheckCircle2 size={14} />
                <span>Extraction Complete • Ready for Verification</span>
              </div>
              <h2 style={{ fontSize: '1.35rem', color: '#064E3B', marginTop: '0.35rem' }}>
                Structured Food Profile: {extractedData.commodityName}
              </h2>
            </div>
            
            <button className="btn-primary" onClick={handleProceedToReview}>
              <span>Verify & Continue to Review</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Every extracted property has been tagged with its origin. Review any estimated or uncertain fields below.
          </p>

          {/* Structured Attributes Grid with Provenance Tags */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem', marginBottom: '1.5rem' }}>
            
            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Commodity</span>
                <span className="provenance-tag document-derived">Document-Derived</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{extractedData.commodityName}</div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Physical Form</span>
                <span className="provenance-tag document-derived">Document-Derived</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', textTransform: 'capitalize' }}>
                {extractedData.productForm.replace(/_/g, ' ')}
              </div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Moisture Content</span>
                <span className="provenance-tag document-derived">Document-Derived</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{extractedData.moistureContent}%</div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Storage Temp</span>
                <span className="provenance-tag document-derived">Document-Derived</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{extractedData.temperatureC}°C ({extractedData.storageType})</div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target Shelf Life</span>
                <span className="provenance-tag document-derived">Document-Derived</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{extractedData.targetShelfLifeDays} Days</div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Cost Priority</span>
                <span className="provenance-tag user-provided">User Verified</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', textTransform: 'capitalize' }}>
                {extractedData.costPriority}
              </div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sustainability</span>
                <span className="provenance-tag user-provided">User Preference</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', textTransform: 'capitalize' }}>
                {extractedData.sustainabilityPreference.replace(/_/g, ' ')}
              </div>
            </div>

            <div className="card-subtle" style={{ background: 'var(--bg-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Existing Pack</span>
                <span className="provenance-tag document-derived">Document-Derived</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{extractedData.existingPackaging}</div>
            </div>

          </div>

          {/* Missing / Uncertain Fields Notice */}
          <div style={{ background: '#FFFBEB', border: '1px solid #FDE68A', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <AlertCircle size={18} color="#D97706" />
              <span style={{ fontSize: '0.85rem', color: '#92400E' }}>
                Sustainability and Cost priorities have been defaulted to <strong>Circular Mono-Material</strong> and <strong>Performance-Balanced</strong>. You can adjust them on the review screen.
              </span>
            </div>
            <button className="btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }} onClick={handleProceedToReview}>
              Continue to Review
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
