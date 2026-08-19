import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMicrogrid } from "../context/MicrogridContext";
import { 
  Wrench, 
  CheckCircle2, 
  UserCheck, 
  MapPin, 
  FileText 
} from "lucide-react";

export default function MaintenanceDesk() {
  const { t } = useTranslation();
  const { 
    tickets, 
    technicians, 
    assignTechnician, 
    updateTicketStatus 
  } = useMicrogrid();

  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTicketId, setSelectedTicketId] = useState(tickets[0]?.id || "");
  const [selectedTechId, setSelectedTechId] = useState(technicians[0]?.id || "");
  const [fieldNote, setFieldNote] = useState("");

  const filteredTickets = statusFilter === "all"
    ? tickets
    : tickets.filter(t => t.status === statusFilter);

  const selectedTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0] || null;

  const handleAssign = () => {
    const tech = technicians.find(t => t.id === selectedTechId);
    if (tech && selectedTicket) {
      assignTechnician(selectedTicket.id, tech.name, tech.phone);
    }
  };

  const handleResolve = () => {
    if (selectedTicket) {
      updateTicketStatus(selectedTicket.id, "Resolved", fieldNote || "Array cleaned and fuses verified. Output returned to normal.");
      setFieldNote("");
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-emerald-400" />
            {t("ticketDeskTitle")}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("ticketDeskSub")}
          </p>
        </div>

        {/* Status Filters */}
        <div className="flex items-center bg-slate-950/80 border border-slate-800 rounded-2xl p-1 text-xs">
          <button
            onClick={() => setStatusFilter("all")}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              statusFilter === "all" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All ({tickets.length})
          </button>
          <button
            onClick={() => setStatusFilter("Pending")}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              statusFilter === "Pending" ? "bg-amber-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Open
          </button>
          <button
            onClick={() => setStatusFilter("Assigned")}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              statusFilter === "Assigned" ? "bg-blue-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Assigned
          </button>
          <button
            onClick={() => setStatusFilter("Resolved")}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              statusFilter === "Resolved" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Resolved
          </button>
        </div>
      </div>

      {/* 2. Split View: Tickets Table + Action Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Tickets List (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>ACTIVE WORK ORDERS ({filteredTickets.length})</span>
            </h3>
            <span className="text-[11px] text-slate-400 font-medium">Click ticket to manage</span>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredTickets.length === 0 ? (
              <div className="text-center py-10 text-xs text-slate-500">
                No tickets matching this filter.
              </div>
            ) : (
              filteredTickets.map((tk) => {
                const isSelected = tk.id === selectedTicketId;
                const isCrit = tk.priority === "Critical";
                const isResolved = tk.status === "Resolved";

                return (
                  <div
                    key={tk.id}
                    onClick={() => setSelectedTicketId(tk.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-950/30 border-emerald-500/70 shadow-lg shadow-emerald-950/50 ring-1 ring-emerald-500/40"
                        : "bg-slate-950/60 border-slate-800/80 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-white">
                            {tk.id}
                          </span>
                          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-lg bg-emerald-950/80 text-emerald-300 font-bold border border-emerald-500/40">
                            {tk.assetId || tk.siteName}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-1 mt-1 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          <span>{tk.districtName || tk.location}</span>
                          <span>•</span>
                          <span>{tk.daysSinceMaint || 28} {t("daysSinceMaint")}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                          isResolved
                            ? "bg-emerald-950/70 text-emerald-300 border-emerald-500/40"
                            : tk.status === "Assigned"
                            ? "bg-blue-950/70 text-blue-300 border-blue-500/40"
                            : "bg-amber-950/70 text-amber-300 border-amber-500/40"
                        }`}>
                          {tk.status}
                        </span>
                        <span className={`text-[10px] font-bold ${isCrit ? 'text-rose-400' : 'text-amber-400'}`}>
                          {tk.priority} Priority
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed mt-2 p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                      {tk.issue || tk.description}
                    </p>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                      <span>Tech: <strong className="text-slate-200">{tk.assignedTechnician || "Unassigned"}</strong></span>
                      <span className="font-mono text-[10px] text-slate-500">{tk.createdTime || "Just now"}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Ticket Action & Resolution Drawer (5 cols) */}
        {selectedTicket && (
          <div className="lg:col-span-5 bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span>WORK ORDER ACTION DESK</span>
              </h3>
              <span className="font-mono text-xs text-emerald-400 font-bold">{selectedTicket.id}</span>
            </div>

            <div className="space-y-3 text-xs">
              
              <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                <div className="text-[10px] text-slate-500 uppercase font-mono font-semibold">{t("location")}</div>
                <div className="text-white font-bold text-sm">{selectedTicket.siteName}</div>
                <div className="text-slate-400">{selectedTicket.districtName || selectedTicket.location}</div>
              </div>

              {/* Assign Technician Workflow */}
              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-3">
                <label className="text-[11px] font-bold text-slate-300 block">
                  {t("assignTechnician")}:
                </label>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedTechId}
                    onChange={(e) => setSelectedTechId(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-xl px-3 py-2 outline-none focus:border-emerald-500 font-medium shadow-inner"
                  >
                    {technicians.map((tech) => (
                      <option key={tech.id} value={tech.id} className="bg-slate-900 text-slate-200">
                        {tech.name} — {tech.district} ({tech.phone})
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={handleAssign}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md"
                  >
                    Assign
                  </button>
                </div>
              </div>

              {/* Resolution Notes & Closure */}
              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-3">
                <label className="text-[11px] font-bold text-slate-300 block">
                  Technician Resolution & Field Notes:
                </label>
                <textarea
                  rows={3}
                  value={fieldNote}
                  onChange={(e) => setFieldNote(e.target.value)}
                  placeholder="e.g. PV array dust cleaned, connector tightened, inverter re-synchronized to 50Hz..."
                  className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-xl p-3 outline-none focus:border-emerald-500 resize-none font-sans shadow-inner"
                />

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={handleResolve}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 transition-all active:scale-95 border border-emerald-400/30"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t("resolveTicket")}</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}
