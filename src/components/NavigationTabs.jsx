import React from "react";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  LayoutDashboard, 
  Map, 
  Activity, 
  AlertOctagon, 
  Wrench, 
  TrendingUp 
} from "lucide-react";

export default function NavigationTabs() {
  const { activeTab, setActiveTab, t, activeAnomalies, pendingTicketsCount } = useMicrogrid();

  const tabs = [
    { id: "executive", label: t("tabExecutive"), icon: LayoutDashboard },
    { id: "map", label: t("tabMap"), icon: Map },
    { id: "telemetry", label: t("tabTelemetry"), icon: Activity },
    { 
      id: "anomalies", 
      label: t("tabAnomalies"), 
      icon: AlertOctagon, 
      badge: activeAnomalies.length > 0 ? activeAnomalies.length : null,
      badgeColor: "bg-rose-500/90 text-white" 
    },
    { 
      id: "maintenance", 
      label: t("tabMaintenance"), 
      icon: Wrench,
      badge: pendingTicketsCount > 0 ? pendingTicketsCount : null,
      badgeColor: "bg-amber-500 text-slate-950 font-bold"
    },
    { id: "predictive", label: t("tabPredictive"), icon: TrendingUp },
  ];

  return (
    <div className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-lg px-4 lg:px-8 shadow-sm sticky top-[80px] z-30 overflow-x-auto scrollbar-none">
      <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-all ${
                isActive
                  ? "border-emerald-400 text-emerald-400 bg-emerald-500/10 font-bold"
                  : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-slate-500"}`} />
              <span>{tab.label}</span>
              {tab.badge !== null && tab.badge !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${tab.badgeColor}`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
