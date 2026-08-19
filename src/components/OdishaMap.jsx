import React from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import PlainLanguageSiteCard from "./PlainLanguageSiteCard";
import { 
  Layers, 
  ShieldCheck
} from "lucide-react";

export default function OdishaMap() {
  const { t, i18n } = useTranslation();
  const { 
    microgrids, 
    selectedDistrictId, 
    setSelectedDistrictId 
  } = useMicrogrid();

  const lang = i18n.language || "en";

  const districtPins = [
    { id: "mayurbhanj", name: "Mayurbhanj", nameOr: "ମୟୂରଭଞ୍ଜ", x: 420, y: 90, siteId: "mg-mbj-02", assetId: "Solar Unit #024" },
    { id: "sundargarh", name: "Sundargarh", nameOr: "ସୁନ୍ଦରଗଡ଼", x: 230, y: 75, siteId: "mg-sng-03", assetId: "Solar Unit #031" },
    { id: "keonjhar", name: "Keonjhar", nameOr: "କେନ୍ଦୁଝର", x: 345, y: 130, siteId: "mg-knj-07", assetId: "Solar Unit #058" },
    { id: "kalahandi", name: "Kalahandi", nameOr: "କଳାହାଣ୍ଡି", x: 155, y: 295, siteId: "mg-klh-05", assetId: "Solar Unit #045" },
    { id: "koraput", name: "Koraput", nameOr: "କୋରାପୁଟ", x: 135, y: 390, siteId: "mg-kpt-01", assetId: "Solar Unit #012" }
  ];

  const filteredSites = selectedDistrictId
    ? microgrids.filter(m => m.districtId === selectedDistrictId)
    : microgrids;

  return (
    <div className="space-y-6">
      
      {/* Map Header & Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            {t("tabMap")} — {t("govAgency")}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("clickMapDistrict")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedDistrictId && (
            <button
              onClick={() => setSelectedDistrictId(null)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
            >
              {t("allDistricts")}
            </button>
          )}
          <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 font-bold">
            {filteredSites.length} {t("statusAll")}
          </span>
        </div>
      </div>

      {/* Map Canvas + Filtered Site List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Interactive Odisha SVG Map (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl relative">
          
          <div className="flex items-center justify-between mb-3 text-xs text-slate-400 font-mono">
            <span className="font-bold text-slate-200">ODISHA STATE RURAL MICROGRID CORRIDOR</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> {t("statusHealthy")}</span>
              <span className="flex items-center gap-1 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> {t("statusAttention")}</span>
              <span className="flex items-center gap-1 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span> {t("statusCritical")}</span>
            </div>
          </div>

          <div className="relative w-full aspect-[520/460] bg-slate-950/90 rounded-2xl border border-slate-800 p-2 overflow-hidden flex items-center justify-center">
            
            <svg viewBox="0 0 520 460" className="w-full h-full filter drop-shadow-md">
              
              {/* Stylized Odisha State Outline */}
              <path
                d="M 170 30 Q 300 20 440 70 Q 480 130 460 210 Q 420 310 330 380 Q 200 450 110 430 Q 80 340 120 260 Q 110 180 170 30 Z"
                fill="#0f2922"
                stroke="#10b981"
                strokeWidth="2"
                opacity="0.85"
              />

              {/* Bay of Bengal Shoreline Wave Accent */}
              <path
                d="M 440 70 Q 480 130 460 210 Q 420 310 330 380 Q 200 450 110 430"
                fill="none"
                stroke="#0284c7"
                strokeWidth="2"
                strokeDasharray="5 5"
                opacity="0.5"
              />

              <text x="360" y="320" fill="#38bdf8" fontSize="13" fontStyle="italic" fontWeight="bold" opacity="0.5">
                Bay of Bengal
              </text>

              {/* 5 District Interactive Pins */}
              {districtPins.map((pin) => {
                const isSelected = selectedDistrictId === pin.id;
                const mg = microgrids.find(m => m.id === pin.siteId);
                const isCrit = mg?.healthStatus === "critical";
                const isAttn = mg?.healthStatus === "attention";

                let pinColor = "#10b981";
                if (isCrit) pinColor = "#f43f5e";
                else if (isAttn) pinColor = "#f59e0b";

                return (
                  <g
                    key={pin.id}
                    onClick={() => setSelectedDistrictId(pin.id)}
                    className="cursor-pointer transition-transform duration-200 hover:scale-110"
                  >
                    {(isSelected || isCrit) && (
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={isSelected ? "22" : "18"}
                        fill={pinColor}
                        opacity="0.3"
                        className="animate-ping"
                      />
                    )}

                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={isSelected ? "14" : "11"}
                      fill="#0f172a"
                      stroke={pinColor}
                      strokeWidth={isSelected ? "3.5" : "2.5"}
                    />

                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r="4.5"
                      fill={pinColor}
                    />

                    <rect
                      x={pin.x - 45}
                      y={pin.y + 16}
                      width="90"
                      height="20"
                      rx="6"
                      fill="#0f172a"
                      stroke={isSelected ? "#10b981" : "#334155"}
                      strokeWidth={isSelected ? "2" : "1"}
                    />
                    <text
                      x={pin.x}
                      y={pin.y + 30}
                      fill="#f1f5f9"
                      fontSize="10"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="sans-serif"
                    >
                      {lang === "or" ? pin.nameOr : pin.name}
                    </text>
                  </g>
                );
              })}
            </svg>

          </div>

          <div className="mt-3 text-center text-xs text-slate-400 font-medium">
            {t("clickMapDistrict")}
          </div>

        </div>

        {/* Right Column: Filtered Site Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{selectedDistrictId ? `SELECTED DISTRICT SITES` : `ALL ODISHA SITES`}</span>
            </h3>
          </div>

          <div className="space-y-4">
            {filteredSites.map((site) => (
              <PlainLanguageSiteCard key={site.id} site={site} />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
