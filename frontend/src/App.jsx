import React, { useEffect, useState } from 'react';
import { useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import ManualInputView from './components/ManualInputView';
import UploadInputView from './components/UploadInputView';
import ReviewScreen from './components/ReviewScreen';
import ProcessingAnimation from './components/ProcessingAnimation';
import PackagingIntelligenceView from './components/PackagingIntelligenceView';
import ShelfLifeView from './components/ShelfLifeView';
import CopilotView from './components/CopilotView';
import MyAnalysesView from './components/MyAnalysesView';
import AuthView from './components/AuthView';
import QrTraceabilityModal from './components/QrTraceabilityModal';
import ReportModal from './components/ReportModal';
import MobileNotice from './components/MobileNotice';
import { Leaf, ShieldCheck, ExternalLink, Bot } from 'lucide-react';

function checkIsPhone() {
  if (typeof window === 'undefined') return false;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isPhoneUA = /Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Windows Phone/i.test(ua);
  const isNarrowPhone = width < 768;
  const isLandscapePhone = height < 500 && width < 940;
  return isPhoneUA || isNarrowPhone || isLandscapePhone;
}

export default function App() {
  const [isPhone, setIsPhone] = useState(checkIsPhone);

  useEffect(() => {
    const handleResize = () => setIsPhone(checkIsPhone());
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  const { 
    activeView, 
    setActiveView, 
    setIsReportModalOpen, 
    packagingResult, 
    runIntelligenceAnalysis, 
    foodProfile 
  } = useApp();

  // Always scroll to top when navigating to another view
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeView]);

  // Listen for QR code scan deep links (e.g., ?view=dossier or #dossier)
  useEffect(() => {
    const handleUrlRouting = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const isDossierReq = urlParams.get('view') === 'dossier' || 
                           urlParams.get('report') === 'true' || 
                           window.location.hash.includes('dossier');
      
      if (isDossierReq) {
        if (!packagingResult) {
          runIntelligenceAnalysis(foodProfile);
        }
        setIsReportModalOpen(true);
      }
    };

    handleUrlRouting();
    window.addEventListener('hashchange', handleUrlRouting);
    window.addEventListener('popstate', handleUrlRouting);
    return () => {
      window.removeEventListener('hashchange', handleUrlRouting);
      window.removeEventListener('popstate', handleUrlRouting);
    };
  }, [packagingResult, runIntelligenceAnalysis, foodProfile, setIsReportModalOpen]);

  // Block mobile phones with a clear, dedicated notice
  if (isPhone) {
    return <MobileNotice />;
  }

  // Dedicated Full-Screen Auth View (no navbar, no footer, non-scrollable)
  if (activeView === 'auth') {
    return <AuthView />;
  }

  return (
    <div className="app-layout">
      {/* Navigation */}
      <Navbar />

      {/* Main Dynamic View */}
      <main className={`main-content ${activeView === 'copilot' ? 'main-content-copilot' : ''} ${activeView === 'home' ? 'main-content-home' : ''} ${activeView === 'processing' ? 'main-content-processing' : ''}`}>
        {activeView === 'home' && <HomeView />}
        {activeView === 'manual_input' && <ManualInputView />}
        {activeView === 'upload_input' && <UploadInputView />}
        {activeView === 'review' && <ReviewScreen />}
        {activeView === 'processing' && <ProcessingAnimation />}
        {activeView === 'intelligence' && <PackagingIntelligenceView />}
        {activeView === 'shelf_life' && <ShelfLifeView />}
        {activeView === 'copilot' && <CopilotView />}
        {activeView === 'my_analyses' && <MyAnalysesView />}
        {activeView === 'auth' && <AuthView />}
      </main>

      {/* Global Modals */}
      <QrTraceabilityModal />
      <ReportModal />

      {/* Footer (omitted on copilot and processing to maintain non-scrollable layout) */}
      {activeView !== 'copilot' && activeView !== 'processing' && (
        <footer className="no-print" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border-subtle)', padding: '2.5rem 2rem 2rem 2rem', marginTop: 'auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontWeight: 800, color: '#064E3B', fontSize: '1.2rem', marginBottom: '0.35rem' }}>
              <img src="/assets/kavach-emblem.png" alt="KAVACH" style={{ width: '30px', height: '30px', objectFit: 'contain' }} />
              <span>KAVACH <span style={{ fontSize: '0.78em', color: '#059669' }}>AI</span></span>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#047857', fontWeight: 600, marginBottom: '0.25rem' }}>
              Every food needs a Kavach suited to its properties and journey.
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '520px', lineHeight: 1.45 }}>
              AI-Based Intelligent Food Packaging Material Recommendation System for Food Commodities. Translating product biological properties into sustainable, cost-optimized packaging solutions.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('home')}>Home</span>
            <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('intelligence')}>Intelligence</span>
            <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('shelf_life')}>Shelf Life</span>
            <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('copilot')}>AI Copilot</span>
            <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('my_analyses')}>Archive</span>
            <span style={{ cursor: 'pointer', fontWeight: 600, color: '#059669' }} onClick={() => setActiveView('auth')}>Role Portals & Sign In</span>
          </div>
        </div>

        <div style={{ maxWidth: '1200px', margin: '1.5rem auto 0 auto', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            Ministry of Food Processing Industries • National Food Packaging Initiative
          </div>
          <div>
            Complies with FSSAI (Packaging) Regulations 2018 & PWM Rules 2022 EPR Standards
          </div>
        </div>
      </footer>
      )}

      {/* Global Floating AI Copilot Launcher (Visible when not in copilot or intelligence view) */}
      {activeView !== 'copilot' && activeView !== 'intelligence' && (
        <button
          type="button"
          onClick={() => setActiveView('copilot')}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: '#059669',
            color: '#FFFFFF',
            border: 'none',
            boxShadow: '0 6px 20px rgba(5, 150, 105, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 45,
            transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.08)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(5, 150, 105, 0.45)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(5, 150, 105, 0.35)';
          }}
          title="Open AI Packaging Copilot"
          aria-label="Open AI Packaging Copilot"
        >
          <Bot size={24} color="#FFFFFF" />
          <span 
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#10B981',
              border: '2px solid #FFFFFF'
            }} 
          />
        </button>
      )}
    </div>
  );
}
