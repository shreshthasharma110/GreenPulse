import React, { useState } from 'react';
import { 
  Sliders, 
  Sun, 
  TrendingUp, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  RotateCcw, 
  CloudLightning, 
  Flame, 
  Sparkles,
  Zap
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine 
} from 'recharts';

export default function WhatIfSimulator({ 
  whatIfParams, 
  onUpdateWhatIf, 
  onSetPreset,
  calculateWhatIf,
  currentMetrics
}) {
  const irradianceReduction = whatIfParams?.irradianceReduction || 0;
  const demandIncrease = whatIfParams?.demandIncrease || 0;

  // Real-time calculation
  const projection = calculateWhatIf(irradianceReduction, demandIncrease);

  const handleIrradianceChange = (e) => {
    const val = Number(e.target.value);
    onUpdateWhatIf({ irradianceReduction: val });
  };

  const handleDemandChange = (e) => {
    const val = Number(e.target.value);
    onUpdateWhatIf({ demandIncrease: val });
  };

  const handleReset = () => {
    onUpdateWhatIf({ irradianceReduction: 0, demandIncrease: 0 });
    onSetPreset('normal');
  };

  return (
    <div className="rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md flex flex-col h-full">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Sliders className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              What-If Microgrid Stress Simulator
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Simulate irradiance drops & demand surges to calculate real-time islanded battery runtime
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 text-xs font-mono transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Sliders
        </button>
      </div>

      {/* Quick Scenario Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-xs font-mono text-slate-400 mr-1">Quick Scenarios:</span>
        <button
          type="button"
          onClick={() => onSetPreset('normal')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
            irradianceReduction === 0 && demandIncrease === 0
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold'
              : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-slate-700'
          }`}
        >
          <Sparkles className="w-3 h-3 text-emerald-400" />
          Baseline Normal
        </button>

        <button
          type="button"
          onClick={() => onSetPreset('storm')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
            irradianceReduction === 70 && demandIncrease === 15
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold'
              : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-slate-700'
          }`}
        >
          <CloudLightning className="w-3 h-3 text-amber-400" />
          Severe Storm (-70% Solar)
        </button>

        <button
          type="button"
          onClick={() => onSetPreset('peak_demand')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
            irradianceReduction === 10 && demandIncrease === 60
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 font-semibold'
              : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-slate-700'
          }`}
        >
          <Flame className="w-3 h-3 text-rose-400" />
          Heatwave Peak (+60% Demand)
        </button>
      </div>

      {/* Sliders Grid & Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
        
        {/* Left 6 cols: Sliders */}
        <div className="lg:col-span-6 space-y-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-center">
          
          {/* Slider 1: Solar Irradiance Reduction */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Solar Irradiance Reduction
              </span>
              <span className="font-mono font-bold text-amber-400">
                -{irradianceReduction}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              step="5"
              value={irradianceReduction}
              onChange={handleIrradianceChange}
              className="w-full cursor-pointer accent-amber-400"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>0% (Clear Sky)</span>
              <span>-50% (Overcast)</span>
              <span>-90% (Dense Storm)</span>
            </div>
          </div>

          {/* Slider 2: Demand Increase */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                Facility Demand Increase
              </span>
              <span className="font-mono font-bold text-cyan-400">
                +{demandIncrease}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={demandIncrease}
              onChange={handleDemandChange}
              className="w-full cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>0% (Nominal)</span>
              <span>+50% (High Duty)</span>
              <span>+100% (Maximum Surge)</span>
            </div>
          </div>

          {/* Simulation Output Badges */}
          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-800">
            <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 font-mono">
              <span className="text-[10px] text-slate-400 block">Simulated Solar</span>
              <span className="text-sm font-bold text-emerald-400">{projection.adjustedSolar} kW</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 font-mono">
              <span className="text-[10px] text-slate-400 block">Simulated Load</span>
              <span className="text-sm font-bold text-cyan-400">{projection.adjustedLoad} kW</span>
            </div>
          </div>

        </div>

        {/* Right 6 cols: Dynamic Battery Runtime & Survival KPI */}
        <div className="lg:col-span-6 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between">
          
          <div className="grid grid-cols-2 gap-3 mb-3">
            
            {/* Projected Runtime */}
            <div className="p-3 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Islanded Runtime</span>
              </div>
              <div className="text-xl font-extrabold text-white font-mono">
                {projection.runtimeHours >= 90 ? (
                  <span className="text-emerald-400">Continuous ☀️</span>
                ) : (
                  <>
                    <span className="text-amber-400">{projection.runtimeHours}</span>
                    <span className="text-xs text-slate-400 font-normal">h </span>
                    <span className="text-amber-400">{projection.runtimeMinutes}</span>
                    <span className="text-xs text-slate-400 font-normal">m</span>
                  </>
                )}
              </div>
              <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                Down to 15% reserve limit
              </span>
            </div>

            {/* Islanding Survivability Rate */}
            <div className="p-3 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 border border-cyan-500/30">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Survivability</span>
              </div>
              <div className="text-xl font-extrabold text-cyan-400 font-mono">
                {projection.islandingSurvivalProb}%
              </div>
              <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                Autonomous stability index
              </span>
            </div>

          </div>

          {/* Mini 12-Hour Comparative Projection Chart */}
          <div className="flex-1 min-h-[110px] w-full">
            <div className="text-[10px] font-mono text-slate-400 mb-1 flex items-center justify-between">
              <span>12-Hour Battery SoC Decay Comparison:</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">-- Baseline</span>
                <span className="text-amber-400 font-bold">— Simulated</span>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={95}>
              <LineChart data={projection.projectionTimeline} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="2 2" stroke="#1e293b" />
                <XAxis dataKey="time" hide />
                <YAxis domain={[0, 100]} ticks={[15, 30, 100]} stroke="#64748b" fontSize={9} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d121f', borderColor: '#334155', borderRadius: '8px', fontSize: '11px', fontFamily: 'monospace' }} 
                />
                <ReferenceLine y={30} stroke="#f59e0b" strokeDasharray="3 3" />
                <ReferenceLine y={15} stroke="#f43f5e" strokeDasharray="3 3" />
                <Line type="monotone" dataKey="baselineSoc" name="Baseline SoC" stroke="#64748b" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
                <Line type="monotone" dataKey="simulatedSoc" name="Simulated SoC" stroke="#f59e0b" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>

    </div>
  );
}
