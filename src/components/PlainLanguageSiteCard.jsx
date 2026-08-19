import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  Sun, 
  Lightbulb, 
  BatteryCharging, 
  ChevronDown, 
  ChevronUp, 
  Wrench, 
  AlertTriangle, 
  CheckCircle2, 
  MapPin, 
  ArrowRight
} from "lucide-react";

export default function PlainLanguageSiteCard({ site }) {
  const { t, i18n } = useTranslation();
  const { setSelectedSiteId, setActiveTab, toggleCircuit } = useMicrogrid();
  const [showTech, setShowTech] = useState(false);

  const lang = i18n.language || "en";
  const siteName = lang === "or" ? site.nameOr : lang === "hi" ? site.nameHi : site.name;
  const districtName = lang === "or" ? site.districtNameOr : site.districtName;

  const isHealthy = site.healthStatus === "healthy";
  const isAttention = site.healthStatus === "attention";
  const isCritical = site.healthStatus === "critical";

  const { solarKw, demandKw, batterySoC, batteryVoltage, batteryCurrent, cellTempC, inverterEffPct, gridVoltageV } = site.telemetry;

  const netKw = solarKw - demandKw;
  const isCharging = netKw >= 0;

  let borderClass = "border-slate-800/80 hover:border-emerald-500/40";
  let statusBadge = "bg-emerald-950/60 text-emerald-300 border-emerald-500/30";
  let statusText = t("statusHealthy");
  let statusIcon = <CheckCircle2 className="w-4 h-4 text-emerald-400" />;

  if (isAttention) {
    borderClass = "border-amber-500/50 bg-amber-950/15";
    statusBadge = "bg-amber-950/60 text-amber-300 border-amber-500/40";
    statusText = t("statusAttention");
    statusIcon = <AlertTriangle className="w-4 h-4 text-amber-400 animate-pulse" />;
  } else if (isCritical) {
    borderClass = "border-rose-500/60 bg-rose-950/20 ring-1 ring-rose-500/40";
    statusBadge = "bg-rose-950/70 text-rose-300 border-rose-500/40";
    statusText = t("statusCritical");
    statusIcon = <AlertTriangle className="w-4 h-4 text-rose-400 animate-bounce" />;
  }

  let batteryColor = "bg-emerald-500";
  if (batterySoC < 30) batteryColor = "bg-rose-500";
  else if (batterySoC < 50) batteryColor = "bg-amber-500";

  return (
    <div className={`bg-slate-900/75 backdrop-blur-xl border rounded-3xl p-5 shadow-lg transition-all duration-300 hover:shadow-2xl flex flex-col justify-between ${borderClass}`}>
      
      {/* Top Card Header */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-lg bg-slate-950 text-slate-300 font-semibold border border-slate-800">
                {site.assetId}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {districtName} ({site.block})
              </span>
            </div>
            <h3 className="text-base font-bold text-white mt-1.5 leading-snug">
              {siteName}
            </h3>
          </div>

          {/* Simple Health Badge */}
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold shrink-0 ${statusBadge}`}>
            {statusIcon}
            <span>{statusText}</span>
          </div>
        </div>

        {/* 3 Main Low-Literacy Visual Metrics */}
        <div className="grid grid-cols-3 gap-2.5 my-4">
          
          {/* 1. Solar Generation */}
          <div className="bg-amber-950/20 border border-amber-500/20 rounded-2xl p-3 flex flex-col items-center text-center">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-1.5">
              <Sun className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-slate-400 font-semibold">
              {t("solarPower")}
            </span>
            <div className="text-lg font-extrabold text-amber-300 font-mono mt-0.5">
              {solarKw.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">kW</span>
            </div>
            <span className="text-[9px] text-slate-500 mt-0.5">
              Cap: {site.solarCapacityKw} kWp
            </span>
          </div>

          {/* 2. Village Consumption */}
          <div className="bg-sky-950/20 border border-sky-500/20 rounded-2xl p-3 flex flex-col items-center text-center">
            <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-1.5">
              <Lightbulb className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-slate-400 font-semibold">
              {t("villagePower")}
            </span>
            <div className="text-lg font-extrabold text-sky-300 font-mono mt-0.5">
              {demandKw.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">kW</span>
            </div>
            <span className="text-[9px] text-slate-500 mt-0.5">
              {site.householdsServed} {t("beneficiaryHomes")}
            </span>
          </div>

          {/* 3. Battery Tank */}
          <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-3 flex flex-col items-center text-center">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-1.5">
              <BatteryCharging className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-slate-400 font-semibold">
              {t("batteryStorage")}
            </span>
            <div className="text-lg font-extrabold text-emerald-300 font-mono mt-0.5">
              {batterySoC.toFixed(0)}%
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full mt-1 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${batteryColor}`}
                style={{ width: `${Math.min(100, Math.max(5, batterySoC))}%` }}
              />
            </div>
          </div>

        </div>

        {/* Plain-Language Summary Line for Low-Literacy */}
        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-medium">
            <span className={`w-2 h-2 rounded-full ${isCritical ? 'bg-rose-400 animate-ping' : isAttention ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
            {isCritical ? t("criticalDesc") : isAttention ? t("attentionDesc") : t("healthyDesc")}
          </span>
          <span className="font-mono text-[10px] text-slate-400 font-semibold">
            {isCharging ? `+${netKw.toFixed(1)} kW (Charging)` : `${netKw.toFixed(1)} kW (Supplying)`}
          </span>
        </div>
      </div>

      {/* Expandable Section: For Technicians */}
      <div className="mt-4 pt-3 border-t border-slate-800/80">
        
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowTech(!showTech)}
            className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 py-1 px-2.5 rounded-lg hover:bg-emerald-950/40 transition-all"
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>{showTech ? t("hideTechnicians") : t("forTechnicians")}</span>
            {showTech ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => {
              setSelectedSiteId(site.id);
              setActiveTab("telemetry");
            }}
            className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 py-1 px-2.5 rounded-lg hover:bg-slate-800 transition-all font-semibold"
          >
            <span>{t("tabTelemetry")}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Collapsible Technical Details */}
        {showTech && (
          <div className="mt-3 p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs space-y-3 animate-fadeIn">
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-300 font-mono">
              <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800 shadow-inner">
                <span className="text-[10px] text-slate-500 block font-medium font-sans">{t("voltage")}</span>
                <span className="text-white font-bold">{gridVoltageV.toFixed(1)} V</span>
              </div>
              <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800 shadow-inner">
                <span className="text-[10px] text-slate-500 block font-medium font-sans">{t("current")}</span>
                <span className="text-white font-bold">{batteryCurrent.toFixed(1)} A</span>
              </div>
              <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800 shadow-inner">
                <span className="text-[10px] text-slate-500 block font-medium font-sans">{t("temperature")}</span>
                <span className={`font-bold ${cellTempC > 40 ? 'text-orange-400' : 'text-emerald-400'}`}>
                  {cellTempC.toFixed(1)} °C
                </span>
              </div>
              <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800 shadow-inner">
                <span className="text-[10px] text-slate-500 block font-medium font-sans">{t("inverterEff")}</span>
                <span className="text-teal-300 font-bold">{inverterEffPct.toFixed(1)}%</span>
              </div>
            </div>

            {/* Circuit Feeders */}
            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center justify-between font-mono">
                <span>{t("circuits")}</span>
                <span className="text-[10px] text-slate-500 font-sans">Lock: Critical PHC</span>
              </div>
              <div className="space-y-1.5">
                {site.circuits.map((ckt) => (
                  <div key={ckt.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${ckt.active ? 'bg-emerald-400' : 'bg-slate-600'}`}></span>
                      <span className="text-slate-200 font-medium">{ckt.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-400 font-semibold">{ckt.powerKw} kW</span>
                      {ckt.locked ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700 font-medium">
                          Locked
                        </span>
                      ) : (
                        <button
                          onClick={() => toggleCircuit(site.id, ckt.id)}
                          className={`px-2.5 py-0.5 rounded-lg text-[10px] font-semibold transition-all ${
                            ckt.active ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 hover:bg-rose-950 hover:text-rose-300' : 'bg-slate-800 text-slate-400 hover:bg-emerald-950 hover:text-emerald-300'
                          }`}
                        >
                          {ckt.active ? t("circuitOn") : t("circuitOff")}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
