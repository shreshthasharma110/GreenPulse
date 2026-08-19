import React, { useState } from "react";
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
  Sun, 
  Lightbulb, 
  BatteryCharging, 
  Thermometer, 
  Activity, 
  MapPin 
} from "lucide-react";

export default function SiteDetailView() {
  const { t, i18n } = useTranslation();
  const { 
    microgrids, 
    selectedSiteId, 
    setSelectedSiteId, 
    currentSite, 
    currentBaseline, 
    simHour 
  } = useMicrogrid();

  const lang = i18n.language || "en";
  const siteName = lang === "or" ? currentSite.nameOr : lang === "hi" ? currentSite.nameHi : currentSite.name;
  const districtName = lang === "or" ? currentSite.districtNameOr : currentSite.districtName;

  const getChartData = () => {
    return currentBaseline.map((b) => {
      const isCurrent = b.hour === simHour;
      const currentSolar = isCurrent ? currentSite.telemetry.solarKw : b.expectedSolarMean;
      const currentDemand = isCurrent ? currentSite.telemetry.demandKw : b.expectedLoadMean;
      
      let soc = 60 + (b.hour > 6 && b.hour < 16 ? (b.hour - 6) * 3.5 : -(b.hour > 16 ? (b.hour - 16) * 4 : 0));
      soc = Math.min(95, Math.max(25, Number(soc.toFixed(1))));

      return {
        time: b.hourLabel,
        solarKw: currentSolar,
        demandKw: currentDemand,
        batterySoC: isCurrent ? currentSite.telemetry.batterySoC : soc,
        baselineExpectedSolar: b.expectedSolarMean
      };
    });
  };

  const chartData = getChartData();
  const { solarKw, demandKw, batterySoC, batteryVoltage, batteryCurrent, cellTempC, inverterEffPct, gridVoltageV } = currentSite.telemetry;

  return (
    <div className="space-y-6">
      
      {/* Site Selector Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold shrink-0 shadow-lg">
            <Activity className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-white">
                {siteName}
              </h2>
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                currentSite.healthStatus === "critical"
                  ? "bg-rose-950/70 text-rose-300 border-rose-500/40"
                  : currentSite.healthStatus === "attention"
                  ? "bg-amber-950/70 text-amber-300 border-amber-500/40"
                  : "bg-emerald-950/70 text-emerald-300 border-emerald-500/40"
              }`}>
                {currentSite.healthStatus}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <span>{districtName} ({currentSite.block})</span>
              <span>•</span>
              <span>Beneficiaries: <strong className="text-emerald-300">{currentSite.householdsServed} Homes</strong></span>
            </p>
          </div>
        </div>

        {/* Switcher Dropdown */}
        <div className="flex items-center gap-2 self-stretch md:self-auto">
          <label className="text-xs font-semibold text-slate-300 whitespace-nowrap">Switch Microgrid:</label>
          <select
            value={selectedSiteId}
            onChange={(e) => setSelectedSiteId(e.target.value)}
            className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-xl px-3.5 py-2 outline-none focus:border-emerald-500 font-semibold shadow-inner w-full md:w-auto"
          >
            {microgrids.map((mg) => (
              <option key={mg.id} value={mg.id} className="bg-slate-900 text-slate-200">
                {mg.districtName} — {mg.name} ({mg.solarCapacityKw} kWp)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Telemetry Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
            <span>{t("solarPower")}</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-300 font-mono">
            {solarKw.toFixed(1)} <span className="text-xs font-normal text-slate-500">kW</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Capacity: {currentSite.solarCapacityKw} kWp</div>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
            <span>{t("villagePower")}</span>
            <Lightbulb className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-extrabold text-sky-300 font-mono">
            {demandKw.toFixed(1)} <span className="text-xs font-normal text-slate-500">kW</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">{currentSite.householdsServed} Tribal Homes</div>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
            <span>{t("batteryStorage")}</span>
            <BatteryCharging className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-300 font-mono">
            {batterySoC.toFixed(1)}%
          </div>
          <div className="text-[10px] text-slate-400 mt-1">{batteryVoltage.toFixed(1)}V • {batteryCurrent.toFixed(1)}A</div>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
            <span>{t("temperature")}</span>
            <Thermometer className="w-4 h-4 text-orange-400" />
          </div>
          <div className={`text-2xl font-extrabold font-mono ${cellTempC > 40 ? 'text-rose-400' : 'text-slate-200'}`}>
            {cellTempC.toFixed(1)} °C
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Eff: {inverterEffPct.toFixed(1)}%</div>
        </div>
      </div>

      {/* 24-Hour Solar & Demand Profile Curve */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>24-HOUR GENERATION VS DEMAND VS BASELINE PROFILE</span>
          </h3>
          <span className="text-xs font-mono text-emerald-400 font-semibold">Sim Time: {String(simHour).padStart(2, '0')}:00</span>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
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
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />
              <Area
                type="monotone"
                dataKey="solarKw"
                name="Measured Solar (kW)"
                fill="#f59e0b"
                fillOpacity={0.3}
                stroke="#fbbf24"
                strokeWidth={2.5}
              />
              <Area
                type="monotone"
                dataKey="baselineExpectedSolar"
                name="Expected Baseline Solar (kW)"
                fill="none"
                stroke="#10b981"
                strokeDasharray="4 4"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="demandKw"
                name="Village Load Demand (kW)"
                fill="#0284c7"
                fillOpacity={0.25}
                stroke="#38bdf8"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
