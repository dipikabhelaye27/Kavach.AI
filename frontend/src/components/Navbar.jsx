import React, { useState, useRef, useEffect } from 'react';
import { useApp, ROLES, ROLE_COLORS } from '../context/AppContext';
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
  Sprout,
  LogOut,
  UserCheck,
  UserPlus,
  LogIn,
  ShieldCheck,
  Lock,
  User
} from 'lucide-react';

const ROLE_ICONS = {
  food_manufacturer: Factory,
  packaging_pro:     FlaskConical,
  researcher:        Microscope,
  farmer_smallbiz:   Sprout,
};

export default function Navbar() {
  const { 
    activeRole, 
    setActiveRole, 
    activeView, 
    setActiveView, 
    currentUser, 
    logoutUser, 
    openAuth 
  } = useApp();

  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentRoleObj = ROLES[activeRole] || ROLES.food_manufacturer;
  const currentRoleColor = ROLE_COLORS[activeRole] || '#059669';

  const [scrolled, setScrolled] = useState(false);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Track window scroll for elevated frosted navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        {/* Brand */}
        <div className="nav-brand" onClick={() => setActiveView('home')}>
          <img 
            src="/assets/kavach-emblem.png" 
            alt="KAVACH" 
            className="nav-brand-logo-img" 
          />
          <div className="nav-brand-text">
            <h1 className="nav-brand-title">
              KAVACH <span className="nav-brand-ai-badge">AI</span>
            </h1>
          </div>
        </div>

        {/* Navigation Tabs - Uniform single line bar */}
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
            <Sparkles size={14} />
            <span>Packaging Intelligence</span>
          </button>

          <button 
            className={`nav-item ${activeView === 'shelf_life' ? 'active' : ''}`}
            onClick={() => setActiveView('shelf_life')}
          >
            <Hourglass size={14} />
            <span>Shelf Life</span>
          </button>

          <button 
            className={`nav-item ${activeView === 'copilot' ? 'active' : ''}`}
            onClick={() => setActiveView('copilot')}
          >
            <MessageSquareCode size={14} />
            <span>AI Copilot</span>
          </button>

          <button 
            className={`nav-item ${activeView === 'my_analyses' ? 'active' : ''}`}
            onClick={() => setActiveView('my_analyses')}
          >
            <FolderArchive size={14} />
            <span>My Analyses</span>
          </button>
        </nav>

        {/* Right Side: Clean User Profile Widget */}
        <div className="nav-actions">
          {currentUser ? (
            <div className="nav-profile-container" ref={dropdownRef}>
              <button 
                type="button"
                className="nav-user-pill-btn"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                aria-label="User Account Profile"
              >
                <div 
                  className="nav-user-avatar" 
                  style={{ background: currentRoleColor }}
                >
                  {currentUser?.avatarInitials || (currentUser?.name ? currentUser.name.slice(0, 2).toUpperCase() : 'U')}
                </div>

                <div className="nav-user-info-text">
                  <span className="nav-user-name">
                    {currentUser?.name || 'Account'}
                  </span>
                </div>

                <ChevronDown 
                  size={13} 
                  className={`nav-user-chevron ${profileDropdownOpen ? 'rotated' : ''}`} 
                />
              </button>

              {/* Profile Floating Menu (Clean account info only, no role options) */}
              {profileDropdownOpen && (
                <div className="nav-profile-dropdown">
                  {/* Account Summary Header */}
                  <div className="nav-dropdown-header">
                    <div 
                      className="nav-dropdown-avatar" 
                      style={{ background: currentRoleColor }}
                    >
                      {currentUser?.avatarInitials || 'U'}
                    </div>
                    <div className="nav-dropdown-user-meta">
                      <div className="nav-dropdown-name">{currentUser?.name}</div>
                      <div className="nav-dropdown-email">{currentUser?.email}</div>
                      <div className="nav-dropdown-org">
                        {currentUser?.orgName || 'KAVACH Member'} {currentUser?.location ? `• ${currentUser.location}` : ''}
                      </div>
                      {currentUser?.fssaiLicense && currentUser.fssaiLicense !== 'N/A' && (
                        <div className="nav-dropdown-license">
                          <ShieldCheck size={11} color="#059669" />
                          <span>{currentUser.fssaiLicense}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions / Auth Links */}
                  <div className="nav-dropdown-actions">
                    <button 
                      type="button"
                      className="nav-dropdown-action-btn"
                      onClick={() => {
                        openAuth('login');
                        setProfileDropdownOpen(false);
                      }}
                    >
                      <LogIn size={15} color="#047857" />
                      <span>Sign In / Switch Account</span>
                    </button>

                    <button 
                      type="button"
                      className="nav-dropdown-action-btn"
                      onClick={() => {
                        openAuth('signup');
                        setProfileDropdownOpen(false);
                      }}
                    >
                      <UserPlus size={15} color="#047857" />
                      <span>Create New Account</span>
                    </button>

                    <button 
                      type="button"
                      className="nav-dropdown-action-btn danger"
                      onClick={() => {
                        logoutUser();
                        setProfileDropdownOpen(false);
                      }}
                    >
                      <LogOut size={15} color="#DC2626" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-guest-actions">
              <button 
                type="button"
                className="btn-nav-ghost"
                onClick={() => openAuth('login')}
              >
                <LogIn size={15} />
                <span>Sign In</span>
              </button>
              <button 
                type="button"
                className="btn-nav-pill"
                onClick={() => openAuth('signup')}
              >
                <UserPlus size={15} />
                <span>Sign Up</span>
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
