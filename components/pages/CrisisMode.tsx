'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Zap, CheckCircle, Phone, Clock } from 'lucide-react';

interface CrisisType {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium';
  icon: string;
  description: string;
  color: string;
  detected: boolean;
}

const CRISIS_TYPES: CrisisType[] = [
  { id: 'cash', title: 'Cash Flow Crisis', severity: 'critical', icon: '💸', description: 'Cash reserves critically low — runway < 2 months', color: '#ff3366', detected: false },
  { id: 'cyber', title: 'Cyber Attack', severity: 'high', icon: '🛡️', description: 'Unauthorized system access detected', color: '#ff6b00', detected: false },
  { id: 'customer', title: 'Major Customer Loss', severity: 'high', icon: '👥', description: 'Enterprise client cancellation — ₹4.2M revenue at risk', color: '#a855f7', detected: false },
  { id: 'supply', title: 'Supply Collapse', severity: 'critical', icon: '📦', description: 'Primary supplier unable to deliver — 60-day shortage', color: '#ff3366', detected: false },
  { id: 'reputation', title: 'Reputation Crisis', severity: 'medium', icon: '📢', description: 'Negative viral press coverage spreading', color: '#ffd700', detected: false },
  { id: 'talent', title: 'Key Talent Exodus', severity: 'medium', icon: '🏃', description: 'CTO + 3 engineers resigned — tech roadmap at risk', color: '#ffd700', detected: false },
];

const ACTION_PLANS: Record<string, { immediate: string[]; shortTerm: string[]; contacts: string[] }> = {
  cash: {
    immediate: [
      'Freeze all non-critical expenditure immediately',
      'Contact your bank for emergency credit line extension',
      'Identify receivables > 30 days and push for immediate collection',
      'Pause all new hiring and capital expenditure',
    ],
    shortTerm: [
      'Negotiate payment terms with top 5 suppliers',
      'Consider invoice factoring for immediate liquidity',
      'Identify and sell non-core assets',
      'Prepare investor emergency briefing deck',
    ],
    contacts: ['CFO Direct Line', 'HDFC Business Banking', 'CA Firm Emergency'],
  },
  cyber: {
    immediate: [
      'Isolate affected systems from network IMMEDIATELY',
      'Activate incident response team',
      'Preserve all logs — do NOT delete anything',
      'Notify cyber insurance provider within 2 hours',
    ],
    shortTerm: [
      'Engage professional forensics firm within 24 hours',
      'Notify affected customers per GDPR/compliance',
      'Prepare public communication strategy',
      'Audit all access credentials and rotate passwords',
    ],
    contacts: ['IT Security Lead', 'Cyber Insurance Hotline', 'Legal Counsel'],
  },
  default: {
    immediate: [
      'Convene emergency leadership meeting within 2 hours',
      'Assess immediate financial impact and exposure',
      'Activate crisis communication protocol',
      'Assign crisis response owner and team',
    ],
    shortTerm: [
      'Develop 30-60-90 day recovery roadmap',
      'Communicate transparently with key stakeholders',
      'Identify quick wins to stabilize the situation',
      'Engage external experts if needed',
    ],
    contacts: ['CEO Direct', 'Board Chairperson', 'Legal Advisor'],
  },
};

export default function CrisisMode() {
  const [selectedCrisis, setSelectedCrisis] = useState<CrisisType | null>(null);
  const [activating, setActivating] = useState(false);
  const [activated, setActivated] = useState(false);
  const [actionPlan, setActionPlan] = useState<typeof ACTION_PLANS.default | null>(null);
  const [countdown, setCountdown] = useState(0); // used in activation loop

  const activateCrisis = async (crisis: CrisisType) => {
    setSelectedCrisis(crisis);
    setActivating(true);
    setActivated(false);
    for (let i = 3; i >= 0; i--) {
      setCountdown(i);
      await new Promise(r => setTimeout(r, 500));
    }
    setActivating(false);
    setActivated(true);
    setActionPlan(ACTION_PLANS[crisis.id] || ACTION_PLANS.default);
  };

  const reset = () => {
    setSelectedCrisis(null);
    setActivated(false);
    setActionPlan(null);
  };

  return (
    <div className="space-y-6">
      {/* Danger Header */}
      <div className="p-4 rounded-2xl flex items-center gap-4"
        style={{ background: 'rgba(255,51,102,0.08)', border: '1px solid rgba(255,51,102,0.3)' }}>
        <AlertTriangle size={28} className="text-cyber-red alert-pulse flex-shrink-0" />
        <div className="flex-1">
          <h1 className="text-2xl font-black text-cyber-red">🚨 Crisis Survival Mode</h1>
          <p className="text-sm text-slate-400 mt-0.5">Emergency business recovery toolkit · AI-powered instant action plans</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-xs text-slate-500">Business Health Score</p>
          <p className="text-3xl font-black text-cyber-green">87</p>
          <p className="text-[10px] text-slate-500">No Active Crisis</p>
        </div>
      </div>

      {!activated ? (
        <>
          <div>
            <h2 className="text-sm font-bold text-white mb-1">Activate Crisis Response</h2>
            <p className="text-xs text-slate-500 mb-4">Select a crisis type to instantly generate an AI-powered emergency action plan</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CRISIS_TYPES.map((crisis, i) => (
                <motion.div
                  key={crisis.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="glass-card p-5 cursor-pointer"
                  style={{ borderColor: `${crisis.color}20` }}
                  onClick={() => activateCrisis(crisis)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{crisis.icon}</span>
                    <span className="text-[10px] px-2 py-1 rounded-full font-bold uppercase"
                      style={{ background: `${crisis.color}15`, color: crisis.color, border: `1px solid ${crisis.color}30` }}>
                      {crisis.severity}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{crisis.title}</h3>
                  <p className="text-xs text-slate-400">{crisis.description}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <Zap size={12} style={{ color: crisis.color }} />
                    <span className="text-xs font-semibold" style={{ color: crisis.color }}>Activate Response Plan →</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Monitoring Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="glass-card p-5">
            <h3 className="text-sm font-bold text-white mb-4">Crisis Prevention Monitoring</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { metric: 'Cash Runway', value: '14 months', status: 'safe', color: '#00ff88' },
                { metric: 'Customer Churn Risk', value: '3.8%', status: 'safe', color: '#00ff88' },
                { metric: 'Cyber Threat Level', value: 'LOW', status: 'safe', color: '#00ff88' },
                { metric: 'Supply Chain Risk', value: 'MEDIUM', status: 'warning', color: '#ffd700' },
                { metric: 'Revenue Stability', value: 'STABLE', status: 'safe', color: '#00ff88' },
                { metric: 'Legal/Compliance', value: 'CLEAR', status: 'safe', color: '#00ff88' },
              ].map((m, i) => (
                <div key={i} className="p-3 rounded-xl" style={{ background: `${m.color}06`, border: `1px solid ${m.color}20` }}>
                  <p className="text-[10px] text-slate-500">{m.metric}</p>
                  <p className="text-sm font-black mt-1" style={{ color: m.color }}>{m.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      ) : (
        <AnimatePresence>
          {activating ? (
            <motion.div className="flex flex-col items-center justify-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="text-6xl mb-4 alert-pulse">{selectedCrisis?.icon}</div>
              <p className="text-xl font-black text-cyber-red">Activating Crisis Protocol...</p>
              <p className="text-slate-400 text-sm mt-2">AI analyzing situation and generating response plan</p>
              <div className="flex gap-2 mt-6">
                {[1,2,3].map(i => <div key={i} className="loader-dot w-3 h-3 rounded-full bg-cyber-red" style={{ animationDelay: `${i * -0.16}s` }} />)}
              </div>
            </motion.div>
          ) : actionPlan && selectedCrisis && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {/* Crisis Header */}
              <div className="p-5 rounded-2xl" style={{ background: `${selectedCrisis.color}10`, border: `2px solid ${selectedCrisis.color}40` }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{selectedCrisis.icon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-black text-white">{selectedCrisis.title}</h2>
                        <span className="text-xs px-2 py-1 rounded-full font-bold uppercase alert-pulse"
                          style={{ background: `${selectedCrisis.color}20`, color: selectedCrisis.color }}>
                          ACTIVE CRISIS
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 mt-0.5">{selectedCrisis.description}</p>
                    </div>
                  </div>
                  <button onClick={reset}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 border border-white/10 hover:bg-white/5 transition-all">
                    ✕ Deactivate
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Immediate Actions */}
                <div className="glass-card p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full status-critical" />
                    <h3 className="text-sm font-bold text-white">🚨 Immediate Actions (Next 2 Hours)</h3>
                  </div>
                  <div className="space-y-3">
                    {actionPlan.immediate.map((action, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }}
                        className="flex items-start gap-3 p-3 rounded-xl"
                        style={{ background: 'rgba(255,51,102,0.05)', border: '1px solid rgba(255,51,102,0.15)' }}>
                        <span className="text-sm font-black text-cyber-red flex-shrink-0">{i + 1}</span>
                        <p className="text-xs text-slate-300">{action}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Short-term Actions */}
                <div className="glass-card p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={14} className="text-yellow-400" />
                    <h3 className="text-sm font-bold text-white">📋 Short-Term Plan (30–90 Days)</h3>
                  </div>
                  <div className="space-y-3">
                    {actionPlan.shortTerm.map((action, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15 }}
                        className="flex items-start gap-3 p-3 rounded-xl"
                        style={{ background: 'rgba(255,215,0,0.05)', border: '1px solid rgba(255,215,0,0.15)' }}>
                        <CheckCircle size={14} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-300">{action}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Emergency Contacts */}
              <div className="glass-card p-5">
                <h3 className="text-sm font-bold text-white mb-4">📞 Emergency Contacts</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {actionPlan.contacts.map((contact, i) => (
                    <div key={i} className="p-3 rounded-xl flex items-center gap-3"
                      style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}>
                      <Phone size={16} className="text-cyber-blue flex-shrink-0" />
                      <span className="text-sm font-semibold text-white">{contact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
