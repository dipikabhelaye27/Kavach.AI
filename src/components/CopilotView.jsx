import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  BookOpen, 
  ShieldCheck, 
  Leaf, 
  Recycle, 
  Layers, 
  HelpCircle,
  User,
  ArrowRight
} from 'lucide-react';

export default function CopilotView() {
  const { foodProfile, packagingResult, setActiveView } = useApp();

  const [activeTopic, setActiveTopic] = useState('standards');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: `Welcome to **KAVACH Copilot**. *Every food needs a Kavach suited to its properties and journey.* I am trained on polymer science, ASTM barrier testing standards, FSSAI & FDA food safety regulations, respiration kinetics, and circular mono-material conversion.

You can ask me questions about:
- **Barrier Science:** WVTR, OTR, Permeation kinetics, Fick's laws
- **Polymer Engineering:** EVOH, BOPE, Metallized films, PLA biopolymers
- **Fresh Produce Kinetics:** Equilibrium MAP, respiratory quotient, anti-fog surfactants
- **Regulatory & EPR:** FSSAI 2018 packaging regulations, IS 9845 migration, PWM Rules 2022`
    }
  ]);

  const knowledgeTopics = [
    {
      id: 'standards',
      title: 'FSSAI & BIS Standards',
      desc: 'IS 9845 migration limits, food-grade polymer certifications, and toxicological thresholds.',
      sampleQ: 'What are the permissible overall migration limits under FSSAI 2018 regulations?'
    },
    {
      id: 'respiration',
      title: 'Produce Respiration & EMAP',
      desc: 'Oxygen lower thresholds, CO2 injury limits, and laser micro-perforation density.',
      sampleQ: 'How does equilibrium modified atmosphere (EMAP) prevent anaerobic fermentation in fresh fruits?'
    },
    {
      id: 'circularity',
      title: 'EPR & Mono-Materials',
      desc: 'PWM 2022 rules, recycling category credits, and BOPE/PE substitution.',
      sampleQ: 'Why are mono-material BOPE/PE structures favored over PET/PE for EPR compliance?'
    },
    {
      id: 'barrier',
      title: 'Barrier Physics (OTR / WVTR)',
      desc: 'ASTM D3985 and ASTM F1249 testing protocols, temperature acceleration, and downgauging.',
      sampleQ: 'How is WVTR measured and why does relative humidity affect oxygen barrier in EVOH?'
    }
  ];

  const handleSendMessage = (textToSend = inputText) => {
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    setTimeout(() => {
      let botResponse = '';
      const query = textToSend.toLowerCase();

      if (query.includes('migration') || query.includes('fssai') || query.includes('standard')) {
        botResponse = `Under the **FSSAI Food Safety and Standards (Packaging) Regulations 2018** and **IS 9845**, the overall migration limit for plastic materials in contact with foodstuffs is **60 mg/kg or 10 mg/dm²**. In addition, specific migration limits apply for heavy metals (lead < 0.1 mg/kg, cadmium < 0.05 mg/kg, antimony < 0.04 mg/kg) and prohibited additives like primary aromatic amines (PAAs) and phthalates. Virgin food-grade certificates (IS 10146 for PE, IS 10141 for PP) must be furnished by converters.`;
      } else if (query.includes('emap') || query.includes('produce') || query.includes('ferment')) {
        botResponse = `Equilibrium Modified Atmosphere Packaging (EMAP) works by balancing the respiration rate ($R_{O2}, R_{CO2}$) of the commodity with the film's gas transmission rate ($P_{O2}, P_{CO2}$). If a film is too impermeable, $O_2$ drops below the commodity's critical anaerobic compensation point (typically 1.5% - 2.5% $O_2$). Under hypoxia, pyruvate is channeled into alcohol dehydrogenase, generating acetaldehyde and ethanol, which irreversibly ruins flavor. Precision laser micro-perforations (40-60 µm) provide the high gas flux needed to sustain safe aerobic respiration.`;
      } else if (query.includes('bope') || query.includes('epr') || query.includes('mono')) {
        botResponse = `Under India's **Plastic Waste Management (PWM) Rules 2022**, multi-material multi-layer plastics (like PET/Alu/PE or PET/PE) are categorized as Category III, carrying steep EPR recycling credit deficits and low circular recovery value. In contrast, **Mono-material PE structures (e.g., BOPE / High-Barrier PE)** fall under Category II (flexible single-polymer). Because the entire laminate consists of >95% polyethylene, it can be re-granulated directly in municipal PE mechanical recycling lines without costly delamination.`;
      } else if (query.includes('wvtr') || query.includes('otr') || query.includes('evoh')) {
        botResponse = `**ASTM D3985** measures Oxygen Transmission Rate (OTR) coulometrically at 23°C and 0% RH, whereas **ASTM F1249** measures Water Vapor Transmission Rate (WVTR) infrared-sensitized at 38°C and 90% RH. An important physical quirk of **EVOH** (Ethylene Vinyl Alcohol) is that while it possesses superior dry oxygen barrier (OTR < 0.5 cc), its hydroxyl (-OH) groups absorb water molecules under high relative humidity (>80% RH), plasticizing the polymer matrix and lowering its oxygen barrier. This is why EVOH is always encapsulated between hydrophobic outer polyolefin layers (PE or PP).`;
      } else {
        botResponse = `In food packaging design, three fundamental variables govern product stability: (1) **Substrate Moisture Sorption Isotherm** ($a_w$ vs moisture content), (2) **Barrier Permeance** ($OTR, WVTR$), and (3) **Ambient Temperature Acceleration** ($Q_{10}$ Arrhenius kinetics). Would you like to review how these apply to your currently active profile for **${foodProfile.commodityName}**?`;
      }

      setMessages(prev => [...prev, { sender: 'assistant', text: botResponse }]);
    }, 450);
  };

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }} className="badge-teal">
          <BookOpen size={14} />
          <span>General Packaging Intelligence Assistant</span>
        </div>
        <h1 style={{ fontSize: '2.3rem', color: '#064E3B', marginBottom: '0.3rem' }}>
          Packaging Science & Regulatory Copilot
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Deep-domain knowledge assistant for food preservation physics, polymer conversion, and FSSAI/EPR compliance standards.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.75rem' }}>
        
        {/* Left Column: Knowledge Topics & Prompts */}
        <div>
          <h3 style={{ fontSize: '1.1rem', color: '#064E3B', marginBottom: '0.85rem' }}>
            Domain Knowledge Modules
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {knowledgeTopics.map((topic) => (
              <div 
                key={topic.id}
                className="card-subtle"
                style={{ 
                  cursor: 'pointer',
                  border: activeTopic === topic.id ? '1.5px solid #0D9488' : '1px solid var(--border-subtle)',
                  background: activeTopic === topic.id ? '#F0FDFA' : 'var(--bg-surface)',
                  transition: 'var(--transition-smooth)'
                }}
                onClick={() => {
                  setActiveTopic(topic.id);
                  handleSendMessage(topic.sampleQ);
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#0F766E', marginBottom: '0.2rem' }}>
                  {topic.title}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  {topic.desc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', fontWeight: 600, color: '#047857' }}>
                  <span>Ask: "{topic.sampleQ.slice(0, 48)}..."</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            ))}
          </div>

          {/* Quick Context Card */}
          <div className="card-subtle" style={{ marginTop: '1.5rem', background: 'var(--bg-accent-soft)', border: '1px solid #A7F3D0' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#064E3B', marginBottom: '0.2rem' }}>
              Currently Loaded Food Profile:
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <strong>{foodProfile.commodityName}</strong> ({foodProfile.temperatureC}°C, {foodProfile.targetShelfLifeDays}d target)
            </div>
            <button 
              className="btn-outline-emerald" 
              onClick={() => setActiveView('intelligence')}
              style={{ marginTop: '0.75rem', fontSize: '0.78rem', padding: '0.35rem 0.75rem' }}
            >
              Jump to Recommendation Results →
            </button>
          </div>
        </div>

        {/* Right Column: Chat Console */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '620px', border: '1.5px solid #0D9488' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '1rem' }}>
            <div style={{ background: '#CCFBF1', padding: '0.45rem', borderRadius: 'var(--radius-md)', color: '#0F766E' }}>
              <Bot size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0F766E' }}>Packaging Assistant Dialog</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Specialized Food Science & Polymer Model</div>
            </div>
          </div>

          {/* Messages Stream */}
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', paddingRight: '0.5rem', marginBottom: '1rem' }}>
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
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#0D9488', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                    <Bot size={15} />
                  </div>
                )}

                <div style={{
                  background: m.sender === 'user' ? '#064E3B' : 'var(--bg-subtle)',
                  color: m.sender === 'user' ? '#FFFFFF' : 'var(--text-main)',
                  padding: '0.85rem 1.1rem',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '0.86rem',
                  lineHeight: 1.55,
                  boxShadow: 'var(--shadow-sm)',
                  whiteSpace: 'pre-wrap'
                }}>
                  {m.text}
                </div>

                {m.sender === 'user' && (
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--bg-muted)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                    <User size={15} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
            <input 
              type="text"
              className="input-field"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about materials, FSSAI regulations, barrier equations, or shelf-life..."
            />
            <button 
              className="btn-primary" 
              onClick={() => handleSendMessage()}
              style={{ background: '#0D9488', padding: '0.65rem 1.25rem' }}
            >
              <Send size={16} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
