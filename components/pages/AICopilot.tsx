'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, FileText, Mic, Paperclip, RotateCcw, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  thinking?: boolean;
}

const QUICK_COMMANDS = [
  { icon: '📉', text: 'Why did sales drop last month?', color: '#ff3366' },
  { icon: '🔮', text: 'Predict next quarter revenue', color: '#00d4ff' },
  { icon: '🛡️', text: 'Analyze current cyber threats', color: '#a855f7' },
  { icon: '💡', text: 'Create a recovery strategy', color: '#00ff88' },
  { icon: '📊', text: 'SWOT analysis for my business', color: '#ffd700' },
  { icon: '🏷️', text: 'Suggest optimal pricing strategy', color: '#ff6b00' },
];

const AI_RESPONSES: Record<string, string> = {
  'Why did sales drop last month?': `📊 **Sales Drop Analysis — October 2024**

Based on your data, I've identified 3 key factors:

**1. North Zone Underperformance (-22%)**
Your North zone dropped significantly due to a competitor campaign offering 20% discounts. Our competitive intelligence shows XYZ Corp launched this on Oct 3rd.

**2. Seasonal Demand Shift**
October historically shows -8% dip in your product category. This is expected and recoverable.

**3. Supply Chain Delay**
Supplier Alpha's 5-day delay caused stockouts in 3 top SKUs (SKU-204, SKU-89, SKU-156), resulting in ₹1.2M lost sales.

**🎯 Recommended Actions:**
- Launch targeted North zone campaign with 15% discount for 2 weeks
- Activate backup supplier for critical SKUs
- Increase inventory buffer by 20% for Nov-Dec season

**Forecast:** With these actions, expect +18% recovery in November. Confidence: **87%**`,

  'Predict next quarter revenue': `🔮 **Q1 2025 Revenue Forecast**

**AI Prediction: ₹28.4M – ₹31.2M**
Confidence Level: **91%** (High)

**Growth Drivers:**
- Enterprise segment showing +34% YoY growth
- New product launch (Product X) expected +₹4.2M contribution
- Festive season recovery in retail channels

**Risk Factors:**
- Global inflation may reduce consumer spending by 3-5%
- Raw material cost increase projected at 8%
- Regulatory change in Sector 2 may delay 2 contracts

**Month-by-Month Breakdown:**
| Month | Low | Base | High |
|-------|-----|------|------|
| Jan   | ₹8.2M | ₹9.1M | ₹9.8M |
| Feb   | ₹9.0M | ₹9.8M | ₹10.4M |
| Mar   | ₹9.8M | ₹11.2M | ₹12.1M |

**🤖 AI Recommendation:** Secure ₹5M credit line now at current rates to fund Q1 expansion. ROI probability: **94%**`,

  default: `🤖 **FutureShield AI Analysis**

I've analyzed your query using our advanced AI models including predictive analytics, market intelligence, and business pattern recognition.

**Key Insights:**
Based on your business data and current market conditions, here are my findings:

1. **Immediate Priority:** Your current trajectory shows positive momentum with 3 areas requiring attention
2. **Market Context:** Industry benchmarks suggest you're performing 12% above sector average
3. **Risk Assessment:** Current overall risk score: **34/100** (Low) — Monitor supply chain closely

**Strategic Recommendations:**
- Strengthen customer retention programs (churn risk detected in SME segment)
- Optimize pricing for seasonal demand (window: next 6 weeks)
- Consider expanding East zone — 23% untapped market potential identified

**Data Confidence:** 89% | **Model:** FutureShield Pro v2.0 | **Last Updated:** Real-time

Would you like me to dive deeper into any specific area? I can generate detailed reports, financial models, or action plans.`,
};

export default function AICopilot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: `👋 **Welcome to FutureShield AI Copilot!**

I'm your intelligent business advisor with access to all your business data, market intelligence, and predictive models.

**I can help you with:**
- 📊 Business analytics & KPI insights
- 🔮 Revenue forecasting & predictions
- 🛡️ Risk analysis & mitigation strategies
- 📝 Contract review & negotiation tips
- 🌍 Competitive intelligence reports
- 💡 Strategy recommendations

Try one of the quick commands below, or ask me anything about your business!`,
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState('English');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isTyping) return;

    setInput('');
    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1000));

    const response = AI_RESPONSES[messageText] || AI_RESPONSES.default;
    const aiMsg: Message = {
      id: Date.now() + 1,
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-bold text-white mt-2 mb-1">{line.replace(/\*\*/g, '')}</p>;
      }
      if (line.startsWith('- ') || line.startsWith('• ')) {
        return <li key={i} className="ml-4 text-slate-300 text-sm">{line.substring(2).replace(/\*\*/g, '')}</li>;
      }
      if (line.match(/^\d+\./)) {
        return <p key={i} className="text-slate-300 text-sm mt-1">{line}</p>;
      }
      if (line.startsWith('|')) {
        return <p key={i} className="font-mono text-xs text-slate-400 my-0.5">{line}</p>;
      }
      if (line === '') return <br key={i} />;
      return <p key={i} className="text-slate-300 text-sm">{line.replace(/\*\*/g, '').replace(/\*/g, '')}</p>;
    });
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">AI Business Copilot</h1>
          <p className="text-sm text-slate-500 mt-1">Powered by FutureShield AI · GPT-4 + Business Intelligence</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl text-slate-300 focus:outline-none cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            {['English', 'Hindi', 'Tamil', 'Telugu'].map(l => (
              <option key={l} value={l} className="bg-dark-800">{l}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col flex-1 glass-card overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
                  <Bot size={15} className="text-white" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user'
                    ? 'rounded-tr-sm text-sm font-medium text-white'
                    : 'rounded-tl-sm'
                }`}
                style={{
                  background: msg.role === 'user'
                    ? 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(124,58,237,0.2))'
                    : 'rgba(255,255,255,0.04)',
                  border: msg.role === 'user'
                    ? '1px solid rgba(0,212,255,0.3)'
                    : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {msg.role === 'user' ? (
                  <p className="text-sm text-white">{msg.content}</p>
                ) : (
                  <div className="space-y-1">
                    {renderContent(msg.content)}
                    <div className="flex items-center gap-2 mt-3 pt-2 border-t border-white/5">
                      <button className="p-1 rounded hover:bg-white/10 transition-all text-slate-500 hover:text-cyber-green">
                        <ThumbsUp size={12} />
                      </button>
                      <button className="p-1 rounded hover:bg-white/10 transition-all text-slate-500 hover:text-cyber-red">
                        <ThumbsDown size={12} />
                      </button>
                      <button className="p-1 rounded hover:bg-white/10 transition-all text-slate-500 hover:text-cyber-blue">
                        <Copy size={12} />
                      </button>
                      <span className="text-[10px] text-slate-600 ml-auto">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                )}
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #00d4ff)' }}>
                  AK
                </div>
              )}
            </motion.div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
                <Bot size={15} className="text-white" />
              </div>
              <div className="px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-2"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex gap-1">
                  {[0,1,2].map(i => (
                    <div key={i} className="loader-dot w-2 h-2 rounded-full bg-cyber-blue" style={{ animationDelay: `${i * -0.16}s` }} />
                  ))}
                </div>
                <span className="text-xs text-slate-500">AI is analyzing your business data...</span>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick commands */}
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd.text}
                onClick={() => sendMessage(cmd.text)}
                disabled={isTyping}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all hover:scale-105 disabled:opacity-50"
                style={{
                  background: `${cmd.color}10`,
                  border: `1px solid ${cmd.color}25`,
                  color: cmd.color,
                }}
              >
                {cmd.icon} {cmd.text}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-end gap-2">
            <button className="p-2.5 rounded-xl text-slate-500 hover:text-cyber-blue hover:bg-cyan-500/5 transition-all">
              <Paperclip size={18} />
            </button>
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask anything about your business... (Press Enter to send)"
                rows={1}
                className="w-full px-4 py-3 pr-12 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none resize-none"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(0,212,255,0.15)',
                  minHeight: '48px',
                  maxHeight: '120px',
                }}
              />
            </div>
            <button className="p-2.5 rounded-xl text-slate-500 hover:text-purple-400 hover:bg-purple-500/5 transition-all">
              <Mic size={18} />
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => sendMessage()}
              disabled={!input.trim() || isTyping}
              className="p-2.5 rounded-xl transition-all disabled:opacity-40"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}
            >
              <Send size={18} className="text-white" />
            </motion.button>
          </div>
          <p className="text-[10px] text-slate-600 mt-2 text-center">
            FutureShield AI · Business Intelligence · Shift+Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}
