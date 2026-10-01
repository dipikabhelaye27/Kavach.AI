import React, { useState } from 'react';
import { useApp, ROLES, ROLE_COLORS, DEMO_USERS } from '../context/AppContext';
import { 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  X, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  Building2,
  FileCheck,
  User,
  Mail,
  Lock,
  Sprout,
  GraduationCap,
  Factory,
  PackageCheck,
  ShieldAlert,
  Check,
  Shield
} from 'lucide-react';

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
  </svg>
);

const ROLE_ICONS = {
  farmer_smallbiz: Sprout,
  researcher: GraduationCap,
  food_manufacturer: Factory,
  packaging_pro: PackageCheck,
};

export default function AuthView() {
  const { 
    activeRole, 
    setActiveRole, 
    authMode, 
    setAuthMode, 
    loginUser, 
    signupUser, 
    loginWithGoogle,
    setActiveView 
  } = useApp();

  // Strict role order: 1. farmer_smallbiz, 2. researcher, 3. food_manufacturer, 4. packaging_pro
  const [selectedRole, setSelectedRole] = useState(activeRole || 'farmer_smallbiz');
  const [showPassword, setShowPassword] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');

  // Form input states start completely empty
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [orgName, setOrgName] = useState('');
  const [licenseId, setLicenseId] = useState('');
  const [password, setPassword] = useState('');

  const currentRoleInfo = ROLES[selectedRole] || ROLES.farmer_smallbiz;

  // Reset errors and success state when toggling auth mode
  React.useEffect(() => {
    setAuthSuccess(false);
    setErrorMessage('');
  }, [authMode]);

  const handleSelectRole = (roleKey) => {
    setSelectedRole(roleKey);
    setActiveRole(roleKey);
    setErrorMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (authMode === 'login') {
      const res = loginUser(email, password, selectedRole);
      if (!res.success) {
        setErrorMessage(res.error);
        return;
      }
    } else {
      const res = signupUser({
        name: fullName,
        email: email,
        role: selectedRole,
        orgName: orgName,
        fssaiLicense: licenseId,
        password: password
      });
      if (!res.success) {
        setErrorMessage(res.error);
        return;
      }
    }

    setAuthSuccess(true);
    setTimeout(() => {
      setActiveView('home');
    }, 600);
  };

  const handleGoogleAccountSelect = (googleUser) => {
    setErrorMessage('');
    const res = loginWithGoogle(googleUser, selectedRole);
    if (!res.success) {
      setErrorMessage(res.error);
      setGoogleModalOpen(false);
      return;
    }

    setGoogleModalOpen(false);
    setAuthSuccess(true);
    setTimeout(() => {
      setActiveView('home');
    }, 600);
  };

  const handleCustomGoogleSubmit = (e) => {
    e.preventDefault();
    if (!customGoogleEmail.trim()) return;
    const emailLower = customGoogleEmail.toLowerCase().trim();
    const mockName = emailLower.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    handleGoogleAccountSelect({
      name: mockName,
      email: emailLower,
      orgName: `${mockName} Entity`
    });
  };

  return (
    <div className="auth-page-container">
      
      {/* Top Header with Return Navigation */}
      <div className="auth-top-bar">
        <button 
          type="button" 
          className="auth-back-btn"
          onClick={() => setActiveView('home')}
        >
          <ArrowLeft size={15} />
          <span>Return to Homepage</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', fontWeight: 500 }}>
            Smart India Hackathon • PS 326
          </span>
          <span className="auth-system-status-pill">
            <span className="auth-system-dot" />
            KAVACH AI Core
          </span>
        </div>
      </div>

      {/* Main Split Card: Grand, Polished White Rectangle */}
      <div className="auth-card-wrapper">
        
        {/* LEFT COLUMN: HERO PANEL WITH 4 INTERACTIVE SECTOR ROLES */}
        <div className="auth-hero-column">
          
          {/* Top Brand Emblem */}
          <div className="auth-hero-brand">
            <div className="auth-hero-logo">
              <img src="/assets/kavach-emblem.png" alt="KAVACH" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#FFFFFF', lineHeight: 1.1 }}>
                kavach <span style={{ color: '#93C5FD', fontSize: '0.85em' }}>AI</span>
              </span>
              <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.7)', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 600 }}>
                Packaging Intelligence Platform
              </span>
            </div>
          </div>

          {/* Center Content Section */}
          <div className="auth-hero-text-block">
            <div className="auth-hero-pill">
              <Sparkles size={13} />
              <span>Role-Tailored Architecture</span>
            </div>

            <h1 className="auth-hero-title">
              {authMode === 'login' ? 'Welcome Back' : 'Empower Your Food Journey'}
            </h1>

            <p className="auth-hero-subtitle">
              Every food needs a Kavach suited to its properties and journey. Select your industry sector below to calibrate barrier algorithms, shelf-life models, and statutory compliance.
            </p>
          </div>

          {/* 4 Sector Role Cards in Strict Order (1. Farmer/SME, 2. Researcher, 3. Manufacturer, 4. Packaging Tech) */}
          <div className="auth-hero-roles-section">
            <div className="auth-role-cards-header">
              <span>SELECT INDUSTRY ROLE:</span>
              <span style={{ color: '#93C5FD', fontWeight: 700 }}>
                ACTIVE: {currentRoleInfo.title.split('/')[0]}
              </span>
            </div>

            <div className="auth-role-cards-grid">
              {Object.values(ROLES).map((role, idx) => {
                const isSelected = selectedRole === role.id;
                const RoleIcon = ROLE_ICONS[role.id] || Sprout;
                return (
                  <div
                    key={role.id}
                    className={`auth-role-card-item ${isSelected ? 'active' : 'glass'}`}
                    onClick={() => handleSelectRole(role.id)}
                    title={`Switch to ${role.title}`}
                  >
                    <div className="auth-role-card-top">
                      <div className="auth-role-card-icon-wrap">
                        <RoleIcon size={16} strokeWidth={2.2} />
                      </div>
                      <span className="auth-role-card-badge">
                        {role.badge}
                      </span>
                    </div>

                    <div>
                      <div className="auth-role-card-title">
                        <span style={{ opacity: 0.65, marginRight: '4px', fontSize: '0.72rem' }}>{idx + 1}.</span>
                        {role.title.split('/')[0]}
                      </div>
                      <div className="auth-role-card-desc">
                        {role.id === 'farmer_smallbiz' && 'Farm-Gate & Mandi Protection'}
                        {role.id === 'researcher' && 'Kinetics & Sorption Models'}
                        {role.id === 'food_manufacturer' && 'FSSAI & Shelf-Life Scale'}
                        {role.id === 'packaging_pro' && 'OTR / WVTR & Polymer R&D'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: ADAPTIVE FORM BASED ON SELECTED ROLE */}
        <div className="auth-form-column">
          
          {/* Form Header */}
          <div className="auth-form-header">
            <button 
              type="button"
              onClick={() => setActiveView('home')}
              title="Close and return home"
              className="auth-close-btn"
            >
              <X size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
              <img src="/assets/kavach-emblem.png" alt="KAVACH" style={{ width: '26px', height: '26px', objectFit: 'contain' }} />
              <h2 className="auth-form-title" style={{ margin: 0 }}>
                {authMode === 'login' ? 'Sign In to KAVACH' : 'Create Account'}
              </h2>
            </div>
            
            <div className="auth-role-portal-badge">
              <Shield size={13} />
              <span>Portal:</span>
              <strong>{currentRoleInfo.title}</strong>
            </div>
          </div>

          {/* Privacy & Security Error Alert */}
          {errorMessage && (
            <div className="auth-error-banner">
              <ShieldAlert size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ display: 'block', color: '#991B1B', fontSize: '0.8rem', marginBottom: '2px' }}>
                  Role Access Restriction
                </strong>
                <span style={{ fontSize: '0.76rem', color: '#B91C1C', lineHeight: 1.35 }}>
                  {errorMessage}
                </span>
              </div>
            </div>
          )}

          {/* Success Banner */}
          {authSuccess ? (
            <div className="auth-success-banner">
              <CheckCircle2 size={36} color="#059669" style={{ margin: '0 auto 0.65rem auto' }} />
              <h3 style={{ color: '#064E3B', fontSize: '1.2rem', fontWeight: 800, margin: '0 0 0.35rem 0' }}>
                Authentication Confirmed!
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#047857', margin: 0 }}>
                Loading personalized <strong>{currentRoleInfo.title}</strong> dashboard and barrier engines...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="auth-form-body">

              {/* ============================================================== */}
              {/* LOGIN MODE: CLEAN ESSENTIAL FIELDS                            */}
              {/* ============================================================== */}
              {authMode === 'login' ? (
                <>
                  <div className="auth-field-group">
                    <label className="auth-field-label">Official Work Email or Portal ID</label>
                    <div className="auth-input-container">
                      <Mail size={16} color="#64748B" style={{ flexShrink: 0 }} />
                      <input 
                        type="email" 
                        required 
                        placeholder={
                          selectedRole === 'farmer_smallbiz' ? 'rameshwar@sahyadrifarmers.org' :
                          selectedRole === 'researcher' ? 'sudhir.sen@cftri.res.in' :
                          selectedRole === 'food_manufacturer' ? 'v.roy@heritagefoods.in' :
                          'ananya.iyer@polypack.res.in'
                        }
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="auth-field-group">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                      <label className="auth-field-label" style={{ marginBottom: 0 }}>Password</label>
                      <button
                        type="button"
                        onClick={() => {
                          const demo = DEMO_USERS[selectedRole];
                          if (demo) {
                            setEmail(demo.email);
                            setPassword('kavach2026');
                          }
                        }}
                        style={{ background: 'none', border: 'none', fontSize: '0.74rem', color: '#2563EB', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                      >
                        Fill Demo Persona
                      </button>
                    </div>
                    <div className="auth-input-container">
                      <Lock size={16} color="#64748B" style={{ flexShrink: 0 }} />
                      <input 
                        type={showPassword ? 'text' : 'password'} 
                        required 
                        placeholder="Enter your password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 0 }}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="auth-continue-btn"
                  >
                    <span>Sign In to KAVACH</span>
                    <ArrowRight size={16} />
                  </button>
                </>
              ) : (
                /* ============================================================== */
                /* SIGN UP MODE: 2-COLUMN STRUCTURE FOR POLISHED SAAS FORM        */
                /* ============================================================== */
                <>
                  {/* Role Selector in Signup Form */}
                  <div className="auth-field-group">
                    <label className="auth-field-label">Select Your Role Profile</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.45rem', marginBottom: '0.35rem' }}>
                      {Object.values(ROLES).map(r => {
                        const isR = selectedRole === r.id;
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => handleSelectRole(r.id)}
                            style={{
                              padding: '0.45rem 0.65rem',
                              borderRadius: '8px',
                              border: isR ? '1.5px solid #2563EB' : '1px solid #E2E8F0',
                              background: isR ? '#EFF6FF' : '#F8FAFC',
                              color: isR ? '#1D4ED8' : '#334155',
                              fontWeight: isR ? 700 : 500,
                              fontSize: '0.78rem',
                              textAlign: 'left',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              transition: 'all 0.18s ease'
                            }}
                          >
                            <span>{r.title.split('/')[0]}</span>
                            {isR && <Check size={13} color="#2563EB" strokeWidth={2.5} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 1: Full Name & Official Work Email */}
                  <div className="auth-grid-2col">
                    <div className="auth-field-group">
                      <label className="auth-field-label">Full Name & Title</label>
                      <div className="auth-input-container">
                        <User size={15} color="#64748B" style={{ flexShrink: 0 }} />
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. Rameshwar Patil"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="auth-field-group">
                      <label className="auth-field-label">Work / Personal Email</label>
                      <div className="auth-input-container">
                        <Mail size={15} color="#64748B" style={{ flexShrink: 0 }} />
                        <input 
                          type="email" 
                          required 
                          placeholder="e.g. you@organization.in"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Organization (Optional) & License ID (Optional) */}
                  <div className="auth-grid-2col">
                    <div className="auth-field-group">
                      <label className="auth-field-label">
                        {selectedRole === 'farmer_smallbiz' && 'Farm / FPO / Enterprise (Optional)'}
                        {selectedRole === 'researcher' && 'University / Institute (Optional)'}
                        {selectedRole === 'food_manufacturer' && 'Processing Company (Optional)'}
                        {selectedRole === 'packaging_pro' && 'Facility / Lab (Optional)'}
                      </label>
                      <div className="auth-input-container">
                        <Building2 size={15} color="#64748B" style={{ flexShrink: 0 }} />
                        <input 
                          type="text" 
                          placeholder={
                            selectedRole === 'farmer_smallbiz' ? 'e.g. Sahyadri FPO or Farm' :
                            selectedRole === 'researcher' ? 'e.g. CFTRI or University' :
                            selectedRole === 'food_manufacturer' ? 'e.g. Heritage Foods Ltd.' :
                            'e.g. PolyPack Advanced R&D'
                          }
                          value={orgName}
                          onChange={(e) => setOrgName(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="auth-field-group">
                      <label className="auth-field-label">
                        {selectedRole === 'farmer_smallbiz' && 'APMC / FPO Reg. (Optional)'}
                        {selectedRole === 'researcher' && 'Faculty / Student ID (Optional)'}
                        {selectedRole === 'food_manufacturer' && 'FSSAI License (Optional)'}
                        {selectedRole === 'packaging_pro' && 'NABL Lab ID (Optional)'}
                      </label>
                      <div className="auth-input-container">
                        <FileCheck size={15} color="#64748B" style={{ flexShrink: 0 }} />
                        <input 
                          type="text" 
                          placeholder="License or Reg No."
                          value={licenseId}
                          onChange={(e) => setLicenseId(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Password */}
                  <div className="auth-field-group">
                    <label className="auth-field-label">Password</label>
                    <div className="auth-input-container">
                      <Lock size={15} color="#64748B" style={{ flexShrink: 0 }} />
                      <input 
                        type={showPassword ? 'text' : 'password'} 
                        required 
                        placeholder="Create password (min 4 characters)" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 0 }}
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="auth-continue-btn"
                  >
                    <span>Create Account & Continue</span>
                    <ArrowRight size={16} />
                  </button>
                </>
              )}

              {/* Mode Toggle */}
              <div className="auth-toggle-text">
                {authMode === 'login' ? (
                  <>
                    New to KAVACH?
                    <span 
                      className="auth-toggle-link"
                      onClick={() => { setAuthMode('signup'); setAuthSuccess(false); setErrorMessage(''); }}
                    >
                      Register Portal Account
                    </span>
                  </>
                ) : (
                  <>
                    Already registered?
                    <span 
                      className="auth-toggle-link"
                      onClick={() => { setAuthMode('login'); setAuthSuccess(false); setErrorMessage(''); }}
                    >
                      Sign In to Portal
                    </span>
                  </>
                )}
              </div>

              {/* Or Divider */}
              <div className="auth-divider">
                <div className="auth-divider-line" />
                <span>Or Continue With</span>
                <div className="auth-divider-line" />
              </div>

              {/* Google Social Sign-In */}
              <button 
                type="button" 
                className="auth-google-btn"
                onClick={() => setGoogleModalOpen(true)}
              >
                <GoogleIcon />
                <span>
                  {authMode === 'login' 
                    ? `Sign in with Google (${currentRoleInfo.title.split('/')[0]})` 
                    : `Sign up with Google as ${currentRoleInfo.title.split('/')[0]}`}
                </span>
              </button>

              {/* Legal Disclaimer */}
              <p className="auth-disclaimer">
                By continuing, you agree to KAVACH's Data Governance & Role Isolation Policy.
              </p>

            </form>
          )}

        </div>

      </div>

      {/* GOOGLE AUTHENTICATION MODAL */}
      {googleModalOpen && (
        <div className="google-auth-backdrop" onClick={() => setGoogleModalOpen(false)}>
          <div className="google-auth-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="google-auth-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GoogleIcon />
                <span style={{ fontWeight: 700, fontSize: '0.98rem', color: '#1F2937' }}>
                  Sign in with Google
                </span>
              </div>
              <button 
                type="button" 
                onClick={() => setGoogleModalOpen(false)}
                className="google-auth-close-btn"
              >
                <X size={16} />
              </button>
            </div>

            <div className="google-auth-body">
              <p style={{ fontSize: '0.82rem', color: '#4B5563', margin: '0 0 1rem 0' }}>
                Choose an account to continue to <strong>kavach.gov.in</strong> under the <strong>{currentRoleInfo.title}</strong> portal:
              </p>

              {/* Pre-seeded Google accounts corresponding to demo personas */}
              <div className="google-account-list">
                {Object.values(DEMO_USERS).map(user => {
                  const isCurrentRoleUser = user.role === selectedRole;
                  return (
                    <div 
                      key={user.id} 
                      className={`google-account-item ${isCurrentRoleUser ? 'role-match' : 'role-mismatch'}`}
                      onClick={() => handleGoogleAccountSelect({
                        name: user.name,
                        email: user.email,
                        orgName: user.orgName
                      })}
                    >
                      <div className="google-account-avatar" style={{ background: ROLE_COLORS[user.role] }}>
                        {user.avatarInitials}
                      </div>
                      <div className="google-account-info">
                        <div className="google-account-name">{user.name}</div>
                        <div className="google-account-email">{user.email}</div>
                        <div className="google-account-role">
                          Registered: {ROLES[user.role]?.title.split('/')[0]}
                        </div>
                      </div>
                      {isCurrentRoleUser && (
                        <Check size={16} color="#059669" style={{ marginLeft: 'auto' }} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Custom Google Email input */}
              <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid #E5E7EB' }}>
                <form onSubmit={handleCustomGoogleSubmit}>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 600, color: '#374151', marginBottom: '0.35rem' }}>
                    Or use another Google Account:
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="email" 
                      placeholder="your.name@gmail.com"
                      value={customGoogleEmail}
                      onChange={(e) => setCustomGoogleEmail(e.target.value)}
                      className="google-custom-input"
                    />
                    <button type="submit" className="google-custom-submit-btn">
                      Continue
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
