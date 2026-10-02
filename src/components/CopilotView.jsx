import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getCopilotAnswer } from '../utils/copilotBrain';
import { 
  Send, 
  Bot, 
  RotateCcw, 
  User, 
  ArrowRight, 
  Sparkles, 
  Paperclip, 
  ChevronDown, 
  Lightbulb, 
  Sprout, 
  Package, 
  Recycle, 
  Sliders, 
  Layers, 
  ShieldCheck, 
  Scale, 
  Wind, 
  Thermometer, 
  Droplets, 
  Clock, 
  Activity, 
  Check,
  BookOpen
} from 'lucide-react';

const ROTATING_PLACEHOLDERS = [
  "Ask anything: barrier films, shelf-life calculation, MAP gases, or recyclability...",
  "How do I extend shelf life without chemical preservatives?",
  "What is the best recyclable mono-material structure replacing metallized films?",
  "Calculate equilibrium OTR and WVTR barrier targets for moisture-sensitive products...",
  "Explain FSSAI Schedule IV overall migration limits and testing protocols...",
  "Why are laser micro-perforations critical for fresh fruits and vegetables?",
  "Compare barrier performance of 12µm AlOx-PET vs aluminum foil pouches...",
  "How does temperature abuse during transit accelerate food spoilage?",
  "What nitrogen flushing gas ratio prevents lipid oxidation in fried snacks?",
  "Which flexible packaging structures qualify for CPCB Category II EPR in India?"
];

const EXPLANATION_MODES = [
  {
    id: 'simple',
    label: 'Simple & Practical',
    tagline: 'Clear, business & farmer-friendly',
    description: 'Easy explanations with real-world examples, costs & action steps'
  },
  {
    id: 'technical',
    label: 'Technical & In-Depth',
    tagline: 'Polymer science & bio-kinetics',
    description: 'Permeation equations, Arrhenius math, ASTM standards & resin specs'
  },
  {
    id: 'regulatory',
    label: 'Regulatory & Standards',
    tagline: 'FSSAI & CPCB compliance',
    description: 'IS 9845 migration limits, Schedule IV rules & Category II EPR targets'
  }
];

export default function CopilotView() {
  const { foodProfile, packagingResult } = useApp();

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([]);
  const [activeCategory, setActiveCategory] = useState('suggested');
  const [explanationMode, setExplanationMode] = useState('simple');
  const [isModeDropdownOpen, setIsModeDropdownOpen] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const messagesEndRef = useRef(null);
  const dropdownRef = useRef(null);

  // Rotating placeholder effect
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex(prev => (prev + 1) % ROTATING_PLACEHOLDERS.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsModeDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, isTyping]);

  const currentModeInfo = EXPLANATION_MODES.find(m => m.id === explanationMode) || EXPLANATION_MODES[0];

  const handleSendMessage = (textToSend = inputText) => {
    const query = textToSend.trim();
    if (!query) return;

    const userMsg = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getCopilotAnswer(query, explanationMode, foodProfile, packagingResult);
      setMessages(prev => [
        ...prev,
        {
          sender: 'assistant',
          text: response.text,
          followUps: response.followUps || []
        }
      ]);
      setIsTyping(false);
    }, 450);
  };

  const handleResetChat = () => {
    setMessages([]);
    setInputText('');
  };

  // Generic, comprehensive food packaging engineering prompts
  const categoryPrompts = {
    suggested: [
      {
        icon: <Layers size={17} />,
        text: 'Calculate equilibrium OTR & WVTR barrier targets for moisture-sensitive products',
        category: 'Barrier Calibration'
      },
      {
        icon: <Recycle size={17} />,
        text: 'Suggest a recyclable mono-material structure replacing metallized BOPP/PET',
        category: 'Circularity & EPR'
      },
      {
        icon: <ShieldCheck size={17} />,
        text: 'Verify FSSAI Schedule IV overall migration limits for direct food contact',
        category: 'Regulatory'
      },
      {
        icon: <Clock size={17} />,
        text: 'How does warehouse temperature abuse at 38°C accelerate packaged food spoilage?',
        category: 'Kinetics'
      }
    ],
    fresh: [
      {
        icon: <Sprout size={17} />,
        text: 'Why is laser micro-perforated film mandatory for high-respiration produce?',
        category: 'Equilibrium MAP'
      },
      {
        icon: <Droplets size={17} />,
        text: 'Recommend anti-fog coating specification to prevent condensation rot',
        category: 'Moisture Control'
      },
      {
        icon: <Wind size={17} />,
        text: 'Calculate optimal gas mix (O2 3-5%, CO2 4-7%) to prevent anaerobic spoiling',
        category: 'Gas Balance'
      },
      {
        icon: <Thermometer size={17} />,
        text: 'Determine chilling injury risk thresholds during domestic reefer transit',
        category: 'Cold Chain'
      }
    ],
    powders: [
      {
        icon: <Package size={17} />,
        text: 'Derive water activity (aw) threshold to prevent powder caking and clumping',
        category: 'Isotherms'
      },
      {
        icon: <Scale size={17} />,
        text: 'Compare moisture barrier of 12µm AlOx-PET vs 7µm Aluminum Foil pouch',
        category: 'Substrates'
      },
      {
        icon: <Clock size={17} />,
        text: 'Estimate shelf life stored at 30°C / 75% RH under GAB moisture sorption isotherm',
        category: 'Shelf-Life Math'
      },
      {
        icon: <ShieldCheck size={17} />,
        text: 'Recommended nitrogen flushing residual oxygen level for lipid protection',
        category: 'Atmosphere'
      }
    ],
    circularity: [
      {
        icon: <Recycle size={17} />,
        text: 'Which mono-material flexible laminates qualify for 100% recycling in India?',
        category: 'CPCB Guidelines'
      },
      {
        icon: <ShieldCheck size={17} />,
        text: 'Explain CPCB EPR Category II guidelines for flexible multi-layer packaging',
        category: 'Compliance'
      },
      {
        icon: <Sprout size={17} />,
        text: 'Can compostable PLA or PHA films replace standard polyethylene for food items?',
        category: 'Biopolymers'
      },
      {
        icon: <Package size={17} />,
        text: 'Find verified domestic converters producing recyclable barrier films in India',
        category: 'Supply Chain'
      }
    ],
    simulation: [
      {
        icon: <Sliders size={17} />,
        text: 'Run Arrhenius shelf-life simulation comparing 15°C cold chain vs 35°C ambient',
        category: 'Arrhenius Engine'
      },
      {
        icon: <Activity size={17} />,
        text: 'Model moisture gain rate through 50µm LDPE vs 75µm EVOH-PE barrier film',
        category: 'Permeation'
      },
      {
        icon: <Clock size={17} />,
        text: 'Simulate impact of 48-hour warehouse delay at 90% relative humidity',
        category: 'Stress Test'
      },
      {
        icon: <Layers size={17} />,
        text: 'Calculate headspace volume and gas permeability balance for MAP tray packaging',
        category: 'Headspace Balance'
      }
    ]
  };

  const currentPrompts = categoryPrompts[activeCategory] || categoryPrompts.suggested;

  return (
    <div className="copilot-ambient-canvas">
      
      {/* ====================================================================
          MODE 1: HERO CANVAS (When no conversation has started yet)
          ==================================================================== */}
      {messages.length === 0 ? (
        <div className="copilot-hero-wrapper">
          
          {/* Top Brand Pill (Dia AI style) */}
          <div className="copilot-brand-badge">
            <span className="copilot-brand-sparkle">
              <Sparkles size={14} />
            </span>
            <span>KAVACH AI Copilot</span>
          </div>

          {/* Clean Main Title (Framer AI + Dia AI) */}
          <h1 className="copilot-hero-title">
            Turn food science into <span className="highlight">packaging</span>
          </h1>

          {/* Clean Domain Capability Badges (Universal, No Commodity Locking) */}
          <div className="copilot-context-bar">
            <div className="copilot-compliance-pill">
              <ShieldCheck size={13} color="#059669" />
              <span>FSSAI Schedule IV & CPCB EPR Calibrated</span>
            </div>
            <div className="copilot-compliance-pill" style={{ background: '#F8FAFC', borderColor: '#E2E8F0', color: '#475569' }}>
              <Sparkles size={13} color="#059669" />
              <span>Universal Food Packaging & Shelf-Life AI</span>
            </div>
          </div>

          {/* Elevated Framer-Style Prompt Card with 3D Mascot */}
          <div className="copilot-card-box">
            
            {/* 3D Robot Mascot Sitting on Top Edge with Dangling Legs */}
            <div className="copilot-mascot-anchor">
              <img 
                src="/assets/copilot-robot-mascot-clean.png" 
                onError={(e) => { e.currentTarget.src = '/assets/copilot-robot.jpg'; }}
                alt="KAVACH AI Mascot" 
                className="copilot-mascot-img" 
              />
            </div>

            {/* Main Textarea / Input Field with Dynamic Rotating Placeholder */}
            <div className="copilot-input-area">
              <input
                type="text"
                className="copilot-input-field"
                placeholder={ROTATING_PLACEHOLDERS[placeholderIndex]}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                autoFocus
              />
            </div>

            {/* Framer-Style Internal Bottom Toolstrip */}
            <div className="copilot-toolstrip" ref={dropdownRef}>
              
              {/* Left Toolstrip Controls */}
              <div className="copilot-toolstrip-left">
                <button 
                  type="button" 
                  className="copilot-icon-pill-btn" 
                  title="Analyze barrier properties and FSSAI suitability"
                  onClick={() => handleSendMessage('Analyze barrier properties and FSSAI suitability for high-moisture foods')}
                >
                  <Paperclip size={16} />
                </button>

                <button 
                  type="button" 
                  className="copilot-pill-select-btn copilot-pill-accent"
                  onClick={() => handleSendMessage('Provide top packaging failure modes, moisture risks, and shelf-life extension insights')}
                >
                  <Lightbulb size={13} />
                  <span>Insights</span>
                </button>
              </div>

              {/* Right Toolstrip Controls: Explanation Depth Selector & Send */}
              <div className="copilot-toolstrip-right">
                <div style={{ position: 'relative' }}>
                  <button 
                    type="button" 
                    className="copilot-pill-select-btn"
                    onClick={() => setIsModeDropdownOpen(!isModeDropdownOpen)}
                    title="Change explanation depth mode"
                  >
                    <Sliders size={13} color="#059669" />
                    <span>{currentModeInfo.label}</span>
                    <ChevronDown size={12} color="#64748B" />
                  </button>

                  {isModeDropdownOpen && (
                    <div className="copilot-popover-menu" style={{ right: 0, left: 'auto', width: '280px' }}>
                      <div style={{ padding: '0.45rem 0.75rem', fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Explanation Depth
                      </div>
                      {EXPLANATION_MODES.map(m => (
                        <button
                          key={m.id}
                          className={`copilot-popover-item ${explanationMode === m.id ? 'active' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setExplanationMode(m.id);
                            setIsModeDropdownOpen(false);
                          }}
                        >
                          <div style={{ flex: 1, textAlign: 'left' }}>
                            <div style={{ fontWeight: 600, color: '#0F172A' }}>
                              {m.label}
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: '2px', lineHeight: 1.35 }}>
                              {m.description}
                            </div>
                          </div>
                          {explanationMode === m.id && (
                            <Check size={14} color="#059669" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button 
                  type="button" 
                  className="copilot-send-pill-btn"
                  disabled={!inputText.trim()}
                  onClick={() => handleSendMessage()}
                  title="Send query"
                >
                  <Send size={15} />
                </button>
              </div>

            </div>

          </div>

          {/* Category Filter Tabs Strip (Framer style) */}
          <div className="copilot-category-tabs">
            <button 
              className={`copilot-cat-tab ${activeCategory === 'suggested' ? 'active' : ''}`}
              onClick={() => setActiveCategory('suggested')}
            >
              <Lightbulb size={14} />
              <span>Suggested</span>
            </button>
            <button 
              className={`copilot-cat-tab ${activeCategory === 'fresh' ? 'active' : ''}`}
              onClick={() => setActiveCategory('fresh')}
            >
              <Sprout size={14} />
              <span>Fresh Produce</span>
            </button>
            <button 
              className={`copilot-cat-tab ${activeCategory === 'powders' ? 'active' : ''}`}
              onClick={() => setActiveCategory('powders')}
            >
              <Package size={14} />
              <span>Powders & Dairy</span>
            </button>
            <button 
              className={`copilot-cat-tab ${activeCategory === 'circularity' ? 'active' : ''}`}
              onClick={() => setActiveCategory('circularity')}
            >
              <Recycle size={14} />
              <span>Circularity & EPR</span>
            </button>
            <button 
              className={`copilot-cat-tab ${activeCategory === 'simulation' ? 'active' : ''}`}
              onClick={() => setActiveCategory('simulation')}
            >
              <Sliders size={14} />
              <span>Simulation</span>
            </button>
          </div>

          {/* Interactive Suggestions Card */}
          <div className="copilot-suggestions-card">
            {currentPrompts.map((p, idx) => (
              <div 
                key={idx} 
                className="copilot-suggestion-row"
                onClick={() => handleSendMessage(p.text)}
              >
                <div className="copilot-suggestion-left">
                  <div className="copilot-suggestion-icon-wrap">
                    {p.icon}
                  </div>
                  <div>
                    <div className="copilot-suggestion-text">{p.text}</div>
                  </div>
                </div>
                <div className="copilot-suggestion-arrow">
                  <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>

        </div>
      ) : (
        
        /* ====================================================================
           MODE 2: ACTIVE CONVERSATION THREAD (Clean, Uncluttered, No Subtitle)
           ==================================================================== */
        <div className="copilot-active-layout">
          
          {/* Active Mode Top Bar: Clean KAVACH Copilot with Explanation Depth Badge */}
          <div className="copilot-active-top-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#ECFDF5', border: '1px solid #A7F3D0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#047857' }}>
                <Bot size={20} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, color: '#064E3B' }}>
                  KAVACH Copilot
                </h2>
                <span style={{ 
                  fontSize: '0.72rem', 
                  background: '#ECFDF5', 
                  border: '1px solid #A7F3D0', 
                  padding: '0.2rem 0.6rem', 
                  borderRadius: '9999px', 
                  color: '#047857', 
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10B981' }}></span>
                  {currentModeInfo.label}
                </span>
              </div>
            </div>

            <button 
              onClick={handleResetChat}
              className="btn-secondary"
              style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}
              title="Start a new conversation"
            >
              <RotateCcw size={14} />
              <span>New Chat</span>
            </button>
          </div>

          {/* Chat Messages Stream */}
          <div className="copilot-chat-stream">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  gap: '0.65rem', 
                  alignItems: 'flex-start',
                  flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
                }}>
                  {/* Avatar Icon */}
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    background: msg.sender === 'user' ? '#059669' : '#FFFFFF',
                    color: msg.sender === 'user' ? '#FFFFFF' : '#047857',
                    border: msg.sender === 'user' ? 'none' : '1px solid #CBD5E1',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}>
                    {msg.sender === 'user' ? <User size={16} /> : <Sparkles size={16} />}
                  </div>

                  {/* Message Bubble */}
                  <div style={{
                    padding: '0.9rem 1.25rem',
                    borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    background: msg.sender === 'user' ? '#064E3B' : '#FFFFFF',
                    color: msg.sender === 'user' ? '#FFFFFF' : '#1E293B',
                    border: msg.sender === 'user' ? 'none' : '1px solid rgba(0,0,0,0.07)',
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                    boxShadow: msg.sender === 'user' 
                      ? '0 3px 10px rgba(6, 78, 59, 0.25)' 
                      : '0 2px 8px rgba(0, 0, 0, 0.04)'
                  }}>
                    <div style={{ whiteSpace: 'pre-wrap' }}>
                      {msg.text.split('\n\n').map((paragraph, pIdx) => {
                        const formatted = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                        return (
                          <p 
                            key={pIdx} 
                            style={{ margin: pIdx === 0 ? 0 : '0.65rem 0 0 0' }}
                            dangerouslySetInnerHTML={{ __html: formatted }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Follow-up question chips (under assistant messages) */}
                {msg.sender === 'assistant' && msg.followUps && msg.followUps.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.65rem', marginLeft: '2.75rem' }}>
                    {msg.followUps.map((fu, fuIdx) => (
                      <button
                        key={fuIdx}
                        onClick={() => handleSendMessage(fu)}
                        style={{
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          padding: '0.35rem 0.8rem',
                          borderRadius: '16px',
                          border: '1px solid #A7F3D0',
                          background: '#FFFFFF',
                          color: '#065F46',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
                          transition: 'all 0.15s ease'
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.background = '#059669';
                          e.currentTarget.style.color = '#FFFFFF';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = '#FFFFFF';
                          e.currentTarget.style.color = '#065F46';
                        }}
                      >
                        <span>{fu}</span>
                        <ArrowRight size={11} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', marginLeft: '0.25rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FFFFFF', border: '1px solid #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#047857' }}>
                  <Sparkles size={16} />
                </div>
                <div style={{ background: '#FFFFFF', padding: '0.6rem 1rem', borderRadius: '16px', border: '1px solid #E2E8F0', display: 'flex', gap: '5px', alignItems: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.03)' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#059669', display: 'inline-block', animation: 'pulse 1s infinite' }}></span>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#059669', display: 'inline-block', animation: 'pulse 1s infinite 0.2s' }}></span>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#059669', display: 'inline-block', animation: 'pulse 1s infinite 0.4s' }}></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Docked Framer Input Card at Bottom */}
          <div className="copilot-docked-input" ref={dropdownRef}>
            
            {/* Peeking Mascot on Docked Card */}
            <div className="copilot-mascot-anchor" style={{ top: '-52px', right: '20px', width: '80px', height: '80px' }}>
              <img 
                src="/assets/copilot-robot-mascot-clean.png" 
                onError={(e) => { e.currentTarget.src = '/assets/copilot-robot.jpg'; }}
                alt="KAVACH AI Mascot" 
                className="copilot-mascot-img" 
              />
            </div>

            <div className="copilot-card-box" style={{ borderRadius: '20px' }}>
              <div className="copilot-input-area" style={{ padding: '0.9rem 1.15rem 0.35rem 1.15rem' }}>
                <input
                  type="text"
                  className="copilot-input-field"
                  placeholder={ROTATING_PLACEHOLDERS[placeholderIndex]}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
              </div>

              <div className="copilot-toolstrip" style={{ padding: '0.5rem 0.95rem 0.65rem 0.95rem' }}>
                <div className="copilot-toolstrip-left">
                  <button 
                    type="button" 
                    className="copilot-pill-select-btn copilot-pill-accent"
                    onClick={() => handleSendMessage('Provide top packaging failure modes, moisture risks, and shelf-life extension insights')}
                  >
                    <Lightbulb size={13} />
                    <span>Insights</span>
                  </button>
                </div>

                <div className="copilot-toolstrip-right">
                  <div style={{ position: 'relative' }}>
                    <button 
                      type="button" 
                      className="copilot-pill-select-btn"
                      onClick={() => setIsModeDropdownOpen(!isModeDropdownOpen)}
                      title="Change explanation depth mode"
                    >
                      <Sliders size={13} color="#059669" />
                      <span>{currentModeInfo.label}</span>
                      <ChevronDown size={12} color="#64748B" />
                    </button>

                    {isModeDropdownOpen && (
                      <div className="copilot-popover-menu" style={{ bottom: 'calc(100% + 8px)', right: 0, left: 'auto', width: '280px' }}>
                        <div style={{ padding: '0.45rem 0.75rem', fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                          Explanation Depth
                        </div>
                        {EXPLANATION_MODES.map(m => (
                          <button
                            key={m.id}
                            className={`copilot-popover-item ${explanationMode === m.id ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setExplanationMode(m.id);
                              setIsModeDropdownOpen(false);
                            }}
                          >
                            <div style={{ flex: 1, textAlign: 'left' }}>
                              <div style={{ fontWeight: 600, color: '#0F172A' }}>
                                {m.label}
                              </div>
                              <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: '2px', lineHeight: 1.35 }}>
                                {m.description}
                              </div>
                            </div>
                            {explanationMode === m.id && (
                              <Check size={14} color="#059669" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button 
                    type="button" 
                    className="copilot-send-pill-btn"
                    disabled={!inputText.trim()}
                    onClick={() => handleSendMessage()}
                  >
                    <Send size={15} />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
