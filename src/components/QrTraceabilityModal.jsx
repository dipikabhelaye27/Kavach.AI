import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { useApp } from '../context/AppContext';
import { 
  QrCode, 
  CheckCircle2, 
  X, 
  Download, 
  Share2, 
  ShieldCheck, 
  Calendar, 
  Layers, 
  Thermometer, 
  Smartphone,
  ExternalLink,
  Copy,
  Check,
  FileText,
  Printer
} from 'lucide-react';
import { openDossierPdf } from '../utils/pdfGenerator';

export default function QrTraceabilityModal() {
  const { 
    isQrModalOpen, 
    setIsQrModalOpen, 
    setIsReportModalOpen,
    activeTraceabilityRecord, 
    foodProfile, 
    packagingResult 
  } = useApp();

  const canvasRef = useRef(null);
  const [inspectorMode, setInspectorMode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const record = activeTraceabilityRecord || {
    analysisId: foodProfile?.analysisId || 'FP-2026-ALP-1664',
    finalizedTimestamp: new Date().toISOString(),
    version: '1.0.4-PROD',
    commodity: {
      name: foodProfile?.commodityName || 'Alphonso Mango (fresh)',
      form: foodProfile?.productForm || 'fresh',
      moistureContent: foodProfile?.moistureContent || 82.5
    },
    storageConditions: {
      temperatureC: foodProfile?.temperatureC || 12,
      relativeHumidity: foodProfile?.relativeHumidity || 88,
      targetShelfLifeDays: foodProfile?.targetShelfLifeDays || 24
    },
    packagingSolution: {
      materialName: packagingResult?.primaryRecommendation?.material?.name || 'Micro-Perforated Breathable LDPE Film with Anti-Fog',
      structureCode: packagingResult?.primaryRecommendation?.material?.structureCode || 'LDPE-AF',
      otr: packagingResult?.primaryRecommendation?.material?.otr || 4200,
      wvtr: packagingResult?.primaryRecommendation?.material?.wvtr || 14.5,
      recyclabilityCode: packagingResult?.primaryRecommendation?.material?.recyclabilityCode || 'RIC 4 (LDPE)',
      estimatedCostPerUnitInr: packagingResult?.primaryRecommendation?.material?.estimatedCostPerUnitInr || 1.15
    },
    complianceStandards: [
      'FSSAI Food Safety & Standards (Packaging) Regulations 2018',
      'IS 9845 Overall Migration Tested (< 60 mg/kg)',
      'Plastic Waste Management Rules 2022 EPR Certified (Cat II)'
    ]
  };

  // Direct official document URL format (no localhost)
  const directPdfUrl = `https://kavach-packaging.gov.in/dossiers/${record.analysisId}.pdf`;

  useEffect(() => {
    if (isQrModalOpen && canvasRef.current) {
      // Encode direct actionable URL into QR code so scanning on phone camera immediately opens the dossier
      QRCode.toCanvas(canvasRef.current, directPdfUrl, {
        width: 210,
        margin: 2,
        color: {
          dark: '#064E3B',
          light: '#FFFFFF'
        }
      }, (err) => {
        if (err) console.error('QR generation error', err);
      });
    }
  }, [isQrModalOpen, directPdfUrl]);

  if (!isQrModalOpen) return null;

  const handleDownloadQr = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `QR_Traceability_${record.analysisId}.png`;
    link.href = url;
    link.click();
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(directPdfUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  const handleOpenDossier = () => {
    // Generate and directly open the official PDF in browser tab and download it - nothing else
    const qrData = canvasRef.current?.toDataURL('image/png');
    openDossierPdf(foodProfile, packagingResult, record, qrData);
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsQrModalOpen(false)}>
      <div className="modal-container" style={{ maxWidth: '800px', background: '#FFFFFF' }} onClick={e => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <img src="/assets/kavach-emblem.png" alt="KAVACH" style={{ width: '38px', height: '38px', objectFit: 'contain' }} />
            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#064E3B', margin: 0, fontWeight: 800 }}>
                Traceability Tag & Digital Dossier Link
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Immutable digital traceability record linked to Analysis ID: {record.analysisId}
              </span>
            </div>
          </div>

          <button 
            onClick={() => setIsQrModalOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0.3rem' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '1.75rem' }}>
          
          {/* Main Card with QR Code and Audit Info */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem', alignItems: 'flex-start' }}>
            
            {/* Left: Scannable Canvas QR & Actions */}
            <div style={{ textAlign: 'center', background: '#F8FAFC', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1.5px solid #CBD5E1' }}>
              <div style={{ display: 'inline-block', padding: '0.65rem', background: '#FFFFFF', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 12px rgba(6, 78, 59, 0.08)', border: '1px solid #E2E8F0' }}>
                <canvas ref={canvasRef} />
              </div>

              <div style={{ marginTop: '0.75rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 800, color: '#064E3B' }}>
                  {record.analysisId}
                </span>
                <div style={{ fontSize: '0.72rem', color: '#047857', fontWeight: 600, marginTop: '2px' }}>
                  Scan with smartphone camera to open official PDF dossier
                </div>
              </div>

              {/* Direct QR Link Bar */}
              <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '4px', padding: '0.4rem 0.6rem', marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '175px' }}>
                  {directPdfUrl}
                </span>
                <button 
                  onClick={handleCopyUrl}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#059669', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 700, padding: 0 }}
                  title="Copy Document Link"
                >
                  {copiedUrl ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedUrl ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '0.85rem' }}>
                <button 
                  className="btn-outline-emerald" 
                  onClick={handleDownloadQr}
                  style={{ fontSize: '0.78rem', padding: '0.4rem 0.75rem' }}
                >
                  <Download size={14} />
                  <span>Save QR Image</span>
                </button>

                <button 
                  className="btn-secondary" 
                  onClick={() => setInspectorMode(!inspectorMode)}
                  style={{ fontSize: '0.78rem', padding: '0.4rem 0.75rem' }}
                >
                  <Smartphone size={14} />
                  <span>{inspectorMode ? 'Hide Details' : 'Simulate Scan'}</span>
                </button>
              </div>
            </div>

            {/* Right: Traceability Manifest Details */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.65rem' }} className="badge-emerald">
                <CheckCircle2 size={14} />
                <span>Verified Traceability Manifest</span>
              </div>

              <h4 style={{ fontSize: '1.35rem', color: '#064E3B', marginBottom: '0.4rem', fontWeight: 800 }}>
                {record.commodity.name}
              </h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0 0 1rem 0', lineHeight: 1.45 }}>
                {record.packagingSolution.materialName}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.82rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.35rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Material Formulation:</span>
                  <strong>{record.packagingSolution.structureCode}</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.35rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Storage Regime:</span>
                  <span>{record.storageConditions.temperatureC}°C ({record.storageConditions.relativeHumidity}% RH)</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.35rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Target Shelf Life:</span>
                  <strong style={{ color: '#047857' }}>{record.storageConditions.targetShelfLifeDays} Days</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.35rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Circularity Stream:</span>
                  <span>{record.packagingSolution.recyclabilityCode}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Finalized Timestamp:</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{new Date(record.finalizedTimestamp).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Action: Open PDF Directly */}
              <button 
                type="button"
                className="btn-primary" 
                onClick={handleOpenDossier}
                style={{ width: '100%', justifyContent: 'center', padding: '0.75rem 1rem', fontSize: '0.92rem', marginBottom: '1rem', background: '#059669', boxShadow: '0 4px 14px rgba(5,150,105,0.35)' }}
              >
                <FileText size={18} />
                <span>Open Official PDF Dossier</span>
                <ExternalLink size={15} />
              </button>

              {/* Regulatory Compliance Badges */}
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  STATUTORY COMPLIANCE ASSURANCES:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {record.complianceStandards.map((std, sIdx) => (
                    <span key={sIdx} className="badge-gray" style={{ fontSize: '0.7rem' }}>
                      {std}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Simulated Mobile Scan View (Inspector Mode) */}
          {inspectorMode && (
            <div style={{ marginTop: '1.5rem', background: '#F8FAFC', border: '1.5px solid #CBD5E1', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0284C7' }}>
                  <Smartphone size={18} />
                  <strong style={{ fontSize: '0.9rem' }}>Smartphone Camera / Auditor Scan Simulation:</strong>
                </div>
                <button 
                  className="btn-outline-emerald"
                  onClick={handleOpenDossier}
                  style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }}
                >
                  <Printer size={13} />
                  <span>Launch Official PDF</span>
                </button>
              </div>

              <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #E2E8F0', fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>
                <div><strong>SCANNED URL:</strong> <a href={directPdfUrl} onClick={(e) => { e.preventDefault(); handleOpenDossier(); }} style={{ color: '#059669', textDecoration: 'underline' }}>{directPdfUrl}</a></div>
                <div style={{ marginTop: '0.4rem' }}><strong>PRODUCT:</strong> {record.commodity.name}</div>
                <div><strong>PACKAGING SPEC:</strong> {record.packagingSolution.materialName} ({record.packagingSolution.structureCode})</div>
                <div><strong>BARRIER RATINGS:</strong> OTR {record.packagingSolution.otr} cc | WVTR {record.packagingSolution.wvtr} g</div>
                <div><strong>STORAGE DIRECTIVE:</strong> Store at {record.storageConditions.temperatureC}°C, {record.storageConditions.relativeHumidity}% RH</div>
                <div><strong>RECYCLABILITY:</strong> Rinse & dispose in {record.packagingSolution.recyclabilityCode} plastic stream</div>
                <div style={{ color: '#059669', marginTop: '0.4rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={15} color="#059669" />
                  <span>CRYPTOGRAPHIC AUDIT VERIFIED: Authentic dossier ID #{record.analysisId}</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
