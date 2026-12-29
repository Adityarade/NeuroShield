import React, { useState } from 'react';
import {
  Shield,
  Cpu,
  Network,
  Activity,
  ChevronDown,
  ChevronUp,
  Star,
  ArrowRight,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';

interface HeroLandingPageProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
}

const FAQS = [
  {
    q: 'How does NeuroShield™ differ from a standard IDS?',
    a: 'Traditional IDS tools only inspect network packets. NeuroShield correlates Engine A (network flow & Modbus/TCP anomaly detection) with Engine B (GraphShield host process & Win32 API graphs) into a single IT-OT attack chain.',
  },
  {
    q: 'What makes the AI explanations trustworthy?',
    a: 'Every SHAP, LIME, and GNNExplainer output is verified by our Perturbation Trust Validator, which masks top-ranked features and measures verdict flip rates to compute a quantitative Trust Score.',
  },
  {
    q: 'Which benchmark datasets are supported?',
    a: 'NeuroShield is evaluated against contemporary 2025–2026 benchmarks including DataSense CIC IIoT 2025, ICS-NAD (2025), SCADANet (2026), CIC-YNU-IoTMal 2026, and GraphShield (2026).',
  },
  {
    q: 'Is it safe to run alongside live OT/PLC networks?',
    a: 'Yes. All SOAR containment actions are analyst-gated and simulated in the prototype, ensuring zero unintended disruption to production PLCs.',
  },
];

const REVIEWS = [
  {
    name: 'Vikram Joshi',
    role: 'Lead SOC Analyst',
    quote:
      'Correlating network Modbus alerts with host process trees cut our triage time by more than half. The Trust Score tells us immediately when an explanation is solid.',
  },
  {
    name: 'Elena Rostova',
    role: 'Senior ICS/SCADA Engineer',
    quote:
      'Finally an AI security tool that speaks Purdue Model and shows exact DPI hex payloads before asking us to isolate a PLC port.',
  },
  {
    name: 'Dr. Aditya Rade',
    role: 'CISO & Security Architect',
    quote:
      'Having Engine A and Engine B unified with 2025–2026 IIoT benchmarks and an interactive AI Copilot makes executive and operator reporting effortless.',
  },
];

export const HeroLandingPage: React.FC<HeroLandingPageProps> = ({ onOpenAuth }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-white">NeuroShield™</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/60">
                Dual-Core XAI
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#how-to-use" className="hover:text-cyan-400 transition">How to Use</a>
            <a href="#reviews" className="hover:text-cyan-400 transition">Reviews</a>
            <a href="#faqs" className="hover:text-cyan-400 transition">FAQs</a>
          </nav>

          <div className="flex items-center space-x-2.5">
            <button
              onClick={() => onOpenAuth('login')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white rounded-lg border border-slate-700 hover:border-slate-500 transition"
            >
              Sign In
            </button>
            <button
              onClick={() => onOpenAuth('register')}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg shadow-lg shadow-cyan-500/20 transition"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 px-4 sm:px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-cyan-300 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Powered by DataSense CIC IIoT 2025, ICS-NAD 2025 &amp; SCADANet 2026</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5">
            Explainable Dual-Core AI Defense for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Smart Manufacturing &amp; IIoT
            </span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Unify network-level anomaly detection (Engine A) and host-level GraphShield behavior analysis (Engine B) with perturbation-validated XAI, Purdue Model mapping, and automated SOAR playbooks.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onOpenAuth('login')}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-sm shadow-xl shadow-cyan-500/20 transition"
            >
              <span>Launch SOC Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onOpenAuth('register')}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition"
            >
              <Lock className="w-4 h-4 text-cyan-400" />
              <span>Create Role-Based Account</span>
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-14 px-4 sm:px-6 border-t border-slate-900 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">About NeuroShield™</h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto">
              Built to eliminate single-engine blindness, false-positive fatigue, and black-box AI opacity across IT-OT environments.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
              <Network className="w-8 h-8 text-cyan-400 mb-3" />
              <h3 className="font-bold text-white mb-2">Engine A: Network &amp; Modbus</h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Spatial-temporal CNN-LSTM inspects flow statistics, port entropy, and industrial Modbus/TCP function codes in real time.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
              <Cpu className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="font-bold text-white mb-2">Engine B: GraphShield GNN</h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Graph Isomorphism Network analyzes host process trees and Win32 API sequences to catch living-off-the-land injections.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
              <Activity className="w-8 h-8 text-purple-400 mb-3" />
              <h3 className="font-bold text-white mb-2">XAI Trust Lab &amp; SOAR</h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Perturbation testing validates SHAP, LIME, and GNNExplainer outputs with a Trust Score before triggering SOAR playbooks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section id="how-to-use" className="py-14 px-4 sm:px-6 border-t border-slate-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">How to Use</h2>
            <p className="text-slate-400 text-sm mt-2">Four simple steps from onboarding to autonomous OT-IT defense.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: '01', title: 'Sign In / Role Setup', desc: 'Authenticate via Google or credentials, or register with your SOC/OT role.' },
              { step: '02', title: 'Stream Telemetry', desc: 'Monitor live host/network traffic or inject 2025–2026 attack traces.' },
              { step: '03', title: 'Verify with XAI', desc: 'Inspect Engine A + B correlation, Trust Score, and Purdue Layer impact.' },
              { step: '04', title: 'Contain with SOAR', desc: 'Ask the AI Copilot and execute analyst-approved containment playbooks.' },
            ].map((item) => (
              <div key={item.step} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-xs font-mono font-bold text-cyan-400">STEP {item.step}</span>
                <h3 className="font-bold text-white mt-1 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-14 px-4 sm:px-6 border-t border-slate-900 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Operator &amp; Engineer Reviews</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <div key={rev.name} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1 text-amber-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 italic mb-4">"{rev.quote}"</p>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span className="font-bold text-white">{rev.name}</span>
                  <span className="text-slate-500">• {rev.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-14 px-4 sm:px-6 border-t border-slate-900">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="rounded-xl bg-slate-900/70 border border-slate-800 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between text-sm font-semibold text-white hover:bg-slate-800/40 transition"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-400 border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        NeuroShield™ Dual-Core XAI Platform • Smart Manufacturing &amp; IIoT Cyber Defense
      </footer>
    </div>
  );
};
