'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import {
  DollarSign, TrendingUp, Users, Shield,
  Package, AlertTriangle, Activity, Brain, Target
} from 'lucide-react';
import StatCard from '@/components/StatCard';

const revenueData = [
  { month: 'Jan', revenue: 4200, forecast: 4000, profit: 1100 },
  { month: 'Feb', revenue: 3800, forecast: 4200, profit: 900 },
  { month: 'Mar', revenue: 5100, forecast: 4800, profit: 1400 },
  { month: 'Apr', revenue: 4700, forecast: 5000, profit: 1300 },
  { month: 'May', revenue: 5800, forecast: 5500, profit: 1700 },
  { month: 'Jun', revenue: 6200, forecast: 6000, profit: 1900 },
  { month: 'Jul', revenue: 5900, forecast: 6200, profit: 1750 },
  { month: 'Aug', revenue: 6800, forecast: 6500, profit: 2100 },
  { month: 'Sep', revenue: 7200, forecast: 7000, profit: 2300 },
  { month: 'Oct', revenue: 6900, forecast: 7200, profit: 2200 },
  { month: 'Nov', revenue: 7800, forecast: 7500, profit: 2500 },
  { month: 'Dec', revenue: 8400, forecast: 8000, profit: 2800 },
];

const churnData = [
  { month: 'Jan', churn: 3.2 },
  { month: 'Feb', churn: 2.8 },
  { month: 'Mar', churn: 3.5 },
  { month: 'Apr', churn: 2.1 },
  { month: 'May', churn: 2.4 },
  { month: 'Jun', churn: 1.9 },
];

const riskBreakdown = [
  { name: 'Financial', value: 22, color: '#00ff88' },
  { name: 'Cyber', value: 18, color: '#ff3366' },
  { name: 'Market', value: 35, color: '#ffd700' },
  { name: 'Supply', value: 25, color: '#00d4ff' },
];

const AI_INSIGHTS = [
  { icon: '📉', text: 'North zone sales may drop 14% — Q4 competitor activity detected', severity: 'warning', time: '2m ago' },
  { icon: '🛡️', text: 'Suspicious login attempt from 185.234.x.x — action taken', severity: 'danger', time: '8m ago' },
  { icon: '📦', text: 'Supplier XYZ shipment delayed 3 days — activate backup vendor', severity: 'warning', time: '15m ago' },
  { icon: '💰', text: 'Cash flow positive trend — recommend reinvestment window', severity: 'success', time: '1h ago' },
  { icon: '🎯', text: 'Customer segment "Enterprise" showing 34% higher LTV', severity: 'info', time: '2h ago' },
];


export default function Dashboard() {
  const [liveRevenue, setLiveRevenue] = useState(847293);
  const [greeting, setGreeting] = useState('');
  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening');
    const interval = setInterval(() => {
      setLiveRevenue(prev => prev + Math.floor(Math.random() * 500 - 100));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-5">
      {/* AI Greeting Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 rounded-2xl flex items-center gap-4"
        style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.07), rgba(124,58,237,0.07))', border: '1px solid rgba(0,212,255,0.12)' }}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
          🤖
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-white" suppressHydrationWarning>
            {greeting || 'Good Morning'}, Amir Khan — <span className="text-cyber-red">3 strategic alerts</span> need your attention today.
          </p>
          <p className="text-xs text-slate-500 mt-0.5">AI has analyzed 284 signals. Business health: <span className="text-cyber-green font-semibold">Excellent (87/100)</span></p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
          <div className="w-1.5 h-1.5 rounded-full status-online" />
          AI Active
        </div>
      </motion.div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-white">Executive Command Center</h1>
          <p className="text-xs text-slate-500 mt-0.5">Last updated: <span className="text-cyber-blue">Live</span> · AI Model: <span className="text-cyber-green">Active</span></p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: 'rgba(255,51,102,0.08)', border: '1px solid rgba(255,51,102,0.2)' }}>
          <AlertTriangle size={14} className="text-cyber-red alert-pulse" />
          <span className="text-xs text-cyber-red font-semibold">3 Active Alerts</span>
        </div>
      </div>

      {/* Primary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Live Revenue"
          value={`₹${(liveRevenue / 1000).toFixed(1)}K`}
          change="+18.4%"
          changeType="up"
          icon={<DollarSign size={18} />}
          color="#00d4ff"
          subtitle="vs last month"
          delay={0}
          footer={
            <div className="flex items-center gap-1.5">
              <div className="flex gap-0.5 items-end h-3">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.1}s`, height: `${4 + i}px` }} />
                ))}
              </div>
              <span className="text-[10px] text-cyber-blue">Live tracking</span>
            </div>
          }
        />
        <StatCard
          title="Monthly Profit"
          value="₹2.84M"
          change="+12.1%"
          changeType="up"
          icon={<TrendingUp size={18} />}
          color="#00ff88"
          subtitle="EBITDA: ₹4.2M"
          delay={0.1}
        />
        <StatCard
          title="Customer Score"
          value="4.7/5"
          change="+0.3"
          changeType="up"
          icon={<Users size={18} />}
          color="#a855f7"
          subtitle="NPS: 72 (Excellent)"
          delay={0.2}
        />
        <StatCard
          title="Inventory Health"
          value="94%"
          change="-2%"
          changeType="down"
          icon={<Package size={18} />}
          color="#ffd700"
          subtitle="3 items low stock"
          delay={0.3}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Cyber Threat Level"
          value="LOW"
          icon={<Shield size={18} />}
          color="#00ff88"
          subtitle="0 critical threats"
          delay={0.1}
          footer={
            <div className="w-full h-1.5 rounded-full bg-dark-500 overflow-hidden">
              <div className="h-full w-1/5 rounded-full bg-cyber-green" style={{ boxShadow: '0 0 8px #00ff88' }} />
            </div>
          }
        />
        <StatCard
          title="Cash Burn Rate"
          value="₹1.2M"
          change="-8%"
          changeType="up"
          icon={<Activity size={18} />}
          color="#ff6b00"
          subtitle="Monthly runway: 14mo"
          delay={0.2}
        />
        <StatCard
          title="Market Trend"
          value="Bullish"
          icon={<Target size={18} />}
          color="#00d4ff"
          subtitle="Industry: +6.2% YoY"
          delay={0.3}
          footer={<span className="text-[10px] text-cyber-blue">4 sector signals active</span>}
        />
        <StatCard
          title="AI Risk Score"
          value="34/100"
          icon={<Brain size={18} />}
          color="#00ff88"
          subtitle="Risk level: Low"
          delay={0.4}
          footer={
            <div className="w-full h-1.5 rounded-full bg-dark-500 overflow-hidden">
              <div className="h-full w-[34%] rounded-full bg-cyber-green" style={{ boxShadow: '0 0 8px #00ff88' }} />
            </div>
          }
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Revenue Growth & Forecast</h3>
              <p className="text-xs text-slate-500">Annual overview with AI prediction</p>
            </div>
            <div className="flex gap-3 text-[10px]">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-cyber-blue" /><span className="text-slate-400">Revenue</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-purple-500" /><span className="text-slate-400">Forecast</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-cyber-green" /><span className="text-slate-400">Profit</span></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff88" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${v/1000}K`} />
              <Tooltip
                contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }}
                labelStyle={{ color: '#00d4ff' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#00d4ff" strokeWidth={2} fill="url(#revGrad)" />
              <Area type="monotone" dataKey="profit" stroke="#00ff88" strokeWidth={2} fill="url(#profGrad)" />
              <Line type="monotone" dataKey="forecast" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5"
        >
          <h3 className="text-sm font-bold text-white mb-1">Risk Breakdown</h3>
          <p className="text-xs text-slate-500 mb-4">AI-scored risk categories</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={riskBreakdown} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {riskBreakdown.map((entry, index) => (
                  <Cell key={index} fill={entry.color} stroke="transparent" style={{ filter: `drop-shadow(0 0 4px ${entry.color})` }} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }}
                itemStyle={{ color: '#e2e8f0' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {riskBreakdown.map(r => (
              <div key={r.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: r.color, boxShadow: `0 0 6px ${r.color}` }} />
                  <span className="text-xs text-slate-400">{r.name}</span>
                </div>
                <span className="text-xs font-bold text-white">{r.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Churn Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Customer Churn Analysis</h3>
              <p className="text-xs text-slate-500">Monthly churn rate %</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-lg text-cyber-green" style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)' }}>
              Trending ↓ Good
            </span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={churnData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Bar dataKey="churn" fill="#ff3366" radius={[4, 4, 0, 0]} maxBarSize={30}
                style={{ filter: 'drop-shadow(0 0 4px #ff3366)' }} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* AI Insights Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">AI Insights Feed</h3>
              <p className="text-xs text-slate-500">Real-time business intelligence</p>
            </div>
            <div className="flex gap-1 items-center">
              <div className="w-1.5 h-1.5 rounded-full status-online" />
              <span className="text-[10px] text-cyber-green font-semibold">LIVE</span>
            </div>
          </div>
          <div className="space-y-3 overflow-y-auto max-h-48">
            {AI_INSIGHTS.map((insight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-xl cursor-pointer hover:bg-white/[0.03] transition-all"
                style={{
                  background: insight.severity === 'danger' ? 'rgba(255,51,102,0.06)' :
                              insight.severity === 'warning' ? 'rgba(255,215,0,0.06)' :
                              insight.severity === 'success' ? 'rgba(0,255,136,0.06)' :
                              'rgba(0,212,255,0.06)',
                  border: `1px solid ${
                    insight.severity === 'danger' ? 'rgba(255,51,102,0.15)' :
                    insight.severity === 'warning' ? 'rgba(255,215,0,0.15)' :
                    insight.severity === 'success' ? 'rgba(0,255,136,0.15)' :
                    'rgba(0,212,255,0.15)'
                  }`,
                }}
              >
                <span className="text-lg flex-shrink-0">{insight.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-300 leading-relaxed">{insight.text}</p>
                  <p className="text-[10px] text-slate-600 mt-1">{insight.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
