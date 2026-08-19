import React from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  Languages, 
  FileText, 
  Zap, 
  Clock, 
  Radio, 
  Activity 
} from "lucide-react";

export default function Header() {
  const { t, i18n } = useTranslation();
  const { simHour, simMinute, setAuditReportOpen } = useMicrogrid();

  const currentLang = i18n.language || "en";
  const setLang = (lang) => {
    i18n.changeLanguage(lang);
  };

  const formattedTime = `${String(simHour).padStart(2, "0")}:${String(simMinute).padStart(2, "0")} hrs`;

  return (
    <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40 shadow-lg">
      
      {/* Top Government Ribbon */}
      <div className="bg-gradient-to-r from-emerald-900/90 via-teal-900/80 to-slate-900 text-slate-200 px-4 lg:px-8 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] border border-emerald-500/30">
            ଓଡ଼ି
          </span>
          <span className="font-semibold tracking-wide text-emerald-200">
            {t("govAgency")}
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="text-slate-400 hidden sm:inline">{t("govSubtitle")}</span>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-medium text-slate-300">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
            <span>OREDA Telemetry Bus: <strong className="text-emerald-300">Active</strong></span>
          </div>
          <span className="text-slate-700 hidden md:inline">•</span>
          <div className="hidden md:flex items-center gap-1 text-teal-300">
            <Activity className="w-3.5 h-3.5 text-teal-400" />
            <span>Fleet Health: <strong className="text-white">99.4%</strong></span>
          </div>
        </div>
      </div>

      {/* Main Brand & Action Header */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        
        {/* Brand & Project Identity */}
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 p-0.5 border border-emerald-500/30 flex items-center justify-center shadow-lg shadow-emerald-950/50">
            <div className="w-full h-full bg-slate-900/90 rounded-[14px] flex items-center justify-center">
              <Zap className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
                {t("appTitle")}
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 font-semibold font-mono">
                  SIH PS TTS25-20
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              {t("appSubtitle")}
            </p>
          </div>
        </div>

        {/* Global Controls: Language Switcher, Sim Clock, Report Export */}
        <div className="flex items-center flex-wrap gap-2.5">
          
          {/* Regional Language Switcher */}
          <div className="flex items-center bg-slate-900/80 border border-slate-700/70 rounded-xl p-1 shadow-inner">
            <Languages className="w-4 h-4 text-emerald-400 ml-1.5 mr-1" />
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                currentLang === "en"
                  ? "bg-emerald-600 text-white shadow-sm font-bold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("or")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                currentLang === "or"
                  ? "bg-emerald-600 text-white shadow-sm font-bold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              ଓଡ଼ିଆ (Odia)
            </button>
            <button
              onClick={() => setLang("hi")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                currentLang === "hi"
                  ? "bg-emerald-600 text-white shadow-sm font-bold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              हिन्दी (Hindi)
            </button>
          </div>

          {/* Simulation Time Capsule */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/70 text-xs font-mono text-slate-300">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t("simTime")}: <strong className="text-emerald-400">{formattedTime}</strong></span>
          </div>

          {/* OREDA Audit Report Export */}
          <button
            onClick={() => setAuditReportOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950 transition-all active:scale-95 border border-emerald-400/30"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t("exportReport")}</span>
          </button>

        </div>

      </div>
    </header>
  );
}
