'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, Truck, AlertTriangle, CheckCircle, Clock, MapPin } from 'lucide-react';
import StatCard from '@/components/StatCard';

const inventoryData = [
  { item: 'Product Alpha', stock: 4200, reorder: 1000, color: '#00d4ff' },
  { item: 'Product Beta', stock: 890, reorder: 1000, color: '#ff3366' },
  { item: 'Product Gamma', stock: 2100, reorder: 800, color: '#00ff88' },
  { item: 'Product Delta', stock: 350, reorder: 500, color: '#ff3366' },
  { item: 'Product Epsilon', stock: 1800, reorder: 600, color: '#00ff88' },
];

const supplierData = [
  { name: 'Alpha Supplies Co', country: 'India', riskScore: 12, onTime: 98, status: 'excellent' },
  { name: 'Global Parts Ltd', country: 'China', riskScore: 45, onTime: 87, status: 'moderate' },
  { name: 'FastTrack Logistics', country: 'UAE', riskScore: 28, onTime: 94, status: 'good' },
  { name: 'BulkSource Pro', country: 'Germany', riskScore: 67, onTime: 78, status: 'risky' },
  { name: 'QuickShip India', country: 'India', riskScore: 8, onTime: 99, status: 'excellent' },
];

const deliveryData = [
  { route: 'Mumbai→Delhi', status: 'on-time', eta: '2h 30m', driver: 'Rahul K.', load: '4.2T' },
  { route: 'Delhi→Bangalore', status: 'delayed', eta: '+3h delay', driver: 'Suresh M.', load: '2.8T' },
  { route: 'Chennai→Hyderabad', status: 'on-time', eta: '45m', driver: 'Ramesh P.', load: '1.5T' },
  { route: 'Kolkata→Pune', status: 'critical', eta: '+8h delay', driver: 'Anil B.', load: '3.1T' },
];

const forecastData = [
  { month: 'Dec', shortage: 2, delay: 1 },
  { month: 'Jan', shortage: 3, delay: 2 },
  { month: 'Feb', shortage: 1, delay: 4 },
  { month: 'Mar', shortage: 5, delay: 2 },
];

export default function SupplyChain() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Supply Chain Intelligence</h1>
          <p className="text-sm text-slate-500 mt-1">Inventory · Supplier Risk · Logistics · Delay Prediction</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)' }}>
          <AlertTriangle size={14} className="text-orange-400 alert-pulse" />
          <span className="text-xs text-orange-400 font-semibold">2 Critical Delays</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Inventory" value="9,340" change="-12%" changeType="down" icon={<Package size={18} />} color="#00d4ff" delay={0} subtitle="Units in stock" />
        <StatCard title="Active Shipments" value="24" change="+3" changeType="neutral" icon={<Truck size={18} />} color="#00ff88" delay={0.1} />
        <StatCard title="Supplier Score" value="84/100" change="+2" changeType="up" icon={<CheckCircle size={18} />} color="#a855f7" delay={0.2} />
        <StatCard title="Avg Delivery" value="2.4 days" change="+0.3d" changeType="down" icon={<Clock size={18} />} color="#ffd700" delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Inventory */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white">Inventory Health Tracker</h3>
            <span className="text-xs text-cyber-red px-2 py-1 rounded-lg" style={{ background: 'rgba(255,51,102,0.1)', border: '1px solid rgba(255,51,102,0.2)' }}>
              2 Below Reorder
            </span>
          </div>
          <div className="space-y-4">
            {inventoryData.map((item, i) => {
              const pct = Math.min(100, (item.stock / Math.max(item.stock, item.reorder * 3)) * 100);
              const isLow = item.stock < item.reorder;
              return (
                <div key={i}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs text-slate-300">{item.item}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{item.stock.toLocaleString()}</span>
                      {isLow && <AlertTriangle size={12} className="text-cyber-red alert-pulse" />}
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-dark-500 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: isLow ? '#ff3366' : '#00ff88', boxShadow: `0 0 6px ${isLow ? '#ff3366' : '#00ff88'}60` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-600 mt-0.5">Reorder point: {item.reorder.toLocaleString()} units</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Supplier Risk */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <h3 className="text-sm font-bold text-white mb-4">Supplier Risk Assessment</h3>
          <div className="space-y-3">
            {supplierData.map((s, i) => {
              const statusColors: Record<string, string> = { excellent: '#00ff88', good: '#00d4ff', moderate: '#ffd700', risky: '#ff3366' };
              const color = statusColors[s.status];
              return (
                <div key={i} className="p-3 rounded-xl hover:bg-white/[0.03] transition-all"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">{s.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MapPin size={10} className="text-slate-500" />
                        <span className="text-[10px] text-slate-500">{s.country}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold capitalize"
                        style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
                        {s.status}
                      </span>
                      <p className="text-[10px] text-slate-500 mt-1">On-time: {s.onTime}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] text-slate-500">Risk:</span>
                    <div className="flex-1 h-1.5 rounded-full bg-dark-500 overflow-hidden">
                      <div className="h-full rounded-full"
                        style={{ width: `${s.riskScore}%`, background: color, boxShadow: `0 0 4px ${color}` }} />
                    </div>
                    <span className="text-[10px] font-bold" style={{ color }}>{s.riskScore}/100</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Live Deliveries */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white">Live Delivery Monitoring</h3>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full status-online" />
            <span className="text-[10px] text-cyber-green font-semibold">LIVE TRACKING</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {deliveryData.map((d, i) => {
            const statusConfig = {
              'on-time': { color: '#00ff88', label: 'On Time', bg: 'rgba(0,255,136,0.08)', border: 'rgba(0,255,136,0.2)' },
              'delayed': { color: '#ffd700', label: 'Delayed', bg: 'rgba(255,215,0,0.08)', border: 'rgba(255,215,0,0.2)' },
              'critical': { color: '#ff3366', label: 'Critical', bg: 'rgba(255,51,102,0.08)', border: 'rgba(255,51,102,0.2)' },
            };
            const cfg = statusConfig[d.status as keyof typeof statusConfig];
            return (
              <div key={i} className="p-4 rounded-xl flex items-center gap-4"
                style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                <Truck size={20} style={{ color: cfg.color }} className="flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white">{d.route}</p>
                  <p className="text-xs text-slate-500">{d.driver} · {d.load}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold" style={{ color: cfg.color }}>{d.eta}</span>
                  <p className="text-[10px] px-2 py-0.5 rounded-full mt-1" style={{ background: `${cfg.color}20`, color: cfg.color }}>{cfg.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* AI Alert */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="p-4 rounded-xl flex items-start gap-4"
        style={{ background: 'rgba(255,107,0,0.06)', border: '1px solid rgba(255,107,0,0.2)' }}>
        <AlertTriangle size={20} className="text-orange-400 flex-shrink-0 mt-0.5 alert-pulse" />
        <div>
          <p className="text-sm font-bold text-orange-400">🤖 AI Supply Chain Alert</p>
          <p className="text-xs text-slate-400 mt-1">Raw material shortage predicted for Product Delta in 8 days. Recommend activating BulkSource Pro backup order immediately. Alternative vendor QuickShip India has 1,200 units available at 3% premium. Action window: <span className="text-orange-400 font-bold">48 hours</span>.</p>
        </div>
      </motion.div>
    </div>
  );
}
