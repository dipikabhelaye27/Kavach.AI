import React, { useState } from 'react';
import { useApp, ROLES } from '../context/AppContext';
import { 
  Boxes, 
  Sparkles, 
  Hourglass, 
  MessageSquareCode, 
  FolderArchive, 
  ChevronDown, 
  PlusCircle, 
  UploadCloud,
  Check,
  X,
  FlaskConical,
  Factory,
  Microscope,
  Sprout
} from 'lucide-react';

const ROLE_COLORS = {
  food_manufacturer: '#059669',
  packaging_pro:     '#0D9488',
  researcher:        '#7C3AED',
  farmer_smallbiz:   '#D97706',
};

const ROLE_ICONS = {
  food_manufacturer: Factory,
  packaging_pro:     FlaskConical,
  researcher:        Microscope,
  farmer_smallbiz:   Sprout,
};

export default function Navbar() {
  const { activeRole, setActiveRole, activeView, setActiveView } = useApp();
  const [roleModalOpen, setRoleModalOpen] = useState(false);

  const currentRoleObj = ROLES[activeRole] || ROLES.food_manufacturer;

  return (
    <>
      <header className="navbar">
        {/* Brand */}
        <div className="nav-brand" onClick={() => setActiveView('home')}>
          <div className="nav-brand-logo">
            <Boxes size={22} strokeWidth={2.2} />
          </div>
          <div className="nav-brand-text">
            <h1>
              KAVACH <span style={{ color: '#10B981', fontSize: '0.82em', fontWeight: 800 }}>AI</span>
            </h1>
            <span title="Every food needs a Kavach suited to its properties and journey.">Food Packaging Intelligence • SIH PS 326</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="nav-links">
          <button 
            className={`nav-item ${activeView === 'home' ? 'active' : ''}`}
            onClick={() => setActiveView('home')}
          >
            <span>Home</span>
          </button>

          <button 
            className={`nav-item ${activeView === 'intelligence' || activeView === 'manual_input' || activeView === 'upload_input' || activeView === 'review' || activeView === 'processing' ? 'active' : ''}`}
            onClick={() => setActiveView('intelligence')}
          >
            <Sparkles size={16} />
            <span>Packaging Intelligence</span>
          </button>

          <button 
            className={`nav-item ${activeView === 'shelf_life' ? 'active' : ''}`}
            onClick={() => setActiveView('shelf_life')}
          >
            <Hourglass size={16} />
            <span>Shelf Life</span>
          </button>

          <button 
            className={`nav-item ${activeView === 'copilot' ? 'active' : ''}`}
            onClick={() => setActiveView('copilot')}
          >
            <MessageSquareCode size={16} />
            <span>Copilot</span>
          </button>

          <button 
            className={`nav-item ${activeView === 'my_analyses' ? 'active' : ''}`}
            onClick={() => setActiveView('my_analyses')}
          >
            <FolderArchive size={16} />
            <span>My Analyses</span>
          </button>
        </nav>

        {/* Right Side: Role Selector & Quick Actions */}
        <div className="nav-actions">
          {/* Role Pill Button — compact single-line */}
          <button 
            className="role-badge-button"
            onClick={() => setRoleModalOpen(true)}
            title="Switch User Persona"
          >
            <span className="role-dot" style={{ background: ROLE_COLORS[activeRole] }} />
            <span className="role-pill-title">{currentRoleObj.title.split('/')[0].trim()}</span>
            <ChevronDown size={13} color="#717E73" strokeWidth={2.5} />
          </button>

          {/* Quick Start Buttons */}
          <button 
            className="btn-outline-emerald"
            onClick={() => setActiveView('upload_input')}
            style={{ padding: '0.45rem 0.85rem' }}
          >
            <UploadCloud size={16} />
            <span>Upload Spec</span>
          </button>

          <button 
            className="btn-primary"
            onClick={() => setActiveView('manual_input')}
            style={{ padding: '0.45rem 1rem' }}
          >
            <PlusCircle size={16} />
            <span>New Analysis</span>
          </button>
        </div>
      </header>

      {/* Role Selection Modal */}
      {roleModalOpen && (
        <div className="modal-backdrop" onClick={() => setRoleModalOpen(false)}>
          <div className="modal-container" style={{ maxWidth: '560px' }} onClick={e => e.stopPropagation()}>
            
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.4rem 1.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#064E3B' }}>Choose your persona</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                  KAVACH adapts its depth and language to your workflow.
                </p>
              </div>
              <button 
                onClick={() => setRoleModalOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0.3rem', borderRadius: 'var(--radius-sm)', lineHeight: 0 }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Role Cards Grid */}
            <div style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {Object.values(ROLES).map(role => {
                const isSelected = activeRole === role.id;
                const RoleIcon = ROLE_ICONS[role.id];
                return (
                  <div
                    key={role.id}
                    onClick={() => {
                      setActiveRole(role.id);
                      setRoleModalOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.95rem 1rem',
                      borderRadius: 'var(--radius-lg)',
                      border: isSelected ? '2px solid #047857' : '1.5px solid var(--border-subtle)',
                      background: isSelected ? 'var(--bg-accent-soft)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    {/* Icon dot */}
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--radius-md)',
                      background: isSelected ? '#064E3B' : 'var(--bg-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'var(--transition-smooth)'
                    }}>
                      <RoleIcon size={18} color={isSelected ? '#fff' : '#6B7280'} />
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.1rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: isSelected ? '#064E3B' : 'var(--text-main)' }}>
                          {role.title}
                        </span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                          {role.subtitle}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4, whiteSpace: 'normal' }}>
                        {role.focusDesc}
                      </p>
                    </div>

                    {/* Checkmark */}
                    <div style={{ flexShrink: 0 }}>
                      {isSelected ? (
                        <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Check size={13} color="#fff" strokeWidth={3} />
                        </div>
                      ) : (
                        <div style={{ width: '22px', height: '22px', borderRadius: '50%', border: '1.5px solid var(--border-medium)' }} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
