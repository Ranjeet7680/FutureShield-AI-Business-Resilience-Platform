'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  'Initializing AI Engine...',
  'Loading Business Modules...',
  'Connecting Data Streams...',
  'Calibrating Risk Models...',
  'Syncing Market Intelligence...',
  'FutureShield Ready ✓',
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    // Progress animation
    const duration = 2800;
    const interval = 40;
    const steps = duration / interval;
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setProgress(Math.min(Math.round((current / steps) * 100), 100));
      setStepIdx(Math.min(Math.floor((current / steps) * LOADING_STEPS.length), LOADING_STEPS.length - 1));
      if (current >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 400);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #050814 0%, #0d1529 50%, #050814 100%)' }}
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,212,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)', animation: 'orb1 8s ease-in-out infinite' }} />
      <div className="absolute bottom-1/3 right-1/3 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', animation: 'orb2 6s ease-in-out infinite' }} />

      {/* Center content */}
      <div className="relative flex flex-col items-center gap-8 max-w-sm w-full px-8">

        {/* Logo with rings */}
        <div className="relative flex items-center justify-center">
          {/* Outer pulse rings */}
          {[1, 2, 3].map(i => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-cyan-500/20"
              style={{ width: 80 + i * 40, height: 80 + i * 40 }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ duration: 2, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

          {/* Logo circle */}
          <motion.div
            className="relative w-20 h-20 rounded-2xl flex items-center justify-center z-10"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', boxShadow: '0 0 40px rgba(0,212,255,0.4)' }}
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-4xl">🛡️</span>
          </motion.div>
        </div>

        {/* Brand name */}
        <div className="text-center">
          <motion.h1
            className="text-3xl font-black tracking-tight"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed, #00ff88)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            FutureShield AI
          </motion.h1>
          <motion.p
            className="text-slate-500 text-sm mt-1 font-mono tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Business Resilience Platform
          </motion.p>
        </div>

        {/* Progress bar */}
        <div className="w-full space-y-3">
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00d4ff, #7c3aed, #00ff88)',
                width: `${progress}%`,
                transition: 'width 0.1s linear',
                boxShadow: '0 0 12px rgba(0,212,255,0.6)',
              }}
            />
          </div>

          <div className="flex items-center justify-between">
            <AnimatePresence mode="wait">
              <motion.p
                key={stepIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="text-xs font-mono text-cyan-400"
              >
                {LOADING_STEPS[stepIdx]}
              </motion.p>
            </AnimatePresence>
            <span className="text-xs font-bold text-cyan-400 font-mono">{progress}%</span>
          </div>
        </div>

        {/* Module dots */}
        <div className="flex items-center gap-3">
          {['AI', 'FIN', 'SEC', 'OPS', 'CRM'].map((m, i) => (
            <motion.div
              key={m}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: progress > i * 18 ? 1 : 0.2, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-2 h-2 rounded-full"
                style={{
                  background: progress > i * 18 ? '#00ff88' : '#1a2540',
                  boxShadow: progress > i * 18 ? '0 0 8px #00ff88' : 'none',
                  transition: 'all 0.3s ease',
                }} />
              <span className="text-[9px] font-mono text-slate-600">{m}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Version bottom */}
      <div className="absolute bottom-6 text-center">
        <p className="text-[11px] font-mono text-slate-700">v2.0.0 · Powered by AI · Hackathon Edition 2026</p>
      </div>
    </motion.div>
  );
}
