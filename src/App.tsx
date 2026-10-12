/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LiveOperationsView } from './components/LiveOperationsView';
import { DualCoreEngineView } from './components/DualCoreEngineView';
import { ExplainabilityTrustLab } from './components/ExplainabilityTrustLab';
import { AttackChainView } from './components/AttackChainView';
import { AssetTopologyView } from './components/AssetTopologyView';
import { ResearchEvaluationView } from './components/ResearchEvaluationView';
import { CustomTelemetryView } from './components/CustomTelemetryView';
import { AiCopilotModal } from './components/AiCopilotModal';
import { AdminPortalView } from './components/AdminPortalView';
import {
  WORKED_DEMO_INCIDENT,
  INITIAL_INDUSTRIAL_ASSETS,
  SAMPLE_STREAM_PACKETS,
} from './data/mockDatasets';
import {
  CorrelatedIncident,
  EngineAResult,
  EngineBResult,
  IndustrialAsset,
  TelemetryStreamPacket,
} from './types';
import { runEngineAInference, runEngineBInference, SCENARIO_PRESETS } from './utils/engineSimulators';

export default function App() {
  const [isAdminRoute] = useState<boolean>(() => window.location.pathname.startsWith('/admin'));

  const [activeTab, setActiveTab] = useState<string>('operations');
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [streamSpeed, setStreamSpeed] = useState<number>(1);
  const [selectedScenario, setSelectedScenario] = useState<string>('scen-01');
  const [isAiCopilotOpen, setIsAiCopilotOpen] = useState<boolean>(false);

  // Core application state
  const [incident, setIncident] = useState<CorrelatedIncident>(WORKED_DEMO_INCIDENT);
  const [engineA, setEngineA] = useState<EngineAResult>(WORKED_DEMO_INCIDENT.engineARef!);
  const [engineB, setEngineB] = useState<EngineBResult>(WORKED_DEMO_INCIDENT.engineBRef!);
  const [assets, setAssets] = useState<IndustrialAsset[]>(INITIAL_INDUSTRIAL_ASSETS);
  const [telemetryStream, setTelemetryStream] = useState<TelemetryStreamPacket[]>(SAMPLE_STREAM_PACKETS);
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);

  // Live telemetry packet generator
  useEffect(() => {
    if (!isStreaming) return;

    const intervalMs = Math.max(800, 2400 / streamSpeed);
    const timer = setInterval(() => {
      const isThreat = Math.random() < 0.35;
      const isEngineA = Math.random() < 0.6;
      const protocols = ['Modbus/TCP', 'S7Comm', 'PROFINET', 'HTTPS', 'SSH', 'DNP3'];
      const ips = [
        '192.168.10.101',
        '192.168.10.102',
        '192.168.20.15',
        '192.168.20.44',
        '172.16.50.12',
        '10.10.4.88',
      ];
      const src = ips[Math.floor(Math.random() * ips.length)];
      const dst = ips[Math.floor(Math.random() * ips.length)];
      const protocol = protocols[Math.floor(Math.random() * protocols.length)];

      const newPacket: TelemetryStreamPacket = {
        id: `pkt-${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toLocaleTimeString() + `.${Math.floor(Math.random() * 900 + 100)}`,
        sourceIp: src,
        destIp: dst,
        protocol,
        packetLength: Math.floor(Math.random() * 1200 + 64),
        flowDurationMs: Math.floor(Math.random() * 400 + 10),
        destinationPort: protocol === 'Modbus/TCP' ? 502 : protocol === 'S7Comm' ? 102 : 443,
        flags: isThreat ? 'SYN, ACK' : 'ACK',
        anomalyScore: isThreat ? +(Math.random() * 0.25 + 0.75).toFixed(2) : +(Math.random() * 0.15).toFixed(2),
        isThreat,
        targetEngine: isEngineA ? 'A' : 'B',
        deviceName: src.includes('10.101')
          ? 'Siemens S7-1500 PLC'
          : src.includes('50.12')
            ? 'Moxa Edge Gateway'
            : src.includes('20.44')
              ? 'Dell Eng WS 01'
              : 'Schneider M580',
        apiCall: !isEngineA
          ? isThreat
            ? 'VirtualAllocEx(0x04000, PAGE_EXECUTE_READWRITE)'
            : 'ReadFile(handle, buffer, 1024)'
          : undefined,
      };

      setTelemetryStream((prev) => [newPacket, ...prev.slice(0, 39)]);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isStreaming, streamSpeed]);

  // Handle Scenario Switch
  const handleSelectScenario = (scenarioId: string) => {
    setSelectedScenario(scenarioId);
    const scen = SCENARIO_PRESETS.find((s) => s.id === scenarioId);
    if (!scen) return;

    if (scenarioId === 'scen-04') {
      // Normal factory baseline
      const normalEngineA = runEngineAInference({
        'Destination Port Entropy': 0.42,
        'Connection Duration': 4200,
        'Flow Byte Rate': 45,
        'Modbus Function Code 0x05 Rate': 0,
      });
      const normalEngineB = runEngineBInference(['ReadFile', 'WriteFile', 'Socket']);
      setEngineA(normalEngineA);
      setEngineB(normalEngineB);
      setIncident({
        ...WORKED_DEMO_INCIDENT,
        title: 'Normal Smart Factory Operational Baseline (0 Active Incidents)',
        overallSeverity: 'Low',
        compositeRiskScore: 12,
        status: 'Resolved',
        affectedAssets: WORKED_DEMO_INCIDENT.affectedAssets.map((a) => ({
          ...a,
          status: 'Normal',
        })),
      });
    } else {
      // Restore Attack Scenario
      const freshEngineA = runEngineAInference();
      const freshEngineB = runEngineBInference();
      setEngineA(freshEngineA);
      setEngineB(freshEngineB);
      setIncident({
        ...WORKED_DEMO_INCIDENT,
        title: scen.name,
        overallSeverity: scen.incidentData.overallSeverity || 'Critical',
        compositeRiskScore: scen.incidentData.compositeRiskScore || 94,
        status: 'Active Investigation',
      });
    }
  };

  // Handle Containment Action Execution
  const handleExecuteContainment = (actionId: string) => {
    setIncident((prev) => ({
      ...prev,
      compositeRiskScore: Math.max(15, prev.compositeRiskScore - 22),
      containmentActions: prev.containmentActions.map((act) =>
        act.actionId === actionId
          ? { ...act, status: 'Executed', timestamp: new Date().toLocaleTimeString() }
          : act
      ),
    }));

    // Update asset status
    setAssets((prevAssets) =>
      prevAssets.map((a) =>
        a.id === 'asset-gw-01' ? { ...a, status: 'Online', riskScore: 35, activeThreatCount: 0 } : a
      )
    );
  };

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Minimal top bar for Admin to go back */}
        <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-300">
            NeuroShield Admin
          </div>
          <a href="/" className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition-colors">
            &larr; Back to SOC Operations
          </a>
        </div>
        <main className="flex-1 w-full max-w-[1920px] mx-auto py-6 flex flex-col">
          <AdminPortalView />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isStreaming={isStreaming}
        setIsStreaming={setIsStreaming}
        streamSpeed={streamSpeed}
        setStreamSpeed={setStreamSpeed}
        selectedScenario={selectedScenario}
        onSelectScenario={handleSelectScenario}
        onOpenAiCopilot={() => setIsAiCopilotOpen(true)}
        activeThreatCount={incident.overallSeverity === 'Critical' ? 4 : incident.overallSeverity === 'High' ? 2 : 0}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1920px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'operations' && (
          <LiveOperationsView
            incident={incident}
            telemetryStream={telemetryStream}
            onSelectStep={(idx) => {
              setSelectedStepIndex(idx);
              setActiveTab('attack-chain');
            }}
            onExecuteContainment={handleExecuteContainment}
            onNavigateToXai={() => setActiveTab('xai-trust')}
            onNavigateToAttackChain={() => setActiveTab('attack-chain')}
            onOpenAiCopilot={() => setIsAiCopilotOpen(true)}
          />
        )}

        {activeTab === 'dual-core' && (
          <DualCoreEngineView
            engineA={engineA}
            engineB={engineB}
            onUpdateEngineA={setEngineA}
            onUpdateEngineB={setEngineB}
          />
        )}

        {activeTab === 'xai-trust' && (
          <ExplainabilityTrustLab engineA={engineA} engineB={engineB} />
        )}

        {activeTab === 'attack-chain' && (
          <AttackChainView
            incident={incident}
            selectedStepIndex={selectedStepIndex}
            onSelectStep={setSelectedStepIndex}
            onOpenAiCopilot={() => setIsAiCopilotOpen(true)}
          />
        )}

        {activeTab === 'topology' && <AssetTopologyView assets={assets} />}

        {activeTab === 'research' && <ResearchEvaluationView />}

        {activeTab === 'custom-test' && <CustomTelemetryView />}
      </main>

      {/* Gemini AI Copilot Modal */}
      <AiCopilotModal
        isOpen={isAiCopilotOpen}
        onClose={() => setIsAiCopilotOpen(false)}
        incident={incident}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500">
        <div className="max-w-[1920px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            <strong>NeuroShield</strong> &copy; 2026 — Explainable Dual-Core AI Platform for IIoT & Smart Manufacturing Security
          </span>
          <span className="text-[11px] font-mono text-slate-600">
            CNN-LSTM (Engine A) + GNN/GIN GraphShield (Engine B) + Perturbation Trust Scoring
          </span>
        </div>
      </footer>
    </div>
  );
}
