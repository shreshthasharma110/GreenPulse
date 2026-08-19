import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { TrendingUp, Clock, Eye, EyeOff } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0d121f]/95 border border-slate-700/80 p-3 rounded-xl shadow-2xl backdrop-blur-md text-xs font-mono">
        <div className="text-slate-400 font-semibold mb-2 border-b border-slate-800 pb-1 flex items-center justify-between">
          <span>Time: {label}</span>
          <span className="text-[10px] text-slate-500">24-hr Dispatch</span>
        </div>
        <div className="space-y-1.5">
          {payload.map((entry, index) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <div 
                  className="w-2.5 h-2.5 rounded-sm"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-slate-300 capitalize">{entry.name}:</span>
              </div>
              <span className="font-bold text-white">
                {entry.value} kW
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export default function EnergyFlowChart({ historicalData }) {
  const [timeRange, setTimeRange] = useState('24h'); // '6h' | '12h' | '24h'
  const [activeSeries, setActiveSeries] = useState({
    solar: true,
    load: true,
    battery: false,
    grid: false,
  });

  const toggleSeries = (key) => {
    setActiveSeries(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Slice data based on selected time window
  let displayedData = historicalData || [];
  if (timeRange === '6h') {
    displayedData = displayedData.slice(-6);
  } else if (timeRange === '12h') {
    displayedData = displayedData.slice(-12);
  }

  return (
    <div className="rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md flex flex-col justify-between">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Real-Time Generation vs Demand
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              24-Hour Profile
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Photovoltaic output vs total load demand curve with active dispatch
          </p>
        </div>

        {/* Time Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-xl border border-slate-800 self-stretch sm:self-auto justify-end">
          {['6h', '12h', '24h'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-2.5 py-1 text-xs font-mono font-medium rounded-lg transition-all ${
                timeRange === range
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {range.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Series Toggles */}
      <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-mono">
        <button
          onClick={() => toggleSeries('solar')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
            activeSeries.solar
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-900/50 border-slate-800 text-slate-500 line-through'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          Solar Generation
        </button>

        <button
          onClick={() => toggleSeries('load')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
            activeSeries.load
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              : 'bg-slate-900/50 border-slate-800 text-slate-500 line-through'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-amber-400"></span>
          Load Demand
        </button>

        <button
          onClick={() => toggleSeries('battery')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
            activeSeries.battery
              ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
              : 'bg-slate-900/50 border-slate-800 text-slate-500'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          BESS Dispatch
        </button>

        <button
          onClick={() => toggleSeries('grid')}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
            activeSeries.grid
              ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-300'
              : 'bg-slate-900/50 border-slate-800 text-slate-500'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
          Grid Exchange
        </button>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={displayedData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="solarGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.45}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="loadGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="batteryGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0}/>
              </linearGradient>
              <linearGradient id="gridGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            
            <XAxis 
              dataKey="time" 
              stroke="#64748b" 
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
            />
            
            <YAxis 
              stroke="#64748b" 
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
              tickFormatter={(v) => `${v} kW`}
            />

            <Tooltip content={<CustomTooltip />} />

            {activeSeries.solar && (
              <Area 
                type="monotone" 
                dataKey="solarKw" 
                name="Solar Generation"
                stroke="#10b981" 
                strokeWidth={2.5}
                fillOpacity={1} 
                fill="url(#solarGradient)" 
              />
            )}

            {activeSeries.load && (
              <Area 
                type="monotone" 
                dataKey="loadKw" 
                name="Total Load Demand"
                stroke="#f59e0b" 
                strokeWidth={2}
                strokeDasharray="4 2"
                fillOpacity={1} 
                fill="url(#loadGradient)" 
              />
            )}

            {activeSeries.battery && (
              <Area 
                type="monotone" 
                dataKey="batteryFlowKw" 
                name="Battery Dispatch"
                stroke="#06b6d4" 
                strokeWidth={1.5}
                fillOpacity={1} 
                fill="url(#batteryGradient)" 
              />
            )}

            {activeSeries.grid && (
              <Area 
                type="monotone" 
                dataKey="gridExchangeKw" 
                name="Grid Exchange"
                stroke="#6366f1" 
                strokeWidth={1.5}
                fillOpacity={1} 
                fill="url(#gridGradient)" 
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
