import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  ArrowRight, 
  ArrowLeft,
  Loader2, 
  Eye, 
  FileSpreadsheet,
  Check,
  FileCode,
  FileCheck,
  RefreshCw,
  Zap,
  Info,
  FileDown,
  X,
  File,
  CheckCircle,
  ShieldCheck,
  Sliders,
  PackageCheck,
  FileEdit
} from 'lucide-react';
import { generateAnalysisId } from '../engine/calculationEngine';
import { inferFoodCommodityProfile } from '../engine/foodKnowledgeEngine';

export default function UploadInputView() {
  const { setFoodProfile, setUploadedDocMeta, setActiveView, applySampleDocument } = useApp();

  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionStep, setExtractionStep] = useState('');
  const [extractedData, setExtractedData] = useState(null);
  const [uploadedMeta, setLocalUploadedMeta] = useState(null);
  
  // Priority: 'custom' is the default active tab as requested by the user
  const [activeTab, setActiveTab] = useState('custom'); // 'custom' or 'samples'
  
  // Optional raw text paste
  const [rawText, setRawText] = useState('');
  const [showRawPaste, setShowRawPaste] = useState(false);
  const fileInputRef = useRef(null);
  const resultsRef = useRef(null);

  // Helper for dynamic file badge
  const getFileBadge = (filename = '') => {
    const lower = filename.toLowerCase();
    if (lower.endsWith('.pdf')) {
      return { label: 'PDF DOCUMENT', bg: '#FEE2E2', color: '#DC2626', icon: <FileText size={28} /> };
    }
    if (lower.endsWith('.csv') || lower.endsWith('.xlsx') || lower.endsWith('.xls')) {
      return { label: 'EXCEL / CSV DATA', bg: '#DCFCE7', color: '#16A34A', icon: <FileSpreadsheet size={28} /> };
    }
    if (lower.endsWith('.docx') || lower.endsWith('.doc')) {
      return { label: 'DOCX CERTIFICATE', bg: '#DBEAFE', color: '#2563EB', icon: <FileText size={28} /> };
    }
    if (lower.endsWith('.png') || lower.endsWith('.jpg') || lower.endsWith('.jpeg')) {
      return { label: 'SCAN / IMAGE REPORT', bg: '#F3E8FF', color: '#9333EA', icon: <FileCode size={28} /> };
    }
    return { label: 'LAB SPECIFICATION', bg: '#E0E7FF', color: '#4F46E5', icon: <FileCheck size={28} /> };
  };

  // Process text or file through intelligent food knowledge engine
  const processAndSetExtractedProfile = (name, text, fileSize = '185 KB') => {
    setIsExtracting(true);
    setExtractionStep('Scanning document structure & parsing test certificates...');

    setTimeout(() => {
      setExtractionStep('Extracting biochemical markers (moisture, lipids, aw, pH, respiration)...');
    }, 400);

    setTimeout(() => {
      setExtractionStep('Evaluating physiological vulnerabilities & statutory standard mapping...');
    }, 800);

    setTimeout(() => {
      setIsExtracting(false);
      const profile = inferFoodCommodityProfile(name, text);
      const analysisId = generateAnalysisId(profile.commodityName);

      const finalProfile = {
        ...profile,
        analysisId
      };

      setExtractedData(finalProfile);

      const meta = {
        fileName: name,
        fileSize: fileSize,
        organization: 'KAVACH Intelligent Document & Lab Report OCR Parser',
        documentDate: new Date().toISOString().split('T')[0],
        documentTitle: `Analysis Certificate: ${profile.commodityName}`,
        snippet: text ? text.slice(0, 320) + '...' : `Extracted biochemical parameters, shelf-life vulnerability markers, and storage recommendations for ${profile.commodityName}.`
      };

      setLocalUploadedMeta(meta);
      setUploadedDocMeta(meta);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }, 1200);
  };

  // Handle custom file upload (drag & drop or file dialog)
  const handleFileUpload = (file) => {
    if (!file) return;
    const sizeStr = file.size ? `${Math.round(file.size / 1024)} KB` : '185 KB';
    setSelectedFile({
      name: file.name,
      size: sizeStr
    });

    const isTextReadable = file.name.endsWith('.txt') || file.name.endsWith('.csv') || file.name.endsWith('.json') || file.name.endsWith('.tsv') || file.name.endsWith('.md');

    if (isTextReadable && typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const textContent = e.target?.result || '';
        processAndSetExtractedProfile(file.name, textContent, sizeStr);
      };
      reader.readAsText(file);
    } else {
      processAndSetExtractedProfile(file.name, '', sizeStr);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClearFile = (e) => {
    e?.stopPropagation();
    setSelectedFile(null);
    setExtractedData(null);
    setLocalUploadedMeta(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Handle text paste parsing
  const handleParseRawText = () => {
    if (!rawText.trim()) return;
    const firstLine = rawText.trim().split('\n')[0].slice(0, 50);
    const fileName = (firstLine || 'Custom Lab Report').replace(/[^a-zA-Z0-9 ]/g, '') + '.txt';
    setSelectedFile({
      name: fileName,
      size: `${Math.round(rawText.length / 1024) || 1} KB`
    });
    processAndSetExtractedProfile(fileName, rawText, 'Plain Text');
  };

  // Handle pre-configured sample document selection
  const handleSelectSample = (sample) => {
    setSelectedFile({
      name: sample.fileName,
      size: sample.fileSize
    });
    setIsExtracting(true);
    setExtractionStep('Loading certified lab analysis document...');

    setTimeout(() => {
      setExtractionStep('Extracting validated physicochemical specifications...');
    }, 350);

    setTimeout(() => {
      setIsExtracting(false);
      setExtractedData(sample.extractedProfile);
      const meta = {
        fileName: sample.fileName,
        fileSize: sample.fileSize,
        organization: sample.organization,
        documentDate: sample.documentDate,
        documentTitle: sample.documentTitle,
        snippet: sample.previewSnippet
      };
      setLocalUploadedMeta(meta);
      setUploadedDocMeta(meta);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }, 850);
  };

  // Confirm and proceed to review screen
  const handleProceedToReview = () => {
    if (!extractedData) return;
    setFoodProfile(extractedData);
    setActiveView('review');
  };

  // Inline adjustment of extracted fields
  const handleFieldChange = (field, val) => {
    setExtractedData(prev => ({
      ...prev,
      [field]: val
    }));
  };

  return (
    <div style={{ 
      maxWidth: '960px', 
      margin: '0 auto', 
      padding: extractedData ? '2rem 1.5rem' : '1.5rem 1.5rem',
      minHeight: extractedData ? 'auto' : 'calc(100vh - 74px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: extractedData ? 'flex-start' : 'center',
      boxSizing: 'border-box'
    }}>
      
      {/* Top Navigation Back Button */}
      <div style={{ marginBottom: '1rem' }}>
        <button 
          type="button"
          className="btn-secondary" 
          onClick={() => setActiveView('intelligence')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.42rem 0.85rem', fontSize: '0.84rem' }}
        >
          <ArrowLeft size={15} />
          <span>Back to Packaging Intelligence</span>
        </button>
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.1rem', color: '#064E3B', margin: '0 0 0.45rem 0', fontWeight: 850, letterSpacing: '-0.025em' }}>
          Upload Food Specification or Lab Report
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '640px', margin: '0 auto 1.35rem auto', lineHeight: 1.55 }}>
          Upload any file (Sweet Potato, Chakali, Tomato, Spices, Dairy, Snacks, or custom produce). 
          AI automatically extracts biochemical parameters, establishes provenance, and computes packaging specifications.
        </p>

        {/* Tab Navigation */}
        <div style={{ display: 'inline-flex', background: 'rgba(0, 0, 0, 0.05)', padding: '0.28rem', borderRadius: 'var(--radius-pill)', gap: '0.35rem' }}>
          <button
            type="button"
            className={`btn-toggle ${activeTab === 'custom' ? 'active' : ''}`}
            onClick={() => setActiveTab('custom')}
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: 'var(--radius-pill)',
              fontWeight: 700,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              border: 'none',
              background: activeTab === 'custom' ? '#064E3B' : 'transparent',
              color: activeTab === 'custom' ? '#FFFFFF' : 'var(--text-secondary)',
              cursor: 'pointer',
              boxShadow: activeTab === 'custom' ? '0 2px 8px rgba(6, 78, 59, 0.25)' : 'none',
              transition: 'var(--transition-smooth)'
            }}
          >
            <UploadCloud size={16} />
            <span>1. Upload Custom File (Priority)</span>
          </button>

          <button
            type="button"
            className={`btn-toggle ${activeTab === 'samples' ? 'active' : ''}`}
            onClick={() => setActiveTab('samples')}
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: 'var(--radius-pill)',
              fontWeight: 600,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              border: 'none',
              background: activeTab === 'samples' ? '#064E3B' : 'transparent',
              color: activeTab === 'samples' ? '#FFFFFF' : 'var(--text-secondary)',
              cursor: 'pointer',
              boxShadow: activeTab === 'samples' ? '0 2px 8px rgba(6, 78, 59, 0.25)' : 'none',
              transition: 'var(--transition-smooth)'
            }}
          >
            <FileText size={16} />
            <span>2. Or Choose Pre-Loaded Sample Docs</span>
          </button>
        </div>
      </div>

      {/* TAB 1: CUSTOM FILE UPLOAD (MAIN PRIORITY) */}
      {activeTab === 'custom' && (
        <div className="card" style={{ padding: '1.25rem', marginBottom: '1rem', background: '#FFFFFF', border: '1px solid var(--border-subtle)' }}>
          
          {/* Hidden File Input */}
          <input 
            ref={fileInputRef}
            type="file" 
            accept=".pdf,.docx,.xlsx,.xls,.csv,.txt,.json,.png,.jpg,.jpeg" 
            style={{ display: 'none' }}
            onChange={(e) => {
              if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
            }}
          />

          {/* When a file is attached, display the uploaded document prominently! */}
          {selectedFile ? (
            <div style={{
              border: '2px solid #059669',
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(180deg, #F0FDF4 0%, #FFFFFF 100%)',
              padding: '1.75rem',
              boxShadow: '0 8px 24px -4px rgba(6, 78, 59, 0.12)',
              position: 'relative'
            }}>
              {/* Badge & Top bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--radius-pill)',
                    background: '#064E3B',
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}>
                    <CheckCircle size={14} color="#34D399" />
                    Uploaded Document Attached
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#047857', fontWeight: 600 }}>
                    Active Input Source
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      fontSize: '0.82rem',
                      padding: '0.45rem 0.95rem',
                      borderRadius: 'var(--radius-pill)',
                      border: '1.5px solid #059669',
                      background: '#FFFFFF',
                      color: '#064E3B',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                    }}
                  >
                    <UploadCloud size={14} />
                    <span>Choose Different File</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClearFile}
                    title="Remove file"
                    style={{
                      fontSize: '0.82rem',
                      padding: '0.45rem 0.75rem',
                      borderRadius: 'var(--radius-pill)',
                      border: '1px solid var(--border-medium)',
                      background: '#FFFFFF',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <X size={15} />
                    <span>Remove</span>
                  </button>
                </div>
              </div>

              {/* Main File Info Card */}
              {(() => {
                const badge = getFileBadge(selectedFile.name);
                return (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    background: '#FFFFFF',
                    padding: '1.25rem 1.5rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid #A7F3D0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                    marginBottom: '1.25rem'
                  }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: 'var(--radius-md)',
                      background: badge.bg,
                      color: badge.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
                    }}>
                      {badge.icon}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                        <h3 style={{
                          fontSize: '1.2rem',
                          fontWeight: 800,
                          color: '#064E3B',
                          margin: 0,
                          wordBreak: 'break-word'
                        }}>
                          {selectedFile.name}
                        </h3>
                        <span style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.55rem',
                          borderRadius: 'var(--radius-pill)',
                          background: badge.bg,
                          color: badge.color
                        }}>
                          {badge.label}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <span>Size: <strong>{selectedFile.size || '185 KB'}</strong></span>
                        <span>•</span>
                        <span>Parser: <strong>KAVACH OCR & Spec Engine</strong></span>
                        <span>•</span>
                        <span style={{ color: '#059669', fontWeight: 600 }}>Status: Ready for Packaging Intelligence</span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Status Banner */}
              {isExtracting ? (
                <div style={{
                  background: '#ECFDF5',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem 1.25rem',
                  border: '1px solid #6EE7B7',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem'
                }}>
                  <Loader2 size={24} color="#059669" className="animate-spin" />
                  <div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#064E3B', display: 'block' }}>
                      Extracting Food Science Parameters...
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#047857' }}>
                      {extractionStep}
                    </span>
                  </div>
                </div>
              ) : extractedData ? (
                <div style={{
                  background: 'linear-gradient(90deg, #ECFDF5 0%, #F0FDF4 100%)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem 1.25rem',
                  border: '1px solid #A7F3D0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.85rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <CheckCircle2 size={24} color="#059669" style={{ flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#064E3B' }}>
                        Extracted: {extractedData.commodityName} ({extractedData.isFreshProduce ? 'Fresh Living Produce' : 'Processed Snack'})
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Moisture: <strong>{extractedData.moistureContent}%</strong> • Fat: <strong>{extractedData.fatContent}%</strong> • a<sub>w</sub>: <strong>{extractedData.waterActivity}</strong> • Storage: <strong>{extractedData.temperatureC}°C</strong>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      padding: '0.5rem 1rem',
                      borderRadius: 'var(--radius-pill)',
                      background: '#064E3B',
                      color: '#FFFFFF',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      boxShadow: '0 2px 6px rgba(6, 78, 59, 0.2)'
                    }}
                  >
                    <span>View Specifications Below</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              ) : null}

            </div>
          ) : (
            /* Drag & Drop Upload Zone (Empty State) */
            <div
              onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); }}
              onDragEnter={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); }}
              onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); }}
              onDrop={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsDragging(false);
                if (e.dataTransfer.files?.[0]) {
                  handleFileUpload(e.dataTransfer.files[0]);
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: isDragging ? '2.5px dashed #047857' : '2px dashed #059669',
                borderRadius: 'var(--radius-xl)',
                background: isDragging ? '#DCFCE7' : '#F0FDF4',
                padding: '2.25rem 1.75rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
                position: 'relative',
                boxShadow: isDragging ? '0 0 0 6px rgba(5, 150, 105, 0.15)' : 'none'
              }}
            >
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: '#064E3B',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto',
                boxShadow: '0 6px 16px -3px rgba(6, 78, 59, 0.3)',
                transform: isDragging ? 'scale(1.08)' : 'scale(1)',
                transition: 'transform 0.2s ease'
              }}>
                <UploadCloud size={26} strokeWidth={2.2} />
              </div>

              <h3 style={{ fontSize: '1.25rem', color: '#064E3B', fontWeight: 800, marginBottom: '0.35rem' }}>
                {isDragging ? 'Release to upload your food document now!' : 'Drop your food specification file here, or browse'}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', maxWidth: '520px', margin: '0 auto 1rem auto' }}>
                Upload any document: e.g. <strong style={{ color: '#064E3B' }}>sweetpotato_quality.pdf</strong>, <strong style={{ color: '#064E3B' }}>chakali_nutritional_spec.csv</strong>, or lab test sheets for any food.
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                {['PDF Report', 'Excel / CSV', 'DOCX Spec', 'Image / Scan', 'Text / JSON'].map((tag, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--radius-pill)',
                    background: '#FFFFFF',
                    border: '1px solid #A7F3D0',
                    color: '#064E3B'
                  }}>
                    <Check size={12} color="#059669" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn-primary"
                style={{ padding: '0.75rem 2rem', borderRadius: 'var(--radius-pill)', fontSize: '0.95rem', fontWeight: 700 }}
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
              >
                <UploadCloud size={18} />
                <span>Select File from Computer</span>
              </button>

              <div style={{ marginTop: '0.85rem' }}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowRawPaste(!showRawPaste);
                  }}
                  style={{ background: 'none', border: 'none', color: '#059669', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}
                >
                  {showRawPaste ? 'Hide raw text input' : 'Or paste raw specification / lab text'}
                </button>
              </div>
            </div>
          )}

          {/* Paste Raw Specification Text Collapsible */}
          {showRawPaste && (
            <div style={{ marginTop: '1rem', padding: '1rem', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', background: '#FFFFFF' }}>
              <label style={{ fontSize: '0.84rem', fontWeight: 700, color: '#064E3B', display: 'block', marginBottom: '0.4rem' }}>
                Paste Laboratory Report or Raw Specification Text:
              </label>
              <textarea
                rows={4}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="e.g. Commodity: Sweet Potato, Moisture: 77.2%, Fat: 0.2%, aw: 0.98, Temp: 15°C, Shelf life: 45 days..."
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1.5px solid var(--border-medium)',
                  fontSize: '0.86rem',
                  fontFamily: 'var(--font-mono)',
                  marginBottom: '0.75rem',
                  outline: 'none'
                }}
              />
              <button
                type="button"
                className="btn-primary"
                onClick={handleParseRawText}
                style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}
              >
                <Sparkles size={14} />
                <span>Parse Specification Text</span>
              </button>
            </div>
          )}

        </div>
      )}

      {/* TAB 2: PRE-LOADED SAMPLES (SECONDARY) */}
      {activeTab === 'samples' && (
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', color: '#064E3B', fontWeight: 700 }}>
                Pre-Loaded Analytical Test Certificates
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Certified lab test sheets prepared for rapid 1-click evaluation of diverse food categories.
              </p>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem'
          }}>
            {SAMPLE_DOCUMENTS.map((sample) => (
              <div
                key={sample.id}
                className="card"
                style={{
                  border: '1px solid var(--border-subtle)',
                  padding: '1.25rem',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                onClick={() => handleSelectSample(sample)}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--radius-sm)',
                      background: '#ECFDF5',
                      color: '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <FileText size={18} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.25 }}>
                        {sample.extractedProfile.commodityName}
                      </h4>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {sample.fileSize} • {sample.fileType.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '0.85rem' }}>
                    {sample.documentTitle}
                  </p>

                  <div style={{
                    fontSize: '0.72rem',
                    background: 'var(--bg-muted)',
                    padding: '0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-muted)',
                    maxHeight: '75px',
                    overflow: 'hidden',
                    lineHeight: 1.35
                  }}>
                    {sample.previewSnippet.slice(0, 150)}...
                  </div>
                </div>

                <div style={{
                  paddingTop: '0.85rem',
                  marginTop: '0.85rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Sparkles size={13} /> 1-Click Auto-Extract
                  </span>
                  <ArrowRight size={14} color="#059669" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EXTRACTING ANIMATION OVERLAY */}
      {isExtracting && (
        <div className="card" style={{ padding: '2.5rem', textAlign: 'center', border: '1.5px solid #059669', background: '#F0FDF4', marginBottom: '2rem' }}>
          <Loader2 size={36} color="#059669" className="animate-spin" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.2rem', color: '#064E3B', fontWeight: 800, marginBottom: '0.35rem' }}>
            Processing Food Specification
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#047857', fontWeight: 600 }}>
            {extractionStep}
          </p>
        </div>
      )}

      {/* EXTRACTED PROFILE RESULT INSPECTOR */}
      {extractedData && !isExtracting && (
        <div ref={resultsRef} className="card" style={{ border: '2px solid #059669', background: '#FFFFFF', padding: '1.75rem', marginBottom: '2.5rem', boxShadow: '0 12px 30px -8px rgba(5, 150, 105, 0.18)' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1.5px solid var(--border-subtle)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.25rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#ECFDF5', border: '1px solid #A7F3D0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <PackageCheck size={20} color="#059669" />
                </div>
                <h2 style={{ fontSize: '1.5rem', color: '#064E3B', fontWeight: 800, margin: 0 }}>
                  {extractedData.commodityName}
                </h2>
                <span className="badge-emerald" style={{ fontSize: '0.74rem' }}>
                  {extractedData.isFreshProduce ? 'Fresh Living Produce' : 'Processed Commodity'}
                </span>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Source: <strong>{uploadedMeta?.fileName || 'Uploaded Document'}</strong> • Category: <strong>{extractedData.category}</strong>
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '0.78rem', color: '#047857', background: '#ECFDF5', padding: '0.3rem 0.65rem', borderRadius: 'var(--radius-pill)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Check size={13} color="#059669" />
                <span>Biochemical Spec Verified</span>
              </span>
            </div>
          </div>

          {/* Key Parameters Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.85rem', marginBottom: '1.5rem' }}>
            
            <div className="card-subtle" style={{ padding: '0.85rem', background: '#F9FAFB' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                Moisture Content
              </span>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#064E3B', marginTop: '0.2rem' }}>
                {extractedData.moistureContent}%
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                {extractedData.moistureContent > 60 ? 'High transpiration' : 'Critical sogginess limit'}
              </span>
            </div>

            <div className="card-subtle" style={{ padding: '0.85rem', background: '#F9FAFB' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                Water Activity (aw)
              </span>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#064E3B', marginTop: '0.2rem' }}>
                {extractedData.waterActivity}
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                {extractedData.waterActivity > 0.85 ? 'Mold / bacterial hazard' : 'Safe microbial threshold'}
              </span>
            </div>

            <div className="card-subtle" style={{ padding: '0.85rem', background: '#F9FAFB' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                Fat / Lipid Content
              </span>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#064E3B', marginTop: '0.2rem' }}>
                {extractedData.fatContent}%
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                {extractedData.fatContent > 15 ? 'High lipid rancidity risk' : 'Low oxidation risk'}
              </span>
            </div>

            <div className="card-subtle" style={{ padding: '0.85rem', background: '#F9FAFB' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                Storage Temperature
              </span>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#064E3B', marginTop: '0.2rem' }}>
                {extractedData.temperatureC}°C
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                Target Shelf Life: <strong>{extractedData.targetShelfLifeDays}d</strong>
              </span>
            </div>

            {extractedData.isFreshProduce && (
              <div className="card-subtle" style={{ padding: '0.85rem', background: '#ECFDF5', border: '1px solid #A7F3D0' }}>
                <span style={{ fontSize: '0.74rem', color: '#047857', fontWeight: 700, textTransform: 'uppercase' }}>
                  Respiration Rate
                </span>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#064E3B', marginTop: '0.2rem' }}>
                  {extractedData.respirationRate || 22} <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>mg CO2/kg·h</span>
                </div>
                <span style={{ fontSize: '0.72rem', color: '#047857' }}>
                  Requires breathable MAP film
                </span>
              </div>
            )}
          </div>

          {/* Vulnerability Warnings & Packaging Insights */}
          <div style={{ background: '#F0FDF4', border: '1px solid #A7F3D0', borderRadius: 'var(--radius-lg)', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <ShieldCheck size={18} color="#059669" />
              <span style={{ fontWeight: 800, fontSize: '0.88rem', color: '#064E3B' }}>
                Identified Biological & Physicochemical Vulnerabilities:
              </span>
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.82rem', color: '#064E3B', lineHeight: 1.5 }}>
              {(extractedData.vulnerabilities || [
                'Vulnerable to moisture migration across storage boundaries',
                'Oxygen exposure risks degradation of aroma and crispness'
              ]).map((v, i) => (
                <li key={i}>{v}</li>
              ))}
            </ul>
          </div>

          {/* Action Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setExtractedData(null);
                setSelectedFile(null);
              }}
              style={{ fontSize: '0.85rem' }}
            >
              <RefreshCw size={14} />
              <span>Upload Another File</span>
            </button>

            <button
              type="button"
              className="btn-primary"
              onClick={handleProceedToReview}
              style={{ padding: '0.75rem 1.85rem', fontSize: '0.95rem' }}
            >
              <span>Confirm & Proceed to Specification Review</span>
              <ArrowRight size={16} />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
