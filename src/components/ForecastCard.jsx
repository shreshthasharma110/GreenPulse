import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  Sparkles, 
  TrendingUp, 
  ChevronDown, 
  ChevronUp
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";

export default function ForecastCard() {
  const { t } = useTranslation();
  const { currentForecast } = useMicrogrid();
  const [showChart, setShowChart] = useState(false);

  return (
    <div className="bg-gradient-to-r from-amber-950/25 via-slate-900/80 to-slate-900/90 border border-amber-500/30 rounded-3xl p-5 shadow-xl relative overflow-hidden backdrop-blur-xl">
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        {/* Left: Forecast Icon and Main Plain-Language Advisory */}
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 shadow-lg text-2xl">
            🔮
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {t("forecastCardTitle")}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-950/60 border border-amber-500/30 text-amber-300 font-mono font-medium">
                OREDA Rolling μ
              </span>
            </div>
            
            {/* Bold Plain-Language Quote */}
            <p className="text-base md:text-lg font-extrabold text-white mt-1 leading-snug">
              "{t("forecastAdvice")}"
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              {t("forecastSub")}
            </p>
          </div>
        </div>

        {/* Right: Key Target Chips & Chart Toggle */}
        <div className="flex flex-wrap items-center gap-2.5 self-stretch md:self-auto justify-between md:justify-end">
          
          <div className="bg-slate-950/80 border border-amber-500/30 rounded-2xl px-3.5 py-2 text-xs shadow-inner text-left">
            <span className="text-[10px] text-slate-400 block font-medium">{t("expectedPeakTime")}</span>
            <span className="font-mono font-bold text-amber-300">{t("expectedPeakTimeVal")}</span>
          </div>

          <div className="bg-slate-950/80 border border-teal-500/30 rounded-2xl px-3.5 py-2 text-xs shadow-inner text-left">
            <span className="text-[10px] text-slate-400 block font-medium">{t("recommendedReserve")}</span>
            <span className="font-mono font-bold text-teal-300">{t("recommendedReserveVal")}</span>
          </div>

          <button
            onClick={() => setShowChart(!showChart)}
            className="px-3.5 py-2 rounded-2xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all shadow-sm self-stretch sm:self-auto justify-center"
          >
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
            <span>{showChart ? t("hideForecastChart") : t("viewForecastChart")}</span>
            {showChart ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

        </div>

      </div>

      {/* Collapsible 24h Recharts Curve */}
      {showChart && currentForecast && (
        <div className="mt-4 pt-4 border-t border-slate-800/80 animate-fadeIn">
          <div className="text-xs text-slate-400 font-mono mb-2 flex items-center justify-between">
            <span>24-HOUR LOAD DEMAND VS SOLAR GENERATION FORECAST</span>
            <span className="text-emerald-400 font-bold">Peak Demand: {currentForecast.peakDemandMagnitudeKw} kW</span>
          </div>
          
          <div className="h-60 w-full bg-slate-950/80 rounded-2xl p-2 border border-slate-800/80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentForecast.hourlyForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
                <Area
                  type="monotone"
                  dataKey="predictedSolarKw"
                  name="Projected Solar (kW)"
                  fill="#f59e0b"
                  fillOpacity={0.25}
                  stroke="#fbbf24"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="predictedDemandKw"
                  name="Projected Load (kW)"
                  fill="#0284c7"
                  fillOpacity={0.25}
                  stroke="#38bdf8"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

    </div>
  );
}
