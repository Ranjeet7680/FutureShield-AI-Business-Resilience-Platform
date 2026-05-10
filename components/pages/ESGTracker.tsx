'use client';

import { motion } from 'framer-motion';
import { Leaf, Zap, Droplets, Wind, Award } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';
import StatCard from '@/components/StatCard';

const esgTrendData = [
  { month: 'Jan', environmental: 72, social: 81, governance: 88 },
  { month: 'Feb', environmental: 74, social: 82, governance: 89 },
  { month: 'Mar', environmental: 76, social: 83, governance: 90 },
  { month: 'Apr', environmental: 78, social: 84, governance: 88 },
  { month: 'May', environmental: 79, social: 85, governance: 91 },
  { month: 'Jun', environmental: 82, social: 86, governance: 92 },
];

const carbonData = [
  { month: 'Jan', scope1: 42, scope2: 28, scope3: 85 },
  { month: 'Feb', scope1: 38, scope2: 25, scope3: 80 },
  { month: 'Mar', scope1: 35, scope2: 24, scope3: 76 },
  { month: 'Apr', scope1: 33, scope2: 22, scope3: 72 },
  { month: 'May', scope1: 30, scope2: 20, scope3: 68 },
  { month: 'Jun', scope1: 28, scope2: 18, scope3: 64 },
];

const radarData = [
  { subject: 'Carbon Neutral', A: 68, fullMark: 100 },
  { subject: 'Water Usage', A: 82, fullMark: 100 },
  { subject: 'Waste Mgmt', A: 74, fullMark: 100 },
  { subject: 'Diversity', A: 85, fullMark: 100 },
  { subject: 'Community', A: 79, fullMark: 100 },
  { subject: 'Governance', A: 92, fullMark: 100 },
  { subject: 'Supply Ethics', A: 76, fullMark: 100 },
];

const initiatives = [
  { title: 'Solar Panel Installation', status: 'in-progress', impact: '-18% energy cost', icon: '☀️', progress: 65 },
  { title: 'Zero-Waste Office Policy', status: 'completed', impact: '-34% waste', icon: '♻️', progress: 100 },
  { title: 'EV Fleet Transition', status: 'planning', impact: '-28% emissions', icon: '🚗', progress: 20 },
  { title: 'Carbon Offset Partnership', status: 'in-progress', impact: '-450 tCO₂', icon: '🌳', progress: 45 },
];

export default function ESGTracker() {
  const overall = Math.round((82 + 85 + 92) / 3);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">ESG & Sustainability Tracker</h1>
          <p className="text-sm text-slate-500 mt-1">Environmental · Social · Governance · Future readiness</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
          style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)' }}>
          <Award size={14} className="text-cyber-green" />
          <span className="text-xs text-cyber-green font-semibold">ESG Certified</span>
        </div>
      </div>

      {/* Overall Score Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl flex items-center gap-6"
        style={{ background: 'linear-gradient(135deg, rgba(0,255,136,0.08), rgba(0,212,255,0.08))', border: '1px solid rgba(0,255,136,0.2)' }}
      >
        <div className="text-center">
          <div className="text-5xl font-black" style={{ background: 'linear-gradient(135deg, #00ff88, #00d4ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {overall}
          </div>
          <p className="text-xs text-slate-400 mt-1">Overall ESG Score</p>
          <p className="text-[10px] text-cyber-green font-bold mt-0.5">↑ +7 pts this quarter</p>
        </div>
        <div className="flex-1 grid grid-cols-3 gap-4">
          {[
            { label: 'Environmental', score: 82, color: '#00ff88', icon: <Leaf size={16} /> },
            { label: 'Social', score: 85, color: '#00d4ff', icon: <Zap size={16} /> },
            { label: 'Governance', score: 92, color: '#a855f7', icon: <Award size={16} /> },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="flex justify-center mb-1" style={{ color: item.color }}>{item.icon}</div>
              <p className="text-2xl font-black text-white">{item.score}</p>
              <p className="text-[11px] text-slate-500">{item.label}</p>
              <div className="w-full h-1.5 rounded-full bg-dark-500 mt-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.score}%` }}
                  transition={{ duration: 1.2, delay: 0.5 + i * 0.15 }}
                  className="h-full rounded-full"
                  style={{ background: item.color, boxShadow: `0 0 8px ${item.color}60` }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Carbon Emissions" value="155 tCO₂" change="-18%" changeType="up" icon={<Wind size={18} />} color="#00ff88" delay={0} subtitle="vs last year" />
        <StatCard title="Energy (Renewable)" value="68%" change="+12%" changeType="up" icon={<Zap size={18} />} color="#00d4ff" delay={0.1} subtitle="of total consumption" />
        <StatCard title="Water Usage" value="4.2M L" change="-8%" changeType="up" icon={<Droplets size={18} />} color="#a855f7" delay={0.2} subtitle="This quarter" />
        <StatCard title="Waste Diverted" value="84%" change="+14%" changeType="up" icon={<Leaf size={18} />} color="#ffd700" delay={0.3} subtitle="From landfill" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* ESG Score Trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">ESG Score Trend (6 Months)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={esgTrendData}>
              <defs>
                <linearGradient id="envGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff88" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }} itemStyle={{ color: '#e2e8f0' }} />
              <Area type="monotone" dataKey="environmental" name="Environmental" stroke="#00ff88" strokeWidth={2} fill="url(#envGrad)" />
              <Area type="monotone" dataKey="social" name="Social" stroke="#00d4ff" strokeWidth={2} fill="none" />
              <Area type="monotone" dataKey="governance" name="Governance" stroke="#a855f7" strokeWidth={2} fill="none" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ESG Radar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-2">ESG Pillar Analysis</h3>
          <ResponsiveContainer width="100%" height={210}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 9 }} />
              <Radar name="ESG Score" dataKey="A" stroke="#00ff88" fill="#00ff88" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Carbon Emissions */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4">Carbon Emissions Reduction (tCO₂)</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={carbonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }} itemStyle={{ color: '#e2e8f0' }} />
            <Bar dataKey="scope1" name="Scope 1 (Direct)" fill="#ff3366" radius={[3,3,0,0]} maxBarSize={20} />
            <Bar dataKey="scope2" name="Scope 2 (Energy)" fill="#ffd700" radius={[3,3,0,0]} maxBarSize={20} />
            <Bar dataKey="scope3" name="Scope 3 (Supply)" fill="#00d4ff" radius={[3,3,0,0]} maxBarSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Green Initiatives */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-4">Sustainability Initiatives</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {initiatives.map((item, i) => (
            <div key={i} className="p-4 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      item.status === 'completed' ? 'text-cyber-green bg-green-500/10' :
                      item.status === 'in-progress' ? 'text-yellow-400 bg-yellow-500/10' :
                      'text-slate-400 bg-white/5'
                    }`}>{item.status}</span>
                    <span className="text-[10px] text-cyber-green font-bold">{item.impact}</span>
                  </div>
                </div>
              </div>
              <div className="w-full h-1.5 rounded-full bg-dark-500 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 1.2, delay: 0.6 + i * 0.1 }}
                  className="h-full rounded-full"
                  style={{
                    background: item.progress === 100 ? '#00ff88' : 'linear-gradient(90deg, #00d4ff, #a855f7)',
                    boxShadow: item.progress === 100 ? '0 0 8px #00ff8860' : '0 0 8px #00d4ff40',
                  }}
                />
              </div>
              <p className="text-[10px] text-slate-600 text-right mt-1">{item.progress}%</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
