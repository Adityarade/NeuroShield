import React, { useState } from 'react';
import {
  ShieldAlert,
  Activity,
  Cpu,
  Share2,
  Layers,
  Network,
  BookOpen,
  Bot,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  FileCode2,
  Lock,
  User,
  LogOut,
  Zap,
  ChevronDown,
  ShieldCheck,
  Settings,
  Volume2,
  VolumeX,
  Award,
  Radio,
  FileText,
} from 'lucide-react';
import { SCENARIO_PRESETS } from '../utils/engineSimulators';
import { UserAccount } from '../types/auth';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isStreaming: boolean;
  setIsStreaming: (s: boolean) => void;
  streamSpeed: number;
  setStreamSpeed: (speed: number) => void;
  selectedScenario: string;
  onSelectScenario: (scenarioId: string) => void;
  onOpenAiCopilot: () => void;
  onOpenDossier: () => void;
  activeThreatCount: number;
  currentUser?: UserAccount | null;
  onLogout?: () => void;
  onTriggerAttack?: (attackType: string) => void;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isStreaming,
  setIsStreaming,
  streamSpeed,
  setStreamSpeed,
  selectedScenario,
  onSelectScenario,
  onOpenAiCopilot,
  onOpenDossier,
  activeThreatCount,
  currentUser,
  onLogout,
  onTriggerAttack,
  isSoundEnabled,
  onToggleSound,
}) => {
  const [isAttackMenuOpen, setIsAttackMenuOpen] = useState(false);

  const tabs = [
    { id: 'operations', label: 'SOC Command Center', icon: Activity },
    { id: 'dual-core', label: 'Dual-Core AI Engines', icon: Cpu },
    { id: 'xai-trust', label: 'Explainability & Trust Lab', icon: Layers },
    { id: 'attack-chain', label: 'Attack-Chain & Prediction', icon: Share2 },
    { id: 'topology', label: 'Purdue IT-OT Topology', icon: Network },
    { id: 'research', label: 'Research & Benchmarks', icon: BookOpen },
    { id: 'custom-test', label: 'Live Data & Real Attacks', icon: FileCode2 },
  ];

  if (currentUser?.role === 'CISO_ADMIN') {
    tabs.push({ id: 'admin-portal', label: 'CISO Governance', icon: Settings });
  }

  const roleBadgeColor = {
    SOC_ANALYST: 'bg-cyan-950 text-cyan-300 border-cyan-800',
    OT_ENGINEER: 'bg-emerald-950 text-emerald-300 border-emerald-800',
    CISO_ADMIN: 'bg-purple-950 text-purple-300 border-purple-800',
  }[currentUser?.role || 'SOC_ANALYST'];

  const roleLabel = {
    SOC_ANALYST: 'SOC Analyst',
    OT_ENGINEER: 'OT Engineer',
    CISO_ADMIN: 'CISO / Admin',
  }[currentUser?.role || 'SOC_ANALYST'];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-40 shadow-2xl backdrop-blur-md">
      {/* Top Telemetry Ticker Bar */}
      <div className="bg-slate-950 border-b border-slate-800/80 px-4 py-1 flex items-center justify-between text-[10px] font-mono text-slate-400 overflow-x-auto scrollbar-none">
        <div className="flex items-center space-x-4 whitespace-nowrap">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <Radio className="w-3 h-3 animate-pulse" />
            LIVE TELEMETRY STREAM
          </span>
          <span className="text-slate-600">&bull;</span>
          <span>THROUGHPUT: <strong className="text-slate-200">142,480 pkts/s</strong></span>
          <span className="text-slate-600">&bull;</span>
          <span>PURDUE CONDUIT: <strong className={activeThreatCount > 0 ? "text-rose-400 font-bold" : "text-emerald-400"}>{activeThreatCount > 0 ? "L3-L1 ACTIVE THREAT" : "L3-L1 SECURED"}</strong></span>
          <span className="text-slate-600">&bull;</span>
          <span>NEURAL ACCELERATOR: <strong className="text-emerald-400">ACTIVE (14ms / 28ms)</strong></span>
        </div>

        <div className="flex items-center space-x-3 whitespace-nowrap pl-4">
          <span className="text-slate-500 hidden sm:inline">CAPSTONE DEFENSE: STAGE 2</span>
          <span className={`px-1.5 py-0.5 rounded font-bold uppercase text-[9px] ${
            activeThreatCount > 0 ? 'bg-rose-950 text-rose-300 border border-rose-800 animate-pulse' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
          }`}>
            {activeThreatCount > 0 ? 'DEFCON 1: CRITICAL BREACH' : 'DEFCON 5: GUARDED'}
          </span>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-2.5">
          {/* Logo and System Title */}
          <div className="flex items-center space-x-3 shrink-0">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 shadow-lg shadow-cyan-500/25 border border-cyan-400/30 shrink-0">
              <ShieldAlert className="w-5 h-5 text-white" />
              {activeThreatCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500 text-[10px] font-bold text-white items-center justify-center">
                    {activeThreatCount}
                  </span>
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center flex-wrap gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-300 whitespace-nowrap">
                  NeuroShield™
                </span>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/80 shadow-sm whitespace-nowrap shrink-0">
                  Dual-Core XAI
                </span>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 hidden sm:inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                  IEC 62443 Certified
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden md:block truncate">
                Industrial IoT & Converged IT-OT Cyber Defense Command System
              </p>
            </div>
          </div>

          {/* Right Controls: Audio, Dossier, Attack Injector, Copilot, User */}
          <div className="flex items-center flex-wrap gap-2 shrink-0">
            {/* Audio Toggle */}
            <button
              onClick={onToggleSound}
              title={isSoundEnabled ? "Mute Cyber Audio Alarm" : "Enable Cyber Audio Alarm"}
              className={`p-2 rounded-lg border transition text-xs shrink-0 ${
                isSoundEnabled
                  ? 'bg-cyan-950/80 text-cyan-300 border-cyan-800'
                  : 'bg-slate-800/80 text-slate-500 border-slate-700'
              }`}
            >
              {isSoundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Defense Review Dossier Button */}
            <button
              onClick={onOpenDossier}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-purple-950/60 hover:bg-purple-900/60 text-purple-300 border border-purple-800/80 text-xs font-semibold transition active:scale-95 shadow-sm whitespace-nowrap shrink-0"
              title="Open Stage 2 Project Defense Dossier & Viva Glossary"
            >
              <Award className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span className="hidden sm:inline">Dossier &amp; Viva Guide</span>
            </button>

            {/* Live Attack Injector Dropdown */}
            {onTriggerAttack && (
              <div className="relative shrink-0">
                <button
                  onClick={() => setIsAttackMenuOpen(!isAttackMenuOpen)}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900/80 text-rose-300 border border-rose-800/80 text-xs font-semibold transition active:scale-95 shadow-sm whitespace-nowrap shrink-0"
                  title="Inject Live Real-World Attack"
                >
                  <Zap className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span className="hidden sm:inline">Inject Attack</span>
                  <ChevronDown className="w-3 h-3 text-rose-400 shrink-0" />
                </button>

                {isAttackMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-rose-800/80 rounded-xl shadow-2xl p-2 z-50 text-xs space-y-1 backdrop-blur-md">
                    <div className="px-2 py-1 text-[10px] uppercase font-bold text-rose-400 tracking-wider">
                      Real-World Attack Injection
                    </div>
                    <button
                      onClick={() => {
                        onTriggerAttack('bot_iot_ddos');
                        setIsAttackMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-800 text-slate-200 hover:text-white transition"
                    >
                      <div className="font-semibold text-rose-300">Bot-IoT SYN Flood &amp; Port Probing</div>
                      <div className="text-[10px] text-slate-400">High port entropy &amp; volumetric recon</div>
                    </button>
                    <button
                      onClick={() => {
                        onTriggerAttack('wustl_modbus_tamper');
                        setIsAttackMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-800 text-slate-200 hover:text-white transition"
                    >
                      <div className="font-semibold text-amber-300">WUSTL-IIoT Modbus PLC Tampering</div>
                      <div className="text-[10px] text-slate-400">Unauthorized FC 0x05 write burst</div>
                    </button>
                    <button
                      onClick={() => {
                        onTriggerAttack('mimikatz_injection');
                        setIsAttackMenuOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-800 text-slate-200 hover:text-white transition"
                    >
                      <div className="font-semibold text-purple-300">GraphShield Process Injection</div>
                      <div className="text-[10px] text-slate-400">VirtualAllocEx &amp; remote thread motif</div>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* AI SOC Copilot Button */}
            <button
              onClick={onOpenAiCopilot}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all border border-blue-400/30 active:scale-95 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
              <span className="hidden sm:inline">AI Copilot</span>
            </button>

            {/* Operator User Profile & Logout */}
            {currentUser && (
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-800 shrink-0">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-xs font-semibold text-slate-200 truncate max-w-[130px] leading-tight">
                    {currentUser.fullName.split(' ')[0]}
                  </span>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border whitespace-nowrap ${roleBadgeColor}`}>
                    {roleLabel}
                  </span>
                </div>
                {onLogout && (
                  <button
                    onClick={onLogout}
                    title="Sign Out Operator"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 border border-slate-700 hover:border-rose-800 transition shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Simulation Control & Navigation Bar */}
      <div className="bg-slate-950/90 border-t border-slate-800/80">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          {/* Navigation Tabs */}
          <div className="flex items-center space-x-1 overflow-x-auto scrollbar-none py-0.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-slate-800 text-cyan-300 border border-cyan-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Scenario & Stream Controls (cleanly aligned, zero wrapping bugs) */}
          <div className="flex items-center space-x-2 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800 shrink-0">
            <span className="text-[11px] text-slate-400 font-medium whitespace-nowrap">Scenario:</span>
            <select
              value={selectedScenario}
              onChange={(e) => onSelectScenario(e.target.value)}
              className="bg-slate-950 text-[11px] text-slate-200 border border-slate-700 rounded-md px-2 py-1 focus:outline-none focus:border-cyan-500 font-mono max-w-[200px] sm:max-w-[240px] truncate"
            >
              {SCENARIO_PRESETS.map((scen) => (
                <option key={scen.id} value={scen.id}>
                  {scen.name}
                </option>
              ))}
            </select>

            <div className="h-4 w-px bg-slate-700 shrink-0"></div>

            <button
              onClick={() => setIsStreaming(!isStreaming)}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition whitespace-nowrap shrink-0 ${
                isStreaming
                  ? 'bg-amber-950/80 text-amber-300 border border-amber-800 hover:bg-amber-900/80'
                  : 'bg-emerald-950/80 text-emerald-300 border border-emerald-800 hover:bg-emerald-900/80'
              }`}
            >
              {isStreaming ? (
                <>
                  <Pause className="w-3 h-3 shrink-0" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 shrink-0" />
                  <span>Stream</span>
                </>
              )}
            </button>

            <div className="hidden sm:flex items-center space-x-1 text-xs text-slate-400 shrink-0">
              <span className="text-[10px]">Speed:</span>
              {[1, 2, 5].map((speed) => (
                <button
                  key={speed}
                  onClick={() => setStreamSpeed(speed)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono whitespace-nowrap ${
                    streamSpeed === speed
                      ? 'bg-cyan-600 text-white font-bold'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
