import React from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  Play, 
  Pause, 
  FastForward, 
  RotateCcw, 
  Sun, 
  Thermometer, 
  ZapOff, 
  Sliders, 
  Info,
  Volume2
} from "lucide-react";

export default function JudgeDemoBar() {
  const { t } = useTranslation();
  const { 
    simSpeed, 
    setSimSpeed, 
    simHour, 
    setSimHour, 
    activePreset, 
    triggerAnomaly, 
    resetFleet, 
    activeAnomalies 
  } = useMicrogrid();

  const handleReadAloud = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      let textToSpeak = "";
      if (activeAnomalies.length > 0) {
        textToSpeak = activeAnomalies[0].description;
      } else {
        textToSpeak = "All 5 Odisha rural microgrid sites are operating normally. Tomorrow evening will need more power, keep battery above 35% before 6 PM.";
      }
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-4 shadow-xl relative overflow-hidden">
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4">
        
        {/* Left: Speed & Time Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 pr-3 border-r border-slate-800">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 font-mono">
              <Sliders className="w-3.5 h-3.5 text-emerald-400" />
              {t("demoMode")}
            </span>
          </div>

          <div className="flex items-center bg-slate-950/80 border border-slate-800 rounded-xl p-1">
            <button
              onClick={() => setSimSpeed(0)}
              className={`px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 transition-all ${
                simSpeed === 0 ? "bg-slate-800 text-white shadow font-bold" : "text-slate-400 hover:text-slate-200"
              }`}
              title="Pause Simulation"
            >
              <Pause className="w-3 h-3 text-amber-400" />
              <span>Pause</span>
            </button>
            <button
              onClick={() => setSimSpeed(1)}
              className={`px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 transition-all ${
                simSpeed === 1 ? "bg-emerald-600 text-white shadow font-bold" : "text-slate-400 hover:text-slate-200"
              }`}
              title="Real-time 1x Speed"
            >
              <Play className="w-3 h-3" />
              <span>1x</span>
            </button>
            <button
              onClick={() => setSimSpeed(5)}
              className={`px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 transition-all ${
                simSpeed === 5 ? "bg-emerald-600 text-white shadow font-bold" : "text-slate-400 hover:text-slate-200"
              }`}
              title="Fast Forward 5x"
            >
              <FastForward className="w-3 h-3" />
              <span>5x</span>
            </button>
            <button
              onClick={() => setSimSpeed(15)}
              className={`px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 transition-all ${
                simSpeed === 15 ? "bg-emerald-600 text-white shadow font-bold" : "text-slate-400 hover:text-slate-200"
              }`}
              title="Fast Forward 15x"
            >
              <FastForward className="w-3 h-3" />
              <span>15x</span>
            </button>
          </div>

          <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px] text-slate-400 font-medium">{t("simTime")}:</span>
            <input
              type="range"
              min="0"
              max="23"
              value={simHour}
              onChange={(e) => setSimHour(Number(e.target.value))}
              className="w-20 sm:w-28 accent-emerald-500 cursor-pointer h-1.5"
            />
            <span className="font-mono text-emerald-400 font-bold w-12 text-right">
              {String(simHour).padStart(2, "0")}:00
            </span>
          </div>

          <button
            onClick={handleReadAloud}
            className="px-2.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all"
            title="Read Alert Aloud"
          >
            <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[11px] font-semibold">🔊 Voice</span>
          </button>
        </div>

        {/* Right: 1-Click Anomaly Injections */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono mr-1">
            {t("injectAnomaly")}:
          </span>

          <button
            onClick={() => triggerAnomaly("soiling")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
              activePreset === "soiling"
                ? "bg-rose-950/80 border-rose-500/70 text-rose-200 shadow-lg shadow-rose-950"
                : "bg-amber-950/40 border-amber-500/40 text-amber-300 hover:bg-amber-900/50"
            }`}
          >
            <ZapOff className="w-3.5 h-3.5 text-amber-400" />
            <span>⚡ Solar Unit #024 Drop (-48%)</span>
          </button>

          <button
            onClick={() => triggerAnomaly("battery_thermal")}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all ${
              activePreset === "battery_thermal"
                ? "bg-orange-950/80 border-orange-500/70 text-orange-200 shadow-lg shadow-orange-950"
                : "bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-orange-950/30 hover:border-orange-500/40 hover:text-orange-300"
            }`}
          >
            <Thermometer className="w-3.5 h-3.5 text-orange-400" />
            <span>Kalahandi Heat (49°C)</span>
          </button>

          <button
            onClick={resetFleet}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all shadow-sm"
            title="Reset to Normal"
          >
            <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t("resetFleet")}</span>
          </button>
        </div>

      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-sans">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Notice: Phrasing strictly states <em>"system detected behavior different from historical pattern"</em>.</span>
        </div>
        <span className="font-semibold text-slate-300">Active Faults: <strong className={activeAnomalies.length > 0 ? "text-rose-400" : "text-emerald-400"}>{activeAnomalies.length}</strong></span>
      </div>

    </div>
  );
}
