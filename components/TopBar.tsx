'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Search, Bell, Settings, Clock, ChevronDown, X, Command, Plus, TrendingUp, Sun, Moon } from 'lucide-react';
import type { PageId, UserProfile } from '@/types';
import { AI_AVATARS } from '@/types';
import { useTheme } from '@/contexts/ThemeContext';

const PAGE_TITLES: Record<PageId, { title: string; subtitle: string }> = {
  dashboard: { title: 'Executive Command Center', subtitle: 'Real-time business intelligence overview' },
  copilot: { title: 'AI Business Copilot', subtitle: 'Your intelligent business advisor' },
  financial: { title: 'Financial Intelligence', subtitle: 'Advanced financial analytics & forecasting' },
  sales: { title: 'Sales Intelligence', subtitle: 'AI-powered sales forecasting & insights' },
  customer: { title: 'Customer Intelligence', subtitle: 'CRM, churn prediction & sentiment analysis' },
  'supply-chain': { title: 'Supply Chain Intelligence', subtitle: 'Logistics monitoring & risk detection' },
  cyber: { title: 'Cyber Security Center', subtitle: 'Threat detection & compliance monitoring' },
  competitor: { title: 'Competitor Intelligence', subtitle: 'Market movement & competitive analysis' },
  'digital-twin': { title: 'Business Digital Twin', subtitle: 'Scenario simulation & impact analysis' },
  automation: { title: 'Smart Automation Center', subtitle: 'Workflow automation & task management' },
  crisis: { title: '🚨 Crisis Survival Mode', subtitle: 'Emergency business recovery toolkit' },
  alerts: { title: 'Alert Intelligence Center', subtitle: 'Real-time threat & anomaly monitoring' },
  reports: { title: 'AI Reports Generator', subtitle: 'Auto-generated business intelligence reports' },
  esg: { title: 'ESG & Sustainability', subtitle: 'Environmental · Social · Governance tracker' },
  settings: { title: 'Settings', subtitle: 'Platform preferences and configuration' },
};

const NOTIFICATIONS = [
  { id: 1, type: 'warning', text: 'North zone sales may drop by 14% next week', time: '2m ago', icon: '📉' },
  { id: 2, type: 'danger', text: 'Suspicious login attempt detected from unknown IP', time: '8m ago', icon: '🛡️' },
  { id: 3, type: 'info', text: 'Competitor launched 20% discount campaign', time: '15m ago', icon: '👁️' },
  { id: 4, type: 'success', text: 'Q1 revenue forecast updated: +18% growth', time: '1h ago', icon: '📈' },
  { id: 5, type: 'warning', text: 'Supplier XYZ delivery delay: 3 days', time: '2h ago', icon: '📦' },
];

const MARKET_TICKERS = [
  { label: 'SENSEX', value: '+1.8%', up: true },
  { label: 'NIFTY50', value: '+2.1%', up: true },
  { label: 'USD/INR', value: '₹83.42', up: false },
  { label: 'CRUDE OIL', value: '-0.4%', up: false },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

interface TopBarProps {
  onMenuClick: () => void;
  activePage: PageId;
  onOpenCmd: () => void;
  onNavigate: (page: PageId) => void;
  onOpenProfile: () => void;
  profile: UserProfile;
}

export default function TopBar({ onMenuClick, activePage, onOpenCmd, onNavigate, onOpenProfile, profile }: TopBarProps) {
  const { isDark, toggleTheme } = useTheme();
  const avatar = AI_AVATARS.find(a => a.id === profile.avatarId) || AI_AVATARS[0];
  const initials = profile.name.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase();
  const [time, setTime] = useState<Date | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tickerIdx, setTickerIdx] = useState(0);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTickerIdx(i => (i + 1) % MARKET_TICKERS.length), 2500);
    return () => clearInterval(t);
  }, []);

  const pageInfo = PAGE_TITLES[activePage];
  const ticker = MARKET_TICKERS[tickerIdx];

  return (
    <header
      className="flex-shrink-0 flex items-center gap-3 px-4 md:px-5 h-14 relative z-20"
      style={{
        background: 'var(--topbar-bg)',
        borderBottom: '1px solid var(--border-color)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Menu button */}
      <button onClick={onMenuClick} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all lg:hidden">
        <Menu size={18} />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0 hidden md:block">
        <h2 className="text-sm font-bold text-white leading-none truncate">{pageInfo.title}</h2>
        <p className="text-[10px] text-slate-500 mt-0.5 hidden lg:block">{pageInfo.subtitle}</p>
      </div>

      {/* Market Ticker */}
      <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', minWidth: 120 }}>
        <TrendingUp size={12} className={ticker.up ? 'text-cyber-green' : 'text-cyber-red'} />
        <AnimatePresence mode="wait">
          <motion.div
            key={tickerIdx}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-1.5"
          >
            <span className="text-[10px] text-slate-500">{ticker.label}</span>
            <span className={`text-[11px] font-bold ${ticker.up ? 'text-cyber-green' : 'text-cyber-red'}`}>{ticker.value}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ctrl+K shortcut */}
      <button
        onClick={onOpenCmd}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs text-slate-500 hover:text-slate-300 transition-all"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        <Command size={12} />
        <span className="hidden lg:block">Search</span>
        <kbd className="hidden lg:block text-[9px] px-1.5 py-0.5 rounded border border-white/10 font-mono">Ctrl+K</kbd>
      </button>

      {/* Search */}
      <AnimatePresence>
        {searchOpen ? (
          <motion.div
            initial={{ width: 36, opacity: 0 }}
            animate={{ width: 220, opacity: 1 }}
            exit={{ width: 36, opacity: 0 }}
            className="relative flex items-center"
          >
            <Search size={14} className="absolute left-3 text-cyber-blue" />
            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={e => { if (e.key === 'Escape') setSearchOpen(false); }}
              placeholder="Quick search..."
              className="w-full pl-8 pr-8 py-1.5 text-xs rounded-xl text-white placeholder-slate-500 focus:outline-none"
              style={{ background: 'rgba(0, 212, 255, 0.05)', border: '1px solid rgba(0, 212, 255, 0.2)' }}
            />
            <button onClick={() => setSearchOpen(false)} className="absolute right-2.5 text-slate-500 hover:text-white">
              <X size={12} />
            </button>
          </motion.div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyber-blue hover:bg-cyan-500/5 transition-all md:hidden"
          >
            <Search size={16} />
          </button>
        )}
      </AnimatePresence>

      {/* Live clock */}
      <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
        style={{ background: 'rgba(0, 212, 255, 0.05)', border: '1px solid rgba(0, 212, 255, 0.1)' }}>
        <Clock size={11} className="text-cyber-blue" />
        <span className="text-[11px] font-mono text-cyber-blue" suppressHydrationWarning>
          {time ? time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) : '--:--:--'}
        </span>
      </div>

      {/* AI Status */}
      <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
        style={{ background: 'rgba(0, 255, 136, 0.05)', border: '1px solid rgba(0, 255, 136, 0.15)' }}>
        <div className="flex gap-0.5 items-end h-3.5">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.1}s`, height: `${4 + i * 2}px` }} />
          ))}
        </div>
        <span className="text-[10px] font-semibold text-cyber-green">AI Active</span>
      </div>

      {/* Quick Action */}
      <button
        onClick={() => onNavigate('digital-twin')}
        className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90"
        style={{ background: 'linear-gradient(135deg, #00d4ff40, #7c3aed40)', border: '1px solid rgba(0,212,255,0.3)' }}
      >
        <Plus size={12} />
        Simulate
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all"
        >
          <Bell size={17} />
          <span className="notif-badge">5</span>
        </button>

        <AnimatePresence>
          {notifOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              className="absolute right-0 top-11 w-80 rounded-2xl overflow-hidden shadow-2xl z-50"
              style={{ background: 'rgba(5, 8, 20, 0.98)', border: '1px solid rgba(0, 212, 255, 0.15)', backdropFilter: 'blur(20px)' }}
            >
              <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <span className="text-sm font-bold text-white">Notifications</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full text-cyber-blue"
                  style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>5 new</span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {NOTIFICATIONS.map((n) => (
                  <div key={n.id} className="px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.03] cursor-pointer transition-all flex gap-3">
                    <span className="text-base flex-shrink-0">{n.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 leading-relaxed">{n.text}</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">{n.time}</p>
                    </div>
                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                      n.type === 'danger' ? 'status-critical' : n.type === 'warning' ? 'status-warning' : n.type === 'success' ? 'status-online' : 'bg-cyber-blue'
                    }`} />
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5">
                <button onClick={() => { onNavigate('alerts'); setNotifOpen(false); }}
                  className="w-full text-xs text-cyber-blue hover:underline transition-all">
                  View all in Alert Center →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="p-1.5 rounded-lg transition-all hover:scale-110"
        style={{
          background: isDark ? 'rgba(255,215,0,0.1)' : 'rgba(14,165,233,0.1)',
          border: `1px solid ${isDark ? 'rgba(255,215,0,0.25)' : 'rgba(14,165,233,0.25)'}`,
          color: isDark ? '#ffd700' : '#0ea5e9',
        }}
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? <Sun size={15} /> : <Moon size={15} />}
      </button>

      {/* Settings */}
      <button
        onClick={() => onNavigate('settings')}
        className="p-1.5 rounded-lg transition-all"
        style={{ color: 'var(--text-muted)' }}
        title="Settings"
      >
        <Settings size={16} />
      </button>

      {/* Profile */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenProfile}
        className="flex items-center gap-1.5 p-1.5 rounded-xl transition-all hover:bg-white/5"
        title="Edit Profile"
      >
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white"
          style={{ background: avatar.bg }}>
          {initials}
        </div>
        <div className="hidden lg:block text-left">
          <p className="text-[11px] font-semibold leading-none" style={{ color: 'var(--text-primary)' }}>{profile.name}</p>
          <p className="text-[9px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{profile.role}</p>
        </div>
        <ChevronDown size={12} className="text-slate-500 hidden lg:block" />
      </motion.button>
    </header>
  );
}
