import React from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Area, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from "recharts";
import { 
  TrendingUp, 
  BatteryCharging, 
  Sun, 
  Clock 
} from "lucide-react";

export default function PredictiveDispatchView() {
  const { t } = useTranslation();
  const { currentSite, currentForecast } = useMicrogrid();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            {t("forecastTitle")}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("forecastSubtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 font-semibold">
            Target: <strong className="text-emerald-400">{currentSite.name}</strong>
          </span>
        </div>
      </div>

      {/* Advisory Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {/* Evening Peak Card */}
        <div className="bg-gradient-to-br from-amber-950/30 via-slate-900/90 to-slate-900/90 border border-amber-500/30 rounded-3xl p-5 shadow-xl space-y-3 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                <BatteryCharging className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono">
                  {t("batteryAdvisoryTitle")}
                </span>
                <h3 className="text-sm font-bold text-white">Peak Demand Storage Rule</h3>
              </div>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-950/80 text-amber-300 font-bold border border-amber-500/40">
              {currentForecast.peakWindow}
            </span>
          </div>

          <p className="text-xs text-slate-200 bg-slate-950/80 p-3 rounded-2xl border border-amber-500/20 leading-relaxed font-semibold">
            "{currentForecast.batteryAdvisoryMessage}"
          </p>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-sans block font-medium">Expected Peak Load</span>
              <span className="text-amber-300 font-extrabold text-sm">{currentForecast.peakDemandMagnitudeKw} kW</span>
            </div>
            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-sans block font-medium">Target Battery Reserve</span>
              <span className="text-emerald-400 font-extrabold text-sm">≥ {currentForecast.recommendedReservePct}% by 6 PM</span>
            </div>
          </div>
        </div>

        {/* Midday Solar Surplus Card */}
        <div className="bg-gradient-to-br from-emerald-950/30 via-slate-900/90 to-slate-900/90 border border-emerald-500/30 rounded-3xl p-5 shadow-xl space-y-3 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  {t("solarSurplusTitle")}
                </span>
                <h3 className="text-sm font-bold text-white">Community Load Optimization</h3>
              </div>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 font-bold border border-emerald-500/40">
              {currentForecast.solarSurplusWindow}
            </span>
          </div>

          <p className="text-xs text-slate-200 bg-slate-950/80 p-3 rounded-2xl border border-emerald-500/20 leading-relaxed font-semibold">
            "{currentForecast.solarSurplusMessage}"
          </p>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-sans block font-medium">Projected Generation</span>
              <span className="text-emerald-300 font-extrabold text-sm">{currentForecast.totalDailySolarKwh} kWh/day</span>
            </div>
            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-sans block font-medium">Projected Fuel Saved</span>
              <span className="text-teal-300 font-extrabold text-sm">{currentForecast.projectedDieselSavingsLiters} Litres</span>
            </div>
          </div>
        </div>

      </div>

      {/* 24-Hour Predictive Curve */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-4">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span>24-HOUR PROJECTED GENERATION VS DEMAND PROFILE</span>
        </h3>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={currentForecast.hourlyForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="hourLabel" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} label={{ value: 'kW', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "12px",
                  fontSize: "12px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
                  color: "#f1f5f9"
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Area
                type="monotone"
                dataKey="predictedSolarKw"
                name="Projected Solar (kW)"
                fill="#f59e0b"
                fillOpacity={0.25}
                stroke="#fbbf24"
                strokeWidth={2.5}
              />
              <Line
                type="monotone"
                dataKey="predictedDemandKw"
                name="Projected Demand (kW)"
                stroke="#38bdf8"
                strokeWidth={2.5}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="netSurplusDeficit"
                name="Net Power Balance (kW)"
                stroke="#34d399"
                strokeDasharray="4 4"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
