import React, { useState } from 'react';
import {
  ShieldAlert,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Zap,
  Server,
  Terminal,
  Cpu,
  Layers,
  ChevronRight,
  Radio,
  FileCheck,
  Ban,
  Lock,
  ExternalLink,
  Sparkles,
  Network,
  Binary,
  Eye,
  X,
  Play,
  RotateCcw,
} from 'lucide-react';
import { CorrelatedIncident, TelemetryStreamPacket } from '../types';
import { cyberAudio } from '../utils/cyberAudio';

interface LiveOperationsViewProps {
  incident: CorrelatedIncident;
  telemetryStream: TelemetryStreamPacket[];
  onSelectStep: (stepIndex: number) => void;
  onExecuteContainment: (actionId: string) => void;
  onNavigateToXai: () => void;
  onNavigateToAttackChain: () => void;
  onOpenAiCopilot: () => void;
}

export const LiveOperationsView: React.FC<LiveOperationsViewProps> = ({
  incident,
  telemetryStream,
  onSelectStep,
  onExecuteContainment,
  onNavigateToXai,
  onNavigateToAttackChain,
  onOpenAiCopilot,
}) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'THREATS_ONLY'>('ALL');
  const [selectedPkt, setSelectedPkt] = useState<TelemetryStreamPacket | null>(null);

  // Autonomous SOAR Playbook State
  const [isExecutingSoar, setIsExecutingSoar] = useState(false);
  const [soarStep, setSoarStep] = useState<number>(0);
  const [soarCompleted, setSoarCompleted] = useState(false);

  const filteredStream = activeFilter === 'THREATS_ONLY'
    ? telemetryStream.filter((p) => p.isThreat)
    : telemetryStream;

  // Run Autonomous SOAR Playbook
  const handleDeploySoarPlaybook = () => {
    setIsExecutingSoar(true);
    setSoarStep(1);
    setSoarCompleted(false);

    setTimeout(() => {
      setSoarStep(2);
      onExecuteContainment('act-01');
    }, 900);

    setTimeout(() => {
      setSoarStep(3);
      onExecuteContainment('act-02');
    }, 1800);

    setTimeout(() => {
      setSoarStep(4);
      onExecuteContainment('act-03');
      setIsExecutingSoar(false);
      setSoarCompleted(true);
      cyberAudio.playContainmentSuccess();
    }, 2700);
  };

  // Helper to generate simulated hex dump for selected packet
  const generateHexDump = (pkt: TelemetryStreamPacket) => {
    if (pkt.protocol === 'Modbus/TCP') {
      return {
        hex: '00 01 00 00 00 06 01 05 00 2B FF 00 20 44 12 50',
        ascii: '......+..D.P',
        protocolDetails: 'Modbus/TCP Application Data Unit (ADU) - Transaction ID: 0x0001, Unit: 1, Function: 0x05 (Write Single Coil), Coil Addr: 0x002B, Value: 0xFF00 [FORCE ON]',
      };
    } else if (pkt.protocol === 'S7Comm') {
      return {
        hex: '03 00 00 1F 02 F0 80 32 01 00 00 00 01 00 0E 00',
        ascii: '.......2........',
        protocolDetails: 'Siemens S7-Communication Protocol - Job Header: Setup Comm (0x01), DB101 Register Write Request',
      };
    } else {
      return {
        hex: '45 00 00 3C 1A 2B 40 00 40 06 B2 1F C0 A8 0A 65',
        ascii: 'E..<.+@.@......e',
        protocolDetails: 'IPv4 Transmission Control Protocol - Header Len: 20 bytes, Flag: SYN, Window Size: 64240',
      };
    }
  };

  return (
    <div className="space-y-6">
      {/* Critical Threat Strobe Bar (Active when threats exist) */}
      {incident.overallSeverity === 'Critical' && (
        <div className="bg-gradient-to-r from-rose-950/80 via-rose-900/40 to-rose-950/80 border border-rose-600/60 rounded-2xl p-4 shadow-xl hud-border-rose flex flex-col md:flex-row md:items-center justify-between gap-3 animate-pulse">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-rose-600 text-white rounded-xl shadow-lg">
              <ShieldAlert className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-sm uppercase tracking-widest text-rose-300">
                  CRITICAL DEFCON 1 BREACH ALERT
                </span>
                <span className="text-[10px] bg-rose-900 px-2 py-0.5 rounded-full text-white font-mono whitespace-nowrap shrink-0">
                  Purdue Level 3 &rarr; Level 1 Boundary Crossed
                </span>
              </div>
              <p className="text-xs text-rose-200 mt-0.5">
                Multi-stage intrusion active: <strong>{incident.title}</strong>. High confidence flip-rate confirmed (91.4% XAI Trust).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleDeploySoarPlaybook}
              disabled={isExecutingSoar}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-rose-600/30 transition active:scale-95 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Zap className={`w-4 h-4 shrink-0 ${isExecutingSoar ? 'animate-spin' : ''}`} />
              <span>{isExecutingSoar ? 'Executing SOAR Playbook...' : 'Deploy Autonomous Containment'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Active Threat Severity */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg hud-border-cyan relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Correlated Risk Score
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase font-mono ${
                incident.overallSeverity === 'Critical'
                  ? 'bg-rose-950 text-rose-400 border border-rose-800'
                  : incident.overallSeverity === 'High'
                  ? 'bg-amber-950 text-amber-400 border border-amber-800'
                  : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
              }`}
            >
              {incident.overallSeverity}
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <div>
              <span className="text-3xl font-extrabold text-white font-mono">{incident.compositeRiskScore}</span>
              <span className="text-xs text-slate-400 ml-1">/ 100</span>
            </div>
            <div className="text-right">
              <span className="text-xs font-semibold text-rose-400 flex items-center gap-1 justify-end font-mono">
                <AlertTriangle className="w-3.5 h-3.5" />
                {incident.affectedAssets.filter((a) => a.status !== 'Normal').length} Targets
              </span>
            </div>
          </div>
          <div className="mt-2 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                incident.compositeRiskScore > 75
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                  : 'bg-gradient-to-r from-cyan-500 to-emerald-500'
              }`}
              style={{ width: `${incident.compositeRiskScore}%` }}
            ></div>
          </div>
        </div>

        {/* KPI 2: Dual-Core Inference Health */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Dual-Core AI Latency
            </span>
            <span className="flex items-center space-x-1 text-[11px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800/60 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Synchronized
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase">Engine A (CNN-LSTM)</div>
              <div className="font-bold text-cyan-300 text-sm mt-0.5">14ms Latency</div>
            </div>
            <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase">Engine B (GNN-GIN)</div>
              <div className="font-bold text-indigo-300 text-sm mt-0.5">28ms Latency</div>
            </div>
          </div>
        </div>

        {/* KPI 3: Perturbation Trust Score */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              XAI Perturbation Trust
            </span>
            <span className="text-xs font-bold text-emerald-400 font-mono">
              {(incident.trustValidationSummary.averageTrustScore * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <div>
              <div className="text-base font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Load-Bearing</span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                SHAP-LIME Agreement: {(incident.trustValidationSummary.shapLimeConcordance * 100).toFixed(0)}%
              </div>
            </div>
            <button
              onClick={onNavigateToXai}
              className="text-[11px] text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5 font-semibold transition"
            >
              Verify &rarr;
            </button>
          </div>
        </div>

        {/* KPI 4: Next-Stage Prediction Horizon */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Markov Attack Forecast
            </span>
            <span className="text-xs font-bold text-rose-400 font-mono">
              {(incident.predictedNextStage.probability * 100).toFixed(0)}% Probability
            </span>
          </div>
          <div className="mt-2">
            <div className="text-sm font-bold text-rose-300 truncate">
              {incident.predictedNextStage.stageName}
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5 font-mono">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>Target: Siemens S7-1500 (3-5 min)</span>
            </div>
          </div>
        </div>
      </div>

      {/* PURDUE ENTERPRISE REFERENCE ARCHITECTURE (ISA-95 / IEC 62443 CONDUIT VISUALIZER) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Network className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Purdue Model Architecture: IT-OT Conduits & Zone Traversal
            </h3>
          </div>
          <div className="flex items-center space-x-2 text-[11px] font-mono">
            <span className="flex items-center gap-1 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Normal Flow
            </span>
            <span className="flex items-center gap-1 text-rose-400 font-bold ml-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span> Active Attack Conduit
            </span>
          </div>
        </div>

        {/* 4-Tier Interactive Purdue Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
          {/* Level 4/3: IT Corporate & DMZ */}
          <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
              <span>Level 4/3: Enterprise DMZ</span>
              <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">L3 Boundary</span>
            </div>
            <div className="space-y-1.5">
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between">
                <span>Dell Eng WS (20.44)</span>
                <span className="text-[10px] text-cyan-400">Active</span>
              </div>
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between">
                <span>DMZ Switch (10.4.88)</span>
                <span className="text-[10px] text-emerald-400">Secure</span>
              </div>
            </div>
          </div>

          {/* Level 2.5: Industrial Edge Gateway (Breached) */}
          <div className="p-3.5 bg-rose-950/20 rounded-xl border border-rose-800/80 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between text-[10px] text-rose-300 font-bold uppercase">
              <span>Level 2.5: IIoT Gateway</span>
              <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 animate-pulse">
                COMPROMISED
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="p-2 bg-rose-950/40 rounded-lg border border-rose-700/60 flex items-center justify-between text-rose-200">
                <span>Moxa Gateway (50.12)</span>
                <span className="text-[10px] font-bold text-rose-400">PID: 4092 Hook</span>
              </div>
              <div className="text-[10px] text-rose-300/80 font-sans">
                Engine B: Living-off-the-Land memory thread injection motif detected.
              </div>
            </div>
          </div>

          {/* Level 2: Supervisory SCADA */}
          <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
              <span>Level 2: Supervisory HMI</span>
              <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">L2 Zone</span>
            </div>
            <div className="space-y-1.5">
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between">
                <span>SCADA WinCC HMI</span>
                <span className="text-[10px] text-amber-400 font-bold">Targeted Next</span>
              </div>
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between">
                <span>OT Historian Server</span>
                <span className="text-[10px] text-emerald-400">Synced</span>
              </div>
            </div>
          </div>

          {/* Level 1/0: Real-time Control (Siemens PLC) */}
          <div className="p-3.5 bg-amber-950/20 rounded-xl border border-amber-800/60 space-y-2">
            <div className="flex items-center justify-between text-[10px] text-amber-300 font-bold uppercase">
              <span>Level 1: Fieldbus Control</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                AT RISK
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="p-2 bg-amber-950/30 rounded-lg border border-amber-700/50 flex items-center justify-between text-amber-200">
                <span>Siemens S7-1500 PLC</span>
                <span className="text-[10px] font-bold text-amber-400">Port 502/102</span>
              </div>
              <div className="text-[10px] text-amber-300/80 font-sans">
                Forecasted Target: Modbus coil override (76% probability).
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AUTONOMOUS SOAR PLAYBOOK CONTAINER */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-emerald-400" />
              Automated SOAR Playbook Execution (IEC 62443 Certified)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Execute human-supervised autonomous containment to quarantine compromised conduits and prevent physical factory trips.
            </p>
          </div>

          <button
            onClick={handleDeploySoarPlaybook}
            disabled={isExecutingSoar}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition shadow-md shadow-emerald-600/20 active:scale-95 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Play className={`w-3.5 h-3.5 shrink-0 ${isExecutingSoar ? 'animate-spin' : ''}`} />
            <span>{isExecutingSoar ? 'Deploying Playbook...' : soarCompleted ? 'Re-Deploy SOAR Sequence' : 'Run Autonomous SOAR Playbook'}</span>
          </button>
        </div>

        {/* 4 Pipeline Stages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
          <div className={`p-3 rounded-xl border transition ${
            soarStep >= 1 ? 'bg-emerald-950/40 border-emerald-700/80 text-emerald-300' : 'bg-slate-950/80 border-slate-800 text-slate-400'
          }`}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[11px]">Phase 1: Conduit Isolation</span>
              {soarStep >= 1 && <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />}
            </div>
            <p className="text-[10px] text-slate-400 font-sans">
              Quarantines Moxa Gateway Port Eth1/0/24 from OT VLAN 20.
            </p>
          </div>

          <div className={`p-3 rounded-xl border transition ${
            soarStep >= 2 ? 'bg-emerald-950/40 border-emerald-700/80 text-emerald-300' : 'bg-slate-950/80 border-slate-800 text-slate-400'
          }`}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[11px]">Phase 2: Memory Kill</span>
              {soarStep >= 2 && <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />}
            </div>
            <p className="text-[10px] text-slate-400 font-sans">
              Terminates malicious PID 4092 memory injection hook.
            </p>
          </div>

          <div className={`p-3 rounded-xl border transition ${
            soarStep >= 3 ? 'bg-emerald-950/40 border-emerald-700/80 text-emerald-300' : 'bg-slate-950/80 border-slate-800 text-slate-400'
          }`}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[11px]">Phase 3: PLC Keylock</span>
              {soarStep >= 3 && <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />}
            </div>
            <p className="text-[10px] text-slate-400 font-sans">
              Enforces Siemens S7-1500 DB101 Read-Only lock against coil writes.
            </p>
          </div>

          <div className={`p-3 rounded-xl border transition ${
            soarStep >= 4 ? 'bg-emerald-950/40 border-emerald-700/80 text-emerald-300' : 'bg-slate-950/80 border-slate-800 text-slate-400'
          }`}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[11px]">Phase 4: Forensic Seal</span>
              {soarStep >= 4 && <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />}
            </div>
            <p className="text-[10px] text-slate-400 font-sans">
              Generates cryptographic SHA-256 evidence record for auditor sign-off.
            </p>
          </div>
        </div>
      </div>

      {/* Main Correlated Incident Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        {/* Incident Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                {incident.id}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                <Clock className="w-3.5 h-3.5" />
                Initiated {incident.startTime}
              </span>
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-rose-950 text-rose-300 border border-rose-800 animate-pulse">
                {incident.status}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-100 mt-2">
              {incident.title}
            </h2>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={onOpenAiCopilot}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-blue-600/20 text-blue-300 border border-blue-500/40 hover:bg-blue-600/30 text-xs font-semibold transition shadow-sm whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-300 shrink-0" />
              <span>Generate AI Briefing</span>
            </button>
            <button
              onClick={onNavigateToAttackChain}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 text-xs font-medium transition whitespace-nowrap shrink-0"
            >
              <span>Full Attack Chain</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>
          </div>
        </div>

        {/* Attack Steps Timeline */}
        <div className="p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
            <span>Reconstructed Multi-Stage Attack Chain (MITRE ATT&CK for ICS)</span>
            <span className="text-[11px] text-cyan-400 font-normal">
              Click any stage to inspect dual-engine XAI evidence
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {incident.steps.map((step, idx) => (
              <div
                key={step.id}
                onClick={() => onSelectStep(idx)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer relative group ${
                  step.status === 'Predicted'
                    ? 'bg-rose-950/20 border-dashed border-rose-600/60 hover:bg-rose-950/30'
                    : 'bg-slate-950/80 border-slate-800 hover:border-cyan-500/60 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-400 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-200 flex items-center justify-center text-[10px] font-bold">
                      {step.stageNumber}
                    </span>
                    {step.stageName}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold font-mono ${
                      step.status === 'Predicted'
                        ? 'bg-rose-900/60 text-rose-200 border border-rose-500/40 animate-pulse'
                        : step.severity === 'Critical'
                        ? 'bg-rose-950 text-rose-400'
                        : 'bg-amber-950 text-amber-400'
                    }`}
                  >
                    {step.status === 'Predicted' ? 'PREDICTED' : step.severity}
                  </span>
                </div>

                <div className="text-xs font-semibold text-slate-200 mb-1">
                  {step.mitreTechniqueName} ({step.mitreTechniqueId})
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-2 mb-2 font-sans">
                  {step.summary}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-800/80 font-mono">
                  <span className="text-cyan-400">{step.sourceEngine}</span>
                  <span>{(step.confidence * 100).toFixed(0)}% Conf</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LIVE INGESTION TELEMETRY & DEEP PACKET INSPECTION (DPI) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Live Network Telemetry & Deep Packet Inspection (DPI)
            </h3>
            <span className="text-[11px] text-slate-500 font-mono">
              ({filteredStream.length} packets buffered &bull; Click any row to decode Frame / Hex Dump)
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeFilter === 'ALL'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All Telemetry
            </button>
            <button
              onClick={() => setActiveFilter('THREATS_ONLY')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                activeFilter === 'THREATS_ONLY'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-rose-300" />
              Threats Only
            </button>
          </div>
        </div>

        {/* Stream Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Engine</th>
                <th className="py-2.5 px-3">Device / Host</th>
                <th className="py-2.5 px-3">Protocol / Payload</th>
                <th className="py-2.5 px-3">Flow Vector</th>
                <th className="py-2.5 px-3">Anomaly</th>
                <th className="py-2.5 px-3">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-slate-900/60">
              {filteredStream.map((pkt) => (
                <tr
                  key={pkt.id}
                  onClick={() => setSelectedPkt(pkt)}
                  className={`hover:bg-slate-800/80 cursor-pointer transition ${
                    pkt.isThreat ? 'bg-rose-950/20' : ''
                  }`}
                >
                  <td className="py-2 px-3 text-slate-400">{pkt.timestamp}</td>
                  <td className="py-2 px-3">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        pkt.targetEngine === 'A'
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                          : 'bg-indigo-950 text-indigo-300 border border-indigo-800'
                      }`}
                    >
                      Engine {pkt.targetEngine}
                    </span>
                  </td>
                  <td className="py-2 px-3 text-slate-200 font-sans font-medium">{pkt.deviceName}</td>
                  <td className="py-2 px-3 text-slate-300 truncate max-w-xs">
                    {pkt.apiCall || `${pkt.protocol} (Port ${pkt.destinationPort})`}
                  </td>
                  <td className="py-2 px-3 text-slate-400">
                    {pkt.sourceIp} &rarr; {pkt.destIp}
                  </td>
                  <td className="py-2 px-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-14 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            pkt.anomalyScore > 0.7
                              ? 'bg-rose-500'
                              : pkt.anomalyScore > 0.3
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                          style={{ width: `${pkt.anomalyScore * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {(pkt.anomalyScore * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-2 px-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPkt(pkt);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-cyan-900/60 text-slate-300 hover:text-cyan-300 border border-slate-700 text-[10px] flex items-center gap-1 transition"
                    >
                      <Binary className="w-3 h-3" />
                      <span>DPI</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* WIRESHARK-STYLE DEEP PACKET INSPECTION (DPI) & HEX DUMP MODAL */}
      {selectedPkt && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden hud-border-cyan">
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Binary className="w-5 h-5 text-cyan-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Deep Packet Inspection (DPI) & Hex Dump
                </h3>
              </div>
              <button
                onClick={() => setSelectedPkt(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[9px]">Timestamp</span>
                  <span className="text-slate-200">{selectedPkt.timestamp}</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[9px]">Protocol</span>
                  <span className="text-cyan-300 font-bold">{selectedPkt.protocol}</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[9px]">Destination Port</span>
                  <span className="text-slate-200">{selectedPkt.destinationPort}</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[9px]">Payload Size</span>
                  <span className="text-slate-200">{selectedPkt.packetLength} bytes</span>
                </div>
              </div>

              {/* Protocol Header Breakdown */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">
                  Dissected Application Layer Payload:
                </span>
                <p className="text-[11px] text-slate-300">
                  {generateHexDump(selectedPkt).protocolDetails}
                </p>
              </div>

              {/* Hex Dump & ASCII */}
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
                  Raw Frame Hex Dump & ASCII Representation:
                </span>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-emerald-400 flex justify-between overflow-x-auto">
                  <span>{generateHexDump(selectedPkt).hex}</span>
                  <span className="text-slate-400 pl-4 border-l border-slate-800">
                    | {generateHexDump(selectedPkt).ascii} |
                  </span>
                </div>
              </div>

              {/* Neural Attribution */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-[11px]">
                <div>
                  <span className="text-slate-500 block text-[9px]">Engine Evaluation</span>
                  <span className="text-white font-bold">
                    Target: Engine {selectedPkt.targetEngine} ({selectedPkt.targetEngine === 'A' ? 'CNN-LSTM' : 'GraphShield GNN'})
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-slate-500 block text-[9px]">Anomaly Confidence</span>
                  <span className={`font-bold ${selectedPkt.isThreat ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {(selectedPkt.anomalyScore * 100).toFixed(1)}% &bull; {selectedPkt.isThreat ? 'THREAT FLAGGED' : 'BENIGN'}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-950 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedPkt(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
