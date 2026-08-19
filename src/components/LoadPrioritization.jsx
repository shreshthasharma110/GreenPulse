import React from 'react';
import { 
  ShieldCheck, 
  PowerOff, 
  Power, 
  Lock, 
  AlertTriangle, 
  Server, 
  HeartPulse, 
  Droplets, 
  Radio, 
  Car, 
  Wind, 
  Flame, 
  SunMedium,
  CheckCircle2
} from 'lucide-react';

const iconMap = {
  'crit-icu': HeartPulse,
  'crit-servers': Server,
  'crit-pumps': Droplets,
  'crit-telecom': Radio,
  'noncrit-hvac2': Wind,
  'noncrit-ev': Car,
  'noncrit-water': Flame,
  'noncrit-lighting': SunMedium,
};

export default function LoadPrioritization({ 
  circuits, 
  batterySoC, 
  emergencyLoadShed, 
  autoShedActive, 
  onToggleCircuit 
}) {
  const criticalCircuits = (circuits || []).filter(c => c.category === 'critical');
  const nonCriticalCircuits = (circuits || []).filter(c => c.category === 'non-critical');

  const totalCriticalKw = criticalCircuits.reduce((sum, c) => sum + (c.active ? c.powerKw : 0), 0);
  const totalNonCriticalKw = nonCriticalCircuits.reduce((sum, c) => sum + (!c.isShed && c.active ? c.powerKw : 0), 0);
  const totalShedKw = nonCriticalCircuits.reduce((sum, c) => sum + (c.isShed || !c.active ? c.powerKw : 0), 0);

  return (
    <div className="rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md flex flex-col h-full">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white tracking-tight">
              Load Prioritization & Circuit Breakers
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Critical circuits locked ON • Non-critical auto-shed at &lt; 30% Battery SoC
          </p>
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-2 text-xs font-mono">
          {autoShedActive ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse">
              <PowerOff className="w-3.5 h-3.5" />
              <span>AUTO-SHED ACTIVE ({totalShedKw.toFixed(1)} kW Disconnected)</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>All 8 Circuits Energized</span>
            </div>
          )}
        </div>
      </div>

      {/* Warning Banner if Auto-Shed Triggered */}
      {autoShedActive && (
        <div className="mb-4 p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-center gap-3 text-xs text-rose-200">
          <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0" />
          <div>
            <strong className="font-bold text-rose-300">
              {emergencyLoadShed ? 'Operator Emergency Shed In Effect' : `Battery SoC below 30% (${batterySoC}%)`}
            </strong>
            <span className="block text-slate-300 text-[11px] mt-0.5">
              All secondary non-critical circuits are isolated to protect life-safety systems and maintain microgrid voltage stability.
            </span>
          </div>
        </div>
      )}

      {/* Circuits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1">
        
        {/* Critical Tier */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Lock className="w-3.5 h-3.5" />
              Critical Priority Tier (Locked ON)
            </span>
            <span className="text-xs font-mono text-slate-300 font-bold">
              {totalCriticalKw.toFixed(1)} kW
            </span>
          </div>

          <div className="space-y-2">
            {criticalCircuits.map((circuit) => {
              const IconComponent = iconMap[circuit.id] || Server;
              return (
                <div
                  key={circuit.id}
                  className="p-3 rounded-xl bg-slate-900/80 border border-emerald-500/30 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-200">{circuit.name}</h4>
                      <span className="text-[10px] font-mono text-slate-400">
                        Circuit ID: {circuit.id} • Non-Sheddable
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 font-mono">
                    <span className="font-bold text-emerald-400">{circuit.powerKw} kW</span>
                    <div 
                      className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 cursor-not-allowed"
                      title="Critical Circuit: Interlock Locked ON"
                    >
                      <Lock className="w-3 h-3" />
                      <span className="text-[10px] font-bold">LOCKED</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Non-Critical Tier */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Power className="w-3.5 h-3.5" />
              Non-Critical Tier (Sheddable)
            </span>
            <span className="text-xs font-mono text-slate-300 font-bold">
              {totalNonCriticalKw.toFixed(1)} kW active
            </span>
          </div>

          <div className="space-y-2">
            {nonCriticalCircuits.map((circuit) => {
              const IconComponent = iconMap[circuit.id] || Wind;
              const isPowered = !circuit.isShed && circuit.active;

              return (
                <div
                  key={circuit.id}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 text-xs ${
                    isPowered
                      ? 'bg-slate-900/80 border-slate-700/80 hover:border-slate-600'
                      : 'bg-slate-950/80 border-rose-500/30 opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      isPowered 
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${isPowered ? 'text-slate-200' : 'text-slate-400 line-through'}`}>
                        {circuit.name}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400">
                        {circuit.isShed 
                          ? 'Auto-Shed by EMS Rule' 
                          : circuit.active 
                          ? 'Operational' 
                          : 'Manually Switched OFF'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 font-mono">
                    <span className={`font-bold ${isPowered ? 'text-cyan-300' : 'text-slate-500'}`}>
                      {circuit.powerKw} kW
                    </span>
                    
                    {/* Toggle Button */}
                    <button
                      type="button"
                      disabled={circuit.isShed}
                      onClick={() => onToggleCircuit(circuit.id, !circuit.active)}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all flex items-center gap-1.5 ${
                        circuit.isShed
                          ? 'bg-rose-950/80 text-rose-400 border border-rose-500/30 cursor-not-allowed'
                          : circuit.active
                          ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-700'
                      }`}
                      title={circuit.isShed ? 'Circuit automatically shed by battery/emergency rules' : 'Toggle circuit power'}
                    >
                      {circuit.isShed ? (
                        <>
                          <PowerOff className="w-3 h-3" />
                          SHED
                        </>
                      ) : circuit.active ? (
                        <>
                          <Power className="w-3 h-3 text-emerald-400" />
                          ON
                        </>
                      ) : (
                        <>
                          <PowerOff className="w-3 h-3 text-slate-400" />
                          OFF
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
