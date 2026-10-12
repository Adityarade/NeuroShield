export type AttackStage =
  | 'Initial Access'
  | 'Execution'
  | 'Persistence'
  | 'Privilege Escalation'
  | 'Defense Evasion'
  | 'Credential Access'
  | 'Discovery'
  | 'Lateral Movement'
  | 'Command and Control'
  | 'OT Reconnaissance'
  | 'OT Command Injection'
  | 'OT Process Disruption'
  | 'Inhibit Response Function';

export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type EngineType = 'ENGINE_A' | 'ENGINE_B' | 'CORRELATED';

export interface NetworkFlowFeature {
  name: string;
  value: number;
  unit: string;
  normalRange: [number, number];
  shapValue: number;
  limeWeight: number;
  description: string;
}

export interface ApiCallNode {
  id: string;
  name: string;
  category: 'Process' | 'Memory' | 'Registry' | 'Network' | 'File' | 'Industrial_Protocol';
  clusterId: number;
  frequency: number;
  isInfluential: boolean; // GNNExplainer highlighted
  shapWeight: number;
}

export interface ApiCallEdge {
  source: string;
  target: string;
  probability: number;
  isInfluential: boolean;
}

export interface GnnSubgraph {
  nodes: ApiCallNode[];
  edges: ApiCallEdge[];
  identifiedMotif: string;
}

export interface PerturbationResult {
  originalVerdict: 'Benign' | 'Malicious' | 'Attack' | 'Normal';
  originalConfidence: number;
  perturbedConfidence: number;
  flippedVerdict: boolean;
  flipRatePercentage: number;
  trustScore: number; // 0.0 - 1.0
  testedFeatures: string[];
  explanationValidity: 'High Confidence Explanation' | 'Moderate Confidence' | 'Unstable Explanation (Low Trust)';
}

export interface EngineAResult {
  verdict: 'Normal' | 'Attack';
  attackType: 'DDoS' | 'Port Scan' | 'Botnet C2' | 'Backdoor' | 'Modbus Probe' | 'Command Injection' | 'Benign Traffic';
  confidence: number;
  inferenceLatencyMs: number;
  timestamp: string;
  sourceIp: string;
  destIp: string;
  protocol: 'TCP' | 'UDP' | 'Modbus/TCP' | 'DNP3' | 'S7Comm' | 'HTTP';
  flowFeatures: NetworkFlowFeature[];
  shapBaseValue: number;
  shapPredictionValue: number;
  shapLimeAgreement: number; // 0.0 - 1.0 (Concordance)
  trustScore: number;
  perturbationTest: PerturbationResult;
}

export interface EngineBResult {
  verdict: 'Benign' | 'Malicious';
  malwareType: 'Process Injection' | 'Persistence / RegHijack' | 'Credential Dumper' | 'PLC Firmware Tamper' | 'C2 Beaconing' | 'Benign Service';
  confidence: number;
  inferenceLatencyMs: number;
  timestamp: string;
  deviceId: string;
  deviceName: string;
  processName: string;
  pid: number;
  apiSequence: string[];
  subgraph: GnnSubgraph;
  shapLimeAgreement: number;
  trustScore: number;
  perturbationTest: PerturbationResult;
}

export interface AttackChainStep {
  id: string;
  stageNumber: number;
  stageName: AttackStage;
  mitreTechniqueId: string;
  mitreTechniqueName: string;
  sourceEngine: 'Engine A (Network)' | 'Engine B (Behavior)' | 'Correlation Logic';
  timestamp: string;
  sourceEntity: string;
  targetEntity: string;
  summary: string;
  severity: SeverityLevel;
  confidence: number;
  status: 'Observed' | 'Predicted';
  evidenceDetails: {
    keyFeatures?: string[];
    apiCalls?: string[];
    networkPorts?: string;
  };
}

export interface CorrelatedIncident {
  id: string;
  title: string;
  status: 'Active Investigation' | 'Containment Pending' | 'Contained' | 'Resolved';
  startTime: string;
  lastUpdated: string;
  overallSeverity: SeverityLevel;
  compositeRiskScore: number; // 0 - 100
  affectedAssets: {
    assetId: string;
    name: string;
    zone: 'IT Corporate' | 'Enterprise DMZ' | 'OT Supervisory' | 'OT Fieldbus L1';
    criticality: number; // 1 - 10
    ipAddress: string;
    status: 'Compromised' | 'Under Attack' | 'Targeted Next' | 'Normal';
  }[];
  steps: AttackChainStep[];
  engineARef?: EngineAResult;
  engineBRef?: EngineBResult;
  predictedNextStage: {
    stageName: AttackStage;
    probability: number;
    estimatedTimeHorizon: string;
    potentialImpact: string;
    recommendedMitigation: string;
  };
  trustValidationSummary: {
    engineATrustScore: number;
    engineBTrustScore: number;
    averageTrustScore: number;
    shapLimeConcordance: number;
  };
  analystNotes?: string[];
  containmentActions: {
    actionId: string;
    title: string;
    type: 'Isolate_VLAN' | 'Kill_Process' | 'Block_IP' | 'Lock_PLC_Registers' | 'Revoke_Credentials';
    target: string;
    status: 'Pending' | 'Executed' | 'Rejected';
    timestamp?: string;
  }[];
}

export interface IndustrialAsset {
  id: string;
  name: string;
  type: 'PLC Controller' | 'SCADA HMI' | 'Engineering Workstation' | 'IIoT Gateway' | 'IT Laptop' | 'Core Switch';
  ipAddress: string;
  macAddress: string;
  zone: 'IT Corporate (L3)' | 'Enterprise DMZ (L2.5)' | 'OT Supervisory (L2)' | 'Industrial Fieldbus (L1/L0)';
  criticalityScore: number; // 1.0 - 10.0
  riskScore: number; // 0 - 100
  status: 'Online' | 'Warning' | 'Compromised' | 'Critical Alert';
  firmwareVersion: string;
  protocols: string[];
  activeThreatCount: number;
}

export interface BenchmarkSystemMetric {
  systemName: string;
  domain: string;
  dualDetection: boolean;
  explainabilityMethods: string;
  trustValidation: boolean;
  attackChainCorrelation: boolean;
  realtimeDashboard: boolean;
  accuracy: string;
  f1Score: string;
  fpr: string;
  latencyVerdict: string;
}

export interface TelemetryStreamPacket {
  id: string;
  timestamp: string;
  sourceIp: string;
  destIp: string;
  protocol: string;
  packetLength: number;
  flowDurationMs: number;
  destinationPort: number;
  flags: string;
  anomalyScore: number;
  isThreat: boolean;
  targetEngine: 'A' | 'B';
  deviceName?: string;
  apiCall?: string;
}
