import React from 'react';
import { 
  Sun, 
  Zap, 
  BatteryCharging, 
  Battery, 
  BatteryLow,
  Globe, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck, 
  TrendingUp, 
  Flame, 
  Leaf,
  Layers
} from 'lucide-react';

export default function MetricsGrid({ metrics, autoShedActive }) {
  if (!metrics) return null;

  const {
    solarOutputKw = 0,
    solarCapacityKw = 250,
    solarEfficiencyPct = 0,
    todaySolarGeneratedKwh = 1280,

    loadConsumptionKw = 0,
    criticalLoadKw = 0,
    nonCriticalLoadKw = 0,
    peakDemandTodayKw = 184.2,

    batterySoC = 0,
    batteryFlowKw = 0,
    batteryTemperatureC = 26.4,
    batteryHealthPct = 98,

    gridDependencyPct = 0,
    gridFlowKw = 0,
    co2OffsetTodayKg = 428.3,
    currentElectricityTariff = 0.28
  } = metrics;

  // Battery status color & icon
  const isCharging = batteryFlowKw > 0.1;
  const isDischarging = batteryFlowKw < -0.1;

  let batteryColorClass = 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
  let batteryBarClass = 'bg-emerald-500';
  if (batterySoC < 30) {
    batteryColorClass = 'text-rose-400 border-rose-500/30 bg-rose-500/10';
    batteryBarClass = 'bg-rose-500';
  } else if (batterySoC < 50) {
    batteryColorClass = 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    batteryBarClass = 'bg-amber-500';
  }

  // Grid status: importing vs exporting
  const isImporting = gridFlowKw > 0.1;
  const isExporting = gridFlowKw < -0.1;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
      
      {/* 1. Solar Generation Card */}
      <div className="relative overflow-hidden rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md hover:border-emerald-500/40 transition-all group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all pointer-events-none" />
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sun className="w-4 h-4 text-emerald-400" />
            Solar Output
          </span>
          <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            {solarEfficiencyPct}% Eff.
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-extrabold tracking-tight text-white font-mono">
            {solarOutputKw}
          </span>
          <span className="text-sm font-semibold text-slate-400">kW</span>
        </div>

        {/* Capacity Bar */}
        <div className="w-full bg-slate-800 rounded-full h-1.5 mb-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-emerald-500 to-teal-400 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (solarOutputKw / solarCapacityKw) * 100)}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-1 border-t border-slate-800/60">
          <span>Cap: {solarCapacityKw} kW</span>
          <span className="text-slate-300 flex items-center gap-1">
            <Leaf className="w-3 h-3 text-emerald-400" />
            {todaySolarGeneratedKwh} kWh today
          </span>
        </div>
      </div>

      {/* 2. Load Consumption Card */}
      <div className="relative overflow-hidden rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md hover:border-cyan-500/40 transition-all group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all pointer-events-none" />
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-cyan-400" />
            Load Demand
          </span>
          {autoShedActive && (
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse">
              SHED ACTIVE
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-extrabold tracking-tight text-white font-mono">
            {loadConsumptionKw}
          </span>
          <span className="text-sm font-semibold text-slate-400">kW</span>
        </div>

        {/* Breakdown bar: Critical vs Non-Critical */}
        <div className="w-full bg-slate-800 rounded-full h-1.5 mb-3 flex overflow-hidden">
          <div 
            className="bg-cyan-500 h-full transition-all duration-500"
            style={{ width: `${loadConsumptionKw > 0 ? (criticalLoadKw / loadConsumptionKw) * 100 : 50}%` }}
            title={`Critical: ${criticalLoadKw} kW`}
          />
          <div 
            className="bg-slate-600 h-full transition-all duration-500"
            style={{ width: `${loadConsumptionKw > 0 ? (nonCriticalLoadKw / loadConsumptionKw) * 100 : 50}%` }}
            title={`Non-Critical: ${nonCriticalLoadKw} kW`}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-1 border-t border-slate-800/60">
          <span className="text-cyan-300">Crit: {criticalLoadKw} kW</span>
          <span className="text-slate-400">Non-Crit: {nonCriticalLoadKw} kW</span>
        </div>
      </div>

      {/* 3. Battery State of Charge Card */}
      <div className="relative overflow-hidden rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md hover:border-amber-500/40 transition-all group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all pointer-events-none" />
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            {batterySoC < 30 ? (
              <BatteryLow className="w-4 h-4 text-rose-400" />
            ) : isCharging ? (
              <BatteryCharging className="w-4 h-4 text-emerald-400" />
            ) : (
              <Battery className="w-4 h-4 text-amber-400" />
            )}
            Battery SoC
          </span>

          <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded-full border ${batteryColorClass}`}>
            {isCharging ? `+${batteryFlowKw} kW (Chg)` : isDischarging ? `${batteryFlowKw} kW (Dis)` : 'Idle (0 kW)'}
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-extrabold tracking-tight text-white font-mono">
            {batterySoC}
          </span>
          <span className="text-sm font-semibold text-slate-400">%</span>
        </div>

        {/* Battery Bar */}
        <div className="w-full bg-slate-800 rounded-full h-1.5 mb-3 overflow-hidden">
          <div 
            className={`h-1.5 rounded-full transition-all duration-500 ${batteryBarClass}`}
            style={{ width: `${Math.min(100, Math.max(0, batterySoC))}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-1 border-t border-slate-800/60">
          <span>Temp: {batteryTemperatureC}°C</span>
          <span className="text-slate-300">Health: {batteryHealthPct}%</span>
        </div>
      </div>

      {/* 4. Grid Dependency Card */}
      <div className="relative overflow-hidden rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md hover:border-indigo-500/40 transition-all group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all pointer-events-none" />
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-indigo-400" />
            Grid Dependency
          </span>

          <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded-full border ${
            gridDependencyPct > 50 
              ? 'text-amber-300 border-amber-500/30 bg-amber-500/10' 
              : 'text-emerald-300 border-emerald-500/20 bg-emerald-500/10'
          }`}>
            {isImporting ? `Importing ${gridFlowKw} kW` : isExporting ? `Exporting ${Math.abs(gridFlowKw)} kW` : 'Islanded'}
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-extrabold tracking-tight text-white font-mono">
            {gridDependencyPct}
          </span>
          <span className="text-sm font-semibold text-slate-400">%</span>
        </div>

        {/* Dependency Bar */}
        <div className="w-full bg-slate-800 rounded-full h-1.5 mb-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, Math.max(0, gridDependencyPct))}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-1 border-t border-slate-800/60">
          <span>Tariff: ${currentElectricityTariff.toFixed(2)}/kWh</span>
          <span className="text-emerald-400 flex items-center gap-1">
            -{co2OffsetTodayKg} kg CO₂
          </span>
        </div>
      </div>

    </div>
  );
}
