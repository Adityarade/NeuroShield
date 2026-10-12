import React from 'react';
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
} from 'lucide-react';
import { SCENARIO_PRESETS } from '../utils/engineSimulators';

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
}) => {
  const tabs = [
    { id: 'operations', label: 'SOC Operations', icon: Activity },
    { id: 'dual-core', label: 'Dual-Core AI Engines', icon: Cpu },
    { id: 'xai-trust', label: 'Explainability & Trust Lab', icon: Layers },
    { id: 'attack-chain', label: 'Attack-Chain & Prediction', icon: Share2 },
    { id: 'topology', label: 'Factory IT-OT Topology', icon: Network },
    { id: 'research', label: 'Research & Benchmarks', icon: BookOpen },
    { id: 'custom-test', label: 'Custom Telemetry / PCAP', icon: FileCode2 },
  ];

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
                  IT-OT Active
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
              className={`flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-semibold transition ${isStreaming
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
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${streamSpeed === speed
                    ? 'bg-cyan-600 text-white font-bold'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>

          {/* Right Action: Gemini AI Copilot Button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenAiCopilot}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all border border-blue-400/30 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-cyan-200 animate-spin-slow" />
              <span>AI SOC Copilot</span>
            </button>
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
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${isActive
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
