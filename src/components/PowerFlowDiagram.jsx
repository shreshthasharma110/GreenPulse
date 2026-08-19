import React from 'react';
import { Sun, BatteryCharging, Battery, Factory, Globe, ArrowRight, Zap, RefreshCw } from 'lucide-react';

export default function PowerFlowDiagram({ metrics, autoShedActive }) {
  if (!metrics) return null;

  const {
    solarOutputKw = 0,
    loadConsumptionKw = 0,
    criticalLoadKw = 0,
    nonCriticalLoadKw = 0,
    batterySoC = 0,
    batteryFlowKw = 0,
    gridFlowKw = 0
  } = metrics;

  const isCharging = batteryFlowKw > 0.1;
  const isDischarging = batteryFlowKw < -0.1;
  const isImporting = gridFlowKw > 0.1;
  const isExporting = gridFlowKw < -0.1;

  return (
    <div className="rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" />
            Live Microgrid Power Topology & Dispatch Flow
          </h3>
          <p className="text-xs text-slate-400">Autonomous energy routing across active nodes</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-mono font-medium text-slate-300">Synchronized Bus</span>
        </div>
      </div>

      {/* Grid Flow Graphic */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center py-2">
        
        {/* Node 1: Solar */}
        <div className="flex flex-col items-center p-3.5 rounded-xl bg-slate-900/90 border border-emerald-500/30 text-center relative overflow-hidden group">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 mb-2">
            <Sun className="w-6 h-6 animate-pulse" />
          </div>
          <span className="text-xs font-semibold text-slate-300">Solar Array</span>
          <span className="text-lg font-extrabold font-mono text-emerald-400">{solarOutputKw} kW</span>
          <span className="text-[10px] text-slate-500 font-mono">Photovoltaic</span>
        </div>

        {/* Node 2: Battery BESS */}
        <div className="flex flex-col items-center p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/30 text-center relative overflow-hidden group">
          <div className={`p-2.5 rounded-xl mb-2 ${
            isCharging ? 'bg-emerald-500/10 text-emerald-400' : isDischarging ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-800 text-slate-400'
          }`}>
            {isCharging ? <BatteryCharging className="w-6 h-6" /> : <Battery className="w-6 h-6" />}
          </div>
          <span className="text-xs font-semibold text-slate-300">BESS Storage</span>
          <span className="text-lg font-extrabold font-mono text-amber-400">{batterySoC}%</span>
          <span className="text-[10px] text-slate-400 font-mono">
            {isCharging ? `Charging +${batteryFlowKw} kW` : isDischarging ? `Discharging ${batteryFlowKw} kW` : 'Idle 0 kW'}
          </span>
        </div>

        {/* Central Core: Microgrid Inverter & Dispatch Router */}
        <div className="flex flex-col items-center p-3.5 rounded-xl bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/40 text-center shadow-lg shadow-cyan-950/30 relative">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 mb-2 ring-1 ring-cyan-500/30">
            <Zap className="w-6 h-6 text-cyan-400" />
          </div>
          <span className="text-xs font-bold text-white">Central EMS Hub</span>
          <span className="text-xs font-mono text-cyan-300 font-semibold mt-0.5">Autonomous</span>
          <span className="text-[10px] text-slate-400 font-mono">AI Dispatch Engine</span>
        </div>

        {/* Node 4: Loads */}
        <div className="flex flex-col items-center p-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-center relative overflow-hidden group">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 mb-2">
            <Factory className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-300">Facility Demand</span>
            {autoShedActive && (
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                SHED
              </span>
            )}
          </div>
          <span className="text-lg font-extrabold font-mono text-cyan-400">{loadConsumptionKw} kW</span>
          <span className="text-[10px] text-slate-400 font-mono">
            Crit: {criticalLoadKw} | Non-Crit: {nonCriticalLoadKw}
          </span>
        </div>

        {/* Node 5: Utility Grid */}
        <div className="flex flex-col items-center p-3.5 rounded-xl bg-slate-900/90 border border-indigo-500/30 text-center relative overflow-hidden group">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 mb-2">
            <Globe className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold text-slate-300">Utility Grid</span>
          <span className="text-lg font-extrabold font-mono text-indigo-400">
            {isImporting ? `+${gridFlowKw} kW` : isExporting ? `${gridFlowKw} kW` : '0 kW'}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">
            {isImporting ? 'Grid Import' : isExporting ? 'Grid Export' : 'Zero Net Exchange'}
          </span>
        </div>

      </div>
    </div>
  );
}
