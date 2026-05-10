'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Sparkles, Check, User, Building, Mail, Phone, RefreshCw } from 'lucide-react';
import type { ProfileData } from '@/types';
import { AI_AVATARS } from '@/types';

const ROLES = ['CEO', 'CFO', 'CTO', 'COO', 'Director', 'Manager', 'Analyst', 'Admin'];


interface ProfileModalProps {
  profile: ProfileData;
  onSave: (profile: ProfileData) => void;
  onClose: () => void;
}

export default function ProfileModal({ profile, onSave, onClose }: ProfileModalProps) {
  const [form, setForm] = useState<ProfileData>({ ...profile });
  const [activeTab, setActiveTab] = useState<'profile' | 'avatar'>('profile');
  const [generating, setGenerating] = useState(false);
  const [saved, setSaved] = useState(false);

  const set = (field: keyof ProfileData, value: string | number) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const generateAIAvatar = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 1500));
    // Pick a random avatar different from current
    const others = AI_AVATARS.filter(a => a.id !== form.avatarId);
    const picked = others[Math.floor(Math.random() * others.length)];
    set('avatarId', picked.id);
    setGenerating(false);
  };

  const handleSave = () => {
    onSave(form);
    setSaved(true);
    setTimeout(onClose, 1000);
  };

  const currentAvatar = AI_AVATARS.find(a => a.id === form.avatarId) || AI_AVATARS[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(5,8,20,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 20 }}
        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
          <h2 className="text-base font-black" style={{ color: 'var(--text-primary)' }}>Edit Profile</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 transition-all" style={{ color: 'var(--text-muted)' }}>
            <X size={18} />
          </button>
        </div>

        {/* Avatar preview + tabs */}
        <div className="px-6 pt-5 flex items-center gap-4">
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl"
              style={{ background: currentAvatar.bg, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
              {currentAvatar.emoji}
            </div>
            <button
              onClick={() => setActiveTab('avatar')}
              className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', boxShadow: '0 2px 8px rgba(0,212,255,0.4)' }}
            >
              <Camera size={13} className="text-white" />
            </button>
          </div>
          <div>
            <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{form.name || 'Your Name'}</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--cyber-blue)' }}>{form.role} · {form.company}</p>
            <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{currentAvatar.label} Avatar</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 mt-4">
          {(['profile', 'avatar'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all"
              style={{
                background: activeTab === tab ? 'rgba(0,212,255,0.12)' : 'transparent',
                color: activeTab === tab ? 'var(--cyber-blue)' : 'var(--text-muted)',
                border: activeTab === tab ? '1px solid rgba(0,212,255,0.25)' : '1px solid transparent',
              }}>
              {tab === 'avatar' ? '🎨 AI Avatar' : '👤 Profile Info'}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="px-6 py-4">
          <AnimatePresence mode="wait">
            {activeTab === 'profile' ? (
              <motion.div key="profile" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                className="space-y-3">
                {[
                  { label: 'Full Name', field: 'name' as const, icon: <User size={14} />, placeholder: 'Amir Khan' },
                  { label: 'Email', field: 'email' as const, icon: <Mail size={14} />, placeholder: 'amir@company.com' },
                  { label: 'Company', field: 'company' as const, icon: <Building size={14} />, placeholder: 'FutureShield Corp' },
                  { label: 'Phone', field: 'phone' as const, icon: <Phone size={14} />, placeholder: '+91 98765 43210' },
                ].map(item => (
                  <div key={item.field}>
                    <label className="text-[11px] font-semibold flex items-center gap-1.5 mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--cyber-blue)' }}>{item.icon}</span>{item.label}
                    </label>
                    <input
                      value={form[item.field] as string}
                      onChange={e => set(item.field, e.target.value)}
                      placeholder={item.placeholder}
                      className="w-full px-3 py-2.5 rounded-xl text-sm focus:outline-none transition-all"
                      style={{
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                ))}
                <div>
                  <label className="text-[11px] font-semibold mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>Role</label>
                  <div className="flex flex-wrap gap-2">
                    {ROLES.map(r => (
                      <button key={r} onClick={() => set('role', r)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                        style={{
                          background: form.role === r ? 'rgba(0,212,255,0.15)' : 'var(--bg-secondary)',
                          border: `1px solid ${form.role === r ? 'rgba(0,212,255,0.35)' : 'var(--border-color)'}`,
                          color: form.role === r ? 'var(--cyber-blue)' : 'var(--text-muted)',
                        }}>{r}</button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div key="avatar" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                className="space-y-4">
                {/* AI Generate button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={generateAIAvatar}
                  disabled={generating}
                  className="w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #a855f7, #7c3aed)', boxShadow: '0 4px 16px rgba(168,85,247,0.3)' }}
                >
                  {generating ? (
                    <><RefreshCw size={16} className="animate-spin" />Generating AI Avatar...</>
                  ) : (
                    <><Sparkles size={16} />Generate Random AI Avatar</>
                  )}
                </motion.button>

                {/* Avatar grid */}
                <div className="grid grid-cols-4 gap-3">
                  {AI_AVATARS.map(av => (
                    <motion.button
                      key={av.id}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => set('avatarId', av.id)}
                      className="relative rounded-xl overflow-hidden aspect-square flex items-center justify-center text-2xl"
                      style={{
                        background: av.bg,
                        border: `2px solid ${form.avatarId === av.id ? 'rgba(0,212,255,0.8)' : 'transparent'}`,
                        boxShadow: form.avatarId === av.id ? '0 0 16px rgba(0,212,255,0.4)' : 'none',
                      }}
                    >
                      {av.emoji}
                      {form.avatarId === av.id && (
                        <div className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center"
                          style={{ background: '#00d4ff' }}>
                          <Check size={10} className="text-white" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
                <p className="text-center text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Choose an AI-generated avatar or click Generate for a random one
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex gap-3" style={{ borderColor: 'var(--border-color)' }}>
          <button onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{ border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
            Cancel
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2"
            style={{ background: saved ? '#00ff88' : 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
          >
            {saved ? <><Check size={16} />Saved!</> : 'Save Changes'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ProfileData is defined and exported from @/types
// AI_AVATARS is defined and exported from @/types
