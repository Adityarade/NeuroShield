import React, { useState } from 'react';
import {
  Network,
  Server,
  Cpu,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Activity,
  Layers,
  Terminal,
  Lock,
  Radio,
  Search,
} from 'lucide-react';
import { IndustrialAsset } from '../types';

interface AssetTopologyViewProps {
  assets: IndustrialAsset[];
  onSelectAsset?: (asset: IndustrialAsset) => void;
}

export const AssetTopologyView: React.FC<AssetTopologyViewProps> = ({
  assets,
  onSelectAsset,
}) => {
  const [selectedAssetId, setSelectedAssetId] = useState<string>(assets[0]?.id || 'asset-plc-01');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedAsset = assets.find((a) => a.id === selectedAssetId) || assets[0];

  const filteredAssets = assets.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.ipAddress.includes(searchQuery) ||
      a.zone.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const zones = [
    {
      title: 'Level 3: IT Corporate & Enterprise Network',
      zoneKey: 'IT Corporate (L3)',
      color: 'border-blue-800 bg-blue-950/20 text-blue-300',
    },
    {
      title: 'Level 2.5: Industrial DMZ & Gateway Boundary',
      zoneKey: 'Enterprise DMZ (L2.5)',
      color: 'border-amber-800 bg-amber-950/20 text-amber-300',
    },
    {
      title: 'Level 2: OT Supervisory (SCADA / Engineering)',
      zoneKey: 'OT Supervisory (L2)',
      color: 'border-indigo-800 bg-indigo-950/20 text-indigo-300',
    },
    {
      title: 'Level 1 & 0: Industrial Fieldbus & Control (PLCs)',
      zoneKey: 'Industrial Fieldbus (L1/L0)',
      color: 'border-rose-800 bg-rose-950/20 text-rose-300',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Context Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Network className="w-4 h-4" />
              <span>Purdue Model Industrial Architecture (ISA-95 / IEC 62443)</span>
            </div>
            <h2 className="text-lg font-bold text-slate-100 mt-1">
              Factory IT-OT Asset Inventory & Real-Time Threat Exposure Map
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              NeuroShield continuously monitors asset risk scores across all 4 network zones, tracking lateral movement conduits from perimeter IT laptops down to critical reactor and turbine PLCs.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search asset, IP, or zone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>
      </div>

      {/* Grid: Topology Zones on Left + Selected Asset Inspector on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Purdue Zone Hierarchical Columns */}
        <div className="lg:col-span-2 space-y-4">
          {zones.map((zone) => {
            const zoneAssets = filteredAssets.filter((a) => a.zone === zone.zoneKey);
            return (
              <div
                key={zone.zoneKey}
                className={`border rounded-xl p-4 transition-all ${zone.color}`}
              >
                <div className="flex items-center justify-between mb-3 text-xs font-bold uppercase tracking-wider">
                  <span>{zone.title}</span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {zoneAssets.length} Assets Active
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {zoneAssets.map((asset) => {
                    const isSelected = asset.id === selectedAssetId;
                    return (
                      <div
                        key={asset.id}
                        onClick={() => setSelectedAssetId(asset.id)}
                        className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-slate-900 border-cyan-400 shadow-md shadow-cyan-500/10'
                            : 'bg-slate-950/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-semibold text-slate-200 truncate">
                            {asset.name}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              asset.status === 'Compromised' || asset.status === 'Critical Alert'
                                ? 'bg-rose-950 text-rose-300 border border-rose-800'
                                : asset.status === 'Warning'
                                ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                            }`}
                          >
                            {asset.status}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
                          <span>{asset.ipAddress}</span>
                          <span className="text-slate-300 font-sans">{asset.type}</span>
                        </div>

                        <div className="flex items-center justify-between text-[10px] pt-2 border-t border-slate-800/80">
                          <span className="text-slate-400">
                            Criticality: <strong className="text-slate-200">{asset.criticalityScore}/10</strong>
                          </span>
                          <span className="font-mono text-rose-400 font-bold">
                            Risk: {asset.riskScore}/100
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  {zoneAssets.length === 0 && (
                    <div className="text-xs text-slate-500 italic py-2 col-span-2 text-center">
                      No assets in this zone matching current search query.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Selected Asset Forensic Inspector */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Asset Forensic Inspector</span>
            </h3>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                selectedAsset.status === 'Compromised' || selectedAsset.status === 'Critical Alert'
                  ? 'bg-rose-950 text-rose-300 border border-rose-800'
                  : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
              }`}
            >
              {selectedAsset.status}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="text-[10px] uppercase font-semibold text-slate-400">Device Name</div>
              <div className="text-sm font-bold text-slate-100 mt-0.5">{selectedAsset.name}</div>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono">
              <div>
                <div className="text-[10px] text-slate-400">IP Address</div>
                <div className="text-cyan-300 font-semibold">{selectedAsset.ipAddress}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">MAC Address</div>
                <div className="text-slate-300">{selectedAsset.macAddress}</div>
              </div>
              <div className="mt-2">
                <div className="text-[10px] text-slate-400">Firmware / OS</div>
                <div className="text-slate-300 truncate">{selectedAsset.firmwareVersion}</div>
              </div>
              <div className="mt-2">
                <div className="text-[10px] text-slate-400">Purdue Zone</div>
                <div className="text-slate-300 truncate">{selectedAsset.zone}</div>
              </div>
            </div>

            {/* Risk Calculation Breakdown */}
            <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                <span>Contextual Risk Score</span>
                <span className="text-rose-400 font-mono font-bold text-sm">{selectedAsset.riskScore}/100</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-500 to-rose-500 h-full"
                  style={{ width: `${selectedAsset.riskScore}%` }}
                ></div>
              </div>
              <div className="text-[10px] text-slate-400 leading-relaxed">
                Formula: (Asset Criticality {selectedAsset.criticalityScore} &times; 0.40) + (Zone Exposure &times; 0.35) + (Active Threats: {selectedAsset.activeThreatCount} &times; 0.25)
              </div>
            </div>

            {/* Supported Protocols */}
            <div>
              <div className="text-[10px] uppercase font-semibold text-slate-400 mb-1.5">
                Industrial Protocols & Interfaces
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono">
                {selectedAsset.protocols.map((proto) => (
                  <span
                    key={proto}
                    className="px-2 py-0.5 rounded bg-slate-950 text-cyan-300 border border-slate-800 text-[11px]"
                  >
                    {proto}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
