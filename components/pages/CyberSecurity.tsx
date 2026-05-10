'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertTriangle, Eye, Wifi, Monitor, Lock, CheckCircle, XCircle, Activity } from 'lucide-react';
import StatCard from '@/components/StatCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const threatData = [
  { time: '00:00', threats: 2, blocked: 2 },
  { time: '04:00', threats: 5, blocked: 5 },
  { time: '08:00', threats: 12, blocked: 11 },
  { time: '12:00', threats: 28, blocked: 27 },
  { time: '16:00', threats: 18, blocked: 18 },
  { time: '20:00', threats: 8, blocked: 8 },
  { time: 'Now', threats: 3, blocked: 3 },
];

const recentAlerts = [
  { id: 1, type: 'Phishing', severity: 'high', source: '185.234.219.44', time: '3m ago', status: 'blocked', description: 'Phishing email targeting finance team' },
  { id: 2, type: 'Brute Force', severity: 'medium', source: '91.108.56.22', time: '18m ago', status: 'blocked', description: 'SSH login attempts (248 failed)' },
  { id: 3, type: 'Data Exfil', severity: 'critical', source: 'Internal', time: '1h ago', status: 'investigating', description: 'Unusual data transfer from HR workstation' },
  { id: 4, type: 'Malware', severity: 'low', source: 'Email', time: '2h ago', status: 'resolved', description: 'Macro-enabled document quarantined' },
];

const loginActivity = [
  { user: 'admin@company.com', location: 'Mumbai, IN', time: '2m ago', device: 'Chrome/Windows', status: 'success' },
  { user: 'cfo@company.com', location: 'Delhi, IN', time: '15m ago', device: 'Safari/Mac', status: 'success' },
  { user: 'Unknown', location: 'Russia', time: '32m ago', device: 'Unknown', status: 'blocked' },
  { user: 'hr@company.com', location: 'Bangalore, IN', time: '1h ago', device: 'Chrome/Android', status: 'success' },
];

const complianceScores = [
  { name: 'GDPR', score: 94, color: '#00ff88' },
  { name: 'ISO 27001', score: 88, color: '#00d4ff' },
  { name: 'SOC 2', score: 79, color: '#a855f7' },
  { name: 'PCI DSS', score: 91, color: '#ffd700' },
];

const THREAT_LEVEL_CONFIG = {
  low: { color: '#00ff88', label: 'LOW', description: 'System secure. No critical threats detected.' },
  medium: { color: '#ffd700', label: 'MEDIUM', description: 'Moderate activity. Monitoring elevated.' },
  high: { color: '#ff3366', label: 'HIGH', description: 'Active threats detected. Immediate action required.' },
};

export default function CyberSecurity() {
  const [threatLevel] = useState<'low' | 'medium' | 'high'>('low');
  const [scanPct, setScanPct] = useState(0);
  const [scanning, setScanning] = useState(false);

  const runScan = () => {
    setScanning(true);
    setScanPct(0);
    const interval = setInterval(() => {
      setScanPct(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setScanning(false);
          return 100;
        }
        return prev + 2;
      });
    }, 80);
  };

  const cfg = THREAT_LEVEL_CONFIG[threatLevel];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Cyber Security Center</h1>
          <p className="text-sm text-slate-500 mt-1">Threat detection · Anomaly AI · Compliance monitoring</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={runScan}
          disabled={scanning}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-70"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #00d4ff)' }}
        >
          {scanning ? (
            <><Activity size={16} className="animate-spin" /> Scanning... {scanPct}%</>
          ) : (
            <><Shield size={16} /> Run Security Scan</>
          )}
        </motion.button>
      </div>

      {/* Threat Level Banner */}
      <motion.div
        className="p-4 rounded-2xl flex items-center gap-4"
        style={{ background: `${cfg.color}08`, border: `1px solid ${cfg.color}30` }}
      >
        <div className="relative">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: `${cfg.color}15` }}>
            <Shield size={22} style={{ color: cfg.color }} />
          </div>
          <div className="absolute inset-0 rounded-full pulse-ring" style={{ border: `2px solid ${cfg.color}40` }} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-lg font-black" style={{ color: cfg.color }}>THREAT LEVEL: {cfg.label}</span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">{cfg.description}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Threats blocked today</p>
          <p className="text-2xl font-black text-white">47</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Threats Blocked" value="47" change="+12" changeType="neutral" icon={<Shield size={18} />} color="#00ff88" delay={0} subtitle="Last 24 hours" />
        <StatCard title="Active Alerts" value="3" icon={<AlertTriangle size={18} />} color="#ffd700" delay={0.1} subtitle="Requires attention" />
        <StatCard title="Devices Monitored" value="284" change="+8" changeType="up" icon={<Monitor size={18} />} color="#00d4ff" delay={0.2} />
        <StatCard title="Compliance Score" value="88%" change="+3%" changeType="up" icon={<Lock size={18} />} color="#a855f7" delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Threat Timeline */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Threat Activity (24h)</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={threatData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 10 }} itemStyle={{ color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="threats" stroke="#ff3366" strokeWidth={2} dot={{ fill: '#ff3366', r: 3 }} />
              <Line type="monotone" dataKey="blocked" stroke="#00ff88" strokeWidth={2} dot={{ fill: '#00ff88', r: 3 }} strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-cyber-red" /><span className="text-[11px] text-slate-400">Detected</span></div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-cyber-green" /><span className="text-[11px] text-slate-400">Blocked</span></div>
          </div>
        </motion.div>

        {/* Compliance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Compliance Scores</h3>
          <div className="space-y-4">
            {complianceScores.map((c, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-sm font-semibold text-white">{c.name}</span>
                  <span className="text-sm font-black" style={{ color: c.color }}>{c.score}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-dark-500 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${c.score}%` }}
                    transition={{ duration: 1.2, delay: 0.5 + i * 0.15 }}
                    className="h-full rounded-full"
                    style={{ background: c.color, boxShadow: `0 0 8px ${c.color}60` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Alerts & Login Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Recent Security Alerts</h3>
          <div className="space-y-3">
            {recentAlerts.map((alert) => {
              const sev = { critical: '#ff3366', high: '#ff6b00', medium: '#ffd700', low: '#00d4ff' };
              const c = sev[alert.severity as keyof typeof sev];
              return (
                <div key={alert.id} className="p-3 rounded-xl" style={{ background: `${c}08`, border: `1px solid ${c}20` }}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold" style={{ color: c }}>{alert.type}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded uppercase font-bold"
                          style={{ background: `${c}15`, color: c }}>{alert.severity}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{alert.description}</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">Source: {alert.source} · {alert.time}</p>
                    </div>
                    <span className={`text-[10px] px-2 py-1 rounded-full font-semibold flex-shrink-0 ${
                      alert.status === 'blocked' ? 'text-cyber-green bg-green-500/10' :
                      alert.status === 'resolved' ? 'text-slate-400 bg-white/5' :
                      'text-yellow-400 bg-yellow-500/10 alert-pulse'
                    }`}>{alert.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Login Activity Monitor</h3>
          <div className="space-y-3">
            {loginActivity.map((log, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  background: log.status === 'blocked' ? 'rgba(255,51,102,0.06)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${log.status === 'blocked' ? 'rgba(255,51,102,0.2)' : 'rgba(255,255,255,0.05)'}`,
                }}>
                {log.status === 'success'
                  ? <CheckCircle size={18} className="text-cyber-green flex-shrink-0" />
                  : <XCircle size={18} className="text-cyber-red flex-shrink-0 alert-pulse" />}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{log.user}</p>
                  <p className="text-[10px] text-slate-500">{log.location} · {log.device}</p>
                </div>
                <span className="text-[10px] text-slate-600">{log.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
