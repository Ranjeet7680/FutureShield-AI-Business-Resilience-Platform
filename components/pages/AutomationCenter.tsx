'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, CheckCircle, Clock, Play, Pause, Plus, Mail, FileText, Bell, RefreshCw, DollarSign, Users } from 'lucide-react';

interface Automation {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  trigger: string;
  action: string;
  runsToday: number;
  status: 'active' | 'paused' | 'draft';
  lastRun: string;
  category: string;
}

const AUTOMATIONS: Automation[] = [
  {
    id: '1', name: 'Auto Invoice Generator', description: 'Automatically generate and send invoices when orders are marked complete',
    icon: <FileText size={18} />, color: '#00d4ff', trigger: 'Order marked complete', action: 'Generate + Email invoice',
    runsToday: 42, status: 'active', lastRun: '4m ago', category: 'Finance',
  },
  {
    id: '2', name: 'Churn Prevention Email', description: 'Send personalized retention email to high-risk customers detected by AI',
    icon: <Mail size={18} />, color: '#a855f7', trigger: 'Churn risk > 70%', action: 'Send retention email',
    runsToday: 8, status: 'active', lastRun: '1h ago', category: 'Customer',
  },
  {
    id: '3', name: 'Sales Drop Alert', description: 'Notify sales team when daily revenue drops below target by 15%',
    icon: <Bell size={18} />, color: '#ff3366', trigger: 'Revenue < 85% target', action: 'Alert sales team',
    runsToday: 0, status: 'active', lastRun: 'Not triggered', category: 'Sales',
  },
  {
    id: '4', name: 'Vendor Follow-up Bot', description: 'Auto-send follow-up messages to vendors with pending shipments',
    icon: <RefreshCw size={18} />, color: '#00ff88', trigger: 'Delivery overdue > 24h', action: 'Send vendor email',
    runsToday: 3, status: 'active', lastRun: '2h ago', category: 'Supply',
  },
  {
    id: '5', name: 'Weekly Report Generator', description: 'Compile and email executive business performance report every Monday',
    icon: <FileText size={18} />, color: '#ffd700', trigger: 'Every Monday 8:00 AM', action: 'Generate + Email report',
    runsToday: 0, status: 'active', lastRun: '3d ago', category: 'Reports',
  },
  {
    id: '6', name: 'Lead Scoring Auto-assign', description: 'Auto-assign high-scoring leads to senior sales reps',
    icon: <Users size={18} />, color: '#ff6b00', trigger: 'Lead score > 80', action: 'Assign to senior rep + notify',
    runsToday: 12, status: 'paused', lastRun: '5h ago', category: 'Sales',
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Finance: '#00d4ff', Customer: '#a855f7', Sales: '#00ff88', Supply: '#ffd700', Reports: '#ff6b00',
};

export default function AutomationCenter() {
  const [automations, setAutomations] = useState(AUTOMATIONS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const categories = ['All', ...Array.from(new Set(AUTOMATIONS.map(a => a.category)))];

  const toggleStatus = (id: string) => {
    setAutomations(prev => prev.map(a =>
      a.id === id ? { ...a, status: a.status === 'active' ? 'paused' : 'active' } : a
    ));
  };

  const filtered = activeCategory === 'All' ? automations : automations.filter(a => a.category === activeCategory);
  const totalRunsToday = automations.reduce((sum, a) => sum + a.runsToday, 0);
  const activeCount = automations.filter(a => a.status === 'active').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Smart Automation Center</h1>
          <p className="text-sm text-slate-500 mt-1">AI-powered workflow automation · {totalRunsToday} runs today</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white"
          style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
        >
          <Plus size={16} /> New Automation
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Automations', value: `${activeCount}/${automations.length}`, icon: <Zap size={18} />, color: '#00ff88' },
          { label: 'Runs Today', value: totalRunsToday.toString(), icon: <CheckCircle size={18} />, color: '#00d4ff' },
          { label: 'Time Saved', value: '8.4h', icon: <Clock size={18} />, color: '#a855f7' },
          { label: 'Cost Saved', value: '₹28K', icon: <DollarSign size={18} />, color: '#ffd700' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}>
                <div style={{ color: s.color }}>{s.icon}</div>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3 font-medium">{s.label}</p>
            <p className="text-2xl font-black text-white mt-1">{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className="px-4 py-2 rounded-xl text-xs font-semibold transition-all"
            style={{
              background: activeCategory === cat ? (CATEGORY_COLORS[cat] || '#00d4ff') + '20' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${activeCategory === cat ? (CATEGORY_COLORS[cat] || '#00d4ff') + '40' : 'rgba(255,255,255,0.08)'}`,
              color: activeCategory === cat ? (CATEGORY_COLORS[cat] || '#00d4ff') : '#64748b',
            }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Automation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((auto, i) => (
          <motion.div
            key={auto.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card card-hover p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${auto.color}15`, border: `1px solid ${auto.color}25` }}>
                  <div style={{ color: auto.color }}>{auto.icon}</div>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{auto.name}</p>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md font-semibold" style={{ background: `${CATEGORY_COLORS[auto.category] || '#00d4ff'}15`, color: CATEGORY_COLORS[auto.category] || '#00d4ff' }}>
                    {auto.category}
                  </span>
                </div>
              </div>
              <button
                onClick={() => toggleStatus(auto.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                style={{
                  background: auto.status === 'active' ? 'rgba(0,255,136,0.1)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${auto.status === 'active' ? 'rgba(0,255,136,0.3)' : 'rgba(255,255,255,0.1)'}`,
                  color: auto.status === 'active' ? '#00ff88' : '#64748b',
                }}
              >
                {auto.status === 'active' ? <><Pause size={10} /> Active</> : <><Play size={10} /> Paused</>}
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-3">{auto.description}</p>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <p className="text-[10px] text-slate-600">Trigger</p>
                <p className="text-[11px] text-slate-300 font-medium mt-0.5">{auto.trigger}</p>
              </div>
              <div className="p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <p className="text-[10px] text-slate-600">Action</p>
                <p className="text-[11px] text-slate-300 font-medium mt-0.5">{auto.action}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              <span className="text-xs text-slate-500">Runs today: <span className="text-white font-bold">{auto.runsToday}</span></span>
              <span className="text-xs text-slate-500">Last: <span className="text-slate-400">{auto.lastRun}</span></span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md"
            >
              <h3 className="text-lg font-bold text-white mb-4">Create New Automation</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-400 font-semibold block mb-1">Automation Name</label>
                  <input className="w-full px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,212,255,0.2)' }}
                    placeholder="e.g. Low Stock Alert" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold block mb-1">Trigger Condition</label>
                  <select className="w-full px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,212,255,0.2)' }}>
                    <option className="bg-dark-800">When inventory drops below threshold</option>
                    <option className="bg-dark-800">When sales drop below target</option>
                    <option className="bg-dark-800">When customer churns</option>
                    <option className="bg-dark-800">On scheduled time</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold block mb-1">Action</label>
                  <select className="w-full px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,212,255,0.2)' }}>
                    <option className="bg-dark-800">Send email notification</option>
                    <option className="bg-dark-800">Generate report</option>
                    <option className="bg-dark-800">Create invoice</option>
                    <option className="bg-dark-800">Webhook / API call</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-slate-400 border border-white/10 hover:bg-white/5 transition-all">
                  Cancel
                </button>
                <button onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
                  Create Automation
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
