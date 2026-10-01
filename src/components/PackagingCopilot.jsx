import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MessageSquareCode, 
  Send, 
  Sparkles, 
  HelpCircle, 
  Bot, 
  User, 
  ChevronDown, 
  ChevronUp,
  Lightbulb
} from 'lucide-react';

export default function PackagingCopilot({ isStandalone = false }) {
  const { foodProfile, packagingResult, whatIfResult } = useApp();

  const [isExpanded, setIsExpanded] = useState(!isStandalone);
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: `Hello! I am your **KAVACH** Packaging Copilot. *Every food needs a Kavach suited to its properties and journey.* I have context on **${foodProfile?.commodityName || 'your food profile'}**, including its ${foodProfile?.moistureContent}% moisture, storage at ${foodProfile?.temperatureC}°C, and the recommended **${packagingResult?.primaryRecommendation?.material?.name || 'packaging structure'}**. How can I assist your packaging decision?`
    }
  ]);
  const [inputText, setInputText] = useState('');

  const currentCommodity = foodProfile?.commodityName || 'this food';
  const currentMaterial = packagingResult?.primaryRecommendation?.material?.name || 'the recommended structure';

  // Dynamic contextual prompt pills
  const samplePrompts = [
    `Why is ${currentMaterial.split(' ')[0]} recommended over conventional LDPE?`,
    `Why does WVTR matter so critically for ${currentCommodity}?`,
    `What happens if we downgauge thickness from ${packagingResult?.primaryRecommendation?.material?.totalThickness || 50}µm to 30µm?`,
    `Can we replace this with a 100% home-compostable biofilm?`,
    `Why is modified atmosphere packaging (MAP) recommended here?`
  ];

  const handleSendMessage = (textToSend = inputText) => {
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Generate accurate, context-aware food packaging science response
    setTimeout(() => {
      let botResponse = '';
      const query = textToSend.toLowerCase();

      if (query.includes('wvtr') || query.includes('water vapor') || query.includes('moisture')) {
        botResponse = `Water Vapor Transmission Rate (WVTR) directly determines the rate of moisture exchange between ${currentCommodity} and the surrounding air. Because ${currentCommodity} has ${foodProfile.moistureContent}% moisture and ambient relative humidity is ${foodProfile.relativeHumidity}%, any excess water vapor transmission will either cause severe drying and weight loss, or in dry goods, rapid crispness loss and microbial caking. The selected barrier maintains equilibrium to prevent these failure modes.`;
      } else if (query.includes('downgauge') || query.includes('thickness') || query.includes('reduce')) {
        botResponse = `According to Fick's first law of diffusion, gas and vapor permeance is inversely proportional to barrier thickness ($P \\propto 1/d$). Downgauging thickness by 25-30% will reduce material resin cost by approximately 15-20%, but it increases OTR and WVTR by ~33%. For ${currentCommodity}, this would shorten the achievable shelf life from ${foodProfile.targetShelfLifeDays} days down to approximately ${Math.round(foodProfile.targetShelfLifeDays * 0.72)} days and increase pinhole risks during transport vibration.`;
      } else if (query.includes('biodegradable') || query.includes('compostable') || query.includes('bio')) {
        botResponse = `Certified compostable bio-films (such as PLA/PBAT or bio-cellulose composites) offer excellent consumer sustainability appeal and zero microplastic accumulation. However, neat PLA/PBAT films typically possess higher WVTR (~18-25 g/m²·day) and moderate oxygen permeability. For ${currentCommodity}, this makes them viable for short-to-medium shelf life (10-18 days), but unsuitable for extended 6-month export unless combined with bio-based barrier coatings.`;
      } else if (query.includes('map') || query.includes('vacuum') || query.includes('gas')) {
        if (foodProfile.isFreshProduce) {
          botResponse = `For living fresh produce like ${currentCommodity}, vacuum packaging is dangerous because complete oxygen deprivation induces anaerobic fermentation within 24-48 hours, creating ethanol, off-odors and tissue collapse. Instead, Equilibrium Modified Atmosphere Packaging (EMAP) with micro-perforations maintains a steady 3-5% O2 and 3-5% CO2 headspace to slow respiration without causing suffocation.`;
        } else {
          botResponse = `Modified atmosphere packaging (such as 100% Nitrogen flushing) displaces residual oxygen inside the package below 0.5%. This arrests lipid auto-oxidation in fats and oils, preventing stale rancidity and preserving flavor volatiles far better than ambient air packaging.`;
        }
      } else {
        botResponse = `Based on the physical profile for ${currentCommodity} (Moisture: ${foodProfile.moistureContent}%, Storage: ${foodProfile.temperatureC}°C, ${foodProfile.storageType}), the recommended ${currentMaterial} achieves the target ${foodProfile.targetShelfLifeDays}-day shelf life by balancing barrier resistance against mechanical transport stresses and cost constraints. Is there a specific parameter or regulatory standard you'd like to dive into?`;
      }

      setMessages(prev => [...prev, { sender: 'assistant', text: botResponse }]);
    }, 450);
  };

  return (
    <div className="card" style={{ border: '1.5px solid #0D9488', background: 'var(--bg-surface)' }}>
      {/* Header */}
      <div 
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img 
            src="/assets/kavach-emblem.png" 
            alt="KAVACH" 
            style={{ width: '32px', height: '32px', objectFit: 'contain' }} 
          />
          <div>
            <h3 style={{ fontSize: '1.05rem', color: '#0F766E' }}>Contextual Packaging Copilot</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Aware of {currentCommodity} • {foodProfile.temperatureC}°C • {packagingResult?.primaryRecommendation?.material?.structureCode || 'Engine Active'}
            </span>
          </div>
        </div>

        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {isExpanded && (
        <div style={{ marginTop: '1.25rem' }}>
          
          {/* Quick Context Prompt Pills */}
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              Suggested Packaging Questions:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {samplePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-medium)',
                    borderRadius: 'var(--radius-pill)',
                    padding: '0.3rem 0.65rem',
                    fontSize: '0.74rem',
                    color: '#064E3B',
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    textAlign: 'left'
                  }}
                >
                  <Lightbulb size={12} color="#059669" />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Messages Display */}
          <div style={{ 
            maxHeight: '260px', 
            overflowY: 'auto', 
            background: 'var(--bg-subtle)', 
            padding: '0.85rem', 
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            marginBottom: '1rem'
          }}>
            {messages.map((m, idx) => (
              <div 
                key={idx}
                style={{
                  display: 'flex',
                  gap: '0.6rem',
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '92%'
                }}
              >
                {m.sender === 'assistant' && (
                  <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: '#0D9488', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                    <Bot size={14} />
                  </div>
                )}
                
                <div style={{
                  background: m.sender === 'user' ? '#064E3B' : 'var(--bg-surface)',
                  color: m.sender === 'user' ? '#FFFFFF' : 'var(--text-main)',
                  padding: '0.65rem 0.9rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.84rem',
                  lineHeight: 1.45,
                  boxShadow: 'var(--shadow-sm)',
                  border: m.sender === 'assistant' ? '1px solid var(--border-subtle)' : 'none'
                }}>
                  {m.text}
                </div>

                {m.sender === 'user' && (
                  <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'var(--bg-muted)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                    <User size={14} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Chat Input Bar */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              className="input-field"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask a technical packaging question..."
              style={{ fontSize: '0.85rem' }}
            />
            <button 
              className="btn-primary" 
              onClick={() => handleSendMessage()}
              style={{ padding: '0.55rem 1rem', background: '#0D9488' }}
            >
              <Send size={15} />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
