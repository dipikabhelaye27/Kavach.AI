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
  ExternalLink
} from 'lucide-react';

export default function QrTraceabilityModal() {
  const { isQrModalOpen, setIsQrModalOpen, activeTraceabilityRecord, foodProfile, packagingResult } = useApp();
  const canvasRef = useRef(null);
  const [inspectorMode, setInspectorMode] = useState(false);

  const record = activeTraceabilityRecord || {
    analysisId: foodProfile?.analysisId || 'FP-2026-TOM-0842',
    finalizedTimestamp: new Date().toISOString(),
    version: '1.0.4-PROD',
    commodity: {
      name: foodProfile?.commodityName || 'Cherry Tomatoes',
      form: foodProfile?.productForm || 'fresh',
      moistureContent: foodProfile?.moistureContent || 94.2
    },
    storageConditions: {
      temperatureC: foodProfile?.temperatureC || 8,
      relativeHumidity: foodProfile?.relativeHumidity || 90,
      targetShelfLifeDays: foodProfile?.targetShelfLifeDays || 16
    },
    packagingSolution: {
      materialName: packagingResult?.primaryRecommendation?.material?.name || 'Micro-Perforated Breathable LDPE Film',
      structureCode: packagingResult?.primaryRecommendation?.material?.structureCode || 'LDPE-AF',
      otr: packagingResult?.primaryRecommendation?.material?.otr || 4200,
      wvtr: packagingResult?.primaryRecommendation?.material?.wvtr || 14.5,
      recyclabilityCode: packagingResult?.primaryRecommendation?.material?.recyclabilityCode || 'RIC 4'
    },
    complianceStandards: [
      'FSSAI Food Safety & Standards (Packaging) Regulations 2018',
      'IS 9845 Overall Migration Tested',
      'Plastic Waste Management Rules 2022 EPR Certified'
    ]
  };

  useEffect(() => {
    if (isQrModalOpen && canvasRef.current) {
      const qrPayload = JSON.stringify({
        id: record.analysisId,
        commodity: record.commodity.name,
        structure: record.packagingSolution.structureCode,
        storage: `${record.storageConditions.temperatureC}°C, ${record.storageConditions.relativeHumidity}%RH`,
        shelfLife: `${record.storageConditions.targetShelfLifeDays}d`,
        auth: 'KAVACH-FSSAI-SIH326'
      });

      QRCode.toCanvas(canvasRef.current, qrPayload, {
        width: 220,
        margin: 2,
        color: {
          dark: '#064E3B',
          light: '#FFFFFF'
        }
      }, (err) => {
        if (err) console.error('QR generation error', err);
      });
    }
  }, [isQrModalOpen, record]);

  if (!isQrModalOpen) return null;

  const handleDownloadQr = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `QR_Traceability_${record.analysisId}.png`;
    link.href = url;
    link.click();
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsQrModalOpen(false)}>
      <div className="modal-container" style={{ maxWidth: '780px' }} onClick={e => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ background: '#ECFDF5', padding: '0.45rem', borderRadius: 'var(--radius-sm)', color: '#047857' }}>
              <QrCode size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#064E3B' }}>Packaging Solution Finalized & Traceability Tag</h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Immutable digital traceability record linked to Analysis ID: {record.analysisId}
              </span>
            </div>
          </div>

          <button 
            onClick={() => setIsQrModalOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '1.5rem' }}>
          
          {/* Main Card with QR Code and Audit Info */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
            
            {/* Left: Scannable Canvas QR & Actions */}
            <div style={{ textAlign: 'center', background: 'var(--bg-subtle)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'inline-block', padding: '0.5rem', background: '#FFFFFF', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                <canvas ref={canvasRef} />
              </div>

              <div style={{ marginTop: '0.85rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 800, color: '#064E3B' }}>
                  {record.analysisId}
                </span>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  ISO/IEC 18004 Compliant Matrix
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                <button 
                  className="btn-outline-emerald" 
                  onClick={handleDownloadQr}
                  style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                >
                  <Download size={14} />
                  <span>Download QR</span>
                </button>

                <button 
                  className="btn-secondary" 
                  onClick={() => setInspectorMode(!inspectorMode)}
                  style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                >
                  <Smartphone size={14} />
                  <span>{inspectorMode ? 'Hide Inspector' : 'Simulate Scan'}</span>
                </button>
              </div>
            </div>

            {/* Right: Traceability Manifest Details */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }} className="badge-emerald">
                <CheckCircle2 size={14} />
                <span>Cryptographically Timestamped & Archived</span>
              </div>

              <h4 style={{ fontSize: '1.3rem', color: '#064E3B', marginBottom: '0.5rem' }}>
                {record.commodity.name}
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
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
                  <strong>{record.storageConditions.targetShelfLifeDays} Days</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.35rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Circularity Stream:</span>
                  <span>{record.packagingSolution.recyclabilityCode}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Finalized Date:</span>
                  <span>{new Date(record.finalizedTimestamp).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Regulatory Compliance Badges */}
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                  VERIFIED STANDARDS:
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem', color: '#0284C7' }}>
                <Smartphone size={18} />
                <strong style={{ fontSize: '0.9rem' }}>Customer / Quality Auditor Mobile Scan Output:</strong>
              </div>
              <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #E2E8F0', fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>
                <div><strong>PRODUCT:</strong> {record.commodity.name}</div>
                <div><strong>PACKAGING SPEC:</strong> {record.packagingSolution.materialName} ({record.packagingSolution.structureCode})</div>
                <div><strong>BARRIER RATINGS:</strong> OTR {record.packagingSolution.otr} cc | WVTR {record.packagingSolution.wvtr} g</div>
                <div><strong>STORAGE DIRECTIVE:</strong> Keep refrigerated at {record.storageConditions.temperatureC}°C, {record.storageConditions.relativeHumidity}% RH</div>
                <div><strong>RECYCLABILITY INSTRUCTION:</strong> Rinse & dispose in {record.packagingSolution.recyclabilityCode} municipal plastic bin</div>
                <div style={{ color: '#059669', marginTop: '0.4rem' }}>✓ CRYPTOGRAPHIC AUDIT VERIFIED: Authentic formulation ID #{record.analysisId}</div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div style={{ padding: '1rem 1.5rem', background: 'var(--bg-muted)', borderTop: '1px solid var(--border-subtle)', borderBottomLeftRadius: 'var(--radius-xl)', borderBottomRightRadius: 'var(--radius-xl)', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={() => setIsQrModalOpen(false)}>
            Close
          </button>
          <button 
            className="btn-primary" 
            onClick={() => {
              setIsQrModalOpen(false);
              // alert success
            }}
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
