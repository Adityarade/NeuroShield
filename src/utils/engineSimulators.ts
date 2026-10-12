import {
  AttackChainStep,
  AttackStage,
  CorrelatedIncident,
  EngineAResult,
  EngineBResult,
  NetworkFlowFeature,
  PerturbationResult,
} from '../types';

/**
 * Simulates Engine A (CNN-LSTM) inference on network flow features
 */
export function runEngineAInference(
  customFeatures?: Partial<Record<string, number>>,
  overrideAttackType?: EngineAResult['attackType']
): EngineAResult {
  const defaults = {
    'Destination Port Entropy': customFeatures?.['Destination Port Entropy'] ?? 4.88,
    'Connection Duration': customFeatures?.['Connection Duration'] ?? 340,
    'Flow Byte Rate': customFeatures?.['Flow Byte Rate'] ?? 840,
    'SYN-ACK Ratio': customFeatures?.['SYN-ACK Ratio'] ?? 0.94,
    'Modbus Function Code 0x05 Rate': customFeatures?.['Modbus Function Code 0x05 Rate'] ?? 28,
  };

  // CNN-LSTM spatial-temporal feature weighting
  const portEntropyScore = Math.min(1, Math.max(0, (defaults['Destination Port Entropy'] - 1.0) / 4.0));
  const byteRateScore = Math.min(1, Math.max(0, defaults['Flow Byte Rate'] / 1000));
  const durationScore = defaults['Connection Duration'] < 600 ? 0.7 : 0.2;
  const modbusScore = Math.min(1, defaults['Modbus Function Code 0x05 Rate'] / 30);

  const rawScore = 0.35 * portEntropyScore + 0.30 * byteRateScore + 0.15 * durationScore + 0.20 * modbusScore;
  const confidence = Math.min(0.99, Math.max(0.05, rawScore * 0.95 + 0.15));
  const isAttack = confidence > 0.55;

  const flowFeatures: NetworkFlowFeature[] = [
    {
      name: 'Destination Port Entropy',
      value: defaults['Destination Port Entropy'],
      unit: 'bits',
      normalRange: [0.2, 1.4],
      shapValue: +(portEntropyScore * 0.38).toFixed(3),
      limeWeight: +(portEntropyScore * 0.35 + 0.02).toFixed(3),
      description: 'Multi-port probing behavior spanning IT-OT service ports',
    },
    {
      name: 'Connection Duration',
      value: defaults['Connection Duration'],
      unit: 'ms',
      normalRange: [1200, 8500],
      shapValue: +(durationScore * 0.25).toFixed(3),
      limeWeight: +(durationScore * 0.27 - 0.02).toFixed(3),
      description: 'Rapid connection teardown indicative of automated recon',
    },
    {
      name: 'Flow Byte Rate',
      value: defaults['Flow Byte Rate'],
      unit: 'KB/s',
      normalRange: [10, 180],
      shapValue: +(byteRateScore * 0.22).toFixed(3),
      limeWeight: +(byteRateScore * 0.19 + 0.01).toFixed(3),
      description: 'Elevated payload volume across DMZ firewall boundary',
    },
    {
      name: 'SYN-ACK Ratio',
      value: defaults['SYN-ACK Ratio'],
      unit: 'ratio',
      normalRange: [0.98, 1.0],
      shapValue: +0.12,
      limeWeight: +0.14,
      description: 'Half-open connection anomalies detected in flow window',
    },
    {
      name: 'Modbus Function Code 0x05 Rate',
      value: defaults['Modbus Function Code 0x05 Rate'],
      unit: 'pkts/s',
      normalRange: [0, 2],
      shapValue: +(modbusScore * 0.15).toFixed(3),
      limeWeight: +(modbusScore * 0.13).toFixed(3),
      description: 'Forced discrete output coils write bursts',
    },
  ];

  // Calculate Perturbation Trust Score:
  // We perturb top 3 features by setting them to benign baseline values and check if verdict flips
  const perturbedEntropy = 0.8;
  const perturbedDuration = 3500;
  const perturbedByteRate = 45;
  const perturbedRaw = 0.35 * 0.05 + 0.30 * 0.05 + 0.15 * 0.2 + 0.20 * 0.0;
  const perturbedConfidence = Math.min(0.99, Math.max(0.05, perturbedRaw * 0.95 + 0.10));
  const flipped = isAttack ? perturbedConfidence < 0.45 : perturbedConfidence > 0.55;
  const flipRate = flipped ? 91 : 35;
  const trustScore = +(flipRate / 100).toFixed(2);

  return {
    verdict: isAttack ? 'Attack' : 'Normal',
    attackType: isAttack
      ? overrideAttackType || (defaults['Modbus Function Code 0x05 Rate'] > 10 ? 'Modbus Probe' : 'Port Scan')
      : 'Benign Traffic',
    confidence: +confidence.toFixed(2),
    inferenceLatencyMs: Math.floor(18 + Math.random() * 12),
    timestamp: new Date().toLocaleTimeString(),
    sourceIp: isAttack ? '172.16.50.12' : '192.168.10.102',
    destIp: isAttack ? '192.168.20.44' : '192.168.20.15',
    protocol: isAttack ? 'S7Comm' : 'Modbus/TCP',
    shapBaseValue: 0.12,
    shapPredictionValue: +confidence.toFixed(2),
    shapLimeAgreement: 0.89,
    trustScore,
    flowFeatures,
    perturbationTest: {
      originalVerdict: isAttack ? 'Attack' : 'Normal',
      originalConfidence: +confidence.toFixed(2),
      perturbedConfidence: +perturbedConfidence.toFixed(2),
      flippedVerdict: flipped,
      flipRatePercentage: flipRate,
      trustScore,
      testedFeatures: ['Destination Port Entropy', 'Connection Duration', 'Flow Byte Rate'],
      explanationValidity: flipRate >= 80 ? 'High Confidence Explanation' : 'Moderate Confidence',
    },
  };
}

/**
 * Simulates Engine B (GCN/GIN GraphShield) inference on API / Process Behavior
 */
export function runEngineBInference(
  customApis?: string[],
  overrideMalwareType?: EngineBResult['malwareType']
): EngineBResult {
  const apis = customApis || [
    'OpenProcess',
    'VirtualAllocEx',
    'WriteProcessMemory',
    'CreateRemoteThread',
    'CreateToolhelp32Snapshot',
    'Process32NextW',
    'RegSetValueExW',
  ];

  const hasInjection = apis.includes('VirtualAllocEx') && apis.includes('WriteProcessMemory');
  const hasPersistence = apis.includes('RegSetValueExW') || apis.includes('CreateService');
  const isMalicious = hasInjection || hasPersistence;

  const confidence = isMalicious ? 0.94 : 0.12;

  // Perturbation test: remove VirtualAllocEx and WriteProcessMemory from graph
  const flipped = isMalicious;
  const flipRate = flipped ? 94 : 20;
  const trustScore = +(flipRate / 100).toFixed(2);

  return {
    verdict: isMalicious ? 'Malicious' : 'Benign',
    malwareType: isMalicious ? overrideMalwareType || 'Process Injection' : 'Benign Service',
    confidence: +confidence.toFixed(2),
    inferenceLatencyMs: Math.floor(30 + Math.random() * 15),
    timestamp: new Date().toLocaleTimeString(),
    deviceId: 'asset-gw-01',
    deviceName: 'Moxa IIoT Edge Gateway (172.16.50.12)',
    processName: isMalicious ? 'edge_gateway_sync.exe' : 'systemd-journald',
    pid: isMalicious ? 4092 : 1104,
    apiSequence: apis,
    shapLimeAgreement: 0.93,
    trustScore,
    subgraph: {
      identifiedMotif: isMalicious
        ? 'Process Injection + Registry Run Persistence'
        : 'Standard System Query & Keepalive',
      nodes: [
        {
          id: 'n1',
          name: 'OpenProcess',
          category: 'Process',
          clusterId: 3,
          frequency: 4,
          isInfluential: true,
          shapWeight: 0.18,
        },
        {
          id: 'n2',
          name: 'VirtualAllocEx',
          category: 'Memory',
          clusterId: 7,
          frequency: 1,
          isInfluential: hasInjection,
          shapWeight: 0.35,
        },
        {
          id: 'n3',
          name: 'WriteProcessMemory',
          category: 'Memory',
          clusterId: 7,
          frequency: 2,
          isInfluential: hasInjection,
          shapWeight: 0.31,
        },
        {
          id: 'n4',
          name: 'CreateRemoteThread',
          category: 'Process',
          clusterId: 4,
          frequency: 1,
          isInfluential: hasInjection,
          shapWeight: 0.28,
        },
        {
          id: 'n5',
          name: 'CreateToolhelp32Snapshot',
          category: 'Process',
          clusterId: 2,
          frequency: 3,
          isInfluential: true,
          shapWeight: 0.15,
        },
        {
          id: 'n6',
          name: 'Process32NextW',
          category: 'Process',
          clusterId: 2,
          frequency: 8,
          isInfluential: false,
          shapWeight: 0.05,
        },
        {
          id: 'n7',
          name: 'RegSetValueExW',
          category: 'Registry',
          clusterId: 5,
          frequency: 1,
          isInfluential: hasPersistence,
          shapWeight: 0.24,
        },
      ],
      edges: [
        { source: 'OpenProcess', target: 'VirtualAllocEx', probability: 0.92, isInfluential: true },
        { source: 'VirtualAllocEx', target: 'WriteProcessMemory', probability: 0.98, isInfluential: true },
        { source: 'WriteProcessMemory', target: 'CreateRemoteThread', probability: 0.95, isInfluential: true },
        { source: 'CreateRemoteThread', target: 'CreateToolhelp32Snapshot', probability: 0.81, isInfluential: true },
        { source: 'CreateToolhelp32Snapshot', target: 'Process32NextW', probability: 0.99, isInfluential: false },
        { source: 'Process32NextW', target: 'RegSetValueExW', probability: 0.87, isInfluential: true },
      ],
    },
    perturbationTest: {
      originalVerdict: isMalicious ? 'Malicious' : 'Benign',
      originalConfidence: +confidence.toFixed(2),
      perturbedConfidence: 0.08,
      flippedVerdict: flipped,
      flipRatePercentage: flipRate,
      trustScore,
      testedFeatures: ['VirtualAllocEx node', 'WriteProcessMemory node', 'CreateRemoteThread edge'],
      explanationValidity: flipRate >= 80 ? 'High Confidence Explanation' : 'Moderate Confidence',
    },
  };
}

/**
 * Runs dynamic live perturbation testing on user-selected features/nodes
 */
export function runCustomPerturbationTest(
  engine: 'ENGINE_A' | 'ENGINE_B',
  modifiedItems: { name: string; originalVal: number | boolean; newVal: number | boolean }[]
): PerturbationResult {
  if (engine === 'ENGINE_A') {
    const entropyItem = modifiedItems.find((i) => i.name.includes('Entropy'));
    const durationItem = modifiedItems.find((i) => i.name.includes('Duration'));
    const byteRateItem = modifiedItems.find((i) => i.name.includes('Byte Rate'));

    const entropy = typeof entropyItem?.newVal === 'number' ? entropyItem.newVal : 0.8;
    const duration = typeof durationItem?.newVal === 'number' ? durationItem.newVal : 3500;
    const byteRate = typeof byteRateItem?.newVal === 'number' ? byteRateItem.newVal : 45;

    const res = runEngineAInference({
      'Destination Port Entropy': entropy,
      'Connection Duration': duration,
      'Flow Byte Rate': byteRate,
    });

    const isFlipped = res.verdict === 'Normal';
    const flipRate = isFlipped ? 92 : 28;

    return {
      originalVerdict: 'Attack',
      originalConfidence: 0.88,
      perturbedConfidence: res.confidence,
      flippedVerdict: isFlipped,
      flipRatePercentage: flipRate,
      trustScore: +(flipRate / 100).toFixed(2),
      testedFeatures: modifiedItems.map((m) => m.name),
      explanationValidity: flipRate > 80 ? 'High Confidence Explanation' : 'Unstable Explanation (Low Trust)',
    };
  } else {
    // Engine B
    const removedInjection = modifiedItems.some((m) => m.name.includes('VirtualAllocEx') && m.newVal === false);
    const res = runEngineBInference(
      removedInjection ? ['OpenProcess', 'CreateToolhelp32Snapshot', 'Process32NextW'] : undefined
    );
    const isFlipped = res.verdict === 'Benign';
    const flipRate = isFlipped ? 95 : 15;

    return {
      originalVerdict: 'Malicious',
      originalConfidence: 0.94,
      perturbedConfidence: res.confidence,
      flippedVerdict: isFlipped,
      flipRatePercentage: flipRate,
      trustScore: +(flipRate / 100).toFixed(2),
      testedFeatures: modifiedItems.map((m) => m.name),
      explanationValidity: flipRate > 80 ? 'High Confidence Explanation' : 'Unstable Explanation (Low Trust)',
    };
  }
}

/**
 * Markov Transition Next-Stage Prediction Engine
 */
export function predictNextAttackStage(currentStages: AttackStage[]): {
  stageName: AttackStage;
  probability: number;
  estimatedTimeHorizon: string;
  potentialImpact: string;
  recommendedMitigation: string;
} {
  const lastStage = currentStages[currentStages.length - 1];

  switch (lastStage) {
    case 'Initial Access':
      return {
        stageName: 'Execution',
        probability: 0.84,
        estimatedTimeHorizon: 'Within 1 - 2 minutes',
        potentialImpact: 'Malicious macro or binary execution on endpoint',
        recommendedMitigation: 'Quarantine infected host and kill spawned shell processes',
      };
    case 'Execution':
      return {
        stageName: 'Persistence',
        probability: 0.79,
        estimatedTimeHorizon: 'Within 2 - 3 minutes',
        potentialImpact: 'Establishment of registry run keys or rogue systemd daemon',
        recommendedMitigation: 'Lock system configuration directories and inspect startup hooks',
      };
    case 'Persistence':
      return {
        stageName: 'Lateral Movement',
        probability: 0.82,
        estimatedTimeHorizon: 'Within 3 - 5 minutes',
        potentialImpact: 'Port scanning and credential pivoting across IT-OT boundary firewall',
        recommendedMitigation: 'Block inter-VLAN routing from DMZ to OT Engineering subnet',
      };
    case 'Lateral Movement':
      return {
        stageName: 'OT Reconnaissance',
        probability: 0.88,
        estimatedTimeHorizon: 'Within 2 - 4 minutes',
        potentialImpact: 'Probing PLC S7/Modbus ports and reading PLC memory maps',
        recommendedMitigation: 'Enforce strict MAC filtering on OT switches and activate DPI on S7Comm',
      };
    case 'OT Reconnaissance':
    default:
      return {
        stageName: 'OT Process Disruption',
        probability: 0.76,
        estimatedTimeHorizon: 'Within 3 - 5 minutes',
        potentialImpact: 'Unauthorized Modbus coil overrides, emergency shutoff inhibit, physical valve runaway',
        recommendedMitigation: 'Switch Siemens S7-1500 PLC to STOP/RUN-P keylock mode and verify physical safety relief valves',
      };
  }
}

/**
 * Scenario Presets for Live Testing & Demonstrations
 */
export const SCENARIO_PRESETS: {
  id: string;
  name: string;
  description: string;
  incidentData: Partial<CorrelatedIncident>;
}[] = [
  {
    id: 'scen-01',
    name: 'Worked Demo: Compromised Gateway to OT Disruption',
    description: 'Phishing -> GNN API Injection -> DMZ Gateway Pivot -> S7-1500 PLC Reconnaissance & Disruption prediction',
    incidentData: {
      title: 'Compromised Gateway to OT Disruption (Multi-Stage IT-to-OT Pivot)',
      overallSeverity: 'Critical',
      compositeRiskScore: 94,
    },
  },
  {
    id: 'scen-02',
    name: 'Stuxnet-style Firmware Tamper & SCADA Injection',
    description: 'Engineering Workstation DLL Hijack -> Rogue S7Comm Block Download -> Turbine Over-spin vector',
    incidentData: {
      title: 'Stuxnet-class Engineering Station DLL Hijack & PLC Block Overwrite',
      overallSeverity: 'Critical',
      compositeRiskScore: 98,
    },
  },
  {
    id: 'scen-03',
    name: 'Mirai-class Distributed IIoT DDoS Storm',
    description: 'Massive SYN flood & Telnet credential brute-force across fieldbus sensor controllers',
    incidentData: {
      title: 'Mirai-IIoT Botnet Storm targeting OT Gateway & Sensor Array',
      overallSeverity: 'High',
      compositeRiskScore: 82,
    },
  },
  {
    id: 'scen-04',
    name: 'Normal Smart Factory Production Baseline',
    description: 'Healthy PROFINET/Modbus cyclical polling with 0 active threat alerts and nominal latencies',
    incidentData: {
      title: 'Normal Operational Telemetry (Zero Uncorrelated Threats)',
      overallSeverity: 'Low',
      compositeRiskScore: 12,
    },
  },
];
