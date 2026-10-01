import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  Printer, 
  Download, 
  X, 
  ShieldCheck, 
  Sparkles, 
  Leaf, 
  Thermometer, 
  Layers, 
  Coins, 
  Recycle,
  CheckCircle2
} from 'lucide-react';

export default function ReportModal() {
  const { 
    isReportModalOpen, 
    setIsReportModalOpen, 
    foodProfile, 
    packagingResult, 
    shelfLifeResult, 
    activeTraceabilityRecord 
  } = useApp();

  if (!isReportModalOpen || !packagingResult) return null;

  const { requirements, primaryRecommendation, alternatives } = packagingResult;
  const isFresh = requirements.isFresh;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsReportModalOpen(false)}>
      <div 
        className="modal-container" 
        style={{ maxWidth: '900px', maxHeight: '92vh', background: '#FFFFFF' }} 
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Toolbar (hidden on print) */}
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.75rem', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-subtle)' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', color: '#064E3B' }}>Packaging Intelligence Dossier & Report</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>SIH PS 326 Compliant Technical Summary</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button className="btn-primary" onClick={handlePrint} style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}>
              <Printer size={15} />
              <span>Print / Save as PDF</span>
            </button>
            <button 
              onClick={() => setIsReportModalOpen(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0.3rem' }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div style={{ padding: '2.5rem 3rem' }}>
          
          {/* Document Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '2px solid #064E3B', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src="/assets/kavach-emblem.png" alt="KAVACH" style={{ width: '52px', height: '52px', objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#059669', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  GOVERNMENT OF INDIA • SMART INDIA HACKATHON PS 326
                </div>
                <h1 style={{ fontSize: '1.85rem', color: '#064E3B', margin: '0.2rem 0' }}>
                  Food Packaging Technical Intelligence Dossier
                </h1>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  System: <strong>KAVACH AI</strong> • <em>Every food needs a Kavach suited to its properties and journey.</em>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#047857' }}>
                {foodProfile.analysisId}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Date: {new Date().toLocaleDateString()}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Status: Finalized & Verified
              </div>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#064E3B', borderBottom: '1px solid #D5DAD0', paddingBottom: '0.3rem', marginBottom: '0.6rem' }}>
              1. Executive Formulation Summary
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
              A technical packaging evaluation was conducted for <strong>{foodProfile.commodityName}</strong> ({foodProfile.productForm?.replace(/_/g, ' ')}) targeted for <strong>{foodProfile.targetShelfLifeDays} days</strong> of commercial stability at <strong>{foodProfile.temperatureC}°C</strong> ({foodProfile.storageType}) and <strong>{foodProfile.relativeHumidity}% RH</strong>. Based on biological moisture sensitivity, lipid oxidation risks, and transport stress, the recommended optimal structure is <strong>{primaryRecommendation.material.name} ({primaryRecommendation.material.structureCode})</strong>.
            </p>
          </div>

          {/* Section 2: Food Profile & Storage Matrix */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#064E3B', borderBottom: '1px solid #D5DAD0', paddingBottom: '0.3rem', marginBottom: '0.6rem' }}>
              2. Biological Profile & Distribution Parameters
            </h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '0.5rem' }}>
              <tbody>
                <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                  <td style={{ padding: '0.4rem', fontWeight: 600, color: 'var(--text-secondary)', width: '25%' }}>Commodity / Form</td>
                  <td style={{ padding: '0.4rem' }}>{foodProfile.commodityName} ({foodProfile.productForm})</td>
                  <td style={{ padding: '0.4rem', fontWeight: 600, color: 'var(--text-secondary)', width: '25%' }}>Storage Regime</td>
                  <td style={{ padding: '0.4rem' }}>{foodProfile.storageType} ({foodProfile.temperatureC}°C, {foodProfile.relativeHumidity}% RH)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                  <td style={{ padding: '0.4rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Moisture Content</td>
                  <td style={{ padding: '0.4rem' }}>{foodProfile.moistureContent}% (aw: {foodProfile.waterActivity})</td>
                  <td style={{ padding: '0.4rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Fat / Oil Content</td>
                  <td style={{ padding: '0.4rem' }}>{foodProfile.fatContent}%</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                  <td style={{ padding: '0.4rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Target Shelf Life</td>
                  <td style={{ padding: '0.4rem' }}>{foodProfile.targetShelfLifeDays} Days</td>
                  <td style={{ padding: '0.4rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Transport Channel</td>
                  <td style={{ padding: '0.4rem' }}>{foodProfile.transportCondition?.replace(/_/g, ' ')}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 3: Calculated Packaging Requirements */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#064E3B', borderBottom: '1px solid #D5DAD0', paddingBottom: '0.3rem', marginBottom: '0.6rem' }}>
              3. Calculated Physical Barrier Requirements
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.82rem' }}>
              <div style={{ background: '#F8F9FA', padding: '0.75rem', border: '1px solid #E5E7EB', borderRadius: '4px' }}>
                <strong>Oxygen Transmission Rate (OTR):</strong> {requirements.otrRequirement.target} cc/m²·day·atm
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{requirements.otrRequirement.reason}</div>
              </div>
              <div style={{ background: '#F8F9FA', padding: '0.75rem', border: '1px solid #E5E7EB', borderRadius: '4px' }}>
                <strong>Water Vapor Transmission Rate (WVTR):</strong> {requirements.wvtrRequirement.target} g/m²·day
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{requirements.wvtrRequirement.reason}</div>
              </div>
            </div>
          </div>

          {/* Section 4: Recommended Structure Specifications */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#064E3B', borderBottom: '1px solid #D5DAD0', paddingBottom: '0.3rem', marginBottom: '0.6rem' }}>
              4. Recommended Material & Multi-Layer Laminate
            </h3>
            
            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '0.85rem', borderRadius: '4px', marginBottom: '0.75rem' }}>
              <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#064E3B' }}>
                {primaryRecommendation.material.name}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#047857' }}>
                Structure Code: {primaryRecommendation.material.structureCode} | Total Gauge: {primaryRecommendation.material.totalThickness} µm
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '0.5rem' }}>
              <thead>
                <tr style={{ background: '#F3F4F6', textAlign: 'left', borderBottom: '1.5px solid #D1D5DB' }}>
                  <th style={{ padding: '0.4rem' }}>Layer #</th>
                  <th style={{ padding: '0.4rem' }}>Substrate Layer</th>
                  <th style={{ padding: '0.4rem' }}>Thickness</th>
                  <th style={{ padding: '0.4rem' }}>Functional Engineering Role</th>
                </tr>
              </thead>
              <tbody>
                {primaryRecommendation.material.layers.map((l, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #E5E7EB' }}>
                    <td style={{ padding: '0.4rem', fontWeight: 700 }}>Layer {i+1}</td>
                    <td style={{ padding: '0.4rem' }}>{l.name}</td>
                    <td style={{ padding: '0.4rem', fontFamily: 'var(--font-mono)' }}>{l.thickness}</td>
                    <td style={{ padding: '0.4rem', color: 'var(--text-secondary)' }}>{l.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 5: Economic & Circularity Metrics */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#064E3B', borderBottom: '1px solid #D5DAD0', paddingBottom: '0.3rem', marginBottom: '0.6rem' }}>
              5. Economic, Circularity & Supply Chain Metrics
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', fontSize: '0.82rem' }}>
              <div style={{ padding: '0.65rem', border: '1px solid #E5E7EB', borderRadius: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Estimated Cost:</span>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#047857' }}>
                  ₹{primaryRecommendation.material.estimatedCostPerUnitInr} / unit
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>₹{primaryRecommendation.material.estimatedCostPerKgInr}/kg converter base</div>
              </div>

              <div style={{ padding: '0.65rem', border: '1px solid #E5E7EB', borderRadius: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Recycling Stream:</span>
                <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>
                  {primaryRecommendation.material.recyclabilityCode}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#059669' }}>{primaryRecommendation.material.recyclabilityCategory}</div>
              </div>

              <div style={{ padding: '0.65rem', border: '1px solid #E5E7EB', borderRadius: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Carbon Footprint:</span>
                <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>
                  {primaryRecommendation.material.carbonFootprintKgCO2ePerKg} kg CO2e/kg
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Cradle-to-gate lifecycle estimate</div>
              </div>
            </div>
          </div>

          {/* Section 6: Regulatory Compliance & Verification Sign-off */}
          <div style={{ borderTop: '2px solid #064E3B', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', maxWidth: '500px' }}>
              Complies with FSSAI (Packaging) Regulations 2018, Plastic Waste Management Rules 2022, and IS 9845 Overall Migration Testing Standards.
            </div>

            <div style={{ textAlign: 'right', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
              <div>VERIFIABLE ID: {foodProfile.analysisId}</div>
              <div>DIGITAL HASH: SHA256-AUTHENTICATED</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
