'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import Dashboard from '@/components/pages/Dashboard';
import AICopilot from '@/components/pages/AICopilot';
import FinancialIntelligence from '@/components/pages/FinancialIntelligence';
import SalesIntelligence from '@/components/pages/SalesIntelligence';
import CustomerIntelligence from '@/components/pages/CustomerIntelligence';
import SupplyChain from '@/components/pages/SupplyChain';
import CyberSecurity from '@/components/pages/CyberSecurity';
import CompetitorIntelligence from '@/components/pages/CompetitorIntelligence';
import DigitalTwin from '@/components/pages/DigitalTwin';
import AutomationCenter from '@/components/pages/AutomationCenter';
import CrisisMode from '@/components/pages/CrisisMode';
import AlertsCenter from '@/components/pages/AlertsCenter';
import ReportsCenter from '@/components/pages/ReportsCenter';
import ESGTracker from '@/components/pages/ESGTracker';
import SettingsPage from '@/components/pages/Settings';
import LoadingScreen from '@/components/LoadingScreen';
import WelcomePage from '@/components/WelcomePage';
import UserAgreement from '@/components/UserAgreement';
import ProfileModal from '@/components/ProfileModal';
import type { PageId, UserProfile } from '@/types';
import { DEFAULT_PROFILE } from '@/types';

type AppState = 'loading' | 'agreement' | 'welcome' | 'dashboard';

const PAGE_COMPONENTS: Record<PageId, React.ComponentType> = {
  dashboard: Dashboard,
  copilot: AICopilot,
  financial: FinancialIntelligence,
  sales: SalesIntelligence,
  customer: CustomerIntelligence,
  'supply-chain': SupplyChain,
  cyber: CyberSecurity,
  competitor: CompetitorIntelligence,
  'digital-twin': DigitalTwin,
  automation: AutomationCenter,
  crisis: CrisisMode,
  alerts: AlertsCenter,
  reports: ReportsCenter,
  esg: ESGTracker,
  settings: SettingsPage,
};

const CMD_PALETTE_OPTIONS: { id: PageId; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Command Center', icon: '🏛️' },
  { id: 'copilot', label: 'AI Copilot', icon: '🤖' },
  { id: 'alerts', label: 'Alert Center', icon: '🔔' },
  { id: 'financial', label: 'Financial Intelligence', icon: '💰' },
  { id: 'sales', label: 'Sales Intelligence', icon: '📈' },
  { id: 'customer', label: 'Customer Intelligence', icon: '👥' },
  { id: 'supply-chain', label: 'Supply Chain', icon: '📦' },
  { id: 'cyber', label: 'Cyber Security', icon: '🛡️' },
  { id: 'competitor', label: 'Competitor Watch', icon: '👁️' },
  { id: 'digital-twin', label: 'Digital Twin', icon: '🌐' },
  { id: 'automation', label: 'Automation Center', icon: '⚡' },
  { id: 'reports', label: 'Reports Generator', icon: '📄' },
  { id: 'esg', label: 'ESG Tracker', icon: '🌱' },
  { id: 'crisis', label: 'Crisis Mode', icon: '🚨' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

export default function Home() {
  const [appState, setAppState] = useState<AppState>('loading');
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Load saved profile
  useEffect(() => {
    const saved = localStorage.getItem('futureshield-profile');
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const handleLoadingComplete = () => {
    const agreed = localStorage.getItem('futureshield-agreed');
    if (agreed) {
      setAppState('welcome');
    } else {
      setAppState('agreement');
    }
  };

  const handleAgreement = () => {
    localStorage.setItem('futureshield-agreed', 'true');
    setAppState('welcome');
  };

  const handleEnterDashboard = () => setAppState('dashboard');

  const saveProfile = (p: UserProfile) => {
    setProfile(p);
    localStorage.setItem('futureshield-profile', JSON.stringify(p));
  };

  // Ctrl+K
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      setCmdOpen(prev => !prev);
      setCmdQuery('');
    }
    if (e.key === 'Escape') { setCmdOpen(false); setShowProfile(false); }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const cmdFiltered = CMD_PALETTE_OPTIONS.filter(o =>
    !cmdQuery || o.label.toLowerCase().includes(cmdQuery.toLowerCase())
  );

  const navigate = (page: PageId) => {
    setActivePage(page);
    setCmdOpen(false);
    if (isMobile) setSidebarOpen(false);
  };

  const PageComponent = PAGE_COMPONENTS[activePage];

  return (
    <>
      <AnimatePresence mode="wait">
        {appState === 'loading' && (
          <LoadingScreen key="loading" onComplete={handleLoadingComplete} />
        )}
        {appState === 'agreement' && (
          <UserAgreement key="agreement" onAccept={handleAgreement} />
        )}
        {appState === 'welcome' && (
          <WelcomePage key="welcome" onEnter={handleEnterDashboard} userName={profile.name} />
        )}
      </AnimatePresence>

      {/* Dashboard */}
      {appState === 'dashboard' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-screen overflow-hidden bg-grid relative"
          style={{ backgroundColor: 'var(--bg-primary)' }}
        >
          {/* Background orbs */}
          <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle, var(--orb1-color) 0%, transparent 70%)', animation: 'orb1 15s ease-in-out infinite' }} />
          <div className="fixed bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle, var(--orb2-color) 0%, transparent 70%)', animation: 'orb2 12s ease-in-out infinite' }} />

          <AnimatePresence mode="wait">
            {(sidebarOpen || !isMobile) && (
              <Sidebar activePage={activePage} onNavigate={navigate} isOpen={sidebarOpen} profile={profile} />
            )}
          </AnimatePresence>

          {isMobile && sidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
              onClick={() => setSidebarOpen(false)} />
          )}

          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <TopBar
              onMenuClick={() => setSidebarOpen(!sidebarOpen)}
              activePage={activePage}
              onOpenCmd={() => setCmdOpen(true)}
              onNavigate={navigate}
              onOpenProfile={() => setShowProfile(true)}
              profile={profile}
            />
            <main className="flex-1 overflow-y-auto p-4 md:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.22, ease: 'easeInOut' }}
                >
                  <PageComponent />
                </motion.div>
              </AnimatePresence>
            </main>
          </div>

          {/* Command Palette */}
          <AnimatePresence>
            {cmdOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center pt-24 px-4"
                onClick={() => setCmdOpen(false)}
              >
                <motion.div
                  initial={{ scale: 0.95, y: -20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: -20 }}
                  transition={{ duration: 0.15 }}
                  onClick={e => e.stopPropagation()}
                  className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
                  style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,212,255,0.2)' }}
                >
                  <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
                    <span style={{ color: 'var(--text-muted)' }}>⌘</span>
                    <input autoFocus value={cmdQuery} onChange={e => setCmdQuery(e.target.value)}
                      placeholder="Search pages, actions..."
                      className="flex-1 bg-transparent text-sm focus:outline-none" style={{ color: 'var(--text-primary)' }} />
                    <kbd className="text-[10px] px-2 py-0.5 rounded border font-mono" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-color)' }}>ESC</kbd>
                  </div>
                  <div className="py-2 max-h-80 overflow-y-auto">
                    {cmdFiltered.length === 0 && <p className="text-sm text-center py-6" style={{ color: 'var(--text-muted)' }}>No results</p>}
                    {cmdFiltered.map(opt => (
                      <button key={opt.id} onClick={() => navigate(opt.id)}
                        className="w-full flex items-center gap-3 px-5 py-3 transition-all text-left group hover:opacity-80"
                        style={{ background: activePage === opt.id ? 'rgba(0,212,255,0.06)' : 'transparent' }}>
                        <span className="text-xl">{opt.icon}</span>
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{opt.label}</span>
                        {activePage === opt.id && (
                          <span className="ml-auto text-[10px] px-2 py-0.5 rounded" style={{ color: 'var(--cyber-blue)', background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>current</span>
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="px-5 py-3 border-t flex items-center gap-4" style={{ borderColor: 'var(--border-color)' }}>
                    <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>↑↓ navigate · ↵ select · Ctrl+K toggle</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Profile Modal */}
          <AnimatePresence>
            {showProfile && (
              <ProfileModal
                profile={profile}
                onSave={saveProfile}
                onClose={() => setShowProfile(false)}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
