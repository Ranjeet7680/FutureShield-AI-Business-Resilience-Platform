'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Sun, Moon, Bell, Shield, Database, Palette,
  Globe, Zap, ChevronRight, Check, Info, ToggleLeft, ToggleRight, Trash2, Download
} from 'lucide-react';

type SettingsSection = 'general' | 'appearance' | 'notifications' | 'security' | 'ai' | 'data';

const SECTIONS: { id: SettingsSection; label: string; icon: JSX.Element; desc: string }[] = [
  { id: 'general', label: 'General', icon: <Globe size={16} />, desc: 'Language, region, timezone' },
  { id: 'appearance', label: 'Appearance', icon: <Palette size={16} />, desc: 'Theme, density, font size' },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16} />, desc: 'Alerts, email, push' },
  { id: 'security', label: 'Security', icon: <Shield size={16} />, desc: 'Password, 2FA, sessions' },
  { id: 'ai', label: 'AI Settings', icon: <Zap size={16} />, desc: 'Model, suggestions, behavior' },
  { id: 'data', label: 'Data & Privacy', icon: <Database size={16} />, desc: 'Export, backup, deletion' },
];

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!on)} className="transition-all">
      {on
        ? <ToggleRight size={24} style={{ color: 'var(--cyber-blue)' }} />
        : <ToggleLeft size={24} style={{ color: 'var(--text-muted)' }} />}
    </button>
  );
}

function SettingRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
      <div>
        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{label}</p>
        {desc && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{desc}</p>}
      </div>
      <div className="flex-shrink-0 ml-4">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();
  const [active, setActive] = useState<SettingsSection>('general');

  // Settings state
  const [settings, setSettings] = useState({
    language: 'English',
    region: 'India (IN)',
    timezone: 'IST (UTC+5:30)',
    density: 'comfortable',
    fontSize: 'medium',
    emailAlerts: true,
    pushNotifs: true,
    criticalAlerts: true,
    weeklyDigest: true,
    alertSound: false,
    twoFA: false,
    sessionTimeout: '30 min',
    loginAlerts: true,
    aiSuggestions: true,
    aiModel: 'FutureShield Pro',
    autoInsights: true,
    voiceEnabled: false,
    dataSharing: false,
    autoBackup: true,
  });

  const set = (k: keyof typeof settings, v: boolean | string) =>
    setSettings(prev => ({ ...prev, [k]: v }));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>Settings</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Manage your platform preferences and configuration</p>
      </div>

      <div className="flex gap-4">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0">
          <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
            {SECTIONS.map(s => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all border-b last:border-b-0"
                style={{
                  borderColor: 'var(--border-color)',
                  background: active === s.id ? 'rgba(0,212,255,0.08)' : 'transparent',
                  borderLeft: active === s.id ? '3px solid var(--cyber-blue)' : '3px solid transparent',
                }}
              >
                <span style={{ color: active === s.id ? 'var(--cyber-blue)' : 'var(--text-muted)' }}>{s.icon}</span>
                <div>
                  <p className="text-xs font-semibold" style={{ color: active === s.id ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{s.label}</p>
                  <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{s.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 rounded-2xl p-6 min-h-[500px]" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.18 }}
            >
              {/* General */}
              {active === 'general' && (
                <div>
                  <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>🌐 General Settings</h3>
                  {[
                    { label: 'Language', desc: 'Platform display language', key: 'language' as const, options: ['English', 'Hindi', 'Urdu', 'Kashmiri'] },
                    { label: 'Region', desc: 'Your business region', key: 'region' as const, options: ['India (IN)', 'UAE', 'US', 'UK', 'Singapore'] },
                    { label: 'Timezone', desc: 'Local timezone for scheduling', key: 'timezone' as const, options: ['IST (UTC+5:30)', 'UTC', 'EST', 'PST', 'GST'] },
                  ].map(item => (
                    <SettingRow key={item.key} label={item.label} desc={item.desc}>
                      <select
                        value={settings[item.key] as string}
                        onChange={e => set(item.key, e.target.value)}
                        className="px-3 py-1.5 rounded-lg text-xs focus:outline-none"
                        style={{
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {item.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </SettingRow>
                  ))}
                  <div className="mt-4 p-4 rounded-xl flex items-start gap-3"
                    style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}>
                    <Info size={16} style={{ color: 'var(--cyber-blue)' }} className="flex-shrink-0 mt-0.5" />
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Platform language changes take effect after reload. Regional settings affect currency, date formats, and compliance rules.
                    </p>
                  </div>
                </div>
              )}

              {/* Appearance */}
              {active === 'appearance' && (
                <div>
                  <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>🎨 Appearance</h3>
                  <SettingRow label="Theme Mode" desc="Switch between light and dark interface">
                    <div className="flex items-center gap-3">
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{isDark ? 'Dark' : 'Light'}</span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={toggleTheme}
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: isDark ? 'rgba(255,215,0,0.1)' : 'rgba(14,165,233,0.1)',
                          border: `1px solid ${isDark ? 'rgba(255,215,0,0.3)' : 'rgba(14,165,233,0.3)'}`,
                          color: isDark ? '#ffd700' : '#0ea5e9',
                        }}
                      >
                        {isDark ? <Sun size={16} /> : <Moon size={16} />}
                      </motion.button>
                    </div>
                  </SettingRow>
                  <SettingRow label="UI Density" desc="Compact or comfortable layout spacing">
                    <div className="flex gap-2">
                      {['compact', 'comfortable', 'spacious'].map(d => (
                        <button key={d} onClick={() => set('density', d)}
                          className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold capitalize transition-all"
                          style={{
                            background: settings.density === d ? 'rgba(0,212,255,0.15)' : 'var(--bg-secondary)',
                            border: `1px solid ${settings.density === d ? 'rgba(0,212,255,0.35)' : 'var(--border-color)'}`,
                            color: settings.density === d ? 'var(--cyber-blue)' : 'var(--text-muted)',
                          }}>
                          {d}
                        </button>
                      ))}
                    </div>
                  </SettingRow>
                  <SettingRow label="Font Size" desc="Interface text size">
                    <select value={settings.fontSize} onChange={e => set('fontSize', e.target.value)}
                      className="px-3 py-1.5 rounded-lg text-xs focus:outline-none"
                      style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                      <option>small</option><option>medium</option><option>large</option>
                    </select>
                  </SettingRow>
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    {['Cyber Dark', 'Ocean Light', 'Emerald Pro', 'Sakura Pink'].map((theme, i) => (
                      <div key={theme}
                        className="p-3 rounded-xl border-2 cursor-pointer transition-all"
                        style={{
                          background: i === 0 ? '#050814' : i === 1 ? '#f0f9ff' : i === 2 ? '#f0fdf4' : '#fff1f2',
                          border: `2px solid ${i === (isDark ? 0 : 1) ? 'var(--cyber-blue)' : 'var(--border-color)'}`,
                        }}>
                        <p className="text-[11px] font-bold" style={{ color: i === 0 ? '#00d4ff' : '#0f172a' }}>{theme}</p>
                        {i === (isDark ? 0 : 1) && <span className="text-[9px]" style={{ color: 'var(--cyber-blue)' }}>✓ Active</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notifications */}
              {active === 'notifications' && (
                <div>
                  <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>🔔 Notifications</h3>
                  <SettingRow label="Email Alerts" desc="Receive alerts via email">
                    <Toggle on={settings.emailAlerts} onChange={v => set('emailAlerts', v)} />
                  </SettingRow>
                  <SettingRow label="Push Notifications" desc="Browser push notifications">
                    <Toggle on={settings.pushNotifs} onChange={v => set('pushNotifs', v)} />
                  </SettingRow>
                  <SettingRow label="Critical Alerts" desc="Immediate alerts for critical risks">
                    <Toggle on={settings.criticalAlerts} onChange={v => set('criticalAlerts', v)} />
                  </SettingRow>
                  <SettingRow label="Weekly Digest" desc="Monday morning executive summary email">
                    <Toggle on={settings.weeklyDigest} onChange={v => set('weeklyDigest', v)} />
                  </SettingRow>
                  <SettingRow label="Alert Sound" desc="Play sound for critical alerts">
                    <Toggle on={settings.alertSound} onChange={v => set('alertSound', v)} />
                  </SettingRow>
                  <div className="mt-4 p-3 rounded-xl text-xs" style={{ background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)', color: 'var(--text-secondary)' }}>
                    <Check size={12} className="inline mr-1.5" style={{ color: '#00ff88' }} />
                    Notification preferences are saved automatically and synced across devices.
                  </div>
                </div>
              )}

              {/* Security */}
              {active === 'security' && (
                <div>
                  <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>🛡️ Security</h3>
                  <SettingRow label="Two-Factor Authentication" desc="Extra layer of account security">
                    <Toggle on={settings.twoFA} onChange={v => set('twoFA', v)} />
                  </SettingRow>
                  <SettingRow label="Login Alerts" desc="Email when new login detected">
                    <Toggle on={settings.loginAlerts} onChange={v => set('loginAlerts', v)} />
                  </SettingRow>
                  <SettingRow label="Session Timeout" desc="Auto-logout after inactivity">
                    <select value={settings.sessionTimeout} onChange={e => set('sessionTimeout', e.target.value)}
                      className="px-3 py-1.5 rounded-lg text-xs focus:outline-none"
                      style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                      <option>15 min</option><option>30 min</option><option>1 hour</option><option>4 hours</option><option>Never</option>
                    </select>
                  </SettingRow>
                  <div className="mt-4 space-y-2">
                    {[
                      { label: 'Change Password', color: 'var(--cyber-blue)' },
                      { label: 'View Active Sessions', color: 'var(--text-secondary)' },
                      { label: 'Download Security Log', color: 'var(--text-secondary)' },
                    ].map(item => (
                      <button key={item.label}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                        style={{ border: '1px solid var(--border-color)', color: item.color }}>
                        {item.label}
                        <ChevronRight size={14} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* AI Settings */}
              {active === 'ai' && (
                <div>
                  <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>⚡ AI Settings</h3>
                  <SettingRow label="AI Model" desc="Select the AI engine powering insights">
                    <select value={settings.aiModel} onChange={e => set('aiModel', e.target.value)}
                      className="px-3 py-1.5 rounded-lg text-xs focus:outline-none"
                      style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                      <option>FutureShield Pro</option>
                      <option>FutureShield Lite</option>
                      <option>Enterprise Max</option>
                    </select>
                  </SettingRow>
                  <SettingRow label="AI Suggestions" desc="Show proactive AI recommendations">
                    <Toggle on={settings.aiSuggestions} onChange={v => set('aiSuggestions', v)} />
                  </SettingRow>
                  <SettingRow label="Auto Insights" desc="Automatically generate daily insights">
                    <Toggle on={settings.autoInsights} onChange={v => set('autoInsights', v)} />
                  </SettingRow>
                  <SettingRow label="Voice Assistant" desc="Enable voice commands for the platform">
                    <Toggle on={settings.voiceEnabled} onChange={v => set('voiceEnabled', v)} />
                  </SettingRow>
                  <div className="mt-4 p-4 rounded-xl"
                    style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.08), rgba(0,212,255,0.08))', border: '1px solid rgba(168,85,247,0.2)' }}>
                    <p className="text-xs font-bold mb-1" style={{ color: '#a855f7' }}>🤖 Current AI Model: {settings.aiModel}</p>
                    <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Processing 284 business signals · 14 active modules · Response time: ~1.2s</p>
                  </div>
                </div>
              )}

              {/* Data */}
              {active === 'data' && (
                <div>
                  <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>💾 Data & Privacy</h3>
                  <SettingRow label="Anonymous Data Sharing" desc="Help improve AI models (anonymized)">
                    <Toggle on={settings.dataSharing} onChange={v => set('dataSharing', v)} />
                  </SettingRow>
                  <SettingRow label="Auto Backup" desc="Daily backup of all dashboard data">
                    <Toggle on={settings.autoBackup} onChange={v => set('autoBackup', v)} />
                  </SettingRow>
                  <div className="mt-4 space-y-2">
                    {[
                      { label: 'Export All Data (JSON)', icon: <Download size={14} />, color: 'var(--cyber-blue)' },
                      { label: 'Download Reports Archive', icon: <Download size={14} />, color: 'var(--text-secondary)' },
                      { label: 'Delete Account Data', icon: <Trash2 size={14} />, color: '#ff3366' },
                    ].map(item => (
                      <button key={item.label}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                        style={{ border: '1px solid var(--border-color)', color: item.color }}>
                        <div className="flex items-center gap-2">{item.icon}{item.label}</div>
                        <ChevronRight size={14} />
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] mt-4 text-center" style={{ color: 'var(--text-muted)' }}>
                    All data is encrypted with AES-256 · Compliant with India DPDP Act 2023
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
