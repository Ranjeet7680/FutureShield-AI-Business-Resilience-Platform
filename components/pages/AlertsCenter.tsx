'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle, Eye, CheckCircle, UserCheck, BellOff, Search
} from 'lucide-react';

type Severity = 'critical' | 'high' | 'medium' | 'low';
type AlertStatus = 'open' | 'investigating' | 'resolved' | 'snoozed';

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  type: string;
  status: AlertStatus;
  time: string;
  assignee?: string;
  icon: string;
  impact: string;
}

const ALERTS: Alert[] = [
  {
    id: 'A001', title: 'Revenue Anomaly Detected', type: 'Financial',
    description: 'North zone revenue dropped 14% below expected baseline. Likely cause: competitor discount campaign.',
    severity: 'critical', status: 'open', time: '2m ago', icon: '📉',
    impact: '₹4.2M at risk', assignee: undefined,
  },
  {
    id: 'A002', title: 'Suspicious Login Attempt', type: 'Cyber',
    description: '248 failed SSH login attempts from IP 185.234.219.44 (Russia). Account temporarily blocked.',
    severity: 'critical', status: 'investigating', time: '8m ago', icon: '🛡️',
    impact: 'Data breach risk', assignee: 'IT Security',
  },
  {
    id: 'A003', title: 'High Churn Risk Detected', type: 'Customer',
    description: '4 enterprise customers showing 70%+ churn probability. Combined LTV: ₹8.4M.',
    severity: 'high', status: 'open', time: '25m ago', icon: '👥',
    impact: '₹8.4M LTV risk', assignee: undefined,
  },
  {
    id: 'A004', title: 'Supply Delay — Supplier Alpha', type: 'Supply Chain',
    description: 'Critical raw material delivery delayed by 5 days. 3 SKUs at stockout risk within 48 hours.',
    severity: 'high', status: 'open', time: '1h ago', icon: '📦',
    impact: '3 SKU stockout risk', assignee: undefined,
  },
  {
    id: 'A005', title: 'Competitor Price Campaign', type: 'Competitor',
    description: 'TechRival Corp launched 20% discount on competing product. Potential market share erosion.',
    severity: 'high', status: 'open', time: '2h ago', icon: '👁️',
    impact: 'Market share risk', assignee: undefined,
  },
  {
    id: 'A006', title: 'Cash Burn Rate Spike', type: 'Financial',
    description: 'Monthly cash burn increased 18% vs last month. Q3 marketing spend overage of ₹420K.',
    severity: 'medium', status: 'open', time: '3h ago', icon: '💸',
    impact: 'Runway -1.2 months', assignee: undefined,
  },
  {
    id: 'A007', title: 'Customer Complaint Surge', type: 'Customer',
    description: 'Support ticket volume up 34% this week. Primary issue: slow API response times.',
    severity: 'medium', status: 'investigating', time: '5h ago', icon: '💬',
    impact: 'NPS risk', assignee: 'Support Lead',
  },
  {
    id: 'A008', title: 'Invoice Payment Overdue', type: 'Financial',
    description: 'INV-2024-091 from StartUp Hub (₹95,000) is 15 days overdue. Second reminder sent.',
    severity: 'low', status: 'snoozed', time: '1d ago', icon: '🧾',
    impact: '₹95K receivable', assignee: 'Finance Team',
  },
];

const SEVERITY_CONFIG: Record<Severity, { color: string; bg: string; border: string; dot: string }> = {
  critical: { color: '#ff3366', bg: 'rgba(255,51,102,0.08)', border: 'rgba(255,51,102,0.25)', dot: 'status-critical' },
  high: { color: '#ff6b00', bg: 'rgba(255,107,0,0.08)', border: 'rgba(255,107,0,0.25)', dot: 'status-warning' },
  medium: { color: '#ffd700', bg: 'rgba(255,215,0,0.08)', border: 'rgba(255,215,0,0.2)', dot: 'status-warning' },
  low: { color: '#00d4ff', bg: 'rgba(0,212,255,0.06)', border: 'rgba(0,212,255,0.15)', dot: 'bg-cyber-blue' },
};

const STATUS_CONFIG: Record<AlertStatus, { label: string; color: string }> = {
  open: { label: 'Open', color: '#ff3366' },
  investigating: { label: 'Investigating', color: '#ffd700' },
  resolved: { label: 'Resolved', color: '#00ff88' },
  snoozed: { label: 'Snoozed', color: '#64748b' },
};

export default function AlertsCenter() {
  const [alerts, setAlerts] = useState<Alert[]>(ALERTS);
  const [filterSeverity, setFilterSeverity] = useState<Severity | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<AlertStatus | 'all'>('all');
  const [selected, setSelected] = useState<Alert | null>(null);
  const [search, setSearch] = useState('');

  const updateStatus = (id: string, status: AlertStatus) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  const filtered = alerts.filter(a => {
    const matchSev = filterSeverity === 'all' || a.severity === filterSeverity;
    const matchStat = filterStatus === 'all' || a.status === filterStatus;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.description.toLowerCase().includes(search.toLowerCase());
    return matchSev && matchStat && matchSearch;
  });

  const counts = {
    critical: alerts.filter(a => a.severity === 'critical' && a.status === 'open').length,
    high: alerts.filter(a => a.severity === 'high' && a.status === 'open').length,
    medium: alerts.filter(a => a.severity === 'medium' && a.status === 'open').length,
    low: alerts.filter(a => a.severity === 'low' && a.status !== 'resolved').length,
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Alert Intelligence Center</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time AI-monitored business threat detection</p>
        </div>
        <div className="flex items-center gap-2">
          {counts.critical > 0 && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: 'rgba(255,51,102,0.1)', border: '1px solid rgba(255,51,102,0.3)' }}>
              <AlertTriangle size={14} className="text-cyber-red alert-pulse" />
              <span className="text-xs text-cyber-red font-bold">{counts.critical} Critical Alerts</span>
            </div>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {([
          { label: 'Critical', count: counts.critical, color: '#ff3366', icon: '🔴' },
          { label: 'High', count: counts.high, color: '#ff6b00', icon: '🟠' },
          { label: 'Medium', count: counts.medium, color: '#ffd700', icon: '🟡' },
          { label: 'Low', count: counts.low, color: '#00d4ff', icon: '🟢' },
        ] as const).map((s, i) => (
          <motion.button
            key={s.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => setFilterSeverity(filterSeverity === s.label.toLowerCase() as Severity ? 'all' : s.label.toLowerCase() as Severity)}
            className="glass-card p-4 text-left card-hover"
            style={{ borderColor: filterSeverity === s.label.toLowerCase() ? `${s.color}50` : undefined }}
          >
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="text-2xl font-black text-white">{s.count}</p>
            <p className="text-xs text-slate-400">{s.label} Priority</p>
          </motion.button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex items-center gap-2 flex-1 px-3 py-2 rounded-xl min-w-48"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Search size={14} className="text-slate-500" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search alerts..."
            className="bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none flex-1"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'open', 'investigating', 'resolved', 'snoozed'] as const).map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className="px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-all"
              style={{
                background: filterStatus === s ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${filterStatus === s ? 'rgba(0,212,255,0.3)' : 'rgba(255,255,255,0.08)'}`,
                color: filterStatus === s ? '#00d4ff' : '#64748b',
              }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Alert List + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Alert List */}
        <div className="lg:col-span-3 space-y-2">
          {filtered.length === 0 && (
            <div className="glass-card p-8 text-center">
              <CheckCircle size={32} className="text-cyber-green mx-auto mb-2" />
              <p className="text-slate-400 text-sm">No alerts match your filters</p>
            </div>
          )}
          {filtered.map((alert, i) => {
            const sev = SEVERITY_CONFIG[alert.severity];
            const stat = STATUS_CONFIG[alert.status];
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setSelected(alert)}
                className="p-4 rounded-xl cursor-pointer transition-all"
                style={{
                  background: selected?.id === alert.id ? sev.bg : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${selected?.id === alert.id ? sev.border : 'rgba(255,255,255,0.06)'}`,
                }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{alert.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-white">{alert.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full uppercase font-bold"
                        style={{ background: sev.bg, color: sev.color, border: `1px solid ${sev.border}` }}>
                        {alert.severity}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                        style={{ background: 'rgba(255,255,255,0.05)', color: stat.color }}>
                        {stat.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">{alert.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[10px] text-slate-600">{alert.time}</span>
                      <span className="text-[10px] text-slate-500">{alert.type}</span>
                      <span className="text-[10px] font-bold" style={{ color: sev.color }}>{alert.impact}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass-card p-5 sticky top-0"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-3xl">{selected.icon}</span>
                    <h3 className="text-sm font-bold text-white mt-2">{selected.title}</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">ID: {selected.id} · {selected.type}</p>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-slate-600 hover:text-white text-lg leading-none">×</button>
                </div>

                <div className="p-3 rounded-xl mb-4 text-xs text-slate-300 leading-relaxed"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {selected.description}
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  {[
                    { label: 'Severity', value: selected.severity.toUpperCase(), color: SEVERITY_CONFIG[selected.severity].color },
                    { label: 'Impact', value: selected.impact, color: '#ffd700' },
                    { label: 'Status', value: STATUS_CONFIG[selected.status].label, color: STATUS_CONFIG[selected.status].color },
                    { label: 'Assignee', value: selected.assignee || 'Unassigned', color: '#94a3b8' },
                  ].map((item, i) => (
                    <div key={i} className="p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <p className="text-[10px] text-slate-600">{item.label}</p>
                      <p className="text-xs font-bold mt-0.5" style={{ color: item.color }}>{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mb-4 p-3 rounded-xl" style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}>
                  <p className="text-[11px] font-bold text-cyber-blue mb-1">🤖 AI Recommended Action</p>
                  <p className="text-xs text-slate-400">
                    {selected.severity === 'critical'
                      ? 'Immediate escalation required. Notify executive team and activate emergency protocol within 30 minutes.'
                      : selected.severity === 'high'
                      ? 'Assign to senior team member. Begin investigation and provide status update within 2 hours.'
                      : 'Monitor closely. Schedule review in next 24 hours if not resolved automatically.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {(['resolved', 'investigating', 'snoozed'] as AlertStatus[]).map(action => (
                    <button key={action}
                      onClick={() => updateStatus(selected.id, action)}
                      disabled={selected.status === action}
                      className="py-2 rounded-xl text-xs font-semibold capitalize transition-all disabled:opacity-40"
                      style={{
                        background: action === 'resolved' ? 'rgba(0,255,136,0.1)' : action === 'investigating' ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${action === 'resolved' ? 'rgba(0,255,136,0.25)' : action === 'investigating' ? 'rgba(255,215,0,0.25)' : 'rgba(255,255,255,0.1)'}`,
                        color: action === 'resolved' ? '#00ff88' : action === 'investigating' ? '#ffd700' : '#64748b',
                      }}>
                      {action === 'resolved' ? <><CheckCircle size={12} className="inline mr-1" />Resolve</> :
                       action === 'investigating' ? <><Eye size={12} className="inline mr-1" />Investigate</> :
                       <><BellOff size={12} className="inline mr-1" />Snooze</>}
                    </button>
                  ))}
                  <button className="py-2 rounded-xl text-xs font-semibold transition-all"
                    style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.25)', color: '#00d4ff' }}>
                    <UserCheck size={12} className="inline mr-1" />Assign
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card p-8 flex flex-col items-center justify-center text-center"
              >
                <AlertTriangle size={36} className="text-slate-600 mb-3" />
                <p className="text-slate-500 text-sm">Select an alert to view details</p>
                <p className="text-slate-600 text-xs mt-1">Click any alert from the list</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
