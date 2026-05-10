'use client';

import { motion } from 'framer-motion';
import { Shield, TrendingUp, Bot, Zap, ArrowRight, CheckCircle, Globe, Lock, Activity } from 'lucide-react';

const FEATURES = [
  { icon: '🤖', title: 'AI Business Copilot', desc: 'Natural language queries, strategy generation, and instant action plans' },
  { icon: '📊', title: 'Predictive Analytics', desc: 'Forecast revenue, detect churn risk, and optimize cash flow automatically' },
  { icon: '🛡️', title: 'Cyber Intelligence', desc: 'Real-time threat detection, compliance monitoring, and incident response' },
  { icon: '🌐', title: 'Digital Twin Engine', desc: 'Simulate business scenarios and model impact before making decisions' },
  { icon: '🔔', title: 'Alert Intelligence', desc: 'Priority-ranked alerts with AI-recommended actions for every scenario' },
  { icon: '🌱', title: 'ESG & Sustainability', desc: 'Track environmental, social, and governance metrics for future readiness' },
];

const STATS = [
  { value: '14', label: 'AI Modules', icon: <Bot size={16} /> },
  { value: '284', label: 'Business Signals', icon: <Activity size={16} /> },
  { value: '99.9%', label: 'Uptime SLA', icon: <Globe size={16} /> },
  { value: 'AES-256', label: 'Encryption', icon: <Lock size={16} /> },
];

export default function WelcomePage({ onEnter, userName }: { onEnter: () => void; userName: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(ellipse, rgba(0,212,255,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />
      </div>

      {/* Top nav */}
      <header className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', boxShadow: '0 0 20px rgba(0,212,255,0.3)' }}>
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <span className="text-sm font-black" style={{
              background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>FutureShield AI</span>
            <p className="text-[9px] font-mono" style={{ color: 'var(--text-muted)' }}>BUSINESS RESILIENCE PLATFORM v2.0</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
          style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)', color: '#00ff88' }}>
          <div className="w-1.5 h-1.5 rounded-full status-online" />
          AI Systems Online
        </div>
      </header>

      {/* Hero section */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 py-12 text-center">
        {/* Welcome badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
          style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', color: 'var(--cyber-blue)' }}
        >
          <span>👋</span>
          Welcome back, {userName || 'Business Leader'}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl lg:text-6xl font-black leading-tight mb-6 max-w-4xl"
        >
          Predict.{' '}
          <span style={{
            background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>Protect.</span>{' '}
          Prosper.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg max-w-xl leading-relaxed mb-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          Your AI-powered command center for business resilience. Monitor risks, forecast opportunities,
          and automate decisions — all in real time.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onEnter}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold text-white"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
              boxShadow: '0 8px 32px rgba(0,212,255,0.3)',
            }}
          >
            Enter Command Center
            <ArrowRight size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="px-6 py-4 rounded-2xl text-sm font-semibold"
            style={{ border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}
          >
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-8 mt-12"
        >
          {STATS.map((s, i) => (
            <div key={i} className="text-center">
              <div className="flex justify-center mb-1" style={{ color: 'var(--cyber-blue)' }}>{s.icon}</div>
              <p className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>{s.value}</p>
              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-12 max-w-3xl w-full text-left"
        >
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.07 }}
              className="p-4 rounded-xl"
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span className="text-2xl">{f.icon}</span>
              <h3 className="text-sm font-bold mt-2 mb-1" style={{ color: 'var(--text-primary)' }}>{f.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* AI note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center gap-2 mt-8 px-4 py-2 rounded-xl text-xs"
          style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.1)', color: 'var(--text-muted)' }}
        >
          <CheckCircle size={14} style={{ color: '#00ff88' }} />
          Agreement signed · AI models active · All data encrypted · Hackathon Edition 2026
        </motion.div>
      </main>
    </motion.div>
  );
}
