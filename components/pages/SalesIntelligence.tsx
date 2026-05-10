'use client';

import { motion } from 'framer-motion';
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { TrendingUp, Package, MapPin, Zap, Target, ArrowUpRight } from 'lucide-react';
import StatCard from '@/components/StatCard';

const dailySalesData = [
  { day: 'Mon', sales: 142000, target: 120000 },
  { day: 'Tue', sales: 158000, target: 130000 },
  { day: 'Wed', sales: 132000, target: 140000 },
  { day: 'Thu', sales: 189000, target: 150000 },
  { day: 'Fri', sales: 210000, target: 160000 },
  { day: 'Sat', sales: 245000, target: 180000 },
  { day: 'Sun', sales: 198000, target: 170000 },
];

const forecastData = [
  { month: 'Oct', actual: 8.4, forecast: null },
  { month: 'Nov', actual: 9.1, forecast: null },
  { month: 'Dec', actual: null, forecast: 10.8 },
  { month: 'Jan', actual: null, forecast: 9.2 },
  { month: 'Feb', actual: null, forecast: 10.1 },
  { month: 'Mar', actual: null, forecast: 12.4 },
];

const topProducts = [
  { name: 'Enterprise Suite Pro', revenue: '₹18.4M', growth: '+34%', units: 2840, color: '#00d4ff' },
  { name: 'Cloud Analytics Pack', revenue: '₹12.1M', growth: '+22%', units: 5120, color: '#a855f7' },
  { name: 'Security Module Plus', revenue: '₹8.7M', growth: '+18%', units: 1890, color: '#00ff88' },
  { name: 'Mobile Starter Kit', revenue: '₹6.2M', growth: '-5%', units: 8420, color: '#ffd700' },
  { name: 'API Integration Pro', revenue: '₹4.8M', growth: '+41%', units: 3200, color: '#ff6b00' },
];

const regionalData = [
  { region: 'East', revenue: 28400, percentage: 34, color: '#00d4ff' },
  { region: 'North', revenue: 21200, percentage: 25, color: '#a855f7' },
  { region: 'South', revenue: 18900, percentage: 22, color: '#00ff88' },
  { region: 'West', revenue: 15800, percentage: 19, color: '#ffd700' },
];

const AI_INSIGHTS = [
  '⚡ North zone sales may drop 14% — competitor discount campaign detected',
  '📈 East zone showing 23% untapped market potential — recommend expansion',
  '🎯 Product X demand spike predicted: +180% in Dec (festive season)',
  '💡 Dynamic pricing opportunity: Increase SKU-204 price by 8% — demand inelastic',
];

export default function SalesIntelligence() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Sales Intelligence</h1>
          <p className="text-sm text-slate-500 mt-1">AI-powered forecasting · Demand prediction · Revenue optimization</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
          <Zap size={16} /> Generate Report
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Today's Sales" value="₹2.45M" change="+28%" changeType="up" icon={<TrendingUp size={18} />} color="#00ff88" delay={0} />
        <StatCard title="Pipeline Value" value="₹42.1M" change="+12%" changeType="up" icon={<Target size={18} />} color="#00d4ff" delay={0.1} />
        <StatCard title="Lead Conversion" value="34.2%" change="+5.1%" changeType="up" icon={<ArrowUpRight size={18} />} color="#a855f7" delay={0.2} />
        <StatCard title="Avg Order Value" value="₹84,200" change="-2.1%" changeType="down" icon={<Package size={18} />} color="#ffd700" delay={0.3} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Daily Sales */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Daily Sales vs Target</h3>
              <p className="text-xs text-slate-500">This week performance</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailySalesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}K`} />
              <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }} itemStyle={{ color: '#e2e8f0' }} />
              <Bar dataKey="target" fill="rgba(255,255,255,0.06)" radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="sales" radius={[4, 4, 0, 0]} maxBarSize={28}>
                {dailySalesData.map((entry, index) => (
                  <Cell key={index} fill={entry.sales >= entry.target ? '#00ff88' : '#ff3366'}
                    style={{ filter: `drop-shadow(0 0 4px ${entry.sales >= entry.target ? '#00ff88' : '#ff3366'})` }} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Forecast */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Sales Forecast</h3>
              <p className="text-xs text-slate-500">AI prediction (₹M) · Confidence: 91%</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-lg text-cyber-blue" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
              AI Model
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }} itemStyle={{ color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="actual" stroke="#00d4ff" strokeWidth={3} dot={{ fill: '#00d4ff', r: 5 }} connectNulls={false} />
              <Line type="monotone" dataKey="forecast" stroke="#a855f7" strokeWidth={3} strokeDasharray="8 4" dot={{ fill: '#a855f7', r: 5, strokeDasharray: '' }} connectNulls={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Products & Regions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Products */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Product Performance</h3>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-all"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white"
                  style={{ background: `${p.color}20`, border: `1px solid ${p.color}30`, color: p.color }}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{p.name}</p>
                  <p className="text-[10px] text-slate-500">{p.units.toLocaleString()} units sold</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{p.revenue}</p>
                  <p className={`text-[11px] font-bold ${p.growth.startsWith('+') ? 'text-cyber-green' : 'text-cyber-red'}`}>{p.growth}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Regional Sales */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Regional Sales Distribution</h3>
          <div className="space-y-4">
            {regionalData.map((r, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} style={{ color: r.color }} />
                    <span className="text-sm font-semibold text-white">{r.region} Zone</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">₹{(r.revenue/1000).toFixed(1)}M</span>
                    <span className="text-xs text-slate-400">{r.percentage}%</span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-dark-500 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${r.percentage}%` }}
                    transition={{ duration: 1.2, delay: 0.7 + i * 0.15 }}
                    className="h-full rounded-full"
                    style={{ background: r.color, boxShadow: `0 0 8px ${r.color}60` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* AI Insight Banner */}
          <div className="mt-4 p-3 rounded-xl" style={{ background: 'rgba(255,51,102,0.06)', border: '1px solid rgba(255,51,102,0.15)' }}>
            <p className="text-[11px] text-cyber-red font-semibold mb-1">⚠️ AI Alert</p>
            <p className="text-xs text-slate-400">North zone sales may drop by 14% next week due to competitor campaign. Recommend deploying 15% counter-discount.</p>
          </div>
        </motion.div>
      </div>

      {/* AI Insights */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="glass-card p-5">
        <h3 className="text-sm font-bold text-white mb-3">🤖 AI Sales Intelligence</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {AI_INSIGHTS.map((insight, i) => (
            <div key={i} className="p-3 rounded-xl text-xs text-slate-300"
              style={{ background: 'rgba(0,212,255,0.04)', border: '1px solid rgba(0,212,255,0.1)' }}>
              {insight}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
