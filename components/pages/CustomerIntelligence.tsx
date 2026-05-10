'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';
import { Users, Heart, TrendingDown, MessageSquare, Star, AlertTriangle } from 'lucide-react';
import StatCard from '@/components/StatCard';

const sentimentData = [
  { month: 'Jun', positive: 72, neutral: 18, negative: 10 },
  { month: 'Jul', positive: 68, neutral: 20, negative: 12 },
  { month: 'Aug', positive: 75, neutral: 17, negative: 8 },
  { month: 'Sep', positive: 79, neutral: 15, negative: 6 },
  { month: 'Oct', positive: 74, neutral: 19, negative: 7 },
  { month: 'Nov', positive: 82, neutral: 13, negative: 5 },
];

const segments = [
  { name: 'Enterprise', count: 142, ltv: '₹4.2M', churn: '1.2%', health: 94, color: '#00d4ff' },
  { name: 'SME', count: 891, ltv: '₹380K', churn: '4.8%', health: 72, color: '#a855f7' },
  { name: 'Startup', count: 2840, ltv: '₹45K', churn: '12.4%', health: 58, color: '#ffd700' },
  { name: 'Retail', count: 5200, ltv: '₹18K', churn: '8.1%', health: 65, color: '#00ff88' },
];

const radarData = [
  { metric: 'Satisfaction', value: 87 },
  { metric: 'Loyalty', value: 79 },
  { metric: 'Advocacy', value: 72 },
  { metric: 'Retention', value: 91 },
  { metric: 'Engagement', value: 68 },
  { metric: 'NPS', value: 76 },
];

const churnRiskCustomers = [
  { name: 'Rajesh Sharma', company: 'TechVentures', risk: 89, ltv: '₹2.1M', signal: 'Reduced login activity' },
  { name: 'Priya Nair', company: 'Global Solutions', risk: 76, ltv: '₹890K', signal: 'Multiple support tickets' },
  { name: 'Amit Patel', company: 'StartupHub', risk: 72, ltv: '₹450K', signal: 'Contract renewal pending' },
  { name: 'Sneha Gupta', company: 'RetailPro', risk: 65, ltv: '₹320K', signal: 'Feature usage declining' },
];

export default function CustomerIntelligence() {
  const [activeSegment, setActiveSegment] = useState(0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Customer Intelligence</h1>
          <p className="text-sm text-slate-500 mt-1">CRM · Churn Prediction · Sentiment Analysis · LTV</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
          style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)' }}>
          <AlertTriangle size={14} className="text-orange-400" />
          <span className="text-xs text-orange-400 font-semibold">4 High Churn Risk</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Customers" value="9,073" change="+284" changeType="up" icon={<Users size={18} />} color="#00d4ff" delay={0} />
        <StatCard title="Avg LTV" value="₹124K" change="+8%" changeType="up" icon={<Heart size={18} />} color="#a855f7" delay={0.1} />
        <StatCard title="Churn Rate" value="3.8%" change="-0.4%" changeType="up" icon={<TrendingDown size={18} />} color="#00ff88" delay={0.2} subtitle="↓ Improving" />
        <StatCard title="NPS Score" value="72" change="+8" changeType="up" icon={<Star size={18} />} color="#ffd700" delay={0.3} subtitle="Excellent (>50)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Sentiment Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Voice of Customer — Sentiment Analysis</h3>
              <p className="text-xs text-slate-500">AI-analyzed feedback from all channels</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={sentimentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }} itemStyle={{ color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="positive" stroke="#00ff88" strokeWidth={2} dot={{ fill: '#00ff88', r: 4 }} />
              <Line type="monotone" dataKey="neutral" stroke="#ffd700" strokeWidth={2} dot={{ fill: '#ffd700', r: 4 }} />
              <Line type="monotone" dataKey="negative" stroke="#ff3366" strokeWidth={2} dot={{ fill: '#ff3366', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            {[{ label: 'Positive', color: '#00ff88' }, { label: 'Neutral', color: '#ffd700' }, { label: 'Negative', color: '#ff3366' }].map(s => (
              <div key={s.label} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                <span className="text-[11px] text-slate-400">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Customer Health Radar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Customer Health Radar</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar name="Score" dataKey="value" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Segments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Customer Segmentation</h3>
          <div className="space-y-3">
            {segments.map((seg, i) => (
              <div key={i} onClick={() => setActiveSegment(i)} className="p-3 rounded-xl cursor-pointer transition-all"
                style={{
                  background: activeSegment === i ? `${seg.color}10` : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${activeSegment === i ? seg.color + '30' : 'rgba(255,255,255,0.05)'}`,
                }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: seg.color, boxShadow: `0 0 6px ${seg.color}` }} />
                    <span className="text-sm font-bold text-white">{seg.name}</span>
                    <span className="text-xs text-slate-500">{seg.count.toLocaleString()} customers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-white">{seg.ltv}</span>
                    <span className={`text-xs font-bold ${parseFloat(seg.churn) > 8 ? 'text-cyber-red' : parseFloat(seg.churn) > 4 ? 'text-yellow-400' : 'text-cyber-green'}`}>
                      {seg.churn} churn
                    </span>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-dark-500 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${seg.health}%` }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: seg.color, boxShadow: `0 0 6px ${seg.color}60` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Health: {seg.health}%</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Churn Risk */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white">High Churn Risk Customers</h3>
            <span className="text-[10px] px-2 py-1 rounded-full text-cyber-red" style={{ background: 'rgba(255,51,102,0.1)', border: '1px solid rgba(255,51,102,0.2)' }}>
              AI Predicted
            </span>
          </div>
          <div className="space-y-3">
            {churnRiskCustomers.map((c, i) => (
              <div key={i} className="p-3 rounded-xl hover:bg-white/[0.03] transition-all cursor-pointer"
                style={{ background: 'rgba(255,51,102,0.04)', border: '1px solid rgba(255,51,102,0.1)' }}>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                    style={{ background: `hsl(${(i * 60) % 360}, 70%, 40%)` }}>
                    {c.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">{c.name}</p>
                      <div className="flex items-center gap-1">
                        <span className={`text-sm font-black ${c.risk > 80 ? 'text-cyber-red' : 'text-yellow-400'}`}>{c.risk}%</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500">{c.company} · LTV: {c.ltv}</p>
                    <p className="text-[10px] text-slate-600 mt-0.5">⚠️ {c.signal}</p>
                  </div>
                </div>
                <div className="mt-2 w-full h-1 rounded-full bg-dark-500 overflow-hidden">
                  <div className="h-full rounded-full bg-cyber-red" style={{ width: `${c.risk}%`, boxShadow: '0 0 6px #ff3366' }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
