import React from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  X, 
  Printer, 
  Droplet, 
  Leaf, 
  FileText 
} from "lucide-react";

export default function AuditReportModal() {
  const { t } = useTranslation();
  const { auditReportOpen, setAuditReportOpen, microgrids, fleetTotals } = useMicrogrid();

  if (!auditReportOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] shadow-2xl flex flex-col overflow-hidden text-slate-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-900/90 to-teal-900/90 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center font-bold text-white">
              <FileText className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                OREDA Rural Microgrid Fleet Operations & Audit Summary
              </h2>
              <p className="text-xs text-emerald-200 font-medium">
                Official Department of Energy Assessment • Government of Odisha
              </p>
            </div>
          </div>

          <button
            onClick={() => setAuditReportOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-slate-300">
          
          {/* Executive Stamp */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-500 font-semibold block uppercase">Audit Date</span>
              <span className="text-white font-bold text-sm">August 19, 2026</span>
            </div>
            <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-500 font-semibold block uppercase">Total Sites</span>
              <span className="text-emerald-400 font-bold text-sm">5 Odisha Microgrids</span>
            </div>
            <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-500 font-semibold block uppercase">Fleet Capacity</span>
              <span className="text-white font-bold text-sm">{fleetTotals.capacityKw} kWp</span>
            </div>
            <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-500 font-semibold block uppercase">SAIDI Reliability</span>
              <span className="text-emerald-400 font-bold text-sm">99.7% Nominal</span>
            </div>
          </div>

          {/* Environmental Savings */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-950/20 border border-emerald-500/25 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                <Droplet className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block">Diesel Fuel Displaced</span>
                <span className="text-emerald-300 font-extrabold text-lg">{fleetTotals.dieselAvoidedLiters.toFixed(1)} Litres</span>
              </div>
            </div>

            <div className="bg-teal-950/20 border border-teal-500/25 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-500/15 text-teal-400 flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block">CO₂ Emissions Offset</span>
                <span className="text-teal-300 font-extrabold text-lg">{(fleetTotals.co2OffsetKg / 1000).toFixed(2)} Tonnes</span>
              </div>
            </div>
          </div>

          {/* Sites Summary Table */}
          <div className="border border-slate-800 rounded-2xl overflow-hidden shadow-inner">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-2.5 px-3.5">SITE & ASSET</th>
                  <th className="py-2.5 px-3">DISTRICT</th>
                  <th className="py-2.5 px-3">CAPACITY</th>
                  <th className="py-2.5 px-3">SOLAR LIVE</th>
                  <th className="py-2.5 px-3">DEMAND</th>
                  <th className="py-2.5 px-3">BESS</th>
                  <th className="py-2.5 px-3 text-right">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-900/60">
                {microgrids.map((site) => (
                  <tr key={site.id} className="hover:bg-slate-800/50">
                    <td className="py-3 px-3.5 font-bold text-white">
                      {site.name}
                      <span className="block text-[10px] text-slate-500 font-mono font-normal">{site.assetId}</span>
                    </td>
                    <td className="py-3 px-3 text-slate-400">{site.districtName}</td>
                    <td className="py-3 px-3 font-mono text-slate-300">{site.solarCapacityKw} kWp</td>
                    <td className="py-3 px-3 font-mono font-bold text-amber-300">{site.telemetry.solarKw} kW</td>
                    <td className="py-3 px-3 font-mono font-bold text-sky-300">{site.telemetry.demandKw} kW</td>
                    <td className="py-3 px-3 font-mono text-emerald-300 font-bold">{site.telemetry.batterySoC}%</td>
                    <td className="py-3 px-3 text-right">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                        site.healthStatus === "critical"
                          ? "bg-rose-950/70 text-rose-300 border-rose-500/40"
                          : site.healthStatus === "attention"
                          ? "bg-amber-950/70 text-amber-300 border-amber-500/40"
                          : "bg-emerald-950/70 text-emerald-300 border-emerald-500/40"
                      }`}>
                        {site.healthStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 border-t border-slate-800 p-4 px-6 flex items-center justify-between">
          <span className="text-slate-500 text-xs">OREDA State Central Grid Operations Console</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={() => setAuditReportOpen(false)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md border border-emerald-400/30"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
