import React, { useState } from 'react';
import {
  Layers,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  Share2,
  Activity,
  Zap,
  Info,
  ArrowRight,
  TrendingDown,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from 'recharts';
import { EngineAResult, EngineBResult, PerturbationResult } from '../types';
import { runCustomPerturbationTest } from '../utils/engineSimulators';

interface ExplainabilityTrustLabProps {
  engineA: EngineAResult;
  engineB: EngineBResult;
}

export const ExplainabilityTrustLab: React.FC<ExplainabilityTrustLabProps> = ({
  engineA,
  engineB,
}) => {
  const [selectedEngine, setSelectedEngine] = useState<'ENGINE_A' | 'ENGINE_B'>('ENGINE_A');

  // Interactive Perturbation State for Engine A
  const [engineAPerturbations, setEngineAPerturbations] = useState<{ [key: string]: boolean }>({
    'Destination Port Entropy': true,
    'Connection Duration': true,
    'Flow Byte Rate': true,
  });

  // Interactive Perturbation State for Engine B
  const [engineBPerturbations, setEngineBPerturbations] = useState<{ [key: string]: boolean }>({
    VirtualAllocEx: true,
    WriteProcessMemory: true,
    CreateRemoteThread: false,
  });

  const [liveTestResult, setLiveTestResult] = useState<PerturbationResult | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const handleRunPerturbationTest = () => {
    setIsTesting(true);
    setTimeout(() => {
      if (selectedEngine === 'ENGINE_A') {
        const modified = Object.entries(engineAPerturbations).map(([name, isChecked]) => ({
          name,
          originalVal: 1,
          newVal: isChecked ? 0.2 : 4.88,
        }));
        const res = runCustomPerturbationTest('ENGINE_A', modified);
        setLiveTestResult(res);
      } else {
        const modified = Object.entries(engineBPerturbations).map(([name, isChecked]) => ({
          name,
          originalVal: true,
          newVal: !isChecked,
        }));
        const res = runCustomPerturbationTest('ENGINE_B', modified);
        setLiveTestResult(res);
      }
      setIsTesting(false);
    }, 400);
  };

  // Prepare chart data for Engine A SHAP vs LIME
  const shapLimeComparisonData = engineA.flowFeatures.map((feat) => ({
    name: feat.name,
    shap: feat.shapValue,
    lime: feat.limeWeight,
    value: `${feat.value} ${feat.unit}`,
  }));

  const currentPerturbationData =
    liveTestResult ||
    (selectedEngine === 'ENGINE_A' ? engineA.perturbationTest : engineB.perturbationTest);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Section 10: Validated Explainability & Trust Layer</span>
            </div>
            <h2 className="text-lg font-bold text-slate-100 mt-1">
              Multi-Method XAI (SHAP, LIME, GNNExplainer) + Perturbation Trust Scoring
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Research Gap Resolved (Gaspar et al., 2024): SHAP and LIME can diverge on identical instances. NeuroShield bridges this by running both methods, displaying the concordance index, and applying our original <strong>Perturbation-Based Trust Validator</strong> to test whether explanations are truly load-bearing.
            </p>
          </div>

          {/* Engine Selector */}
          <div className="flex items-center space-x-2 bg-slate-950 p-1 rounded-lg border border-slate-800 shrink-0">
            <button
              onClick={() => {
                setSelectedEngine('ENGINE_A');
                setLiveTestResult(null);
              }}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition ${
                selectedEngine === 'ENGINE_A'
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Engine A (Network Flow XAI)
            </button>
            <button
              onClick={() => {
                setSelectedEngine('ENGINE_B');
                setLiveTestResult(null);
              }}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition ${
                selectedEngine === 'ENGINE_B'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Engine B (GNN Graph XAI)
            </button>
          </div>
        </div>
      </div>

      {/* Trust Score & Concordance Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md flex items-center justify-between">
          <div>
            <div className="text-xs uppercase text-slate-400 font-semibold">
              Perturbation Trust Score
            </div>
            <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">
              {(currentPerturbationData.trustScore * 100).toFixed(0)}%
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Flip Rate: {currentPerturbationData.flipRatePercentage}% across test trials
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-800 flex items-center justify-center text-emerald-300">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md flex items-center justify-between">
          <div>
            <div className="text-xs uppercase text-slate-400 font-semibold">
              SHAP vs LIME Agreement
            </div>
            <div className="text-2xl font-bold text-cyan-400 mt-1 font-mono">
              {(
                (selectedEngine === 'ENGINE_A'
                  ? engineA.shapLimeAgreement
                  : engineB.shapLimeAgreement) * 100
              ).toFixed(0)}
              %
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              High Concordance (Both highlight top 3 features)
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-800 flex items-center justify-center text-cyan-300">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md flex items-center justify-between">
          <div>
            <div className="text-xs uppercase text-slate-400 font-semibold">
              Explanation Validity Status
            </div>
            <div className="text-sm font-bold text-slate-100 mt-1 truncate">
              {currentPerturbationData.explanationValidity}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Top features causally drive model decision
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-950/80 border border-blue-800 flex items-center justify-center text-blue-300">
            <Zap className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Explainability Visualizer */}
      {selectedEngine === 'ENGINE_A' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Feature Attribution Bar Chart (SHAP vs LIME) */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex flex-wrap items-center gap-2">
                  <span>Engine A: SHAP vs LIME Feature Importance</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 whitespace-nowrap shrink-0">
                    Base Value: {engineA.shapBaseValue} &rarr; Prediction: {engineA.shapPredictionValue}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Positive values indicate features pushing verdict towards Attack classification
                </p>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={shapLimeComparisonData} layout="vertical" margin={{ top: 8, left: 10, right: 24, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#94a3b8" tick={{ fontSize: 11 }} domain={[0, 0.45]} />
                  <YAxis type="category" dataKey="name" width={185} stroke="#94a3b8" tick={{ fontSize: 11, fill: '#cbd5e1' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  />
                  <Bar dataKey="shap" name="SHAP Value (Game-Theoretic)" fill="#06b6d4" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="lime" name="LIME Weight (Surrogate Linear)" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
              <div className="bg-slate-950 p-3 rounded border border-slate-800">
                <span className="text-cyan-400 font-bold">SHAP Calculation:</span>
                <p className="text-slate-400 mt-1 text-[11px]">
                  Calculates Shapley values over all possible feature subsets. Destination Port Entropy (+0.36) is the leading contributor.
                </p>
              </div>
              <div className="bg-slate-950 p-3 rounded border border-slate-800">
                <span className="text-blue-400 font-bold">LIME Independent Check:</span>
                <p className="text-slate-400 mt-1 text-[11px]">
                  Samples 1,000 local Gaussian perturbations. Matches SHAP on top 3 features with 89% rank concordance.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Perturbation Sandbox */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Perturbation Testing Sandbox</span>
                </h3>
                <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 whitespace-nowrap shrink-0">
                  Novel Research Layer
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Select features to systematically replace with benign baseline values and observe if the model verdict flips:
              </p>

              <div className="space-y-2.5 mb-4">
                {Object.keys(engineAPerturbations).map((featName) => (
                  <label
                    key={featName}
                    className="flex items-center justify-between p-2.5 bg-slate-950 rounded-lg border border-slate-800 cursor-pointer hover:border-cyan-500/40 text-xs"
                  >
                    <span className="text-slate-200 font-medium">{featName}</span>
                    <input
                      type="checkbox"
                      checked={engineAPerturbations[featName]}
                      onChange={(e) =>
                        setEngineAPerturbations({
                          ...engineAPerturbations,
                          [featName]: e.target.checked,
                        })
                      }
                      className="accent-cyan-500 w-4 h-4 rounded cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <button
                disabled={isTesting}
                onClick={handleRunPerturbationTest}
                className="w-full py-2 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition flex items-center justify-center gap-2 shadow-md"
              >
                {isTesting ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                    <span>Perturbing & Re-Inferencing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Run Perturbation Test (100 Trials)</span>
                  </>
                )}
              </button>

              <div className="mt-3 p-3 bg-slate-950 rounded-lg border border-slate-800 text-[11px] text-slate-300">
                <div className="flex justify-between font-semibold">
                  <span>Verdict Flip:</span>
                  <span className={currentPerturbationData.flippedVerdict ? 'text-emerald-400' : 'text-rose-400'}>
                    {currentPerturbationData.flippedVerdict ? 'FLIPPED TO NORMAL' : 'Verdict Unchanged'}
                  </span>
                </div>
                <div className="flex justify-between mt-1 text-slate-400">
                  <span>Original Confidence:</span>
                  <span>{(currentPerturbationData.originalConfidence * 100).toFixed(0)}%</span>
                </div>
                <div className="flex justify-between mt-0.5 text-slate-400">
                  <span>Perturbed Confidence:</span>
                  <span className="text-cyan-300 font-bold">
                    {(currentPerturbationData.perturbedConfidence * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ENGINE B: Graph GNN Subgraph & Influential Motifs */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* GNN Subgraph & Attention Map */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span>Engine B: GNNExplainer Influential Subgraph & API Transitions</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                    GraphShield GIN
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Highlighted edges represent high attention weights driving the malicious verdict
                </p>
              </div>
            </div>

            {/* Interactive Graph Nodes Representation */}
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
              <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span>Markov API Transition Sequence:</span>
                <span className="text-[11px] text-indigo-400 font-mono">
                  Identified Motif: {engineB.subgraph.identifiedMotif}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {engineB.subgraph.nodes.map((node) => (
                  <div
                    key={node.id}
                    className={`p-3 rounded-lg border flex items-center justify-between ${
                      node.isInfluential
                        ? 'bg-rose-950/30 border-rose-700/70 text-rose-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <div>
                      <div className="font-mono text-xs font-bold flex items-center gap-1.5">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            node.isInfluential ? 'bg-rose-500 animate-pulse' : 'bg-slate-600'
                          }`}
                        ></span>
                        {node.name}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Cluster {node.clusterId} ({node.category}) • Freq: {node.frequency}x
                      </div>
                    </div>
                    <div className="text-right font-mono text-xs">
                      <span className="font-bold text-indigo-300">
                        {node.shapWeight ? `+${node.shapWeight}` : '0.05'}
                      </span>
                      <div className="text-[9px] text-slate-500 uppercase">Attention</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Graph Edges Flow */}
            <div className="mt-4 bg-slate-950 p-3.5 rounded-lg border border-slate-800">
              <div className="text-xs font-bold text-slate-300 mb-2">
                GNNExplainer Critical Transition Paths (Markov Probability):
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                {engineB.subgraph.edges.map((edge, idx) => (
                  <span
                    key={idx}
                    className={`px-2.5 py-1 rounded border flex items-center gap-1 ${
                      edge.isInfluential
                        ? 'bg-indigo-950 text-indigo-300 border-indigo-700 font-semibold'
                        : 'bg-slate-900 text-slate-500 border-slate-800'
                    }`}
                  >
                    {edge.source} &rarr; {edge.target} ({(edge.probability * 100).toFixed(0)}%)
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Engine B Perturbation Testing */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>Sub-Graph Node Perturbation</span>
                </h3>
                <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 whitespace-nowrap shrink-0">
                  GNN Robustness
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Remove critical API nodes from the graph to measure whether the GNN verdict collapses to Benign:
              </p>

              <div className="space-y-2.5 mb-4">
                {Object.keys(engineBPerturbations).map((nodeName) => (
                  <label
                    key={nodeName}
                    className="flex items-center justify-between p-2.5 bg-slate-950 rounded-lg border border-slate-800 cursor-pointer hover:border-indigo-500/40 text-xs"
                  >
                    <span className="text-slate-200 font-medium">Remove: {nodeName}</span>
                    <input
                      type="checkbox"
                      checked={engineBPerturbations[nodeName]}
                      onChange={(e) =>
                        setEngineBPerturbations({
                          ...engineBPerturbations,
                          [nodeName]: e.target.checked,
                        })
                      }
                      className="accent-indigo-500 w-4 h-4 rounded cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <button
                disabled={isTesting}
                onClick={handleRunPerturbationTest}
                className="w-full py-2 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition flex items-center justify-center gap-2 shadow-md"
              >
                {isTesting ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                    <span>Rebuilding Markov Graph & Classifying...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Run Graph Perturbation Test</span>
                  </>
                )}
              </button>

              <div className="mt-3 p-3 bg-slate-950 rounded-lg border border-slate-800 text-[11px] text-slate-300">
                <div className="flex justify-between font-semibold">
                  <span>Verdict Flip:</span>
                  <span className={currentPerturbationData.flippedVerdict ? 'text-emerald-400' : 'text-rose-400'}>
                    {currentPerturbationData.flippedVerdict ? 'FLIPPED TO BENIGN' : 'Verdict Unchanged'}
                  </span>
                </div>
                <div className="flex justify-between mt-1 text-slate-400">
                  <span>Original Confidence:</span>
                  <span>{(currentPerturbationData.originalConfidence * 100).toFixed(0)}%</span>
                </div>
                <div className="flex justify-between mt-0.5 text-slate-400">
                  <span>Perturbed Confidence:</span>
                  <span className="text-indigo-300 font-bold">
                    {(currentPerturbationData.perturbedConfidence * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
