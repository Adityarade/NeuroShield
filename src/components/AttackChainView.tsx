import React, { useState } from 'react';
import {
  Share2,
  Clock,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Layers,
  Cpu,
  CheckCircle2,
  Lock,
  ChevronRight,
  Sparkles,
  Info,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from 'recharts';
import { CorrelatedIncident, AttackChainStep } from '../types';

interface AttackChainViewProps {
  incident: CorrelatedIncident;
  selectedStepIndex: number;
  onSelectStep: (idx: number) => void;
  onOpenAiCopilot: () => void;
}

export const AttackChainView: React.FC<AttackChainViewProps> = ({
  incident,
  selectedStepIndex,
  onSelectStep,
  onOpenAiCopilot,
}) => {
  const currentStep: AttackChainStep = incident.steps[selectedStepIndex] || incident.steps[0];

  // Markov Transition Next-Stage Probabilities
  const transitionProbabilities = [
    { stage: 'OT Process Disruption', prob: 76, color: '#f43f5e' },
    { stage: 'Safety System Inhibit (SIS)', prob: 14, color: '#fb923c' },
    { stage: 'SCADA HMI Alarm Blindfold', prob: 7, color: '#eab308' },
    { stage: 'OT Firmware Overwrite', prob: 3, color: '#06b6d4' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Context Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Share2 className="w-4 h-4" />
              <span>Section 11: IT-OT Attack-Chain Correlation & Prediction Engine</span>
            </div>
            <h2 className="text-lg font-bold text-slate-100 mt-1">
              Cross-Domain Incident Fusion & Predictive Attack Horizon
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Why correlation matters: Low-severity network probes and localized gateway processes look innocuous when viewed in isolation. By correlating entity identities (IP, MAC, user) across sliding time windows and Purdue model boundaries, NeuroShield reconstructs the full kill-chain and forecasts subsequent OT physical actions.
            </p>
          </div>

          <button
            onClick={onOpenAiCopilot}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-blue-600/20 text-blue-300 border border-blue-500/40 hover:bg-blue-600/30 text-xs font-semibold shrink-0 transition"
          >
            <Sparkles className="w-4 h-4 text-blue-300" />
            <span>AI Narrative Synthesis</span>
          </button>
        </div>
      </div>

      {/* Purdue Model Boundary Crossing Visualizer */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <span>Purdue Model IT-to-OT Lateral Boundary Traversal</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 animate-pulse">
                Critical IT &rarr; OT Boundary Breached
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Visualizes how the attacker transitioned from enterprise IT email down to the physical reactor controller
            </p>
          </div>
        </div>

        {/* Purdue Zone Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Level 3: IT Corporate */}
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 relative">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
              <span>Level 3: IT Enterprise</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                10.10.4.0/24
              </span>
            </div>
            <div className="bg-slate-900 p-2.5 rounded border border-slate-800 text-xs mb-2">
              <div className="font-semibold text-slate-200">IT Finance Laptop (d.chen)</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Stage 1: Spearphishing Delivery</div>
              <div className="text-[10px] text-cyan-400 font-mono mt-1">Engine A: Port 443</div>
            </div>
            <div className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
              <CheckCircle2 className="w-3 h-3" /> Initial Vector
            </div>
          </div>

          {/* Level 2.5: DMZ Gateway */}
          <div className="bg-slate-950 p-4 rounded-lg border border-rose-900/50 bg-rose-950/10 relative">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
              <span>Level 2.5: DMZ Gateway</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                172.16.50.0/24
              </span>
            </div>
            <div className="bg-slate-900 p-2.5 rounded border border-slate-800 text-xs mb-2">
              <div className="font-semibold text-slate-200">Moxa IIoT Edge Gateway</div>
              <div className="text-[10px] text-rose-400 mt-0.5">Stage 2 & 3: Process Injection</div>
              <div className="text-[10px] text-indigo-400 font-mono mt-1">Engine B: PID 4092</div>
            </div>
            <div className="text-[10px] text-rose-400 flex items-center gap-1 font-mono">
              <AlertTriangle className="w-3 h-3" /> Pivot Point
            </div>
          </div>

          {/* Level 2: OT Supervisory */}
          <div className="bg-slate-950 p-4 rounded-lg border border-rose-900/50 bg-rose-950/10 relative">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
              <span>Level 2: OT Supervisory</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                192.168.20.0/24
              </span>
            </div>
            <div className="bg-slate-900 p-2.5 rounded border border-slate-800 text-xs mb-2">
              <div className="font-semibold text-slate-200">Dell Engineering WS 01</div>
              <div className="text-[10px] text-rose-400 mt-0.5">Stage 4 & 5: S7 / TIA Recon</div>
              <div className="text-[10px] text-cyan-400 font-mono mt-1">Engine A + B: Port 102/3389</div>
            </div>
            <div className="text-[10px] text-rose-400 flex items-center gap-1 font-mono">
              <AlertTriangle className="w-3 h-3" /> Lateral Target
            </div>
          </div>

          {/* Level 1/0: Industrial Fieldbus */}
          <div className="bg-slate-950 p-4 rounded-lg border border-dashed border-rose-600/70 bg-rose-950/20 relative">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
              <span>Level 1: Industrial Fieldbus</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                192.168.10.0/24
              </span>
            </div>
            <div className="bg-slate-900 p-2.5 rounded border border-slate-800 text-xs mb-2">
              <div className="font-semibold text-slate-200">Siemens S7-1500 PLC</div>
              <div className="text-[10px] text-rose-300 font-bold mt-0.5">Stage 6: PREDICTED DISRUPTION</div>
              <div className="text-[10px] text-rose-400 font-mono mt-1">Markov Probability: 76%</div>
            </div>
            <div className="text-[10px] text-rose-400 flex items-center gap-1 font-mono animate-pulse">
              <Clock className="w-3 h-3" /> Imminent Danger
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Attack Chain Steps + Step Inspector + Next-Stage Markov Predictor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Timeline Steps */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5">
          <h3 className="text-sm font-bold text-slate-100 mb-4 flex items-center justify-between">
            <span>Attack Stage Progression Timeline</span>
            <span className="text-xs text-slate-400 font-normal">
              Click any stage to view forensic details
            </span>
          </h3>

          <div className="space-y-3">
            {incident.steps.map((step, idx) => {
              const isSelected = selectedStepIndex === idx;
              return (
                <div
                  key={step.id}
                  onClick={() => onSelectStep(idx)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 border-cyan-500 shadow-md shadow-cyan-500/10'
                      : step.status === 'Predicted'
                      ? 'bg-rose-950/20 border-dashed border-rose-700/60 hover:bg-rose-950/30'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[11px] ${
                          isSelected
                            ? 'bg-cyan-500 text-slate-950'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {step.stageNumber}
                      </span>
                      <span className="font-bold text-slate-200 text-sm">{step.stageName}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-slate-400 text-[11px]">
                        {step.timestamp}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          step.status === 'Predicted'
                            ? 'bg-rose-900 text-rose-200 border border-rose-500 animate-pulse'
                            : step.severity === 'Critical'
                            ? 'bg-rose-950 text-rose-400 border border-rose-800'
                            : 'bg-amber-950 text-amber-400 border border-amber-800'
                        }`}
                      >
                        {step.status === 'Predicted' ? 'PREDICTED HORIZON' : step.severity}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs font-semibold text-cyan-300 mb-1">
                    MITRE ATT&CK: {step.mitreTechniqueName} ({step.mitreTechniqueId})
                  </div>

                  <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                    {step.summary}
                  </p>

                  <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-800/80">
                    <span className="text-slate-400 font-mono">
                      {step.sourceEntity} &rarr; {step.targetEntity}
                    </span>
                    <span className="text-cyan-400 font-mono font-semibold">
                      Source: {step.sourceEngine} ({(step.confidence * 100).toFixed(0)}% Conf)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Step Inspector & Markov Prediction Engine */}
        <div className="space-y-6">
          {/* Selected Stage Forensic Evidence */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5">
            <h3 className="text-sm font-bold text-slate-100 mb-3 flex items-center justify-between">
              <span>Stage {currentStep.stageNumber} Forensic Evidence</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                {currentStep.sourceEngine}
              </span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-950 p-3 rounded border border-slate-800">
                <span className="text-slate-400 font-semibold">Source & Target Entity:</span>
                <div className="text-slate-200 font-mono mt-0.5">{currentStep.sourceEntity}</div>
                <div className="text-slate-400 font-mono text-[11px]">&rarr; {currentStep.targetEntity}</div>
              </div>

              {currentStep.evidenceDetails.keyFeatures && (
                <div className="bg-slate-950 p-3 rounded border border-slate-800">
                  <span className="text-cyan-400 font-semibold">Engine A Network Features:</span>
                  <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-300 font-mono text-[11px]">
                    {currentStep.evidenceDetails.keyFeatures.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                  {currentStep.evidenceDetails.networkPorts && (
                    <div className="text-[10px] text-slate-400 mt-1">
                      Ports: {currentStep.evidenceDetails.networkPorts}
                    </div>
                  )}
                </div>
              )}

              {currentStep.evidenceDetails.apiCalls && (
                <div className="bg-slate-950 p-3 rounded border border-slate-800">
                  <span className="text-indigo-400 font-semibold">Engine B API Call Sequence:</span>
                  <div className="flex flex-wrap gap-1 mt-1.5 font-mono text-[11px]">
                    {currentStep.evidenceDetails.apiCalls.map((api, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                        {api}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Markov Next-Stage Probabilities Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-rose-400" />
                Markov Next-Stage Distribution
              </h3>
              <span className="text-[10px] font-mono text-rose-400 font-bold">
                Time: {incident.predictedNextStage.estimatedTimeHorizon}
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Calculates probability of attacker's next move based on current stage depth:
            </p>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={transitionProbabilities} layout="vertical" margin={{ left: 90, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#94a3b8" tick={{ fontSize: 10 }} domain={[0, 100]} />
                  <YAxis type="category" dataKey="stage" stroke="#94a3b8" tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                    formatter={(val: any) => [`${val}%`, 'Probability']}
                  />
                  <Bar dataKey="prob" radius={[0, 4, 4, 0]}>
                    {transitionProbabilities.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-3 p-3 bg-rose-950/30 rounded-lg border border-rose-900/60 text-xs text-rose-200">
              <div className="font-bold flex items-center gap-1 mb-1">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                Preventive Containment Advice:
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {incident.predictedNextStage.recommendedMitigation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
