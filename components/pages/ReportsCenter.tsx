'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Mail, Presentation, BarChart2, Clock, CheckCircle, Zap, RefreshCw } from 'lucide-react';

type ReportType = 'executive' | 'investor' | 'board' | 'weekly' | 'financial' | 'risk';

interface Report {
  id: ReportType;
  title: string;
  description: string;
  icon: string;
  format: string[];
  color: string;
  lastGenerated: string;
  pages: number;
}

const REPORTS: Report[] = [
  {
    id: 'executive', title: 'Executive Summary', description: 'High-level KPIs, revenue snapshot, and strategic insights for C-suite leadership',
    icon: '👔', format: ['PDF', 'PPT'], color: '#00d4ff', lastGenerated: '2h ago', pages: 8,
  },
  {
    id: 'investor', title: 'Investor Report', description: 'Growth metrics, market positioning, and financial projections for stakeholders',
    icon: '📊', format: ['PDF'], color: '#a855f7', lastGenerated: '3d ago', pages: 24,
  },
  {
    id: 'board', title: 'Board Report', description: 'Comprehensive performance analysis, risk assessment, and strategic recommendations',
    icon: '🏛️', format: ['PDF', 'PPT', 'DOC'], color: '#ffd700', lastGenerated: '1w ago', pages: 42,
  },
  {
    id: 'weekly', title: 'Weekly Executive Email', description: 'Auto-generated weekly digest sent to leadership every Monday at 8 AM',
    icon: '📧', format: ['EMAIL'], color: '#00ff88', lastGenerated: '4d ago', pages: 3,
  },
  {
    id: 'financial', title: 'Financial Performance', description: 'Detailed P&L, cash flow, expense analysis, and forecasts with variance reports',
    icon: '💰', format: ['PDF', 'XLS'], color: '#ff6b00', lastGenerated: '12h ago', pages: 18,
  },
  {
    id: 'risk', title: 'Risk Assessment', description: 'AI-generated risk matrix, threat analysis, and mitigation recommendations',
    icon: '🛡️', format: ['PDF'], color: '#ff3366', lastGenerated: '6h ago', pages: 12,
  },
];

const PREVIEW_SECTIONS: Record<ReportType, string[]> = {
  executive: ['Revenue Overview — ₹84.2M (+18%)', 'Top Risk: Market Trend Shift', 'Customer NPS: 72 (↑4 pts)', 'AI Recommendation: Expand East Zone', 'Cash Runway: 14 Months'],
  investor: ['Market Opportunity: ₹2.4T TAM', 'ARR Growth: 34% YoY', 'Burn Multiple: 1.4x (Efficient)', 'Key Customers: 284 Enterprise', 'Next 12-Month Forecast: ₹102M'],
  board: ['Strategic Goals Progress: 78%', 'Risk Score: 34/100 (Low)', 'Headcount: 284 (+12 QoQ)', 'Product Roadmap Status', 'ESG Score: 82/100'],
  weekly: ['This week revenue vs target', 'Top 3 alerts requiring action', 'Supply chain status update', 'HR & team updates', 'Next week focus areas'],
  financial: ['Gross Margin: 68%', 'EBITDA: ₹4.2M', 'Top Expense: Salaries ₹4.2M', 'Invoice Outstanding: ₹2.3M', 'Budget Variance: -3.2%'],
  risk: ['Financial Risk: LOW (22%)', 'Cyber Risk: MEDIUM (18%)', 'Market Risk: MEDIUM (35%)', 'Supply Risk: LOW (25%)', 'Overall: 34/100 — Manageable'],
};

export default function ReportsCenter() {
  const [generating, setGenerating] = useState<ReportType | null>(null);
  const [generated, setGenerated] = useState<Set<ReportType>>(new Set());
  const [preview, setPreview] = useState<Report | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<Record<ReportType, string>>({
    executive: 'PDF', investor: 'PDF', board: 'PDF', weekly: 'EMAIL', financial: 'PDF', risk: 'PDF',
  });

  const generateReport = async (report: Report) => {
    setGenerating(report.id);
    await new Promise(r => setTimeout(r, 3000));
    setGenerating(null);
    setGenerated(prev => new Set([...prev, report.id]));
    setPreview(report);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">AI Reports Generator</h1>
          <p className="text-sm text-slate-500 mt-1">Auto-generated business intelligence · PDF · PPT · Email</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
          style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)' }}>
          <Zap size={14} className="text-cyber-green" />
          <span className="text-xs text-cyber-green font-semibold">AI Model Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Report Cards */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-white">Available Reports</h3>
          {REPORTS.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-4 card-hover cursor-pointer"
              onClick={() => setPreview(report)}
              style={{ borderColor: preview?.id === report.id ? `${report.color}40` : undefined }}
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${report.color}10`, border: `1px solid ${report.color}20` }}>
                  {report.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white">{report.title}</h4>
                    <span className="text-[10px] text-slate-500">{report.pages} pages</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{report.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1.5">
                      <div className="flex gap-1">
                        {report.format.map(f => (
                          <button key={f}
                            onClick={e => { e.stopPropagation(); setSelectedFormat(prev => ({ ...prev, [report.id]: f })); }}
                            className="text-[10px] px-2 py-0.5 rounded-md font-bold transition-all"
                            style={{
                              background: selectedFormat[report.id] === f ? `${report.color}20` : 'rgba(255,255,255,0.05)',
                              border: `1px solid ${selectedFormat[report.id] === f ? `${report.color}40` : 'rgba(255,255,255,0.08)'}`,
                              color: selectedFormat[report.id] === f ? report.color : '#64748b',
                            }}>
                            {f}
                          </button>
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-600">· Last: {report.lastGenerated}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={e => { e.stopPropagation(); generateReport(report); }}
                      disabled={generating === report.id}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white disabled:opacity-60"
                      style={{ background: generating === report.id ? `${report.color}40` : `linear-gradient(135deg, ${report.color}, ${report.color}99)` }}
                    >
                      {generating === report.id ? (
                        <><RefreshCw size={12} className="animate-spin" />Generating...</>
                      ) : generated.has(report.id) ? (
                        <><Download size={12} />Download</>
                      ) : (
                        <><Zap size={12} />Generate</>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Preview Panel */}
        <div>
          <h3 className="text-sm font-bold text-white mb-3">Preview</h3>
          <AnimatePresence mode="wait">
            {preview ? (
              <motion.div
                key={preview.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                className="glass-card overflow-hidden"
              >
                {/* Report Header */}
                <div className="p-5 border-b border-white/5"
                  style={{ background: `linear-gradient(135deg, ${preview.color}12, ${preview.color}04)` }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{preview.icon}</span>
                    <div>
                      <h2 className="text-base font-bold text-white">FutureShield AI</h2>
                      <p className="text-xs text-slate-400">{preview.title} · {new Date().toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: preview.color, boxShadow: `0 0 6px ${preview.color}` }} />
                    <span className="text-[11px]" style={{ color: preview.color }}>AI-Generated · Confidential</span>
                  </div>
                </div>

                {/* Report Content */}
                <div className="p-5">
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Report Sections</p>
                  <div className="space-y-2">
                    {PREVIEW_SECTIONS[preview.id].map((section, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-center gap-2 p-2.5 rounded-lg"
                        style={{ background: 'rgba(255,255,255,0.03)' }}
                      >
                        <div className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                          style={{ background: `${preview.color}15`, color: preview.color }}>
                          {i + 1}
                        </div>
                        <span className="text-xs text-slate-300">{section}</span>
                      </motion.div>
                    ))}
                  </div>

                  {generated.has(preview.id) && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-3 rounded-xl flex items-center gap-3"
                      style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)' }}>
                      <CheckCircle size={18} className="text-cyber-green flex-shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-cyber-green">Report Ready!</p>
                        <p className="text-[10px] text-slate-400">Generated in 3.2 seconds · {preview.pages} pages</p>
                      </div>
                      <button className="ml-auto px-3 py-1.5 rounded-xl text-xs font-bold text-cyber-green"
                        style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)' }}>
                        <Download size={12} className="inline mr-1" />Download
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="glass-card p-12 flex flex-col items-center justify-center text-center">
                <FileText size={36} className="text-slate-600 mb-3" />
                <p className="text-slate-500 text-sm">Select a report to preview</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mt-3">
            {[
              { label: 'Reports Generated', value: '142', icon: <FileText size={14} /> },
              { label: 'Avg. Gen Time', value: '3.1s', icon: <Clock size={14} /> },
              { label: 'Emails Sent', value: '28', icon: <Mail size={14} /> },
            ].map((s, i) => (
              <div key={i} className="glass-card p-3 text-center">
                <div className="flex justify-center text-slate-500 mb-1">{s.icon}</div>
                <p className="text-lg font-black text-white">{s.value}</p>
                <p className="text-[10px] text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
