import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Send, 
  Bot, 
  HelpCircle, 
  User, 
  ChevronDown, 
  ChevronUp,
  RotateCcw,
  Minimize2,
  Maximize2,
  ArrowRight,
  X
} from 'lucide-react';
import { getCopilotAnswer } from '../utils/copilotBrain';

export default function PackagingCopilot({ isDocked = false, onToggleCollapse = null, isCollapsed = false }) {
  const { foodProfile, packagingResult } = useApp();

  const currentCommodity = foodProfile?.commodityName || 'your food';
  const currentMaterial = packagingResult?.primaryRecommendation?.material?.name || 'recommended packaging';

  const initialGreeting = {
    sender: 'assistant',
    text: `Hi! I'm your packaging copilot. I'm right here while you review **${currentCommodity}**.\n\nHave any doubt about this material, thickness, shelf life, or recyclability? Ask me anything!`,
    followUps: [
      'What does Micro-Perforated mean?',
      'Why is this better than conventional foil?',
      'Is this 100% recyclable in India?',
      'How does cold storage change shelf life?'
    ]
  };

  const [messages, setMessages] = useState([initialGreeting]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend = inputText) => {
    const query = textToSend.trim();
    if (!query) return;

    const userMsg = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getCopilotAnswer(query, 'simple', foodProfile, packagingResult);
      setMessages(prev => [
        ...prev,
        {
          sender: 'assistant',
          text: response.text,
          followUps: response.followUps || []
        }
      ]);
      setIsTyping(false);
    }, 400);
  };

  const handleResetChat = () => {
    setMessages([initialGreeting]);
  };

  if (isCollapsed) {
    return (
      <div 
        onClick={onToggleCollapse}
        style={{
          background: '#FFFFFF',
          border: '1.5px solid #059669',
          borderRadius: '9999px',
          padding: '0.65rem 1rem',
          boxShadow: '0 4px 14px rgba(5, 150, 105, 0.15)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ background: '#ECFDF5', padding: '0.35rem', borderRadius: '50%', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={16} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#064E3B' }}>Ask Copilot</div>
          </div>
        </div>
        <Maximize2 size={15} color="#059669" />
      </div>
    );
  }

  return (
    <div 
      className="card" 
      style={{ 
        border: '1.5px solid #A7F3D0', 
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        maxHeight: '100%',
        boxSizing: 'border-box',
        overflow: 'hidden',
        padding: '0.85rem 1rem 0.75rem 1rem',
        boxShadow: '0 6px 22px rgba(6, 78, 59, 0.08)',
        borderRadius: '16px'
      }}
    >
      {/* Copilot Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.65rem', marginBottom: '0.65rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <div style={{ background: '#ECFDF5', padding: '0.45rem', borderRadius: '10px', color: '#059669', border: '1px solid #A7F3D0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={18} />
          </div>
          <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#064E3B', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span>Copilot Assistant</span>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10B981', display: 'inline-block' }}></span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            type="button"
            onClick={handleResetChat}
            style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', cursor: 'pointer', color: '#64748B', padding: '0.3rem', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title="Reset chat"
          >
            <RotateCcw size={14} />
          </button>
          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              style={{ 
                background: '#F1F5F9', 
                border: 'none', 
                cursor: 'pointer', 
                color: '#64748B', 
                padding: '0.35rem', 
                borderRadius: '6px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                transition: 'background 0.15s ease'
              }}
              title="Close Copilot"
              aria-label="Close Copilot"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Quick Suggestion Chips */}
      <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '0.5rem', scrollbarWidth: 'none' }}>
        {[
          'What does Micro-Perforated mean?',
          'Is this 100% recyclable in India?',
          'Why not regular foil?',
          'How to reduce cost?'
        ].map((prompt, pIdx) => (
          <button
            key={pIdx}
            onClick={() => handleSendMessage(prompt)}
            style={{
              whiteSpace: 'nowrap',
              padding: '0.25rem 0.65rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              background: '#F0FDF4',
              border: '1px solid #BBF7D0',
              borderRadius: '12px',
              color: '#065F46',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Messages Feed */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        paddingRight: '0.35rem', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '0.85rem',
        marginBottom: '0.75rem',
        fontSize: '0.82rem'
      }}>
        {messages.map((msg, index) => (
          <div 
            key={index}
            style={{ 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '92%',
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start'
            }}
          >
            <div style={{
              padding: '0.65rem 0.85rem',
              borderRadius: msg.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
              background: msg.sender === 'user' ? '#059669' : '#F8FAFC',
              color: msg.sender === 'user' ? '#FFFFFF' : '#1E293B',
              border: msg.sender === 'user' ? 'none' : '1px solid #E2E8F0',
              lineHeight: 1.5,
              boxShadow: msg.sender === 'user' ? '0 2px 6px rgba(5, 150, 105, 0.2)' : 'none'
            }}>
              <div style={{ whiteSpace: 'pre-wrap' }}>
                {msg.text.split('\n\n').map((paragraph, pIdx) => {
                  const formatted = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                  return (
                    <p 
                      key={pIdx} 
                      style={{ margin: pIdx === 0 ? 0 : '0.45rem 0 0 0' }}
                      dangerouslySetInnerHTML={{ __html: formatted }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Follow-up question chips */}
            {msg.sender === 'assistant' && msg.followUps && msg.followUps.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.45rem' }}>
                {msg.followUps.slice(0, 2).map((fu, fuIdx) => (
                  <button
                    key={fuIdx}
                    onClick={() => handleSendMessage(fu)}
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '12px',
                      border: '1px solid #A7F3D0',
                      background: '#F0FDF4',
                      color: '#065F46',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <span>{fu}</span>
                    <ArrowRight size={10} />
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', padding: '0.4rem 0.75rem', background: '#F8FAFC', borderRadius: '12px', width: 'fit-content' }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#059669', animation: 'pulse 1s infinite' }}></span>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#059669', animation: 'pulse 1s infinite 0.2s' }}></span>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#059669', animation: 'pulse 1s infinite 0.4s' }}></span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        style={{ display: 'flex', gap: '0.45rem' }}
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Ask doubt about ${currentCommodity}...`}
          style={{
            flex: 1,
            padding: '0.65rem 0.85rem',
            fontSize: '0.82rem',
            borderRadius: '20px',
            border: '1px solid #CBD5E1',
            outline: 'none',
            background: '#FFFFFF'
          }}
          onFocus={(e) => e.target.style.borderColor = '#059669'}
          onBlur={(e) => e.target.style.borderColor = '#CBD5E1'}
        />

        <button
          type="submit"
          disabled={!inputText.trim()}
          style={{
            padding: '0.65rem 0.95rem',
            background: inputText.trim() ? '#059669' : '#94A3B8',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '20px',
            fontWeight: 700,
            fontSize: '0.78rem',
            cursor: inputText.trim() ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem'
          }}
        >
          <Send size={13} />
        </button>
      </form>
    </div>
  );
}
