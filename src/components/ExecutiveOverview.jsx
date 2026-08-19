import React from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import PlainLanguageSiteCard from "./PlainLanguageSiteCard";
import ForecastCard from "./ForecastCard";
import { 
  Zap, 
  Sun, 
  Lightbulb, 
  AlertTriangle, 
  CheckCircle2, 
  Wrench, 
  ShieldCheck, 
  ArrowRight
} from "lucide-react";

export default function ExecutiveOverview() {
  const { t } = useTranslation();
  const { 
    microgrids, 
    fleetTotals, 
    alertFeed, 
    selectedDistrictId, 
    setSelectedDistrictId,
    setActiveTab,
    resetFleet,
    pendingTicketsCount
  } = useMicrogrid();

  const filteredMicrogrids = selectedDistrictId
    ? microgrids.filter(m => m.districtId === selectedDistrictId)
    : microgrids;

  return (
    <div className="space-y-6">
      
      {/* 1. Active Plain-Language Anomaly Alert Banner */}
      {alertFeed.length > 0 && (
        <div className="bg-gradient-to-r from-rose-950/50 via-slate-900/90 to-amber-950/40 border border-rose-500/40 rounded-3xl p-5 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-fadeIn backdrop-blur-xl">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0 text-xl">
              ⚠️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-rose-300 uppercase tracking-wider font-mono">
                  {t("anomalyAlertPrefix")}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-200 font-bold border border-rose-500/30">
                  {alertFeed[0].siteName} ({alertFeed[0].districtName})
                </span>
              </div>
              <p className="text-base font-extrabold text-white mt-0.5">
                {alertFeed[0].siteId === "mg-mbj-02" ? t("anomalySolarUnit024") : alertFeed[0].title}
              </p>
              <p className="text-xs text-slate-300 mt-0.5 font-medium">
                {t("anomalyNonClaim")} • {alertFeed[0].message}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
            <button
              onClick={() => setActiveTab("maintenance")}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-950 flex items-center gap-1.5 transition-all active:scale-95 border border-rose-400/30"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>{t("viewTicket")}</span>
            </button>
            <button
              onClick={resetFleet}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all shadow-sm"
            >
              {t("markResolved")}
            </button>
          </div>
        </div>
      )}

      {/* 2. District Summary & Fleet KPI Overview */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-4">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              {t("districtSummaryTitle")}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 font-medium">
              OREDA 5-District Rural Microgrid Fleet
            </p>
          </div>

          {/* District Quick Filter Chips */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/80 p-1 rounded-2xl border border-slate-800 text-xs">
            <button
              onClick={() => setSelectedDistrictId(null)}
              className={`px-3 py-1 rounded-xl font-semibold transition-all ${
                !selectedDistrictId ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t("allDistricts")} (5)
            </button>
            <button
              onClick={() => setSelectedDistrictId("mayurbhanj")}
              className={`px-2.5 py-1 rounded-xl font-semibold transition-all ${
                selectedDistrictId === "mayurbhanj" ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mayurbhanj
            </button>
            <button
              onClick={() => setSelectedDistrictId("koraput")}
              className={`px-2.5 py-1 rounded-xl font-semibold transition-all ${
                selectedDistrictId === "koraput" ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Koraput
            </button>
            <button
              onClick={() => setSelectedDistrictId("sundargarh")}
              className={`px-2.5 py-1 rounded-xl font-semibold transition-all ${
                selectedDistrictId === "sundargarh" ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sundargarh
            </button>
            <button
              onClick={() => setSelectedDistrictId("kalahandi")}
              className={`px-2.5 py-1 rounded-xl font-semibold transition-all ${
                selectedDistrictId === "kalahandi" ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Kalahandi
            </button>
            <button
              onClick={() => setSelectedDistrictId("keonjhar")}
              className={`px-2.5 py-1 rounded-xl font-semibold transition-all ${
                selectedDistrictId === "keonjhar" ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Keonjhar
            </button>
          </div>
        </div>

        {/* 6 High-Level Metric Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          
          {/* 1. Healthy Sites */}
          <div className="bg-emerald-950/30 border border-emerald-500/25 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1 font-medium">
              <span>{t("healthySites")}</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-extrabold text-emerald-300 font-mono">
              {fleetTotals.healthyCount} <span className="text-xs text-slate-500 font-normal">/ 5</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-medium mt-0.5">Normal Operation</div>
          </div>

          {/* 2. Attention Needed */}
          <div className={`rounded-2xl p-3.5 border ${fleetTotals.attentionCount > 0 ? 'bg-amber-950/40 border-amber-500/40' : 'bg-slate-950/60 border-slate-800'}`}>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1 font-medium">
              <span>{t("attentionSites")}</span>
              <AlertTriangle className={`w-4 h-4 ${fleetTotals.attentionCount > 0 ? 'text-amber-400 animate-pulse' : 'text-slate-600'}`} />
            </div>
            <div className={`text-2xl font-extrabold font-mono ${fleetTotals.attentionCount > 0 ? 'text-amber-300' : 'text-slate-400'}`}>
              {fleetTotals.attentionCount}
            </div>
            <div className="text-[10px] text-slate-400 font-medium mt-0.5">Mild Deviations</div>
          </div>

          {/* 3. Critical Alerts */}
          <div className={`rounded-2xl p-3.5 border ${fleetTotals.criticalCount > 0 ? 'bg-rose-950/40 border-rose-500/40' : 'bg-slate-950/60 border-slate-800'}`}>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1 font-medium">
              <span>{t("criticalSites")}</span>
              <AlertTriangle className={`w-4 h-4 ${fleetTotals.criticalCount > 0 ? 'text-rose-400 animate-bounce' : 'text-slate-600'}`} />
            </div>
            <div className={`text-2xl font-extrabold font-mono ${fleetTotals.criticalCount > 0 ? 'text-rose-300' : 'text-slate-400'}`}>
              {fleetTotals.criticalCount}
            </div>
            <div className="text-[10px] text-slate-400 font-medium mt-0.5">Action Required</div>
          </div>

          {/* 4. Total Solar */}
          <div className="bg-amber-950/30 border border-amber-500/25 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1 font-medium">
              <span>{t("totalSolar")}</span>
              <Sun className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-amber-300 font-mono">
              {fleetTotals.liveSolarKw.toFixed(1)} <span className="text-xs text-slate-400 font-normal">kW</span>
            </div>
            <div className="text-[10px] text-slate-400 font-medium mt-0.5">Fleet Solar Output</div>
          </div>

          {/* 5. Total Consumption */}
          <div className="bg-sky-950/30 border border-sky-500/25 rounded-2xl p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1 font-medium">
              <span>{t("totalConsumption")}</span>
              <Lightbulb className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-2xl font-extrabold text-sky-300 font-mono">
              {fleetTotals.liveDemandKw.toFixed(1)} <span className="text-xs text-slate-400 font-normal">kW</span>
            </div>
            <div className="text-[10px] text-slate-400 font-medium mt-0.5">815 Tribal Homes</div>
          </div>

          {/* 6. Active Tickets */}
          <div className={`rounded-2xl p-3.5 border ${pendingTicketsCount > 0 ? 'bg-amber-950/40 border-amber-500/40' : 'bg-slate-950/60 border-slate-800'}`}>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1 font-medium">
              <span>{t("activeFaults")}</span>
              <Wrench className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-amber-300 font-mono">
              {pendingTicketsCount}
            </div>
            <div className="text-[10px] text-slate-400 font-medium mt-0.5">Work Orders</div>
          </div>

        </div>

      </div>

      {/* 3. Actionable Forecast Card */}
      <ForecastCard />

      {/* 4. 5 Microgrid Site Cards Grid (Low-Literacy Friendly) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>OREDA MICROGRID SITE UNITS ({filteredMicrogrids.length})</span>
          </h2>
          <button
            onClick={() => setActiveTab("map")}
            className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1"
          >
            <span>{t("tabMap")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMicrogrids.map((site) => (
            <PlainLanguageSiteCard key={site.id} site={site} />
          ))}
        </div>
      </div>

    </div>
  );
}
