export const initialTechnicians = [
  { id: "tech-01", name: "Er. Subhalaxmi Rout", district: "Mayurbhanj", designation: "OREDA Renewable Officer", phone: "+91 94371 67890", activeTickets: 0 },
  { id: "tech-02", name: "Er. Debasis Mohanty", district: "Koraput", designation: "OREDA Senior Field Engineer", phone: "+91 94370 12345", activeTickets: 0 },
  { id: "tech-03", name: "Er. Alok Ranjan Nayak", district: "Sundargarh", designation: "Solar Systems Specialist", phone: "+91 94372 45678", activeTickets: 0 },
  { id: "tech-04", name: "Er. Sunita Patra", district: "Kalahandi", designation: "OREDA Assistant Director", phone: "+91 94374 33221", activeTickets: 0 },
  { id: "tech-05", name: "Er. Jyoti Prakash Das", district: "Keonjhar", designation: "District Operations Lead", phone: "+91 94376 99887", activeTickets: 0 },
];

export const initialTickets = [
  {
    id: "TK-OR-2026-042",
    assetId: "Solar Unit #024",
    siteId: "mg-mbj-02",
    siteName: "Similipal Eco-Village Microgrid",
    districtName: "Mayurbhanj",
    issue: "Solar Unit #024 is producing much less power than usual (system detected behavior different from historical pattern)",
    priority: "High",
    status: "Pending",
    daysSinceLastMaint: 28,
    assignedTechnician: "Unassigned",
    technicianPhone: null,
    createdTime: "Today 11:30 AM",
    description: "Solar generation is 48% below 7-day rolling baseline (21.4 kW vs expected 41.2 kW). Suspected forest road dust/soiling accumulation on south string array.",
    fieldNotes: []
  },
  {
    id: "TK-OR-2026-038",
    assetId: "Solar Unit #012",
    siteId: "mg-kpt-01",
    siteName: "Sunabeda Highland Microgrid",
    districtName: "Koraput",
    issue: "Preventive 90-day battery rack impedance check and BMS calibration",
    priority: "Low",
    status: "Resolved",
    daysSinceLastMaint: 14,
    assignedTechnician: "Er. Debasis Mohanty",
    technicianPhone: "+91 94370 12345",
    createdTime: "Yesterday",
    description: "Scheduled health verification completed. Cell voltage balance verified within 15mV delta.",
    fieldNotes: []
  }
];

export function createAutoTicketFromAnomaly(anomaly, site) {
  const priorityMap = {
    critical: "Critical",
    warning: "High",
    info: "Low"
  };

  const assetLabel = anomaly.assetId || site.assetId || "Solar Unit #024";

  return {
    id: `TK-OR-2026-${Math.floor(100 + Math.random() * 900)}`,
    assetId: assetLabel,
    siteId: site.id,
    siteName: site.name,
    districtName: site.districtName,
    issue: anomaly.title + " (" + anomaly.description + ")",
    description: anomaly.description,
    priority: priorityMap[anomaly.severity] || "High",
    status: "Pending",
    daysSinceLastMaint: site.daysSinceLastMaint || 28,
    assignedTechnician: "Unassigned",
    technicianPhone: null,
    createdTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    fieldNotes: []
  };
}
