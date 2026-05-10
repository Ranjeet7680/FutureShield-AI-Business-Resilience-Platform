'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color: string;
  subtitle?: string;
  delay?: number;
  glowColor?: string;
  footer?: React.ReactNode;
}

export default function StatCard({
  title, value, change, changeType = 'neutral',
  icon, color, subtitle, delay = 0, glowColor, footer
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className="glass-card card-hover p-5 relative overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)`, transform: 'translate(30%, -30%)' }}
      />

      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}
        >
          <div style={{ color }}>{icon}</div>
        </div>

        {change && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
            changeType === 'up' ? 'text-cyber-green bg-green-500/10' :
            changeType === 'down' ? 'text-cyber-red bg-red-500/10' :
            'text-slate-400 bg-white/5'
          }`}>
            {changeType === 'up' ? <TrendingUp size={12} /> :
             changeType === 'down' ? <TrendingDown size={12} /> :
             <Minus size={12} />}
            {change}
          </div>
        )}
      </div>

      <div className="mt-1">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{title}</p>
        <p className="text-2xl font-bold mt-1 text-white">{value}</p>
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>

      {footer && <div className="mt-3 pt-3 border-t border-white/5">{footer}</div>}
    </motion.div>
  );
}
