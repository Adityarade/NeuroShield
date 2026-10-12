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
} from 'lucide-react';
import { CorrelatedIncident, TelemetryStreamPacket } from '../types';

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

  const filteredStream = activeFilter === 'THREATS_ONLY'
    ? telemetryStream.filter((p) => p.isThreat)
    : telemetryStream;

  return (
    <div className="space-y-6">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Active Threat Severity */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Correlated Incident Severity
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${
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
              <span className="text-2xl font-bold text-slate-100">{incident.compositeRiskScore}</span>
              <span className="text-xs text-slate-400 ml-1">/ 100 Risk Score</span>
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-rose-400 flex items-center gap-1 justify-end">
                <AlertTriangle className="w-3.5 h-3.5" />
                {incident.affectedAssets.filter((a) => a.status !== 'Normal').length} Assets Targeted
              </span>
            </div>
          </div>
          <div className="mt-2 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-amber-500 to-rose-500 h-full transition-all duration-500"
              style={{ width: `${incident.compositeRiskScore}%` }}
            ></div>
          </div>
        </div>

        {/* KPI 2: Dual-Core Inference Health */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Dual-Core AI Status
            </span>
            <span className="flex items-center space-x-1 text-[11px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Synchronized
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-950/70 p-2 rounded border border-slate-800">
              <div className="text-[10px] text-slate-400">Engine A (CNN-LSTM)</div>
              <div className="font-bold text-cyan-300 mt-0.5">24ms Latency</div>
            </div>
            <div className="bg-slate-950/70 p-2 rounded border border-slate-800">
              <div className="text-[10px] text-slate-400">Engine B (GNN-GIN)</div>
              <div className="font-bold text-indigo-300 mt-0.5">38ms Latency</div>
            </div>
          </div>
        </div>

        {/* KPI 3: Perturbation Trust Score */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Perturbation Trust Validity
            </span>
            <span className="text-xs font-bold text-emerald-400">
              {(incident.trustValidationSummary.averageTrustScore * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <div>
              <div className="text-lg font-bold text-slate-100">Load-Bearing</div>
              <div className="text-[11px] text-slate-400">
                SHAP-LIME Concordance: {(incident.trustValidationSummary.shapLimeConcordance * 100).toFixed(0)}%
              </div>
            </div>
            <button
              onClick={onNavigateToXai}
              className="text-[11px] text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5 underline font-medium"
            >
              Verify in Lab <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* KPI 4: Next-Stage Prediction Horizon */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Markov Next-Stage Forecast
            </span>
            <span className="text-xs font-bold text-rose-400">
              {(incident.predictedNextStage.probability * 100).toFixed(0)}% Probability
            </span>
          </div>
          <div className="mt-2">
            <div className="text-sm font-bold text-rose-300 truncate">
              {incident.predictedNextStage.stageName}
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
              <Clock className="w-3 h-3 text-slate-400" />
              {incident.predictedNextStage.estimatedTimeHorizon}
            </div>
          </div>
        </div>
      </div>

      {/* Main Correlated Incident Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden">
        {/* Incident Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {incident.id}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Initiated {incident.startTime}
              </span>
              <span className="px-2 py-0.5 rounded text-xs font-semibold bg-rose-950 text-rose-300 border border-rose-800/80 animate-pulse">
                {incident.status}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-100 mt-2">
              {incident.title}
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenAiCopilot}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-600/20 text-blue-300 border border-blue-500/40 hover:bg-blue-600/30 text-xs font-semibold transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              <span>Generate AI Briefing</span>
            </button>
            <button
              onClick={onNavigateToAttackChain}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 text-xs font-medium transition"
            >
              <span>Full Attack Chain</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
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
                className={`p-3.5 rounded-lg border transition-all cursor-pointer relative group ${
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
                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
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

                <p className="text-[11px] text-slate-400 line-clamp-2 mb-2">
                  {step.summary}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-800/80">
                  <span className="text-cyan-400 font-mono">{step.sourceEngine}</span>
                  <span className="font-mono">{(step.confidence * 100).toFixed(0)}% Conf</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Affected Assets Strip */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950/40">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Compromised & Targeted Industrial Assets (IT-to-OT Pivot Vector)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {incident.affectedAssets.map((asset) => (
              <div
                key={asset.assetId}
                className="bg-slate-900/90 border border-slate-800 p-3 rounded-lg flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-200 truncate">{asset.name}</div>
                  <div className="text-[11px] font-mono text-slate-400">{asset.ipAddress}</div>
                  <div className="text-[10px] text-slate-500">{asset.zone}</div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      asset.status === 'Compromised'
                        ? 'bg-rose-950 text-rose-300 border border-rose-800'
                        : asset.status === 'Targeted Next'
                        ? 'bg-amber-950 text-amber-300 border border-amber-800 animate-pulse'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {asset.status}
                  </span>
                  <div className="text-[10px] text-slate-400 mt-1">Crit: {asset.criticality}/10</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Immediate Containment Actions Panel */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-900">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                Analyst-Gated Containment Directives (Zero Accidental OT Trip)
              </h4>
              <p className="text-[11px] text-slate-400">
                Human-in-the-loop validation per Section 20 of project charter. Click to authorize response.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {incident.containmentActions.map((action) => (
              <div
                key={action.actionId}
                className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-200 mb-1">
                    <span className="truncate">{action.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono truncate mb-3">
                    Target: {action.target}
                  </p>
                </div>

                <button
                  disabled={action.status === 'Executed'}
                  onClick={() => onExecuteContainment(action.actionId)}
                  className={`w-full py-1.5 px-3 rounded text-xs font-semibold transition flex items-center justify-center gap-1.5 ${
                    action.status === 'Executed'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 cursor-default'
                      : 'bg-rose-900 hover:bg-rose-800 text-white shadow-md active:scale-95'
                  }`}
                >
                  {action.status === 'Executed' ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Executed & Logged</span>
                    </>
                  ) : (
                    <>
                      <Ban className="w-3.5 h-3.5" />
                      <span>Authorize & Execute</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Ingestion Telemetry Waterfall */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center space-x-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            <h3 className="text-sm font-bold text-slate-200">
              Live Ingestion Telemetry Waterfall (Redis Stream Ingest)
            </h3>
            <span className="text-[11px] text-slate-400">
              ({filteredStream.length} packets buffered)
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveFilter('ALL')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                activeFilter === 'ALL'
                  ? 'bg-slate-800 text-cyan-300 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Telemetry
            </button>
            <button
              onClick={() => setActiveFilter('THREATS_ONLY')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition flex items-center gap-1 ${
                activeFilter === 'THREATS_ONLY'
                  ? 'bg-rose-950 text-rose-300 border border-rose-800'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <AlertTriangle className="w-3 h-3 text-rose-400" />
              Threats Only
            </button>
          </div>
        </div>

        {/* Stream Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-lg">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Engine</th>
                <th className="py-2.5 px-3">Device / Host</th>
                <th className="py-2.5 px-3">Protocol / API Call</th>
                <th className="py-2.5 px-3">Source & Dest</th>
                <th className="py-2.5 px-3">Anomaly Score</th>
                <th className="py-2.5 px-3">Verdict</th>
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
                      <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden">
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
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        pkt.isThreat
                          ? 'bg-rose-950 text-rose-400 border border-rose-800'
                          : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      }`}
                    >
                      {pkt.isThreat ? 'Threat Alert' : 'Normal'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
