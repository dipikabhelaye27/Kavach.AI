import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, 
  Loader2, 
  Sparkles, 
  Leaf, 
  ShieldCheck, 
  Layers, 
  Coins, 
  Wind,
  Cpu
} from 'lucide-react';

export default function ProcessingAnimation() {
  const { foodProfile, runIntelligenceAnalysis, setActiveView } = useApp();

  const isFresh = foodProfile.isFreshProduce;

  const stages = [
    { title: 'Understanding Food Profile', desc: `Ingesting ${foodProfile.commodityName} attributes and provenance` },
    { title: 'Analyzing Biological & Chemical Vulnerabilities', desc: `Assessing ${foodProfile.moistureContent}% moisture and ${foodProfile.fatContent}% lipid oxidation risk` },
    ...(isFresh ? [{ title: 'Analyzing Respiration & Gas Exchange Kinetics', desc: `Calculating Arrhenius Q10 respiration rate and O2/CO2 flux at ${foodProfile.temperatureC}°C` }] : []),
    { title: 'Calculating Physical Packaging Requirements', desc: 'Determining exact target OTR, WVTR, seal integrity and mechanical resilience' },
    { title: 'Evaluating Material Knowledge Base & Compatibility', desc: 'Scanning multi-layer laminates, mono-polymers, and bio-films via ASTM models' },
    { title: 'Optimizing Cost, Circularity & Local Indian Supply', desc: 'Benchmarking converter resin pricing, carbon footprint, and EPR compliance' },
    { title: 'Synthesizing Recommended Solution & Alternatives', desc: 'Generating primary recommendation and 3 balanced trade-off structures' }
  ];

  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStageIdx(prev => {
        if (prev < stages.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          // Run analysis and go to results
          setTimeout(() => {
            runIntelligenceAnalysis(foodProfile);
            setActiveView('intelligence');
          }, 400);
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(timer);
  }, [stages.length]);

  const progressPercent = Math.round(((activeStageIdx + 1) / stages.length) * 100);

  return (
    <div style={{ maxWidth: '720px', margin: '3rem auto', padding: '2rem 1.5rem', textAlign: 'center' }}>
      
      {/* Central Animated Orb */}
      <div style={{
        width: '84px',
        height: '84px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
        margin: '0 auto 1.5rem auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 10px 30px rgba(5, 150, 105, 0.35)',
        position: 'relative'
      }}>
        <img 
          src="/assets/kavach-emblem.png" 
          alt="KAVACH" 
          style={{ width: '48px', height: '48px', objectFit: 'contain', filter: 'brightness(1.1) drop-shadow(0 2px 6px rgba(0,0,0,0.2))' }} 
          className="animate-pulse" 
        />
      </div>

      <span className="badge-emerald" style={{ marginBottom: '0.75rem' }}>
        Intelligence Engine Active • SIH PS 326
      </span>

      <h1 style={{ fontSize: '2rem', color: '#064E3B', marginBottom: '0.4rem' }}>
        Synthesizing Packaging Solution
      </h1>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem' }}>
        Connecting physical food science to polymer engineering for <strong>{foodProfile.commodityName}</strong>
      </p>

      {/* Progress Bar */}
      <div style={{ width: '100%', height: '8px', background: 'var(--bg-muted)', borderRadius: '4px', overflow: 'hidden', marginBottom: '2.5rem' }}>
        <div style={{ 
          width: `${progressPercent}%`, 
          height: '100%', 
          background: 'linear-gradient(90deg, #059669, #10B981)',
          transition: 'width 0.4s ease-out' 
        }} />
      </div>

      {/* Stages List */}
      <div className="card" style={{ textAlign: 'left', padding: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {stages.map((stage, idx) => {
            const isCompleted = idx < activeStageIdx;
            const isCurrent = idx === activeStageIdx;
            const isPending = idx > activeStageIdx;

            return (
              <div 
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                  opacity: isPending ? 0.35 : 1,
                  transition: 'opacity 0.3s ease'
                }}
              >
                <div style={{ marginTop: '2px' }}>
                  {isCompleted ? (
                    <CheckCircle2 size={20} color="#059669" />
                  ) : isCurrent ? (
                    <Loader2 size={20} color="#047857" className="animate-spin" />
                  ) : (
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid var(--border-medium)' }} />
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ 
                    fontWeight: isCurrent ? 700 : 600, 
                    fontSize: '0.92rem', 
                    color: isCurrent ? '#064E3B' : isCompleted ? 'var(--text-main)' : 'var(--text-muted)' 
                  }}>
                    {stage.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: isCurrent ? '#047857' : 'var(--text-muted)' }}>
                    {stage.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
