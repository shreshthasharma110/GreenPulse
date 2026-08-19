import React from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from "recharts";
import { 
  AlertOctagon, 
  AlertTriangle, 
  CheckCircle2, 
  Wrench 
} from "lucide-react";

export default function AnomalyIntelligenceView() {
  const { t } = useTranslation();
  const { 
    activeAnomalies, 
    currentSite, 
    currentBaseline, 
    simHour, 
    setActiveTab, 
    resetFleet 
  } = useMicrogrid();

  const baselineChartData = currentBaseline.map(b => ({
    hour: b.hourLabel,
    expectedMean: b.expectedSolarMean,
    upperBound: b.solarUpperBound,
    lowerBound: b.solarLowerBound,
    measured: b.hour === simHour ? currentSite.telemetry.solarKw : b.expectedSolarMean
  }));

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-rose-400" />
            Statistical Baseline Anomaly Intelligence
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Comparing live telemetry against 7-day rolling hourly operating baselines (μ ± 1.5σ)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 font-semibold">
            Active Baseline Faults: <strong className={activeAnomalies.length > 0 ? "text-rose-400" : "text-emerald-400"}>{activeAnomalies.length}</strong>
          </span>
          {activeAnomalies.length > 0 && (
            <button
              onClick={resetFleet}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-900/50 transition-all"
            >
              Reset Fleet
            </button>
          )}
        </div>
      </div>

      {/* Baseline Deviation Curve */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
            {currentSite.name} — STATISTICAL NORMAL ENVELOPE (μ ± 1.5σ) VS LIVE OUTPUT
          </h3>
          <span className="text-xs font-mono text-emerald-400 font-semibold">Confidence: 97.5%</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={baselineChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="hour" stroke="#64748b" fontSize={11} tickLine={false} />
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
                dataKey="upperBound"
                name="Normal Upper Bound (+1.5σ)"
                fill="#064e3b"
                fillOpacity={0.2}
                stroke="#34d399"
                strokeWidth={1}
              />
              <Area
                type="monotone"
                dataKey="lowerBound"
                name="Normal Lower Bound (-1.5σ)"
                fill="#0f172a"
                stroke="#10b981"
                strokeWidth={1}
              />
              <Area
                type="monotone"
                dataKey="measured"
                name="Live Measured Solar (kW)"
                fill="#f59e0b"
                fillOpacity={0.35}
                stroke="#fbbf24"
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Active Detected Anomalies List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
          ACTIVE DETECTED STATISTICAL DEVIATIONS ({activeAnomalies.length})
        </h3>

        {activeAnomalies.length === 0 ? (
          <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-3xl p-6 text-center text-xs text-emerald-300 font-medium">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
            All microgrid sites currently operating nominal within statistical baseline envelope.
          </div>
        ) : (
          activeAnomalies.map((anom) => (
            <div
              key={anom.id}
              className="bg-slate-900/80 backdrop-blur-xl border border-rose-500/40 rounded-3xl p-5 shadow-xl space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center font-bold">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{anom.title}</h4>
                    <span className="text-xs text-slate-400 font-medium">{anom.siteName} ({anom.districtName})</span>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab("maintenance")}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-500 transition-all shadow-md flex items-center gap-1.5 border border-rose-400/30"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>View Auto-Ticket</span>
                </button>
              </div>

              <p className="text-xs text-slate-300 bg-slate-950/80 p-3 rounded-2xl border border-slate-800 leading-relaxed font-medium">
                {anom.description}
              </p>

              <div className="grid grid-cols-3 gap-3 text-xs font-mono">
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 font-sans block">Expected Baseline</span>
                  <span className="text-white font-bold">{anom.expectedValue}</span>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 font-sans block">Measured Live</span>
                  <span className="text-rose-300 font-bold">{anom.measuredValue}</span>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 font-sans block">Deviation</span>
                  <span className="text-rose-300 font-bold">{anom.deviationPct}%</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
