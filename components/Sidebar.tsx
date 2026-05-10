'use client';

import { motion } from 'framer-motion';
import {
  LayoutDashboard, Bot, DollarSign, TrendingUp, Users, Package,
  Shield, Eye, GitBranch, Zap, AlertTriangle, Cpu, Activity,
  Bell, FileText, Leaf
} from 'lucide-react';
import type { PageId, UserProfile } from '@/types';
import { AI_AVATARS } from '@/types';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
  color: string;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard, color: '#00d4ff' },
  { id: 'copilot', label: 'AI Copilot', icon: Bot, color: '#a855f7', badge: 'AI' },
  { id: 'alerts', label: 'Alert Center', icon: Bell, color: '#ff3366', badge: '8' },
  { id: 'financial', label: 'Financial Intel', icon: DollarSign, color: '#00ff88' },
  { id: 'sales', label: 'Sales Intelligence', icon: TrendingUp, color: '#ffd700' },
  { id: 'customer', label: 'Customer Intel', icon: Users, color: '#00d4ff' },
  { id: 'supply-chain', label: 'Supply Chain', icon: Package, color: '#ff6b00' },
  { id: 'cyber', label: 'Cyber Security', icon: Shield, color: '#ff3366', badge: '3' },
  { id: 'competitor', label: 'Competitor Watch', icon: Eye, color: '#a855f7' },
  { id: 'digital-twin', label: 'Digital Twin', icon: GitBranch, color: '#00ff88', badge: 'NEW' },
  { id: 'automation', label: 'Automation', icon: Zap, color: '#ffd700' },
  { id: 'reports', label: 'Reports', icon: FileText, color: '#00d4ff' },
  { id: 'esg', label: 'ESG Tracker', icon: Leaf, color: '#00ff88', badge: 'NEW' },
  { id: 'crisis', label: 'Crisis Mode', icon: AlertTriangle, color: '#ff3366', badge: '!' },
];

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isOpen: boolean;
  profile: UserProfile;
}

function hexToRgb(hex: string): string {
  const map: Record<string, string> = {
    '#00d4ff': '0,212,255',
    '#a855f7': '168,85,247',
    '#00ff88': '0,255,136',
    '#ffd700': '255,215,0',
    '#ff3366': '255,51,102',
    '#ff6b00': '255,107,0',
  };
  return map[hex] || '0,212,255';
}

export default function Sidebar({ activePage, onNavigate, profile }: SidebarProps) {
  const avatar = AI_AVATARS.find(a => a.id === profile.avatarId) || AI_AVATARS[0];
  const initials = profile.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      exit={{ x: -280 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed lg:relative z-40 w-64 h-full flex flex-col"
      style={{
        background: 'var(--sidebar-bg)',
        borderRight: '1px solid var(--border-color)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Logo */}
      <div className="p-5 border-b flex-shrink-0" style={{ borderColor: 'var(--border-color)' }}>
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
              <Cpu size={18} className="text-white" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full status-online" />
          </div>
          <div>
            <h1 className="text-sm font-bold gradient-text leading-none">FutureShield</h1>
            <p className="text-[10px] font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>AI PLATFORM v2.0</p>
          </div>
        </div>
      </div>

      {/* Business Health Score */}
      <div className="px-3 py-2.5 mx-3 mt-3 rounded-xl flex-shrink-0"
        style={{ background: 'rgba(0, 212, 255, 0.05)', border: '1px solid rgba(0, 212, 255, 0.1)' }}>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>Business Health</span>
          <span className="text-sm font-bold" style={{ color: 'var(--cyber-green)' }}>87/100</span>
        </div>
        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '87%' }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--cyber-green), var(--cyber-blue))' }}
          />
        </div>
        <div className="flex items-center gap-1 mt-1.5">
          <Activity size={9} style={{ color: 'var(--cyber-green)' }} />
          <span className="text-[10px]" style={{ color: 'var(--cyber-green)' }}>Excellent performance</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        <p className="text-[9px] font-semibold uppercase tracking-widest px-2 mb-2" style={{ color: 'var(--text-muted)' }}>
          Navigation
        </p>
        <ul className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <li key={item.id}>
                <motion.button
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate(item.id)}
                  title={item.label}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-all duration-200 relative group"
                  style={{
                    background: isActive ? `rgba(${hexToRgb(item.color)}, 0.12)` : 'transparent',
                    borderLeft: isActive ? `2px solid ${item.color}` : '2px solid transparent',
                  }}
                >
                  {/* Glow on active */}
                  {isActive && (
                    <div className="absolute inset-0 rounded-xl opacity-20 pointer-events-none"
                      style={{ boxShadow: `inset 0 0 20px ${item.color}30` }} />
                  )}
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: isActive ? `${item.color}20` : 'rgba(255,255,255,0.04)' }}
                  >
                    <Icon size={13} style={{ color: isActive ? item.color : 'var(--text-muted)' }} />
                  </div>
                  <span className="text-xs font-medium flex-1 transition-colors"
                    style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md flex-shrink-0"
                      style={{
                        background: item.badge === '!' || item.badge === '8' || item.badge === '3' ? '#ff336620' : item.badge === 'NEW' ? '#00ff8820' : '#a855f720',
                        color: item.badge === '!' || item.badge === '8' || item.badge === '3' ? '#ff3366' : item.badge === 'NEW' ? '#00ff88' : '#a855f7',
                        border: `1px solid ${item.badge === '!' || item.badge === '8' || item.badge === '3' ? '#ff336640' : item.badge === 'NEW' ? '#00ff8840' : '#a855f740'}`,
                      }}>
                      {item.badge}
                    </span>
                  )}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom user panel */}
      <div className="p-3 border-t border-white/5 flex-shrink-0" style={{ borderColor: 'var(--border-color)' }}>
        <div className="flex items-center gap-2.5 p-2.5 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.03)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 text-white"
            style={{ background: avatar.bg }}>
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{profile.name}</p>
            <p className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>{profile.role} · Admin</p>
          </div>
          <div className="w-2 h-2 rounded-full status-online flex-shrink-0" />
        </div>
      </div>
    </motion.aside>
  );
}
