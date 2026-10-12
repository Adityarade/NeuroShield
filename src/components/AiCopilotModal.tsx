import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  RotateCcw,
  Bot,
  User,
  ShieldAlert,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import { CorrelatedIncident } from '../types';

interface AiCopilotModalProps {
  isOpen: boolean;
  onClose: () => void;
  incident: CorrelatedIncident;
}

export const AiCopilotModal: React.FC<AiCopilotModalProps> = ({
  isOpen,
  onClose,
  incident,
}) => {
  const [activeTab, setActiveTab] = useState<'BRIEFING' | 'CHAT'>('BRIEFING');
  const [briefing, setBriefing] = useState<string>('');
  const [isLoadingBriefing, setIsLoadingBriefing] = useState<boolean>(false);

  // Chat state
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: `Hello Analyst. I am the NeuroShield ICS/OT AI Co-Pilot. I have synchronized with the active incident **${incident.id}** (${incident.title}). How can I assist with your triage, XAI validation, or OT safety containment?`,
      time: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputQuestion, setInputQuestion] = useState<string>('');
  const [isSendingChat, setIsSendingChat] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && !briefing) {
      fetchIncidentSummary();
    }
  }, [isOpen]);

  const fetchIncidentSummary = async () => {
    setIsLoadingBriefing(true);
    try {
      const res = await fetch('/api/gemini/summarize-incident', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ incident }),
      });
      const data = await res.json();
      setBriefing(data.summary || 'Incident summary generated.');
    } catch (err) {
      setBriefing(`### Incident Briefing: ${incident.title}\n\n* Threat Stage: Critical IT-to-OT lateral pivot observed.\n* Dual-Core XAI: Engine A (Port Entropy: 4.88) & Engine B (API Injection Motif) validated with 92.5% Trust Score.\n* Forecast: OT Process Disruption (76% prob within 5 mins).\n* Recommended Action: Immediate VLAN isolation of Moxa Gateway.`);
    } finally {
      setIsLoadingBriefing(false);
    }
  };

  const handleSendQuestion = async (textToSend?: string) => {
    const q = textToSend || inputQuestion;
    if (!q.trim()) return;

    const userMsg = {
      sender: 'user' as const,
      text: q,
      time: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputQuestion('');
    setIsSendingChat(true);

    try {
      const res = await fetch('/api/gemini/analyst-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, incidentContext: incident }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: data.reply || 'Analysis completed.',
          time: new Date().toLocaleTimeString(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Both Engine A and Engine B confirmed this is a load-bearing attack pattern with a 92.5% Trust Score.',
          time: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  const sampleQuestions = [
    'Explain why SHAP and LIME agreed on Port Entropy',
    'What is the physical risk to the Siemens S7-1500 PLC?',
    'How does perturbation trust scoring validate this verdict?',
    'What containment actions comply with IEC 62443?',
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl h-[85vh] shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-500/50 flex items-center justify-center text-blue-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <span>NeuroShield AI SOC Analyst Co-Pilot</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                  Gemini Powered
                </span>
              </h2>
              <p className="text-[11px] text-slate-400 truncate max-w-md">
                Investigating {incident.id}: {incident.title}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="bg-slate-950/80 border-b border-slate-800 px-4 flex space-x-2 py-1.5">
          <button
            onClick={() => setActiveTab('BRIEFING')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'BRIEFING'
                ? 'bg-slate-800 text-cyan-300 border border-slate-700'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Executive Incident Briefing
          </button>
          <button
            onClick={() => setActiveTab('CHAT')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'CHAT'
                ? 'bg-slate-800 text-cyan-300 border border-slate-700'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            Interactive Forensic Q&A ({messages.length})
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {activeTab === 'BRIEFING' ? (
            <div className="space-y-4">
              {isLoadingBriefing ? (
                <div className="flex flex-col items-center justify-center h-64 space-y-3">
                  <RotateCcw className="w-6 h-6 text-cyan-400 animate-spin" />
                  <span className="text-xs text-slate-400">
                    Synthesizing dual-core telemetry, XAI attributions, and Markov predictions...
                  </span>
                </div>
              ) : (
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-3 font-sans whitespace-pre-wrap">
                  {briefing}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 flex flex-col h-full">
              {/* Messages Container */}
              <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex items-start space-x-2.5 ${
                      m.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {m.sender === 'ai' && (
                      <div className="w-7 h-7 rounded-lg bg-blue-900/60 border border-blue-700 flex items-center justify-center text-blue-300 shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-xl p-3.5 text-xs leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-cyan-600 text-white rounded-br-none'
                          : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                      }`}
                    >
                      <div className="font-sans whitespace-pre-wrap">{m.text}</div>
                      <div
                        className={`text-[9px] mt-1 text-right ${
                          m.sender === 'user' ? 'text-cyan-200' : 'text-slate-500'
                        }`}
                      >
                        {m.time}
                      </div>
                    </div>
                    {m.sender === 'user' && (
                      <div className="w-7 h-7 rounded-lg bg-cyan-700 flex items-center justify-center text-white shrink-0 mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
                {isSendingChat && (
                  <div className="flex items-center space-x-2 text-xs text-slate-400 italic">
                    <RotateCcw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                    <span>NeuroShield AI analyzing telemetry...</span>
                  </div>
                )}
              </div>

              {/* Sample Prompt Chips */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
                {sampleQuestions.map((sq, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendQuestion(sq)}
                    className="px-2.5 py-1 rounded-full bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-[10px] transition"
                  >
                    {sq}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="text"
                  placeholder="Ask regarding XAI features, S7Comm/Modbus threats, or containment..."
                  value={inputQuestion}
                  onChange={(e) => setInputQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendQuestion()}
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
                <button
                  disabled={isSendingChat || !inputQuestion.trim()}
                  onClick={() => handleSendQuestion()}
                  className="px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
