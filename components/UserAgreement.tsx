'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollText, CheckCircle, PenLine, X, ChevronDown } from 'lucide-react';

const AGREEMENT_TEXT = `
FUTURESHIELD AI PLATFORM — USER AGREEMENT & TERMS OF SERVICE

Effective Date: May 10, 2026 | Version 2.0

═══════════════════════════════════════════════════

1. ACCEPTANCE OF TERMS

By accessing and using the FutureShield AI Business Resilience Platform ("Platform"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use this Platform.

2. DESCRIPTION OF SERVICE

FutureShield AI is an advanced business intelligence and resilience platform that provides:
• AI-powered predictive analytics and risk assessment
• Real-time financial, sales, and customer intelligence
• Cyber security monitoring and threat detection
• Competitor intelligence and market analysis
• Digital twin business simulation capabilities
• Automated workflow management

3. DATA PRIVACY & SECURITY

3.1 All business data processed through this Platform is encrypted using AES-256 encryption.
3.2 We do not sell, trade, or transfer your data to third parties without explicit consent.
3.3 AI models analyze anonymized patterns and do not retain personally identifiable information beyond session scope.
3.4 You retain full ownership of all business data uploaded to the Platform.

4. AI MODEL DISCLAIMER

4.1 AI-generated insights, predictions, and recommendations are provided for informational purposes only.
4.2 FutureShield AI does not guarantee accuracy of predictions or financial forecasts.
4.3 Business decisions should not be made solely based on AI recommendations without human review.
4.4 The Platform's AI models are continuously trained and improved; outputs may vary over time.

5. ACCEPTABLE USE POLICY

You agree NOT to:
• Use the Platform for any unlawful purpose or in violation of regulations
• Attempt to reverse-engineer, decompile, or hack the AI models
• Share your account credentials with unauthorized users
• Input false data to manipulate AI recommendations
• Use the Platform to harm competitors through illegal means

6. INTELLECTUAL PROPERTY

6.1 The FutureShield AI Platform, including all AI models, algorithms, and interfaces, is proprietary.
6.2 All AI-generated reports and insights are licensed to you for internal business use only.
6.3 Redistribution or resale of Platform outputs is prohibited without written consent.

7. LIMITATION OF LIABILITY

FutureShield AI shall not be liable for any indirect, incidental, or consequential damages arising from the use of this Platform, including but not limited to financial losses based on AI predictions.

8. SUBSCRIPTION & BILLING

8.1 Platform access is subject to your subscription tier (Starter / Professional / Enterprise).
8.2 All fees are non-refundable unless otherwise specified in your service agreement.
8.3 Subscription auto-renews unless cancelled 30 days before renewal date.

9. TERMINATION

We reserve the right to suspend or terminate access for violation of these terms, with or without prior notice, at our sole discretion.

10. GOVERNING LAW

These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Jammu & Kashmir, India.

11. CONTACT

For questions about these Terms, contact: legal@futureshield.ai

═══════════════════════════════════════════════════

By signing below, you acknowledge that you have read, understood, and agree to be bound by all terms and conditions of this Agreement.
`;

export default function UserAgreement({ onAccept }: { onAccept: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [checked, setChecked] = useState(false);
  const [signature, setSignature] = useState('');
  const [signed, setSigned] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop <= el.clientHeight + 40;
    if (atBottom) setScrolled(true);
  };

  const handleSign = () => {
    if (!signature.trim() || !checked || !scrolled) return;
    setSigned(true);
    setTimeout(onAccept, 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
      style={{ background: 'rgba(5,8,20,0.92)', backdropFilter: 'blur(8px)' }}
    >
      <motion.div
        initial={{ scale: 0.92, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid rgba(0,212,255,0.2)',
          maxHeight: '90vh',
        }}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b flex items-center gap-3" style={{ borderColor: 'var(--border-color)' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #00d4ff20, #7c3aed20)', border: '1px solid rgba(0,212,255,0.3)' }}>
            <ScrollText size={20} className="text-cyber-blue" style={{ color: 'var(--cyber-blue)' }} />
          </div>
          <div>
            <h2 className="text-base font-black text-white" style={{ color: 'var(--text-primary)' }}>User Agreement</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Please read and sign before proceeding · FutureShield AI v2.0</p>
          </div>
          <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-semibold"
            style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.25)', color: '#ffd700' }}>
            Required
          </div>
        </div>

        {/* Scrollable content */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-6 py-4 relative"
          style={{ maxHeight: '50vh' }}
        >
          <pre className="text-xs leading-relaxed whitespace-pre-wrap font-mono"
            style={{ color: 'var(--text-secondary)' }}>
            {AGREEMENT_TEXT}
          </pre>
          {!scrolled && (
            <div className="sticky bottom-0 left-0 right-0 flex justify-center pb-2 pt-6"
              style={{ background: 'linear-gradient(transparent, var(--bg-card))' }}>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
                style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)', color: 'var(--cyber-blue)' }}
              >
                <ChevronDown size={14} /> Scroll to bottom to enable signing
              </motion.div>
            </div>
          )}
        </div>

        {/* Sign section */}
        <div className="px-6 py-5 space-y-4" style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
          {/* Checkbox */}
          <label className="flex items-start gap-3 cursor-pointer">
            <div
              onClick={() => scrolled && setChecked(!checked)}
              className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 transition-all"
              style={{
                background: checked ? 'linear-gradient(135deg, #00d4ff, #7c3aed)' : 'transparent',
                border: `2px solid ${checked ? 'transparent' : 'rgba(0,212,255,0.3)'}`,
                opacity: scrolled ? 1 : 0.4,
                cursor: scrolled ? 'pointer' : 'not-allowed',
              }}
            >
              {checked && <CheckCircle size={12} className="text-white" />}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              I have read and agree to the <span style={{ color: 'var(--cyber-blue)' }}>Terms of Service</span>, <span style={{ color: 'var(--cyber-blue)' }}>Privacy Policy</span>, and <span style={{ color: 'var(--cyber-blue)' }}>AI Usage Guidelines</span> of FutureShield AI Platform.
            </p>
          </label>

          {/* Signature field */}
          <div className="space-y-2">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              <PenLine size={12} className="inline mr-1.5" />
              Digital Signature (Type your full name)
            </label>
            <input
              value={signature}
              onChange={e => setSignature(e.target.value)}
              disabled={!scrolled || !checked}
              placeholder="e.g. Amir Khan"
              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all"
              style={{
                background: 'var(--bg-card)',
                border: `1px solid ${signature.trim() ? 'rgba(0,212,255,0.4)' : 'var(--border-color)'}`,
                color: 'var(--text-primary)',
                fontFamily: 'Georgia, cursive',
                fontSize: 16,
                fontStyle: 'italic',
                opacity: scrolled && checked ? 1 : 0.5,
              }}
            />
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 pt-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSign}
              disabled={!scrolled || !checked || !signature.trim() || signed}
              className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{
                background: signed ? '#00ff88' : 'linear-gradient(135deg, #00d4ff, #7c3aed)',
                boxShadow: scrolled && checked && signature.trim() ? '0 4px 20px rgba(0,212,255,0.3)' : 'none',
              }}
            >
              {signed ? (
                <><CheckCircle size={16} />Agreement Signed! Entering Platform...</>
              ) : (
                <><PenLine size={16} />Sign & Accept Agreement</>
              )}
            </motion.button>
          </div>

          <p className="text-center text-[10px]" style={{ color: 'var(--text-muted)' }}>
            By signing, you create a legally binding digital agreement · Jammu & Kashmir, India
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
