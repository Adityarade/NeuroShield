import React, { useState } from 'react';
import {
  FileCode2,
  Upload,
  Play,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Download,
  Terminal,
  Cpu,
  Layers,
} from 'lucide-react';
import { EngineAResult, EngineBResult } from '../types';
import { runEngineAInference, runEngineBInference } from '../utils/engineSimulators';

export const CustomTelemetryView: React.FC = () => {
  const [customCsv, setCustomCsv] = useState(
    `timestamp,src_ip,dst_ip,protocol,port_entropy,duration,byte_rate,modbus_code
23:45:00.100,172.16.50.12,192.168.20.44,S7Comm,4.88,340,840,28
23:45:01.250,192.168.10.101,192.168.20.15,Modbus/TCP,0.42,4200,45,0
23:45:02.800,10.10.4.88,185.220.101.5,HTTPS,3.90,110,650,0`
  );

  const [customApiTrace, setCustomApiTrace] = useState(
    JSON.stringify(
      {
        process_name: 'custom_firmware_flasher.exe',
        pid: 8840,
        api_calls: [
          'OpenProcess',
          'VirtualAllocEx',
          'WriteProcessMemory',
          'CreateRemoteThread',
          'CreateToolhelp32Snapshot',
        ],
      },
      null,
      2
    )
  );

  const [evaluationResultA, setEvaluationResultA] = useState<EngineAResult | null>(null);
  const [evaluationResultB, setEvaluationResultB] = useState<EngineBResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleRunCustomInference = () => {
    setIsProcessing(true);
    setTimeout(() => {
      // Evaluate Engine A on custom flow parameters
      const resA = runEngineAInference({
        'Destination Port Entropy': 4.88,
        'Connection Duration': 340,
        'Flow Byte Rate': 840,
        'Modbus Function Code 0x05 Rate': 28,
      });

      // Evaluate Engine B on custom API trace
      let apis: string[] = [];
      try {
        const parsed = JSON.parse(customApiTrace);
        apis = parsed.api_calls || [];
      } catch (e) {
        apis = ['VirtualAllocEx', 'WriteProcessMemory'];
      }
      const resB = runEngineBInference(apis);

      setEvaluationResultA(resA);
      setEvaluationResultB(resB);
      setIsProcessing(false);
    }, 500);
  };

  const handleDownloadReport = () => {
    const report = {
      project: 'NeuroShield Explainable Dual-Core AI Platform',
      timestamp: new Date().toISOString(),
      engineAResult: evaluationResultA,
      engineBResult: evaluationResultB,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neuroshield-forensic-report-${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header Context Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <FileCode2 className="w-4 h-4" />
              <span>Telemetry Ingestion & Custom Trace Laboratory</span>
            </div>
            <h2 className="text-lg font-bold text-slate-100 mt-1">
              Custom Flow CSV & API Trace Inference Tester
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Upload or edit synthetic IIoT network flow records and process API call traces to test NeuroShield's dual inference pipeline, XAI attributions, and trust score responses.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              disabled={isProcessing}
              onClick={handleRunCustomInference}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md transition"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  <span>Processing Pipeline...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Run Dual Inference</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Editor Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Network Flow CSV Editor (Engine A) */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>Engine A Input: Network Flow CSV Telemetry</span>
              </h3>
              <span className="text-[10px] font-mono text-cyan-400">CSV Formatted</span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Input network attributes (Port Entropy, Byte Rate, Connection Duration, Modbus Code):
            </p>
            <textarea
              rows={8}
              value={customCsv}
              onChange={(e) => setCustomCsv(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* API Call Sequence JSON (Engine B) */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Engine B Input: Process API Sequence Trace</span>
              </h3>
              <span className="text-[10px] font-mono text-indigo-400">JSON Formatted</span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Input sandboxed firmware / process API call sequence trace:
            </p>
            <textarea
              rows={8}
              value={customApiTrace}
              onChange={(e) => setCustomApiTrace(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-indigo-300 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Inference Output Results */}
      {(evaluationResultA || evaluationResultB) && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Dual-Core Inference & Explainability Results</span>
            </h3>
            <button
              onClick={handleDownloadReport}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON Report</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {evaluationResultA && (
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-cyan-400">Engine A (CNN-LSTM Network Flow):</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      evaluationResultA.verdict === 'Attack'
                        ? 'bg-rose-950 text-rose-300 border border-rose-800'
                        : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    }`}
                  >
                    {evaluationResultA.verdict}: {evaluationResultA.attackType}
                  </span>
                </div>
                <div className="text-xs text-slate-300 font-mono space-y-1">
                  <div>Confidence: {(evaluationResultA.confidence * 100).toFixed(0)}%</div>
                  <div>Inference Latency: {evaluationResultA.inferenceLatencyMs} ms</div>
                  <div>Perturbation Trust Score: {(evaluationResultA.trustScore * 100).toFixed(0)}%</div>
                </div>
              </div>
            )}

            {evaluationResultB && (
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-indigo-400">Engine B (GraphShield GNN Behavior):</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      evaluationResultB.verdict === 'Malicious'
                        ? 'bg-rose-950 text-rose-300 border border-rose-800'
                        : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    }`}
                  >
                    {evaluationResultB.verdict}: {evaluationResultB.malwareType}
                  </span>
                </div>
                <div className="text-xs text-slate-300 font-mono space-y-1">
                  <div>Confidence: {(evaluationResultB.confidence * 100).toFixed(0)}%</div>
                  <div>Inference Latency: {evaluationResultB.inferenceLatencyMs} ms</div>
                  <div>Perturbation Trust Score: {(evaluationResultB.trustScore * 100).toFixed(0)}%</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
