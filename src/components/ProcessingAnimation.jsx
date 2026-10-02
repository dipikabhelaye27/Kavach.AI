import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, 
  Loader2 
} from 'lucide-react';

export default function ProcessingAnimation() {
  const { foodProfile, runIntelligenceAnalysis, setActiveView } = useApp();

  const isFresh = foodProfile.isFreshProduce;

  const stages = [
    { title: 'Understanding Food Profile', desc: `Ingesting ${foodProfile.commodityName || 'Food Commodity'} attributes and provenance` },
    { title: 'Analyzing Biological & Chemical Vulnerabilities', desc: `Assessing ${foodProfile.moistureContent || '12'}% moisture and ${foodProfile.fatContent || '15'}% lipid oxidation risk` },
    ...(isFresh ? [{ title: 'Analyzing Respiration & Gas Exchange Kinetics', desc: `Calculating Arrhenius Q10 respiration rate and O2/CO2 flux at ${foodProfile.temperatureC || '20'}°C` }] : []),
    { title: 'Calculating Physical Packaging Requirements', desc: 'Determining exact target OTR, WVTR, seal integrity and mechanical resilience' },
    { title: 'Evaluating Material Knowledge Base & Compatibility', desc: 'Scanning multi-layer laminates, mono-polymers, and bio-films via ASTM models' },
    { title: 'Optimizing Cost, Circularity & Local Indian Supply', desc: 'Benchmarking converter resin pricing, carbon footprint, and EPR compliance' },
    { title: 'Synthesizing Recommended Solution & Alternatives', desc: 'Generating primary recommendation and balanced trade-off structures' }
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
          }, 450);
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(timer);
  }, [stages.length]);

  const progressPercent = Math.round(((activeStageIdx + 1) / stages.length) * 100);

  return (
    <div style={{ 
      width: '100%', 
      maxWidth: '820px', 
      height: '100%', 
      margin: '0 auto', 
      padding: '1rem 1.5rem', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center',
      boxSizing: 'border-box'
    }}>
      
      {/* Central Animated Orb */}
      <div style={{
        width: '74px',
        height: '74px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
        margin: '0 auto 0.85rem auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 10px 28px rgba(5, 150, 105, 0.35)',
        position: 'relative',
        flexShrink: 0
      }}>
        <img 
          src="/assets/kavach-emblem.png" 
          alt="KAVACH" 
          style={{ width: '42px', height: '42px', objectFit: 'contain', filter: 'brightness(1.1) drop-shadow(0 2px 6px rgba(0,0,0,0.2))' }} 
          className="animate-pulse" 
        />
      </div>

      <h1 style={{ fontSize: '1.9rem', color: '#064E3B', margin: '0 0 0.25rem 0', textAlign: 'center', fontWeight: 850, letterSpacing: '-0.02em', flexShrink: 0 }}>
        Synthesizing Packaging Solution
      </h1>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0 0 1.15rem 0', textAlign: 'center', flexShrink: 0 }}>
        Connecting physical food science to polymer engineering for <strong style={{ color: '#064E3B' }}>{foodProfile.commodityName || 'Food Commodity'}</strong>
      </p>

      {/* Progress Bar Track & Label */}
      <div style={{ width: '100%', maxWidth: '760px', margin: '0 auto 1.25rem auto', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.78rem', color: '#064E3B', fontWeight: 700 }}>
          <span>Calibrating barrier kinematics & polymer selection</span>
          <span style={{ fontFamily: 'var(--font-mono)' }}>{progressPercent}%</span>
        </div>
        <div style={{ width: '100%', height: '7px', background: 'rgba(213, 201, 184, 0.5)', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${progressPercent}%`, 
            height: '100%', 
            background: 'linear-gradient(90deg, #059669 0%, #10B981 100%)',
            borderRadius: '999px',
            boxShadow: '0 0 8px rgba(16, 185, 129, 0.45)',
            transition: 'width 0.4s ease-out' 
          }} />
        </div>
      </div>

      {/* Stages List (Seamless, No stark white card background, Balanced screen distribution) */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '0.45rem', 
        width: '100%', 
        maxWidth: '760px', 
        margin: '0 auto' 
      }}>
        {stages.map((stage, idx) => {
          const isCompleted = idx < activeStageIdx;
          const isCurrent = idx === activeStageIdx;
          const isPending = idx > activeStageIdx;

          return (
            <div 
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                padding: '0.55rem 1rem',
                borderRadius: '12px',
                background: isCurrent 
                  ? 'rgba(5, 150, 105, 0.08)' 
                  : isCompleted 
                    ? 'rgba(255, 255, 255, 0.52)' 
                    : 'rgba(255, 255, 255, 0.22)',
                border: isCurrent 
                  ? '1px solid rgba(5, 150, 105, 0.35)' 
                  : isCompleted 
                    ? '1px solid rgba(226, 217, 204, 0.7)' 
                    : '1px solid rgba(226, 217, 204, 0.25)',
                boxShadow: isCurrent ? '0 2px 10px rgba(5, 150, 105, 0.12)' : 'none',
                opacity: isPending ? 0.38 : 1,
                transition: 'all 0.25s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {isCompleted ? (
                  <CheckCircle2 size={18} color="#059669" />
                ) : isCurrent ? (
                  <Loader2 size={18} color="#047857" className="animate-spin" />
                ) : (
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: '2px solid #CBD5E1' }} />
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ 
                  fontWeight: isCurrent ? 750 : 600, 
                  fontSize: '0.88rem', 
                  color: isCurrent ? '#064E3B' : isCompleted ? '#1E293B' : 'var(--text-muted)',
                  lineHeight: 1.25
                }}>
                  {stage.title}
                </div>
                <div style={{ 
                  fontSize: '0.76rem', 
                  color: isCurrent ? '#047857' : 'var(--text-secondary)',
                  lineHeight: 1.3,
                  marginTop: '1px'
                }}>
                  {stage.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
