/**
 * GreenPulse Statistical Anomaly Detection Engine
 */

export function generate7DayHourlyBaseline(site) {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const solarMax = site.solarCapacityKw;
  const windMax = site.windCapacityKw || 0;

  return hours.map(hour => {
    let solarFactor = 0;
    if (hour >= 6 && hour <= 18) {
      const x = (hour - 6) / 12;
      solarFactor = Math.sin(Math.PI * x);
    }
    const expectedSolarMean = Number((solarMax * solarFactor * 0.88).toFixed(1));
    const expectedSolarStdDev = Number((expectedSolarMean * 0.12).toFixed(1));

    let windFactor = windMax > 0 ? (0.35 + 0.3 * Math.sin((hour - 14) / 4)) : 0;
    const expectedWindMean = Number((windMax * Math.max(0, windFactor)).toFixed(1));

    let loadBase = 0.25;
    if (hour >= 6 && hour <= 9) loadBase = 0.45;
    else if (hour >= 11 && hour <= 15) loadBase = 0.65;
    else if (hour >= 18 && hour <= 22) loadBase = 0.85;
    else if (hour >= 23 || hour <= 5) loadBase = 0.20;

    const expectedLoadMean = Number((solarMax * 0.55 * loadBase).toFixed(1));
    const expectedLoadStdDev = Number((expectedLoadMean * 0.10).toFixed(1));

    return {
      hour,
      hourLabel: `${String(hour).padStart(2, '0')}:00`,
      expectedSolarMean,
      expectedSolarStdDev,
      solarLowerBound: Math.max(0, Number((expectedSolarMean - 1.5 * expectedSolarStdDev).toFixed(1))),
      solarUpperBound: Number((expectedSolarMean + 1.5 * expectedSolarStdDev).toFixed(1)),
      expectedWindMean,
      expectedLoadMean,
      expectedLoadStdDev,
      loadLowerBound: Math.max(0, Number((expectedLoadMean - 1.5 * expectedLoadStdDev).toFixed(1))),
      loadUpperBound: Number((expectedLoadMean + 1.5 * expectedLoadStdDev).toFixed(1)),
    };
  });
}

export function evaluateSiteTelemetry(site, currentHour, baselineData) {
  const currentBaseline = baselineData.find(b => b.hour === currentHour) || baselineData[12];
  const { solarKw, demandKw, batterySoC, cellTempC, gridVoltageV, solarIrradianceWm2 } = site.telemetry;
  const anomalies = [];

  if (currentHour >= 7 && currentHour <= 17 && currentBaseline.expectedSolarMean > 5) {
    const expected = currentBaseline.expectedSolarMean;
    const deviationPct = ((solarKw - expected) / expected) * 100;

    if (deviationPct < -30) {
      const severity = deviationPct < -60 ? "critical" : "warning";
      const assetLabel = site.assetId || "Solar Unit #024";
      
      anomalies.push({
        id: `anom-${site.id}-solar-${Date.now()}`,
        siteId: site.id,
        assetId: assetLabel,
        siteName: site.name,
        districtName: site.districtName,
        category: "Solar PV Generation",
        type: "ABNORMAL_SOLAR_DEFICIT",
        title: `${assetLabel} is producing much less power than usual`,
        description: `System detected behavior significantly different from historical operating pattern: ${assetLabel} is producing ${Math.abs(Math.round(deviationPct))}% less power than expected (${solarKw.toFixed(1)} kW vs baseline ${expected.toFixed(1)} kW).`,
        deviationPct: Math.round(deviationPct),
        expectedValue: `${expected.toFixed(1)} kW`,
        measuredValue: `${solarKw.toFixed(1)} kW`,
        severity,
        confidencePct: 97.5,
        suggestedAction: "Inspect PV array modules for localized dust/soiling accumulation or faulty string fuse.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    }
  }

  if (cellTempC > 44) {
    const severity = cellTempC > 48 ? "critical" : "warning";
    const assetLabel = site.assetId ? `${site.assetId} BESS` : "BESS Rack #01";
    anomalies.push({
      id: `anom-${site.id}-thermal-${Date.now()}`,
      siteId: site.id,
      assetId: assetLabel,
      siteName: site.name,
      districtName: site.districtName,
      category: "BESS Battery Rack",
      type: "BATTERY_THERMAL_STRESS",
      title: "Battery Cell Thermal Spike Detected",
      description: `System detected behavior significantly different from historical operating pattern: Battery temperature reached ${cellTempC.toFixed(1)}°C.`,
      deviationPct: Math.round(((cellTempC - 32) / 32) * 100),
      expectedValue: "≤ 32.0 °C",
      measuredValue: `${cellTempC.toFixed(1)} °C`,
      severity,
      confidencePct: 98.2,
      suggestedAction: "Check battery enclosure cooling fan filters and throttle charge rate.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  }

  return anomalies;
}
