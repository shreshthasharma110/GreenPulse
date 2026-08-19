import React from "react";
import { MicrogridProvider, useMicrogrid } from "./context/MicrogridContext";
import Header from "./components/Header";
import JudgeDemoBar from "./components/JudgeDemoBar";
import NavigationTabs from "./components/NavigationTabs";
import ExecutiveOverview from "./components/ExecutiveOverview";
import OdishaMap from "./components/OdishaMap";
import SiteDetailView from "./components/SiteDetailView";
import AnomalyIntelligenceView from "./components/AnomalyIntelligenceView";
import MaintenanceDesk from "./components/MaintenanceDesk";
import PredictiveDispatchView from "./components/PredictiveDispatchView";
import AuditReportModal from "./components/AuditReportModal";
import { Sparkles, ShieldCheck } from "lucide-react";

function MainDashboard() {
  const { activeTab, simHour, simMinute } = useMicrogrid();

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white relative">
      
      {/* Subtle Background Glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-10 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* 1. Master Government Header */}
      <Header />

      {/* 2. Primary Navigation Tabs */}
      <NavigationTabs />

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 space-y-6 relative z-10">
        
        {/* 3. Interactive Evaluator Demo Controls Bar */}
        <JudgeDemoBar />

        {/* 4. Active Tab View Content */}
        <main className="transition-all duration-300">
          {activeTab === "executive" && <ExecutiveOverview />}
          {activeTab === "map" && <OdishaMap />}
          {activeTab === "telemetry" && <SiteDetailView />}
          {activeTab === "anomalies" && <AnomalyIntelligenceView />}
          {activeTab === "maintenance" && <MaintenanceDesk />}
          {activeTab === "predictive" && <PredictiveDispatchView />}
        </main>

      </div>

      {/* 5. Full Screen Audit Report Modal */}
      <AuditReportModal />

      {/* Aesthetic Dark Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-md mt-12 py-5 px-4 lg:px-8 text-xs text-slate-400 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              GreenPulse Intelligent Operations Platform
            </span>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <span className="text-slate-400 hidden sm:inline font-medium">
              SIH PS Code TTS25-20 • OREDA Odisha Microgrid Oversight
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-xs">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Statistical Engine: <strong className="text-emerald-400 font-semibold">7-Day μ ± 1.5σ Armed</strong>
            </span>
            <span className="text-slate-700">•</span>
            <span>
              Sim Time: <strong className="text-slate-200 font-mono font-semibold">{String(simHour).padStart(2, "0")}:{String(simMinute).padStart(2, "0")} hrs</strong>
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <MicrogridProvider>
      <MainDashboard />
    </MicrogridProvider>
  );
}
