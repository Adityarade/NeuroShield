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
  activeThreatCount: number;
  currentUser?: UserAccount | null;
  onLogout?: () => void;
  onTriggerAttack?: (attackType: string) => void;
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
  activeThreatCount,
  currentUser,
  onLogout,
  onTriggerAttack,
}) => {
  const [isAttackMenuOpen, setIsAttackMenuOpen] = useState(false);

  const tabs = [
    { id: 'operations', label: 'SOC Operations', icon: Activity },
    { id: 'dual-core', label: 'Dual-Core AI Engines', icon: Cpu },
    { id: 'xai-trust', label: 'Explainability & Trust Lab', icon: Layers },
    { id: 'attack-chain', label: 'Attack-Chain & Prediction', icon: Share2 },
    { id: 'topology', label: 'Factory IT-OT Topology', icon: Network },
    { id: 'research', label: 'Research & Benchmarks', icon: BookOpen },
    { id: 'custom-test', label: 'Live Data & Real Attacks', icon: FileCode2 },
  ];

  if (currentUser?.role === 'CISO_ADMIN') {
    tabs.push({ id: 'admin-portal', label: 'CISO Admin Portal', icon: Settings });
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
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-40 shadow-lg">
      {/* Top Banner */}
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and System Title */}
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-500 shadow-md shadow-cyan-500/20">
              <ShieldAlert className="w-6 h-6 text-white" />
              {activeThreatCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-500 text-[9px] font-bold text-white items-center justify-center">
                    {activeThreatCount}
                  </span>
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-300">
                  NeuroShield
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                  Dual-Core XAI
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  IT-OT Live
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Explainable Dual-Core AI Threat Detection & Predictive Attack-Chain Correlation
              </p>
            </div>
          </div>

          {/* Center Simulation & Scenario Controls */}
          <div className="hidden lg:flex items-center space-x-3 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Scenario:</span>
            <select
              value={selectedScenario}
              onChange={(e) => onSelectScenario(e.target.value)}
              className="bg-slate-900 text-xs text-slate-200 border border-slate-700 rounded px-2.5 py-1 focus:outline-none focus:border-cyan-500"
            >
              {SCENARIO_PRESETS.map((scen) => (
                <option key={scen.id} value={scen.id}>
                  {scen.name}
                </option>
              ))}
            </select>

            <div className="h-4 w-px bg-slate-700 mx-1"></div>

            <button
              onClick={() => setIsStreaming(!isStreaming)}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-semibold transition ${
                isStreaming
                  ? 'bg-amber-950/80 text-amber-300 border border-amber-800 hover:bg-amber-900/80'
                  : 'bg-emerald-950/80 text-emerald-300 border border-emerald-800 hover:bg-emerald-900/80'
              }`}
            >
              {isStreaming ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Stream</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Stream Ingest</span>
                </>
              )}
            </button>

            <div className="flex items-center space-x-1 text-xs text-slate-400">
              <span className="text-[10px]">Speed:</span>
              {[1, 2, 5].map((speed) => (
                <button
                  key={speed}
                  onClick={() => setStreamSpeed(speed)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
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

          {/* Right Controls: Attack Injector, Gemini Copilot, User Profile */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Live Attack Injector Dropdown */}
            {onTriggerAttack && (
              <div className="relative">
                <button
                  onClick={() => setIsAttackMenuOpen(!isAttackMenuOpen)}
                  className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900/80 text-rose-300 border border-rose-800/80 text-xs font-semibold transition active:scale-95 shadow-sm"
                  title="Inject Live Real-World Attack"
                >
                  <Zap className="w-3.5 h-3.5 text-rose-400 animate-bounce" />
                  <span className="hidden sm:inline">Inject Attack</span>
                  <ChevronDown className="w-3 h-3 text-rose-400" />
                </button>

                {isAttackMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-rose-800/80 rounded-xl shadow-2xl p-2 z-50 text-xs space-y-1 backdrop-blur-md">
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
                      <div className="font-semibold text-rose-300">Bot-IoT SYN Flood & Port Probing</div>
                      <div className="text-[10px] text-slate-400">High port entropy & volumetric recon</div>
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
                      <div className="text-[10px] text-slate-400">VirtualAllocEx & remote thread motif</div>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* AI SOC Copilot Button */}
            <button
              onClick={onOpenAiCopilot}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all border border-blue-400/30 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-200 animate-spin-slow" />
              <span className="hidden sm:inline">AI Copilot</span>
            </button>

            {/* Operator User Profile & Logout */}
            {currentUser && (
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
                <div className="hidden md:flex flex-col text-right">
                  <span className="text-xs font-semibold text-slate-200 truncate max-w-[130px]">
                    {currentUser.fullName.split(' ')[0]}
                  </span>
                  <span className={`text-[9px] font-mono px-1.5 rounded border ${roleBadgeColor}`}>
                    {roleLabel}
                  </span>
                </div>
                {onLogout && (
                  <button
                    onClick={onLogout}
                    title="Sign Out Operator"
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 border border-slate-700 hover:border-rose-800 transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-slate-950/90 border-t border-slate-800/80 overflow-x-auto scrollbar-none">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 py-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-slate-800 text-cyan-300 border border-slate-700 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
