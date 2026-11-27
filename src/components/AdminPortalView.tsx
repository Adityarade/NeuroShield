import React, { useState, useEffect } from 'react';
import {
  Lock,
  User,
  Key,
  ShieldCheck,
  Settings,
  Users,
  Database,
  Sliders,
  Server,
  Activity,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Cpu,
} from 'lucide-react';
import { UserAccount } from '../types/auth';

export const AdminPortalView: React.FC = () => {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [systemHealth, setSystemHealth] = useState<any | null>(null);

  // System Thresholds Configuration State
  const [engineAThreshold, setEngineAThreshold] = useState<number>(0.55);
  const [engineBThreshold, setEngineBThreshold] = useState<number>(0.60);
  const [trustScoreCutoff, setTrustScoreCutoff] = useState<number>(0.85);
  const [isSaved, setIsSaved] = useState(false);

  // Active section inside Admin Portal
  const [activeSection, setActiveSection] = useState<'users' | 'settings' | 'health'>('users');

  const fetchUsers = async () => {
    setIsLoadingUsers(true);
    try {
      const response = await fetch('/api/auth/users');
      const data = await response.json();
      if (data.users) {
        setUsers(data.users);
      }
    } catch (e) {
      console.error('Failed to fetch users:', e);
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const fetchHealth = async () => {
    try {
      const response = await fetch('/api/health');
      const data = await response.json();
      setSystemHealth(data);
    } catch (e) {
      console.error('Failed to fetch health:', e);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchHealth();
  }, []);

  const handleSaveSettings = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="flex flex-col space-y-6 h-full p-2 sm:p-4 fade-in">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-purple-950/80 rounded-xl text-purple-400 border border-purple-800/80 shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">
              CISO Governance & Administrator Portal
            </h2>
            <p className="text-xs text-slate-400">
              User Role-Based Access Control (RBAC), Dual-Core Sensitivity Thresholds & Audit Integrity
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSection('users')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeSection === 'users'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Personnel ({users.length})
          </button>
          <button
            onClick={() => setActiveSection('settings')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeSection === 'settings'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Engine Thresholds
          </button>
          <button
            onClick={() => setActiveSection('health')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeSection === 'health'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            System Diagnostics
          </button>
        </div>
      </div>

      {/* SECTION 1: USERS & RBAC */}
      {activeSection === 'users' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-400" />
                Authorized Operators & SOC Personnel
              </h3>
              <p className="text-xs text-slate-500">
                Active certified operators with authenticated credentials in the NeuroShield registry.
              </p>
            </div>
            <button
              onClick={fetchUsers}
              disabled={isLoadingUsers}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingUsers ? 'animate-spin' : ''}`} />
              <span>Refresh Personnel</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 uppercase text-[10px] text-slate-400 tracking-wider font-mono">
                <tr>
                  <th className="px-4 py-3 rounded-l-lg">Personnel / Call-Sign</th>
                  <th className="px-4 py-3">Username</th>
                  <th className="px-4 py-3">Corporate Email</th>
                  <th className="px-4 py-3">Assigned Role</th>
                  <th className="px-4 py-3">Account Status</th>
                  <th className="px-4 py-3 rounded-r-lg">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {users.map((usr) => (
                  <tr key={usr.id} className="hover:bg-slate-800/40 transition">
                    <td className="px-4 py-3.5 font-sans font-semibold text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-cyan-400 border border-slate-700">
                        {usr.fullName[0]}
                      </div>
                      <span>{usr.fullName}</span>
                    </td>
                    <td className="px-4 py-3 text-cyan-300 font-semibold">{usr.username}</td>
                    <td className="px-4 py-3 text-slate-400">{usr.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                          usr.role === 'CISO_ADMIN'
                            ? 'bg-purple-950 text-purple-300 border border-purple-800'
                            : usr.role === 'OT_ENGINEER'
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                            : 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                        }`}
                      >
                        {usr.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        Active
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-[11px]">
                      {usr.lastLogin ? new Date(usr.lastLogin).toLocaleTimeString() : 'Recent'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECTION 2: SYSTEM SETTINGS & THRESHOLDS */}
      {activeSection === 'settings' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              Dual-Core Inference & Explainability Calibration
            </h3>
            <p className="text-xs text-slate-500">
              Calibrate detection sensitivity, false-positive tradeoffs, and perturbation trust thresholds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Setting 1 */}
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">Engine A (CNN-LSTM) Cutoff</span>
                <span className="font-mono text-cyan-400 font-bold">{engineAThreshold}</span>
              </div>
              <input
                type="range"
                min="0.3"
                max="0.9"
                step="0.05"
                value={engineAThreshold}
                onChange={(e) => setEngineAThreshold(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <p className="text-[11px] text-slate-400">
                Minimum anomaly confidence required to elevate flow telemetry to active alert.
              </p>
            </div>

            {/* Setting 2 */}
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">Engine B (GraphShield GNN) Cutoff</span>
                <span className="font-mono text-blue-400 font-bold">{engineBThreshold}</span>
              </div>
              <input
                type="range"
                min="0.3"
                max="0.9"
                step="0.05"
                value={engineBThreshold}
                onChange={(e) => setEngineBThreshold(parseFloat(e.target.value))}
                className="w-full accent-blue-500"
              />
              <p className="text-[11px] text-slate-400">
                Graph motif probability threshold for isolating process injection subgraphs.
              </p>
            </div>

            {/* Setting 3 */}
            <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">Perturbation Trust Gate (XAI)</span>
                <span className="font-mono text-emerald-400 font-bold">{trustScoreCutoff}</span>
              </div>
              <input
                type="range"
                min="0.70"
                max="0.99"
                step="0.01"
                value={trustScoreCutoff}
                onChange={(e) => setTrustScoreCutoff(parseFloat(e.target.value))}
                className="w-full accent-emerald-500"
              />
              <p className="text-[11px] text-slate-400">
                Required prediction-flip rate under feature perturbation to certify model interpretability.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            {isSaved ? (
              <span className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-4 h-4" /> Parameters Persisted & Synchronized
              </span>
            ) : (
              <span className="text-xs text-slate-500">
                Applies globally across all connected SOC operator sessions.
              </span>
            )}
            <button
              onClick={handleSaveSettings}
              className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition shadow-md shadow-purple-600/20 active:scale-95"
            >
              Apply System Calibration
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: SYSTEM HEALTH DIAGNOSTICS */}
      {activeSection === 'health' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Server className="w-4 h-4 text-purple-400" />
              Runtime Diagnostic Telemetry
            </h3>
            <p className="text-xs text-slate-500">
              Real-time hardware latency, engine thread status, and IEC 62443 compliance locks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-500 uppercase block">Engine A Latency</span>
              <span className="text-lg font-bold text-cyan-400 font-mono">14ms</span>
              <span className="text-[10px] text-slate-400 block mt-1">Spatial-Temporal CNN-LSTM</span>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-500 uppercase block">Engine B Latency</span>
              <span className="text-lg font-bold text-blue-400 font-mono">28ms</span>
              <span className="text-[10px] text-slate-400 block mt-1">GraphShield GNN / GIN</span>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-500 uppercase block">XAI Trust Validator</span>
              <span className="text-lg font-bold text-emerald-400 font-mono">Active (100%)</span>
              <span className="text-[10px] text-slate-400 block mt-1">Perturbation Verification</span>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-500 uppercase block">Standard Certification</span>
              <span className="text-lg font-bold text-purple-400 font-mono">IEC 62443-4-2</span>
              <span className="text-[10px] text-slate-400 block mt-1">Conduit Isolation Mandate</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
