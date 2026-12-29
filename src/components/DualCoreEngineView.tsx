import React, { useState } from 'react';
import {
  Cpu,
  Network,
  GitFork,
  Activity,
  Layers,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { EngineAResult, EngineBResult } from '../types';
import { runEngineAInference, runEngineBInference } from '../utils/engineSimulators';

interface DualCoreEngineViewProps {
  engineA: EngineAResult;
  engineB: EngineBResult;
  onUpdateEngineA: (result: EngineAResult) => void;
  onUpdateEngineB: (result: EngineBResult) => void;
}

export const DualCoreEngineView: React.FC<DualCoreEngineViewProps> = ({
  engineA,
  engineB,
  onUpdateEngineA,
  onUpdateEngineB,
}) => {
  // Local state for interactive Engine A feature tweaking
  const [entropyVal, setEntropyVal] = useState(4.88);
  const [durationVal, setDurationVal] = useState(340);
  const [byteRateVal, setByteRateVal] = useState(840);
  const [modbusVal, setModbusVal] = useState(28);

  // Local state for interactive Engine B API sequence selection
  const [selectedApis, setSelectedApis] = useState<string[]>([
    'OpenProcess',
    'VirtualAllocEx',
    'WriteProcessMemory',
    'CreateRemoteThread',
    'CreateToolhelp32Snapshot',
    'Process32NextW',
    'RegSetValueExW',
  ]);

  const handleRecalculateEngineA = () => {
    const updated = runEngineAInference({
      'Destination Port Entropy': entropyVal,
      'Connection Duration': durationVal,
      'Flow Byte Rate': byteRateVal,
      'Modbus Function Code 0x05 Rate': modbusVal,
    });
    onUpdateEngineA(updated);
  };

  const handleToggleApi = (api: string) => {
    const nextApis = selectedApis.includes(api)
      ? selectedApis.filter((a) => a !== api)
      : [...selectedApis, api];
    setSelectedApis(nextApis);
    const updated = runEngineBInference(nextApis);
    onUpdateEngineB(updated);
  };

  const candidateApis = [
    'OpenProcess',
    'VirtualAllocEx',
    'WriteProcessMemory',
    'CreateRemoteThread',
    'CreateToolhelp32Snapshot',
    'Process32NextW',
    'RegSetValueExW',
    'CreateService',
    'Socket',
    'Connect',
    'ReadFile',
    'WriteFile',
  ];

  return (
    <div className="space-y-6">
      {/* Architecture Context Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Cpu className="w-4 h-4" />
              <span>Section 8: Dual-Core Detection Architecture</span>
            </div>
            <h2 className="text-lg font-bold text-slate-100 mt-1">
              Engine A (CNN-LSTM Network Flow) + Engine B (GCN/GIN Behavioral Graph)
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Why two engines? Tabular network flows (temporal sliding windows) and relational process API call sequences (Markov graphs) represent fundamentally distinct topologies. NeuroShield runs two purpose-built deep learning engines resident in memory with sub-second inference, unified under a validated explainability layer.
            </p>
          </div>

          <div className="flex items-center space-x-4 bg-slate-950 px-4 py-2.5 rounded-lg border border-slate-800 shrink-0">
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Engine A Latency</div>
              <div className="text-sm font-bold text-cyan-300 font-mono">{engineA.inferenceLatencyMs} ms</div>
            </div>
            <div className="h-6 w-px bg-slate-800"></div>
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Engine B Latency</div>
              <div className="text-sm font-bold text-indigo-300 font-mono">{engineB.inferenceLatencyMs} ms</div>
            </div>
            <div className="h-6 w-px bg-slate-800"></div>
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Correlated Sync</div>
              <div className="text-sm font-bold text-emerald-400 font-mono">&lt; 50 ms</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Engines Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ENGINE A: Network / Distributed Attack Engine */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden flex flex-col justify-between">
          <div className="p-5 border-b border-slate-800 bg-slate-950/60 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="flex items-start space-x-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-300 font-bold shrink-0">
                A
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-100 flex flex-wrap items-center gap-2">
                  <span>Engine A: CNN-LSTM Network Threat Engine</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 whitespace-nowrap shrink-0">
                    DataSense IIoT 2025 / ICS-NAD 2025
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Target: DDoS, Port Scans, Botnet C2, IT-to-OT Probes
                </p>
              </div>
            </div>

            <div className="sm:text-right shrink-0">
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold uppercase whitespace-nowrap ${
                  engineA.verdict === 'Attack'
                    ? 'bg-rose-950 text-rose-300 border border-rose-800'
                    : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                }`}
              >
                {engineA.verdict}: {engineA.attackType}
              </span>
              <div className="text-[11px] font-mono text-slate-400 mt-1 whitespace-nowrap">
                Confidence: {(engineA.confidence * 100).toFixed(0)}%
              </div>
            </div>
          </div>

          {/* Engine A Architecture Details */}
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">Model Structure</div>
                <div className="font-semibold text-slate-200 mt-0.5">Conv1D + LSTM + Dense</div>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">Accuracy (Target &gt;96%)</div>
                <div className="font-semibold text-emerald-400 mt-0.5">98.9% (Test Set)</div>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">False Alarm Rate</div>
                <div className="font-semibold text-emerald-400 mt-0.5">1.14% (Target &lt;4%)</div>
              </div>
            </div>

            {/* Interactive Feature Slider Inspector */}
            <div className="bg-slate-950/80 p-4 rounded-lg border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  Live Network Flow Feature Sliders (Test CNN-LSTM Sensitivity)
                </span>
                <button
                  onClick={handleRecalculateEngineA}
                  className="px-2 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-semibold flex items-center gap-1 transition"
                >
                  <RefreshCw className="w-3 h-3" /> Re-Infer
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Destination Port Entropy</span>
                    <span className="font-mono text-cyan-400">{entropyVal} bits (Norm: 0.2 - 1.4)</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="6.0"
                    step="0.1"
                    value={entropyVal}
                    onChange={(e) => setEntropyVal(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Connection Duration</span>
                    <span className="font-mono text-cyan-400">{durationVal} ms (Norm: 1200 - 8500)</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="5000"
                    step="50"
                    value={durationVal}
                    onChange={(e) => setDurationVal(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Flow Byte Rate</span>
                    <span className="font-mono text-cyan-400">{byteRateVal} KB/s (Norm: 10 - 180)</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="2000"
                    step="20"
                    value={byteRateVal}
                    onChange={(e) => setByteRateVal(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Modbus Function Code 0x05 Rate</span>
                    <span className="font-mono text-cyan-400">{modbusVal} pkts/s (Norm: 0 - 2)</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="1"
                    value={modbusVal}
                    onChange={(e) => setModbusVal(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Feature attribution summary */}
            <div className="text-[11px] text-slate-400 bg-slate-950 p-3 rounded border border-slate-800">
              <div className="font-semibold text-slate-300 mb-1">Top Load-Bearing Network Features:</div>
              <ul className="list-disc list-inside space-y-0.5 font-mono text-cyan-300">
                {engineA.flowFeatures.slice(0, 3).map((f) => (
                  <li key={f.name}>
                    {f.name}: {f.value} {f.unit} (SHAP: {f.shapValue > 0 ? `+${f.shapValue}` : f.shapValue})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ENGINE B: Device / Malware Behavior Engine */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden flex flex-col justify-between">
          <div className="p-5 border-b border-slate-800 bg-slate-950/60 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="flex items-start space-x-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-300 font-bold shrink-0">
                B
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-100 flex flex-wrap items-center gap-2">
                  <span>Engine B: GraphShield GNN Device Malware Engine</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-400 border border-indigo-800 whitespace-nowrap shrink-0">
                    BERT + GIN Markov
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Target: Process Injection, Registry Persistence, PLC Firmware Tampering
                </p>
              </div>
            </div>

            <div className="sm:text-right shrink-0">
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold uppercase whitespace-nowrap ${
                  engineB.verdict === 'Malicious'
                    ? 'bg-rose-950 text-rose-300 border border-rose-800'
                    : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                }`}
              >
                {engineB.verdict}: {engineB.malwareType}
              </span>
              <div className="text-[11px] font-mono text-slate-400 mt-1 whitespace-nowrap">
                Confidence: {(engineB.confidence * 100).toFixed(0)}%
              </div>
            </div>
          </div>

          {/* Engine B Architecture Details */}
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">Graph Model</div>
                <div className="font-semibold text-slate-200 mt-0.5">BERT + KMeans + GIN</div>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">F1-Score (Target &gt;99%)</div>
                <div className="font-semibold text-emerald-400 mt-0.5">0.9951 (GraphShield)</div>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-slate-800">
                <div className="text-[10px] text-slate-400">False Positive Rate</div>
                <div className="font-semibold text-emerald-400 mt-0.5">0.82% (Target &lt;1%)</div>
              </div>
            </div>

            {/* Interactive API Call Sequence Selector */}
            <div className="bg-slate-950/80 p-4 rounded-lg border border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2">
                <GitFork className="w-3.5 h-3.5 text-indigo-400" />
                Active API Call Sequence (Toggle APIs to observe Graph GIN classification):
              </span>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {candidateApis.map((api) => {
                  const isSelected = selectedApis.includes(api);
                  const isSuspicious = ['VirtualAllocEx', 'WriteProcessMemory', 'CreateRemoteThread', 'RegSetValueExW'].includes(api);
                  return (
                    <button
                      key={api}
                      onClick={() => handleToggleApi(api)}
                      className={`px-2 py-1 rounded text-[11px] font-mono transition border ${
                        isSelected
                          ? isSuspicious
                            ? 'bg-rose-950/80 text-rose-300 border-rose-700 font-bold'
                            : 'bg-indigo-950 text-indigo-300 border-indigo-700 font-medium'
                          : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-400'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {api}
                    </button>
                  );
                })}
              </div>

              <div className="bg-slate-900 p-2.5 rounded border border-slate-800 text-[11px]">
                <div className="text-slate-400 font-semibold mb-1">Identified Subgraph Motif:</div>
                <div className="text-indigo-300 font-mono">{engineB.subgraph.identifiedMotif}</div>
              </div>
            </div>

            {/* Subgraph Nodes & Influential Edges */}
            <div className="text-[11px] text-slate-400 bg-slate-950 p-3 rounded border border-slate-800">
              <div className="font-semibold text-slate-300 mb-1">GNNExplainer Top Nodes & Edges:</div>
              <div className="space-y-1 font-mono text-indigo-300">
                <div>Top Nodes: VirtualAllocEx (0.35), WriteProcessMemory (0.31), CreateRemoteThread (0.28)</div>
                <div>Critical Path: VirtualAllocEx &rarr; WriteProcessMemory (98% probability)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
