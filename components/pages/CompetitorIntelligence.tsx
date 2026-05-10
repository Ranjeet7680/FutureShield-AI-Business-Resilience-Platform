'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';
import { Eye, TrendingDown, Globe, Zap, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import StatCard from '@/components/StatCard';

const priceCompData = [
  { product: 'Basic Plan', us: 299, comp1: 279, comp2: 319, comp3: 259 },
  { product: 'Pro Plan', us: 699, comp1: 649, comp2: 729, comp3: 599 },
  { product: 'Enterprise', us: 1999, comp1: 1899, comp2: 2099, comp3: 1799 },
];

const competitorStrengths = [
  { metric: 'Pricing', us: 75, competitor: 85 },
  { metric: 'Features', us: 92, competitor: 78 },
  { metric: 'Support', us: 88, competitor: 72 },
  { metric: 'UX', us: 85, competitor: 80 },
  { metric: 'Integrations', us: 70, competitor: 90 },
  { metric: 'Brand', us: 80, competitor: 88 },
];

const competitors = [
  {
    name: 'TechRival Corp',
    market: '28%',
    trend: '-3%',
    trendUp: false,
    recentAction: 'Launched 20% discount campaign',
    sentiment: 72,
    threat: 'high',
    color: '#ff3366',
  },
  {
    name: 'InnoSoft Ltd',
    market: '22%',
    trend: '+1%',
    trendUp: true,
    recentAction: 'New AI feature released',
    sentiment: 68,
    threat: 'medium',
    color: '#ffd700',
  },
  {
    name: 'DataPeak Systems',
    market: '15%',
    trend: '-1%',
    trendUp: false,
    recentAction: 'Partnership with AWS announced',
    sentiment: 78,
    threat: 'medium',
    color: '#00d4ff',
  },
  {
    name: 'CloudBase Pro',
    market: '8%',
    trend: '+4%',
    trendUp: true,
    recentAction: 'Series B funding: $25M raised',
    sentiment: 85,
    threat: 'low',
    color: '#00ff88',
  },
];

const newsAlerts = [
  { text: 'TechRival Corp launches aggressive 20% discount — targeting SME segment', time: '2h ago', impact: 'negative' },
  { text: 'Market report: Cloud analytics sector grows 34% YoY — opportunity window', time: '5h ago', impact: 'positive' },
  { text: 'Regulatory changes in Data Privacy affecting all players equally', time: '1d ago', impact: 'neutral' },
  { text: "InnoSoft's new AI feature getting mixed reviews on G2 — 3.8/5 avg", time: '1d ago', impact: 'positive' },
];

export default function CompetitorIntelligence() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Competitor Intelligence</h1>
          <p className="text-sm text-slate-500 mt-1">Market monitoring · Price tracking · News sentiment · AI comparison</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
          style={{ background: 'rgba(255,51,102,0.08)', border: '1px solid rgba(255,51,102,0.2)' }}>
          <Zap size={14} className="text-cyber-red alert-pulse" />
          <span className="text-xs text-cyber-red font-semibold">TechRival Campaign Active</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Market Share" value="27%" change="+2.1%" changeType="up" icon={<Globe size={18} />} color="#00d4ff" delay={0} />
        <StatCard title="Competitors" value="12" icon={<Eye size={18} />} color="#a855f7" delay={0.1} subtitle="4 actively monitored" />
        <StatCard title="Sentiment Score" value="74/100" change="+4" changeType="up" icon={<TrendingDown size={18} />} color="#00ff88" delay={0.2} />
        <StatCard title="Price Position" value="Mid-High" icon={<ArrowUpRight size={18} />} color="#ffd700" delay={0.3} subtitle="vs market avg" />
      </div>

      {/* Competitors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {competitors.map((comp, i) => {
          const threatColors = { high: '#ff3366', medium: '#ffd700', low: '#00ff88' };
          const tc = threatColors[comp.threat as keyof typeof threatColors];
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass-card card-hover p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-white">{comp.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400">Market Share: <span className="text-white font-bold">{comp.market}</span></span>
                    <span className={`flex items-center gap-0.5 text-xs font-bold ${comp.trendUp ? 'text-cyber-red' : 'text-cyber-green'}`}>
                      {comp.trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                      {comp.trend}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-1 rounded-full capitalize font-bold"
                  style={{ background: `${tc}15`, color: tc, border: `1px solid ${tc}30` }}>
                  {comp.threat} threat
                </span>
              </div>
              <div className="p-2 rounded-lg mb-3 text-xs text-slate-300"
                style={{ background: 'rgba(255,255,255,0.03)' }}>
                📡 <span className="text-slate-400">Latest:</span> {comp.recentAction}
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[10px] text-slate-500">Brand Sentiment</span>
                  <span className="text-[10px] font-bold" style={{ color: comp.color }}>{comp.sentiment}/100</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-dark-500">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${comp.sentiment}%` }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: comp.color, boxShadow: `0 0 6px ${comp.color}` }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Price Comparison & Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Price Comparison (₹/month)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={priceCompData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="product" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }} itemStyle={{ color: '#e2e8f0' }} />
              <Bar dataKey="us" name="FutureShield" fill="#00d4ff" radius={[4,4,0,0]} maxBarSize={20} />
              <Bar dataKey="comp1" name="TechRival" fill="#ff3366" radius={[4,4,0,0]} maxBarSize={20} />
              <Bar dataKey="comp2" name="InnoSoft" fill="#ffd700" radius={[4,4,0,0]} maxBarSize={20} />
              <Bar dataKey="comp3" name="DataPeak" fill="#a855f7" radius={[4,4,0,0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-2">AI Competitive Comparison</h3>
          <p className="text-xs text-slate-500 mb-3">FutureShield vs TechRival Corp</p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={competitorStrengths}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar name="FutureShield" dataKey="us" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.15} strokeWidth={2} />
              <Radar name="Competitor" dataKey="competitor" stroke="#ff3366" fill="#ff3366" fillOpacity={0.1} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* News Intelligence */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white">Predictive News Intelligence</h3>
          <span className="text-[10px] text-cyber-green px-2 py-1 rounded-full" style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)' }}>AI Scanned</span>
        </div>
        <div className="space-y-2">
          {newsAlerts.map((news, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl"
              style={{
                background: news.impact === 'negative' ? 'rgba(255,51,102,0.05)' : news.impact === 'positive' ? 'rgba(0,255,136,0.05)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${news.impact === 'negative' ? 'rgba(255,51,102,0.15)' : news.impact === 'positive' ? 'rgba(0,255,136,0.15)' : 'rgba(255,255,255,0.05)'}`,
              }}>
              <span className="text-base flex-shrink-0">{news.impact === 'negative' ? '⚠️' : news.impact === 'positive' ? '📈' : '📰'}</span>
              <div className="flex-1">
                <p className="text-xs text-slate-300">{news.text}</p>
                <p className="text-[10px] text-slate-600 mt-1">{news.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
