import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { initialMicrogrids, odishaDistricts } from "../data/odishaMicrogrids";
import { translations } from "../i18n/translations";
import { generate7DayHourlyBaseline, evaluateSiteTelemetry } from "../services/anomalyEngine";
import { initialTickets, initialTechnicians, createAutoTicketFromAnomaly } from "../services/maintenanceService";
import { calculateSiteForecast } from "../services/predictiveEngine";

const MicrogridContext = createContext(null);

export function MicrogridProvider({ children }) {
  // Localization state
  const [lang, setLang] = useState("en"); // "en" | "or" | "hi"

  // Navigation & filter state
  const [activeTab, setActiveTab] = useState("executive"); // "executive" | "map" | "telemetry" | "anomalies" | "maintenance" | "predictive"
  const [selectedDistrictId, setSelectedDistrictId] = useState(null);
  const [selectedSiteId, setSelectedSiteId] = useState("mg-kpt-01");
  const [auditReportOpen, setAuditReportOpen] = useState(false);

  // Simulation clock & controls
  const [simSpeed, setSimSpeed] = useState(1); // 0 (pause), 1, 5, 15
  const [simHour, setSimHour] = useState(13); // 13:00 (1 PM)
  const [simMinute, setSimMinute] = useState(15);
  const [activePreset, setActivePreset] = useState("nominal"); // "nominal" | "inverter_fault" | "soiling" | "battery_thermal" | "load_surge"

  // Core fleet state
  const [microgrids, setMicrogrids] = useState(initialMicrogrids);
  const [tickets, setTickets] = useState(initialTickets);
  const [technicians, setTechnicians] = useState(initialTechnicians);
  const [activeAnomalies, setActiveAnomalies] = useState([]);
  const [alertFeed, setAlertFeed] = useState([
    {
      id: "feed-init-1",
      siteName: "Phulbani Hill Station Clean Grid",
      districtName: "Kandhamal",
      message: "System detected behavior significantly different from historical operating pattern: Solar generation 38% below baseline.",
      severity: "warning",
      timestamp: "11:30 AM"
    }
  ]);

  // Pre-calculate baselines for all sites
  const baselinesRef = useRef({});
  useEffect(() => {
    microgrids.forEach(mg => {
      baselinesRef.current[mg.id] = generate7DayHourlyBaseline(mg);
    });
  }, []);

  // Translation helper function
  const t = (key, fallback = "") => {
    const dict = translations[lang] || translations.en;
    return dict[key] || translations.en[key] || fallback || key;
  };

  // Selected site object
  const currentSite = microgrids.find(mg => mg.id === selectedSiteId) || microgrids[0];
  const currentBaseline = baselinesRef.current[currentSite?.id] || generate7DayHourlyBaseline(currentSite);
  const currentForecast = calculateSiteForecast(currentSite);

  // Main simulation tick loop
  useEffect(() => {
    if (simSpeed === 0) return;

    const intervalMs = Math.max(800, Math.floor(2400 / simSpeed));
    const timer = setInterval(() => {
      // Advance simulation clock
      setSimMinute(prevMin => {
        const nextMin = prevMin + (simSpeed >= 5 ? 10 : 2);
        if (nextMin >= 60) {
          setSimHour(prevH => (prevH + 1) % 24);
          return nextMin % 60;
        }
        return nextMin;
      });

      // Update telemetry for each site based on physics model & active anomalies
      setMicrogrids(prevMgs => {
        const updatedMgs = prevMgs.map(site => {
          const solarCap = site.solarCapacityKw;
          const windCap = site.windCapacityKw || 0;
          const baseline = baselinesRef.current[site.id] || generate7DayHourlyBaseline(site);
          const baseHour = baseline.find(b => b.hour === simHour) || baseline[12];

          // Realistic solar irradiance & generation
          let irradiance = 0;
          let solarOutput = 0;
          if (simHour >= 6 && simHour <= 18) {
            const x = (simHour - 6 + simMinute / 60) / 12;
            const skyFactor = 0.95 + (Math.random() * 0.08 - 0.04);
            irradiance = Math.max(0, 950 * Math.sin(Math.PI * x) * skyFactor);
            solarOutput = (solarCap * (irradiance / 1000) * 0.92);
          }

          // Wind variation
          let windOutput = 0;
          if (windCap > 0) {
            const windVar = 0.4 + 0.3 * Math.sin((simHour + simMinute / 60) / 3) + (Math.random() * 0.1);
            windOutput = windCap * Math.max(0.1, windVar);
          }

          // Community Demand
          let demand = baseHour.expectedLoadMean * (0.95 + Math.random() * 0.1);

          // Apply Active Injected Anomalies per site
          let cellTemp = 30 + (solarOutput / solarCap) * 5 + (Math.random() * 0.8);
          let gridV = 230 + (Math.random() * 2 - 1);
          let currentHealth = "healthy";

          // Site Specific Anomaly overrides
          if (site.id === "mg-kpt-01" && activePreset === "inverter_fault") {
            solarOutput = 0.0; // Inverter tripped
            currentHealth = "critical";
          } else if (site.id === "mg-mbj-02" && activePreset === "soiling") {
            solarOutput = solarOutput * 0.52; // 48% deficit due to dust
            currentHealth = "attention";
          } else if (site.id === "mg-klh-05" && activePreset === "battery_thermal") {
            cellTemp = 49.2; // Overheating
            currentHealth = "critical";
          } else if (site.id === "mg-sng-03" && activePreset === "load_surge") {
            demand = demand * 1.75; // Surge in agricultural lift pumps
            gridV = 211.5; // Voltage sag
            currentHealth = "attention";
          } else if (site.id === "mg-kdm-04") {
            // Kandhamal default slight soiling
            solarOutput = solarOutput * 0.65;
            currentHealth = "attention";
          }

          // Battery state calculation
          const totalGen = solarOutput + windOutput;
          const netPower = totalGen - demand;
          const chargeDelta = (netPower / site.batteryCapacityKwh) * (simSpeed >= 5 ? 0.8 : 0.15);
          const newSoC = Math.max(12, Math.min(99.5, site.telemetry.batterySoC + chargeDelta));

          // Diesel and Carbon savings accumulation
          const dieselAvoided = site.telemetry.dieselAvoidedTodayLiters + (totalGen > 0 ? (totalGen * 0.001) : 0);
          const co2Avoided = site.telemetry.co2AvoidedTodayKg + (totalGen > 0 ? (totalGen * 0.0028) : 0);

          return {
            ...site,
            healthStatus: currentHealth,
            telemetry: {
              ...site.telemetry,
              solarKw: Number(solarOutput.toFixed(1)),
              windKw: Number(windOutput.toFixed(1)),
              demandKw: Number(demand.toFixed(1)),
              batterySoC: Number(newSoC.toFixed(1)),
              batteryVoltage: Number((370 + (newSoC / 100) * 25).toFixed(1)),
              batteryCurrent: Number((netPower * 2.6).toFixed(1)),
              cellTempC: Number(cellTemp.toFixed(1)),
              solarIrradianceWm2: Math.round(irradiance),
              gridVoltageV: Number(gridV.toFixed(1)),
              dieselAvoidedTodayLiters: Number(dieselAvoided.toFixed(1)),
              co2AvoidedTodayKg: Number(co2Avoided.toFixed(1)),
            }
          };
        });

        // Run Anomaly Detection across all updated sites
        const allNewAnomalies = [];
        updatedMgs.forEach(site => {
          const baseline = baselinesRef.current[site.id] || generate7DayHourlyBaseline(site);
          const siteAnoms = evaluateSiteTelemetry(site, simHour, baseline);
          allNewAnomalies.push(...siteAnoms);
        });

        setActiveAnomalies(allNewAnomalies);

        // Auto-generate tickets for new critical or warning anomalies if not already in tickets
        if (allNewAnomalies.length > 0) {
          allNewAnomalies.forEach(anom => {
            const site = updatedMgs.find(s => s.id === anom.siteId);
            setTickets(prevTickets => {
              const exists = prevTickets.some(t => t.siteId === anom.siteId && t.status !== "Resolved" && t.title.includes(anom.title.slice(0, 15)));
              if (!exists && site) {
                const newTicket = createAutoTicketFromAnomaly(anom, site);
                
                // Add to alert feed
                setAlertFeed(prev => [
                  {
                    id: `alert-${Date.now()}-${Math.random()}`,
                    siteName: site.name,
                    districtName: site.districtName,
                    message: anom.description,
                    severity: anom.severity,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  },
                  ...prev.slice(0, 15)
                ]);

                return [newTicket, ...prevTickets];
              }
              return prevTickets;
            });
          });
        }

        return updatedMgs;
      });

    }, intervalMs);

    return () => clearInterval(timer);
  }, [simSpeed, simHour, simMinute, activePreset]);

  // Actions for Evaluator Demo Controls
  const triggerAnomaly = (type) => {
    setActivePreset(type);
    if (type === "inverter_fault") {
      setSelectedSiteId("mg-kpt-01");
      setActiveTab("anomalies");
    } else if (type === "soiling") {
      setSelectedSiteId("mg-mbj-02");
      setActiveTab("anomalies");
    } else if (type === "battery_thermal") {
      setSelectedSiteId("mg-klh-05");
      setActiveTab("anomalies");
    } else if (type === "load_surge") {
      setSelectedSiteId("mg-sng-03");
      setActiveTab("predictive");
    }
  };

  const resetFleet = () => {
    setActivePreset("nominal");
    setMicrogrids(initialMicrogrids);
  };

  // Ticket Management Actions
  const assignTechnician = (ticketId, technicianName, technicianPhone) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          assignedTechnician: technicianName,
          technicianPhone: technicianPhone,
          status: "Assigned",
          fieldNotes: [
            ...t.fieldNotes,
            {
              author: "OREDA Central Command",
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              text: `Work order assigned to ${technicianName}. Dispatched with mobile tool unit.`
            }
          ]
        };
      }
      return t;
    }));
  };

  const updateTicketStatus = (ticketId, nextStatus, notes = "") => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        const updated = {
          ...t,
          status: nextStatus,
          resolvedAt: nextStatus === "Resolved" ? new Date().toLocaleString([], { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : t.resolvedAt,
        };
        if (notes) {
          updated.fieldNotes = [
            ...t.fieldNotes,
            {
              author: t.assignedTechnician || "Field Technician",
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              text: notes
            }
          ];
        }
        return updated;
      }
      return t;
    }));
  };

  const toggleCircuit = (siteId, circuitId) => {
    setMicrogrids(prev => prev.map(site => {
      if (site.id === siteId) {
        const updatedCircuits = site.circuits.map(c => {
          if (c.id === circuitId && !c.locked) {
            return { ...c, active: !c.active };
          }
          return c;
        });
        return { ...site, circuits: updatedCircuits };
      }
      return site;
    }));
  };

  // Fleet wide aggregate KPIs
  const fleetTotals = microgrids.reduce((acc, site) => {
    acc.capacityKw += site.solarCapacityKw + (site.windCapacityKw || 0);
    acc.batteryCapacityKwh += site.batteryCapacityKwh;
    acc.liveSolarKw += site.telemetry.solarKw;
    acc.liveWindKw += site.telemetry.windKw;
    acc.liveDemandKw += site.telemetry.demandKw;
    acc.totalSoC += site.telemetry.batterySoC;
    acc.dieselAvoidedLiters += site.telemetry.dieselAvoidedTodayLiters;
    acc.co2OffsetKg += site.telemetry.co2AvoidedTodayKg;
    if (site.healthStatus === "healthy") acc.healthyCount += 1;
    else if (site.healthStatus === "attention") acc.attentionCount += 1;
    else if (site.healthStatus === "critical") acc.criticalCount += 1;
    return acc;
  }, {
    capacityKw: 0,
    batteryCapacityKwh: 0,
    liveSolarKw: 0,
    liveWindKw: 0,
    liveDemandKw: 0,
    totalSoC: 0,
    dieselAvoidedLiters: 0,
    co2OffsetKg: 0,
    healthyCount: 0,
    attentionCount: 0,
    criticalCount: 0,
  });

  const fleetAvgSoC = Number((fleetTotals.totalSoC / microgrids.length).toFixed(1));
  const pendingTicketsCount = tickets.filter(t => t.status !== "Resolved").length;

  return (
    <MicrogridContext.Provider
      value={{
        lang,
        setLang,
        t,
        activeTab,
        setActiveTab,
        selectedDistrictId,
        setSelectedDistrictId,
        selectedSiteId,
        setSelectedSiteId,
        currentSite,
        currentBaseline,
        currentForecast,
        microgrids,
        districts: odishaDistricts,
        tickets,
        technicians,
        activeAnomalies,
        alertFeed,
        fleetTotals,
        fleetAvgSoC,
        pendingTicketsCount,
        simSpeed,
        setSimSpeed,
        simHour,
        setSimHour,
        simMinute,
        setSimMinute,
        activePreset,
        triggerAnomaly,
        resetFleet,
        assignTechnician,
        updateTicketStatus,
        toggleCircuit,
        auditReportOpen,
        setAuditReportOpen,
      }}
    >
      {children}
    </MicrogridContext.Provider>
  );
}

export function useMicrogrid() {
  const context = useContext(MicrogridContext);
  if (!context) {
    throw new Error("useMicrogrid must be used within a MicrogridProvider");
  }
  return context;
}
