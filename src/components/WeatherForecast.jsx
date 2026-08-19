import React, { useState } from 'react';
import { 
  Sun, 
  CloudSun, 
  CloudRain, 
  CloudLightning, 
  Wind, 
  Droplets, 
  Thermometer, 
  Sparkles, 
  Compass, 
  Sunset, 
  Sunrise, 
  ShieldAlert, 
  TrendingUp,
  Activity,
  Layers
} from 'lucide-react';

const getWeatherIcon = (condition) => {
  if (condition.includes('Rain') || condition.includes('Storm')) return CloudLightning;
  if (condition.includes('Cloud')) return CloudSun;
  return Sun;
};

export default function WeatherForecast({ weather }) {
  const [viewMode, setViewMode] = useState('hourly'); // 'hourly' | 'daily'

  if (!weather || !weather.current) return null;

  const { current, hourly, daily } = weather;
  const CurrentIcon = getWeatherIcon(current.condition);

  return (
    <div className="rounded-2xl bg-[#111726]/80 border border-slate-800/90 p-5 shadow-lg backdrop-blur-md flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Sun className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              Solar Irradiance & Atmospheric Forecast
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-semibold">
              PV Intelligence
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Global Horizontal Irradiance (GHI), cloud transience & 5-day PV yield forecast
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 p-1 bg-slate-900/90 rounded-xl border border-slate-800 text-xs font-mono">
          <button
            type="button"
            onClick={() => setViewMode('hourly')}
            className={`px-3 py-1 rounded-lg transition-all ${
              viewMode === 'hourly'
                ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            6-Hr Hourly
          </button>
          <button
            type="button"
            onClick={() => setViewMode('daily')}
            className={`px-3 py-1 rounded-lg transition-all ${
              viewMode === 'daily'
                ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            5-Day Outlook
          </button>
        </div>
      </div>

      {/* Main Grid: Current Conditions & Forecast Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Left Column: Live Weather & Solar Indices (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between">
          
          <div>
            {/* Top Weather Hero */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-400">
                  <CurrentIcon className="w-8 h-8 animate-pulse" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white font-mono">
                    {current.tempC}°C
                  </div>
                  <div className="text-xs font-semibold text-slate-300">
                    {current.condition}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono block">Solar GHI</span>
                <span className="text-xl font-extrabold text-emerald-400 font-mono">
                  {current.irradianceGhi}
                </span>
                <span className="text-[10px] text-slate-400 font-mono ml-0.5">W/m²</span>
              </div>
            </div>

            {/* Weather Alert Banner */}
            <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-xs text-emerald-300 font-medium mb-3 flex items-start gap-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span className="text-[11px] leading-relaxed">
                {current.forecastAlert}
              </span>
            </div>
          </div>

          {/* Environmental Sub-metrics 4-grid */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/70 flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Layers className="w-3 h-3 text-cyan-400" />
                Cloud:
              </span>
              <span className="font-bold text-slate-200">{current.cloudCoverPct}%</span>
            </div>

            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/70 flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Sun className="w-3 h-3 text-amber-400" />
                UV Index:
              </span>
              <span className="font-bold text-amber-300">{current.uvIndex}</span>
            </div>

            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/70 flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Wind className="w-3 h-3 text-teal-400" />
                Wind:
              </span>
              <span className="font-bold text-slate-200">{current.windSpeedKmh} km/h</span>
            </div>

            <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/70 flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Droplets className="w-3 h-3 text-blue-400" />
                Humidity:
              </span>
              <span className="font-bold text-slate-200">{current.humidityPct}%</span>
            </div>
          </div>

          {/* Sunrise / Sunset bar */}
          <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <div className="flex items-center gap-1.5 text-amber-300">
              <Sunrise className="w-3.5 h-3.5" />
              <span>Rise: {current.sunrise}</span>
            </div>
            <div className="flex items-center gap-1.5 text-orange-300">
              <Sunset className="w-3.5 h-3.5" />
              <span>Set: {current.sunset}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic Hourly or 5-Day Outlook (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between">
          
          {viewMode === 'hourly' ? (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  Upcoming 6-Hour Solar Irradiance & Estimated Yield
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                  Forecast Model: GFS-PV
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {hourly.map((h, idx) => {
                  const HourIcon = getWeatherIcon(h.condition);
                  return (
                    <div 
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 hover:border-emerald-500/40 transition-all text-center flex flex-col items-center justify-between font-mono"
                    >
                      <span className="text-[11px] font-bold text-slate-300 mb-1">{h.time}</span>
                      <HourIcon className="w-5 h-5 text-emerald-400 my-1" />
                      <span className="text-xs font-extrabold text-white mt-0.5">{h.tempC.toFixed(0)}°C</span>
                      
                      <div className="w-full mt-2 pt-1.5 border-t border-slate-800/80">
                        <span className="text-[10px] text-emerald-400 font-bold block">
                          {h.estimatedKw} kW
                        </span>
                        <span className="text-[9px] text-slate-500 block">
                          {h.ghiWpM2} W/m²
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3.5 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>Irradiance Peak Today: <strong className="text-white">920 W/m² (13:15)</strong></span>
                <span className="text-emerald-400 font-semibold">Atmospheric Clarity: 94%</span>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  5-Day Microgrid Generation Yield Projection
                </span>
                <span className="text-[10px] font-mono text-cyan-400 font-semibold">
                  AI Weather Sync
                </span>
              </div>

              <div className="space-y-2">
                {daily.map((d, idx) => {
                  const DayIcon = getWeatherIcon(d.condition);
                  return (
                    <div 
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between gap-3 text-xs font-mono"
                    >
                      <div className="flex items-center gap-3 w-28">
                        <DayIcon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <div>
                          <span className="font-bold text-slate-200">{d.day}</span>
                          <span className="text-[10px] text-slate-500 block">{d.date}</span>
                        </div>
                      </div>

                      <span className="text-slate-400 text-[11px] hidden sm:inline">
                        {d.condition}
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 text-[10px]">Cloud:</span>
                        <div className="w-12 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-cyan-500 h-full" style={{ width: `${d.cloudCoverPct}%` }} />
                        </div>
                        <span className="text-[10px] text-slate-300 w-7">{d.cloudCoverPct}%</span>
                      </div>

                      <div className="text-right">
                        <span className="font-bold text-emerald-400">{d.expectedYieldKwh} kWh</span>
                        <span className="text-[9px] text-slate-500 block">{d.tempHigh}° / {d.tempLow.toFixed(0)}°C</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
