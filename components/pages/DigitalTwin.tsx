'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, Play, RotateCcw, TrendingDown, TrendingUp, AlertTriangle, CheckCircle, Zap, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Scenario {
  id: string;
  title: string;
  description: string;
  icon: string;
  params: { label: string; value: string; unit: string; defaultVal: number; min: number; max: number }[];
  result?: SimResult;
}

interface SimResult {
  profitImpact: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  revenueChange: number;
  confidence: number;
  actions: string[];
  chartData: { label: string; before: number; after: number }[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'fuel-cost',
    title: 'Fuel Cost Rise',
    description: 'Simulate impact of fuel price increase on logistics and overall business',
    icon: '⛽',
    params: [{ label: 'Fuel Cost Increase', value: 'percent', unit: '%', defaultVal: 30, min: 5, max: 100 }],
  },
  {
    id: 'sales-drop',
    title: 'Sales Drop Simulation',
    description: 'Model business impact of a sudden revenue decline scenario',
    icon: '📉',
    params: [{ label: 'Sales Decline', value: 'percent', unit: '%', defaultVal: 25, min: 5, max: 80 }],
  },
  {
    id: 'new-branch',
    title: 'New Branch Opening',
    description: 'Estimate costs, revenue, and break-even for a new location',
    icon: '🏢',
    params: [{ label: 'Investment Amount', value: 'crore', unit: '₹Cr', defaultVal: 5, min: 1, max: 50 }],
  },
  {
    id: 'price-hike',
    title: 'Price Increase',
    description: 'Analyze demand elasticity and profit impact of pricing changes',
    icon: '💰',
    params: [{ label: 'Price Increase', value: 'percent', unit: '%', defaultVal: 15, min: 5, max: 50 }],
  },
  {
    id: 'recession',
    title: 'Economic Recession',
    description: 'Stress test business under GDP contraction and reduced demand',
    icon: '🌊',
    params: [{ label: 'GDP Contraction', value: 'percent', unit: '%', defaultVal: 5, min: 1, max: 20 }],
  },
  {
    id: 'hiring',
    title: 'Hiring Expansion',
    description: 'Project productivity gains and cost impact of team scaling',
    icon: '👥',
    params: [{ label: 'New Hires', value: 'count', unit: 'people', defaultVal: 20, min: 5, max: 200 }],
  },
];

const SIM_RESULTS: Record<string, SimResult> = {
  'fuel-cost': {
    profitImpact: -18,
    riskLevel: 'high',
    revenueChange: -8,
    confidence: 87,
    actions: [
      'Renegotiate logistics contracts — lock fuel surcharge caps',
      'Optimize delivery routes (AI estimated 12% savings)',
      'Consider switching 30% fleet to CNG — ₹4.2M annual savings',
      'Implement dynamic delivery pricing for customers',
    ],
    chartData: [
      { label: 'Revenue', before: 100, after: 92 },
      { label: 'Logistics Cost', before: 100, after: 130 },
      { label: 'Net Profit', before: 100, after: 82 },
      { label: 'Cash Flow', before: 100, after: 88 },
    ],
  },
  'sales-drop': {
    profitImpact: -35,
    riskLevel: 'critical',
    revenueChange: -25,
    confidence: 92,
    actions: [
      'Activate Crisis Survival Mode immediately',
      'Freeze non-essential hiring and capex for 90 days',
      'Launch emergency customer retention campaign',
      'Extend credit terms to top 20 customers to maintain relationships',
    ],
    chartData: [
      { label: 'Revenue', before: 100, after: 75 },
      { label: 'Fixed Costs', before: 100, after: 100 },
      { label: 'Net Profit', before: 100, after: 65 },
      { label: 'Cash Flow', before: 100, after: 60 },
    ],
  },
  'default': {
    profitImpact: 12,
    riskLevel: 'low',
    revenueChange: 18,
    confidence: 84,
    actions: [
      'Opportunity identified — proceed with phased implementation',
      'Secure financing at current favorable rates',
      'Establish KPIs and 90-day review checkpoints',
      'Prepare contingency plan for downside scenario',
    ],
    chartData: [
      { label: 'Revenue', before: 100, after: 118 },
      { label: 'Operating Cost', before: 100, after: 108 },
      { label: 'Net Profit', before: 100, after: 112 },
      { label: 'Cash Flow', before: 100, after: 115 },
    ],
  },
};

export default function DigitalTwin() {
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [paramValue, setParamValue] = useState(30);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<SimResult | null>(null);

  const runSimulation = async () => {
    if (!activeScenario) return;
    setRunning(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 2500));
    const res = SIM_RESULTS[activeScenario.id] || SIM_RESULTS.default;
    setResult(res);
    setRunning(false);
  };

  const riskColors = { low: '#00ff88', medium: '#ffd700', high: '#ff6b00', critical: '#ff3366' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Business Digital Twin</h1>
          <p className="text-sm text-slate-500 mt-1">AI-powered scenario simulation · Impact analysis · Strategic planning</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
          style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)' }}>
          <GitBranch size={14} className="text-cyber-green" />
          <span className="text-xs text-cyber-green font-semibold">Digital Twin Active</span>
        </div>
      </div>

      {/* Intro Banner */}
      <div className="p-5 rounded-2xl" style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(124,58,237,0.08))', border: '1px solid rgba(0,212,255,0.15)' }}>
        <div className="flex items-start gap-4">
          <div className="text-4xl">🌐</div>
          <div>
            <h2 className="text-base font-bold text-white">Your Business Digital Twin</h2>
            <p className="text-sm text-slate-400 mt-1">We've created a real-time AI model of your business. Select any scenario below to simulate its impact on your revenue, costs, and cash flow. All simulations use your live business data for maximum accuracy.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scenario Selector */}
        <div>
          <h3 className="text-sm font-bold text-white mb-3">Select Scenario</h3>
          <div className="grid grid-cols-1 gap-3">
            {SCENARIOS.map((scenario) => (
              <motion.button
                key={scenario.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setActiveScenario(scenario); setResult(null); setParamValue(scenario.params[0].defaultVal); }}
                className="p-4 rounded-xl text-left transition-all"
                style={{
                  background: activeScenario?.id === scenario.id
                    ? 'rgba(0,212,255,0.08)'
                    : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${activeScenario?.id === scenario.id ? 'rgba(0,212,255,0.3)' : 'rgba(255,255,255,0.06)'}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{scenario.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">{scenario.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{scenario.description}</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-600" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Simulation Panel */}
        <div className="space-y-4">
          {activeScenario ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-5">
              <h3 className="text-sm font-bold text-white mb-1">Configure: {activeScenario.title}</h3>
              <p className="text-xs text-slate-500 mb-4">{activeScenario.description}</p>

              {activeScenario.params.map((param, i) => (
                <div key={i} className="mb-4">
                  <div className="flex justify-between mb-2">
                    <label className="text-xs text-slate-400 font-semibold">{param.label}</label>
                    <span className="text-sm font-black text-cyber-blue">{paramValue} {param.unit}</span>
                  </div>
                  <input
                    type="range"
                    min={param.min}
                    max={param.max}
                    value={paramValue}
                    onChange={(e) => setParamValue(Number(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#00d4ff' }}
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] text-slate-600">{param.min}{param.unit}</span>
                    <span className="text-[10px] text-slate-600">{param.max}{param.unit}</span>
                  </div>
                </div>
              ))}

              <div className="p-3 rounded-xl mb-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-xs text-slate-500">Simulation will use your live business data:</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['Revenue: ₹84.2M', 'Costs: ₹58.4M', 'Staff: 284', 'Margin: 28%'].map(d => (
                    <span key={d} className="text-[10px] px-2 py-1 rounded-lg text-cyber-blue" style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.15)' }}>{d}</span>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={runSimulation}
                disabled={running}
                className="w-full py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-70"
                style={{ background: running ? 'rgba(124,58,237,0.5)' : 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
              >
                {running ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    Running AI Simulation...
                  </>
                ) : (
                  <><Play size={16} /> Run Simulation</>
                )}
              </motion.button>
            </motion.div>
          ) : (
            <div className="glass-card p-8 flex flex-col items-center justify-center text-center h-64">
              <GitBranch size={40} className="text-slate-600 mb-3" />
              <p className="text-slate-500 text-sm">Select a scenario to begin simulation</p>
              <p className="text-slate-600 text-xs mt-1">Our AI will model the full business impact</p>
            </div>
          )}

          {/* Results */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="glass-card p-5"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full status-online" />
                  <h3 className="text-sm font-bold text-white">Simulation Results</h3>
                  <span className="text-[10px] text-slate-500 ml-auto">Confidence: {result.confidence}%</span>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="p-3 rounded-xl text-center" style={{ background: `${result.profitImpact < 0 ? '#ff3366' : '#00ff88'}10`, border: `1px solid ${result.profitImpact < 0 ? '#ff3366' : '#00ff88'}25` }}>
                    <p className="text-[10px] text-slate-500">Profit Impact</p>
                    <p className="text-lg font-black" style={{ color: result.profitImpact < 0 ? '#ff3366' : '#00ff88' }}>
                      {result.profitImpact > 0 ? '+' : ''}{result.profitImpact}%
                    </p>
                  </div>
                  <div className="p-3 rounded-xl text-center" style={{ background: `${riskColors[result.riskLevel]}10`, border: `1px solid ${riskColors[result.riskLevel]}25` }}>
                    <p className="text-[10px] text-slate-500">Risk Level</p>
                    <p className="text-lg font-black uppercase" style={{ color: riskColors[result.riskLevel] }}>
                      {result.riskLevel}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl text-center" style={{ background: `${result.revenueChange < 0 ? '#ff3366' : '#00ff88'}10`, border: `1px solid ${result.revenueChange < 0 ? '#ff3366' : '#00ff88'}25` }}>
                    <p className="text-[10px] text-slate-500">Revenue Δ</p>
                    <p className="text-lg font-black" style={{ color: result.revenueChange < 0 ? '#ff3366' : '#00ff88' }}>
                      {result.revenueChange > 0 ? '+' : ''}{result.revenueChange}%
                    </p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={120}>
                  <BarChart data={result.chartData} layout="vertical">
                    <XAxis type="number" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} domain={[0, 140]} />
                    <YAxis dataKey="label" type="category" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
                    <Tooltip contentStyle={{ background: 'rgba(5,8,20,0.95)', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 8 }} itemStyle={{ color: '#e2e8f0' }} />
                    <Bar dataKey="before" name="Before" fill="rgba(255,255,255,0.1)" radius={[0,4,4,0]} maxBarSize={12} />
                    <Bar dataKey="after" name="After" radius={[0,4,4,0]} maxBarSize={12}>
                      {result.chartData.map((d, i) => (
                        <Cell key={i} fill={d.after > d.before ? '#00ff88' : '#ff3366'}
                          style={{ filter: `drop-shadow(0 0 3px ${d.after > d.before ? '#00ff88' : '#ff3366'})` }} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-4">
                  <p className="text-xs font-bold text-white mb-2">🤖 AI Recommended Actions:</p>
                  <div className="space-y-2">
                    {result.actions.map((action, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle size={12} className="text-cyber-green mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-slate-400">{action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
