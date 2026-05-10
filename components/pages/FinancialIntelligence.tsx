'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { DollarSign, TrendingDown, AlertTriangle, CreditCard, Shield, Activity } from 'lucide-react';
import StatCard from '@/components/StatCard';


const cashFlowData = [
  { month: 'Jan', inflow: 8200, outflow: 6100, net: 2100 },
  { month: 'Feb', inflow: 7800, outflow: 6400, net: 1400 },
  { month: 'Mar', inflow: 9100, outflow: 7200, net: 1900 },
  { month: 'Apr', inflow: 8700, outflow: 6800, net: 1900 },
  { month: 'May', inflow: 10200, outflow: 7500, net: 2700 },
  { month: 'Jun', inflow: 11000, outflow: 8200, net: 2800 },
];

const expenseData = [
  { category: 'Salaries', amount: 4200, budget: 4500, color: '#00d4ff' },
  { category: 'Marketing', amount: 1800, budget: 2000, color: '#a855f7' },
  { category: 'Operations', amount: 2100, budget: 2200, color: '#00ff88' },
  { category: 'Tech & IT', amount: 900, budget: 1000, color: '#ffd700' },
  { category: 'Logistics', amount: 1500, budget: 1600, color: '#ff6b00' },
  { category: 'Admin', amount: 600, budget: 700, color: '#ff3366' },
];

const invoiceData = [
  { id: 'INV-2024-089', client: 'TechCorp India', amount: '₹4,20,000', status: 'paid', due: '2024-11-01' },
  { id: 'INV-2024-090', client: 'Global Retail Ltd', amount: '₹1,85,000', status: 'pending', due: '2024-11-15' },
  { id: 'INV-2024-091', client: 'StartUp Hub', amount: '₹95,000', status: 'overdue', due: '2024-10-25' },
  { id: 'INV-2024-092', client: 'Manufacturing Co', amount: '₹7,30,000', status: 'pending', due: '2024-11-20' },
  { id: 'INV-2024-093', client: 'Retail Chain XYZ', amount: '₹2,40,000', status: 'paid', due: '2024-10-30' },
];

export default function FinancialIntelligence() {
  const [activeTab, setActiveTab] = useState<'overview' | 'cashflow' | 'expenses' | 'invoices'>('overview');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Financial Intelligence</h1>
          <p className="text-sm text-slate-500 mt-1">Advanced financial analytics & AI-powered forecasting</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
          style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)' }}>
          <Shield size={14} className="text-cyber-green" />
          <span className="text-xs text-cyber-green font-semibold">No Fraud Detected</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 rounded-xl w-fit" style={{ background: 'rgba(255,255,255,0.04)' }}>
        {(['overview', 'cashflow', 'expenses', 'invoices'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${
              activeTab === tab ? 'text-white' : 'text-slate-500 hover:text-slate-300'
            }`}
            style={activeTab === tab ? { background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(124,58,237,0.2))', border: '1px solid rgba(0,212,255,0.2)' } : {}}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value="₹84.2M" change="+18%" changeType="up" icon={<DollarSign size={18} />} color="#00ff88" delay={0} />
        <StatCard title="Burn Rate" value="₹1.2M/mo" change="-8%" changeType="up" icon={<Activity size={18} />} color="#ff6b00" delay={0.1}
          footer={<span className="text-xs text-slate-400">Runway: <span className="text-cyber-green font-bold">14 months</span></span>} />
        <StatCard title="EBITDA" value="₹4.2M" change="+22%" changeType="up" icon={<TrendingDown size={18} />} color="#00d4ff" delay={0.2} />
        <StatCard title="Bankruptcy Risk" value="2.1%" change="LOW" icon={<AlertTriangle size={18} />} color="#00ff88" delay={0.3}
          subtitle="Altman Z-Score: 4.8" />
      </div>

      {/* Bankruptcy Risk Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Financial Health Indicators</h3>
          <div className="space-y-4">
            {[
              { label: 'Liquidity Ratio', value: 2.4, max: 3, color: '#00ff88', status: 'Excellent' },
              { label: 'Debt/Equity', value: 0.45, max: 1, color: '#00d4ff', status: 'Healthy' },
              { label: 'Profit Margin', value: 0.28, max: 0.5, color: '#a855f7', status: 'Good' },
              { label: 'Working Capital', value: 0.72, max: 1, color: '#ffd700', status: 'Strong' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-slate-400">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{item.value}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: `${item.color}15`, color: item.color }}>{item.status}</span>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-dark-500 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.value / item.max) * 100}%` }}
                    transition={{ duration: 1.2, delay: 0.5 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: item.color, boxShadow: `0 0 8px ${item.color}60` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cash Flow Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Cash Flow Analysis</h3>
              <p className="text-xs text-slate-500">Inflow vs Outflow (₹K)</p>
            </div>
            <div className="flex gap-3 text-[10px]">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-cyber-green" /><span className="text-slate-400">Inflow</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-cyber-red" /><span className="text-slate-400">Outflow</span></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={cashFlowData}>
              <defs>
                <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff88" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff3366" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ff3366" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }} itemStyle={{ color: '#e2e8f0' }} />
              <Area type="monotone" dataKey="inflow" stroke="#00ff88" strokeWidth={2} fill="url(#inflowGrad)" />
              <Area type="monotone" dataKey="outflow" stroke="#ff3366" strokeWidth={2} fill="url(#outflowGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Expenses & Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Expense Breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Expense vs Budget</h3>
          <div className="space-y-3">
            {expenseData.map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-xs text-slate-300">{exp.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white font-bold">₹{exp.amount.toLocaleString()}</span>
                    <span className="text-[10px] text-slate-500">/ ₹{exp.budget.toLocaleString()}</span>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-dark-500 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(exp.amount / exp.budget) * 100}%` }}
                    transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: exp.color, boxShadow: `0 0 6px ${exp.color}60` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Invoice Dashboard */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white">Invoice Overview</h3>
            <button className="text-xs px-3 py-1.5 rounded-lg text-cyber-blue hover:bg-cyan-500/5 transition-all"
              style={{ border: '1px solid rgba(0,212,255,0.2)' }}>
              + New Invoice
            </button>
          </div>
          <div className="space-y-2 overflow-y-auto max-h-56">
            {invoiceData.map((inv) => (
              <div key={inv.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-all cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-500">{inv.id}</span>
                  </div>
                  <p className="text-xs font-semibold text-white truncate mt-0.5">{inv.client}</p>
                  <p className="text-[10px] text-slate-500">Due: {inv.due}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{inv.amount}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                    inv.status === 'paid' ? 'text-cyber-green bg-green-500/10' :
                    inv.status === 'overdue' ? 'text-cyber-red bg-red-500/10 alert-pulse' :
                    'text-yellow-400 bg-yellow-500/10'
                  }`}>
                    {inv.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* AI Financial Alert */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
        className="p-4 rounded-xl flex items-start gap-4"
        style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
          <CreditCard size={18} className="text-cyber-blue" />
        </div>
        <div>
          <p className="text-sm font-bold text-cyber-blue">💡 AI Financial Recommendation</p>
          <p className="text-xs text-slate-400 mt-1">Based on your current cash flow trend (+₹2.8M net positive), this is an optimal window to secure a ₹5M growth loan at current 8.2% rates. Projected ROI over 18 months: 34%. Loan eligibility score: <span className="text-cyber-green font-bold">92/100</span>.</p>
        </div>
      </motion.div>
    </div>
  );
}
