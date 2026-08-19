/**
 * GreenPulse Microgrid Central API Service
 * 
 * Features:
 * - Continuous 2-second polling to http://localhost:5000/api/status
 * - Seamless automatic failover to high-fidelity live mock simulation when offline
 * - Subscriber pattern for reactive UI updates
 * - Action handlers for Emergency Load Shed, Circuit Controls, and AI Optimizations
 * - Solar Irradiance & Weather Forecast Engine
 */

class MicrogridApiService {
  constructor() {
    this.apiUrl = 'http://localhost:5000/api/status';
    this.controlUrl = 'http://localhost:5000/api/control';
    this.pollIntervalMs = 2000;
    this.pollTimer = null;
    this.listeners = new Set();

    // Internal system state
    this.isBackendOnline = false;
    this.lastLatency = 0;
    this.lastUpdated = new Date();

    // Simulation baseline parameters
    this.simulatedTime = new Date();
    this.emergencyLoadShed = false;
    this.activePreset = 'normal'; // 'normal' | 'storm' | 'peak_demand' | 'islanded'

    // What-If Simulation Parameters
    this.whatIfParams = {
      irradianceReduction: 0, // 0% to 90%
      demandIncrease: 0,       // 0% to 100%
      batteryHealth: 98,
    };

    // Microgrid Circuits Definition
    this.circuits = [
      { id: 'crit-icu', name: 'Critical Facility / ICU & Medical Lab', category: 'critical', powerKw: 38.5, active: true, locked: true },
      { id: 'crit-servers', name: 'Primary Server Room & Data Node', category: 'critical', powerKw: 24.0, active: true, locked: true },
      { id: 'crit-pumps', name: 'Water Pumping & Fire Suppression', category: 'critical', powerKw: 18.2, active: true, locked: true },
      { id: 'crit-telecom', name: 'Microgrid Bus Comms & Telemetry', category: 'critical', powerKw: 6.3, active: true, locked: true },
      { id: 'noncrit-hvac2', name: 'HVAC Secondary Chillers (Zone B)', category: 'non-critical', powerKw: 32.0, active: true, locked: false, autoSheddable: true },
      { id: 'noncrit-ev', name: 'EV Fast-Charging Hub (8 Bays)', category: 'non-critical', powerKw: 45.0, active: true, locked: false, autoSheddable: true },
      { id: 'noncrit-water', name: 'Thermal Water Heating Units', category: 'non-critical', powerKw: 21.5, active: true, locked: false, autoSheddable: true },
      { id: 'noncrit-lighting', name: 'Perimeter & Architectural Lighting', category: 'non-critical', powerKw: 12.5, active: true, locked: false, autoSheddable: true },
    ];

    // Current dynamic values for simulation
    this.batterySoC = 68.4; // %
    this.batteryCapacityKwh = 500; // kWh total capacity
    this.solarMaxCapacityKw = 250; // kW peak
    this.baseGridFrequency = 50.00; // Hz

    // AI Anomaly & Optimization state
    this.alerts = [
      {
        id: 'alt-01',
        title: 'Solar Generation Deviation Detected',
        description: 'Solar output is 38% below forecast on Array #3. Transient localized cloud cover or dust accumulation.',
        severity: 'warning',
        category: 'Solar Array',
        timestamp: new Date(Date.now() - 4 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        resolved: false,
      },
      {
        id: 'alt-02',
        title: 'Grid Peak Tariff Window Approaching',
        description: 'High TOU rate ($0.38/kWh) begins at 17:00. BESS pre-charge dispatch recommended.',
        severity: 'optimization',
        category: 'Tariff',
        timestamp: new Date(Date.now() - 14 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        resolved: false,
      },
      {
        id: 'alt-03',
        title: 'Bus A Harmonic Distortion Normal',
        description: 'Total Harmonic Distortion (THD) steady at 1.8%, well within IEEE 519 standard (< 5%).',
        severity: 'info',
        category: 'Power Quality',
        timestamp: new Date(Date.now() - 32 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        resolved: true,
      }
    ];

    this.aiOptimizations = [
      {
        id: 'opt-peak-shave',
        title: 'Autonomous Peak Shaving Dispatch',
        description: 'Discharge BESS at 45 kW between 17:00 - 20:00 to avoid $142 in peak grid demand charges.',
        estimatedSavings: '$142.50 / day',
        co2Reduction: '68 kg CO₂',
        impact: 'High',
        applied: false,
      },
      {
        id: 'opt-ev-throttle',
        title: 'Dynamic EV Smart Throttle',
        description: 'Throttle EV charging from 45 kW to 22 kW during high critical load spikes to prevent grid draw.',
        estimatedSavings: '$38.00 / day',
        co2Reduction: '24 kg CO₂',
        impact: 'Medium',
        applied: false,
      },
      {
        id: 'opt-thermal-preheat',
        title: 'Pre-cool Thermal Storage Zone B',
        description: 'Leverage surplus 35 kW solar now to reduce afternoon HVAC compressor cycling.',
        estimatedSavings: '$54.20 / day',
        co2Reduction: '39 kg CO₂',
        impact: 'Medium',
        applied: true,
      }
    ];

    // Initialize mock 24h historical data
    this.historical24h = this.generate24hHistory();
  }

  /**
   * Start 2-second polling loop
   */
  start() {
    if (this.pollTimer) return;
    this.poll();
    this.pollTimer = setInterval(() => this.poll(), this.pollIntervalMs);
  }

  /**
   * Stop polling loop
   */
  stop() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }

  /**
   * Subscribe to state updates
   */
  subscribe(listener) {
    this.listeners.add(listener);
    // Send immediate initial state
    listener(this.getCurrentState());
    return () => this.listeners.delete(listener);
  }

  /**
   * Notify all listeners
   */
  notify() {
    const state = this.getCurrentState();
    this.listeners.forEach((listener) => {
      try {
        listener(state);
      } catch (err) {
        console.error('Error in MicrogridApiService listener:', err);
      }
    });
  }

  /**
   * Core Polling Logic
   */
  async poll() {
    const startTime = performance.now();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1600);

    try {
      const response = await fetch(this.apiUrl, {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        this.isBackendOnline = true;
        this.lastLatency = Math.round(performance.now() - startTime);
        this.lastUpdated = new Date();
        this.mergeBackendData(data);
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (err) {
      // Backend offline or unreachable -> use intelligent local simulation
      this.isBackendOnline = false;
      this.lastLatency = Math.round(performance.now() - startTime);
      this.lastUpdated = new Date();
      this.stepSimulation();
    }

    this.notify();
  }

  /**
   * If real backend returns data, merge it into local state
   */
  mergeBackendData(data) {
    if (data.batterySoC !== undefined) this.batterySoC = data.batterySoC;
    if (data.emergencyLoadShed !== undefined) this.emergencyLoadShed = data.emergencyLoadShed;
    if (data.circuits) this.circuits = data.circuits;
    if (data.alerts) this.alerts = data.alerts;
    if (data.aiOptimizations) this.aiOptimizations = data.aiOptimizations;
    if (data.historical24h) this.historical24h = data.historical24h;
    if (data.whatIfParams) this.whatIfParams = { ...this.whatIfParams, ...data.whatIfParams };
  }

  /**
   * Local Dynamic Simulation Engine
   */
  stepSimulation() {
    // Current hour fraction for diurnal solar simulation (12:00 = 12.0)
    const now = new Date();
    const currentHour = now.getHours() + now.getMinutes() / 60;

    // Solar calculation based on solar curve (peak ~13:00)
    let solarBaseline = 0;
    if (currentHour >= 6 && currentHour <= 19) {
      // Sinusoidal curve between 6am and 7pm
      const solarPhase = Math.sin(((currentHour - 6) / 13) * Math.PI);
      solarBaseline = this.solarMaxCapacityKw * Math.pow(solarPhase, 1.3);
    }

    // Apply What-If solar reduction & micro noise
    const solarReductionFactor = (100 - this.whatIfParams.irradianceReduction) / 100;
    const noise = (Math.random() - 0.5) * 4; // +/- 2 kW fluctuation
    let currentSolar = Math.max(0, (solarBaseline * solarReductionFactor) + noise);

    // If preset is storm, drop solar significantly
    if (this.activePreset === 'storm') {
      currentSolar *= 0.25;
    }

    // Determine load shedding state
    const autoShedActive = this.batterySoC < 30 || this.emergencyLoadShed;

    // Calculate dynamic load consumption based on circuits
    let totalLoad = 0;
    let criticalLoad = 0;
    let nonCriticalLoad = 0;

    this.circuits.forEach(circuit => {
      let isPowered = circuit.active;
      if (circuit.category === 'non-critical') {
        if (autoShedActive) {
          isPowered = false;
        }
      } else {
        // Critical is always locked on unless complete black start
        isPowered = true;
      }

      if (isPowered) {
        // Add tiny realistic power jitter (+/- 1.5%)
        const circuitPower = circuit.powerKw * (1 + (Math.random() - 0.5) * 0.03);
        totalLoad += circuitPower;
        if (circuit.category === 'critical') {
          criticalLoad += circuitPower;
        } else {
          nonCriticalLoad += circuitPower;
        }
      }
    });

    // Apply What-If demand increase
    const demandMultiplier = 1 + (this.whatIfParams.demandIncrease / 100);
    totalLoad *= demandMultiplier;
    criticalLoad *= demandMultiplier;
    nonCriticalLoad *= demandMultiplier;

    // Power Balance calculation
    const netPower = currentSolar - totalLoad;
    let batteryFlow = 0; // Positive = charging, Negative = discharging
    let gridFlow = 0;    // Positive = importing, Negative = exporting

    const maxBatteryChargeKw = 100;
    const maxBatteryDischargeKw = 120;

    if (netPower > 0) {
      if (this.batterySoC < 99.5) {
        batteryFlow = Math.min(netPower, maxBatteryChargeKw);
        gridFlow = -(netPower - batteryFlow); // Exporting to grid
      } else {
        batteryFlow = 0;
        gridFlow = -netPower; // Exporting all surplus
      }
    } else {
      const deficit = Math.abs(netPower);
      if (this.batterySoC > 5) {
        batteryFlow = -Math.min(deficit, maxBatteryDischargeKw);
        const unmetDeficit = deficit - Math.abs(batteryFlow);
        gridFlow = unmetDeficit; // Importing from grid
      } else {
        batteryFlow = 0;
        gridFlow = deficit; // Fully reliant on grid
      }
    }

    // Update battery SoC based on battery flow (integrated over 2 seconds)
    const energyDeltaKwh = batteryFlow * (2 / 3600);
    const socDelta = (energyDeltaKwh / this.batteryCapacityKwh) * 100;
    this.batterySoC = Math.min(100, Math.max(0, this.batterySoC + socDelta));

    // Calculate Grid Dependency %
    let gridDependency = 0;
    if (totalLoad > 0) {
      if (gridFlow > 0) {
        gridDependency = Math.min(100, (gridFlow / totalLoad) * 100);
      } else {
        gridDependency = 0;
      }
    }

    // Grid Frequency with slight dynamic stability
    const freqNoise = (Math.random() - 0.5) * 0.04;
    const gridFrequency = Number((this.baseGridFrequency + freqNoise).toFixed(2));

    // Store calculated metrics
    this.currentMetrics = {
      solarOutputKw: Number(currentSolar.toFixed(1)),
      solarCapacityKw: this.solarMaxCapacityKw,
      solarEfficiencyPct: Number(((currentSolar / this.solarMaxCapacityKw) * 100).toFixed(1)),
      todaySolarGeneratedKwh: 1284.6,

      loadConsumptionKw: Number(totalLoad.toFixed(1)),
      criticalLoadKw: Number(criticalLoad.toFixed(1)),
      nonCriticalLoadKw: Number(nonCriticalLoad.toFixed(1)),
      peakDemandTodayKw: 184.2,

      batterySoC: Number(this.batterySoC.toFixed(1)),
      batteryFlowKw: Number(batteryFlow.toFixed(1)),
      batteryCapacityKwh: this.batteryCapacityKwh,
      batteryTemperatureC: Number((26.4 + (Math.abs(batteryFlow) / 20)).toFixed(1)),
      batteryHealthPct: this.whatIfParams.batteryHealth,
      batteryCycles: 412,

      gridDependencyPct: Number(gridDependency.toFixed(1)),
      gridFlowKw: Number(gridFlow.toFixed(1)),
      gridFrequencyHz: gridFrequency,
      gridVoltageV: 400.2,
      co2OffsetTodayKg: 428.3,
      currentElectricityTariff: gridFlow > 0 ? 0.28 : 0.14,
    };

    // Update real-time 24h curves
    this.updateRealtimeCurves();
  }

  /**
   * Generate Weather & Solar Forecast Data
   */
  getWeatherForecast() {
    const isStorm = this.activePreset === 'storm';
    const isHeatwave = this.activePreset === 'peak_demand';

    const now = new Date();
    const currentHour = now.getHours();

    // Hourly next 6 hours forecast
    const hourly = [];
    for (let i = 1; i <= 6; i++) {
      const h = (currentHour + i) % 24;
      const hourStr = `${h.toString().padStart(2, '0')}:00`;
      
      let ghi = 0;
      if (h >= 6 && h <= 18) {
        const phase = Math.sin(((h - 6) / 12) * Math.PI);
        ghi = isStorm ? Math.round(phase * 220) : Math.round(phase * 920);
      }
      const cloudCover = isStorm ? Math.min(95, 75 + i * 3) : Math.max(10, 18 + (i % 3) * 5);
      const estSolar = Math.round((ghi / 1000) * this.solarMaxCapacityKw * 0.88);

      hourly.push({
        time: hourStr,
        tempC: isHeatwave ? 34 + i * 0.5 : isStorm ? 21 - i * 0.4 : 27 + Math.sin(i) * 2,
        ghiWpM2: ghi,
        cloudCoverPct: cloudCover,
        condition: isStorm ? 'Rain / Thunder' : cloudCover > 40 ? 'Partly Cloudy' : 'Clear Sky',
        estimatedKw: estSolar
      });
    }

    // 5-Day Solar Generation Outlook
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const daily = [];
    for (let d = 0; d < 5; d++) {
      const date = new Date(now.getTime() + d * 24 * 60 * 60 * 1000);
      const dayName = d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : daysOfWeek[date.getDay()];
      
      const condition = d === 0 ? (isStorm ? 'Storm Cloud' : 'Clear Sunny') : d === 2 ? 'Scattered Cloud' : d === 3 ? 'Overcast' : 'Sunny';
      const expectedYield = d === 0 ? (isStorm ? 420 : 1340) : d === 2 ? 1180 : d === 3 ? 820 : 1410;
      const solarScore = d === 0 ? (isStorm ? 32 : 96) : d === 2 ? 84 : d === 3 ? 58 : 98;

      daily.push({
        day: dayName,
        date: `${date.getMonth() + 1}/${date.getDate()}`,
        condition,
        tempHigh: isHeatwave ? 36 : 29 - d * 1,
        tempLow: 19 - d * 0.5,
        expectedYieldKwh: expectedYield,
        solarScorePct: solarScore,
        cloudCoverPct: d === 0 ? (isStorm ? 85 : 15) : d === 3 ? 65 : 20
      });
    }

    return {
      current: {
        condition: isStorm ? 'Dense Storm Cloud' : isHeatwave ? 'Extreme Heat & Sun' : 'Optimal Sunlight',
        tempC: isHeatwave ? 35.2 : isStorm ? 21.4 : 28.6,
        irradianceGhi: isStorm ? 180 : 845, // W/m²
        cloudCoverPct: isStorm ? 88 : 18,
        uvIndex: isStorm ? 2.1 : 8.5,
        windSpeedKmh: isStorm ? 38.4 : 14.2,
        humidityPct: isStorm ? 82 : 44,
        airQualityAqi: 26,
        sunrise: '06:12 AM',
        sunset: '18:48 PM',
        solarPotential: isStorm ? 'Severely Reduced (-78%)' : 'Optimal Yield (+4.2%)',
        forecastAlert: isStorm 
          ? 'Heavy storm front active. Solar yield heavily suppressed. Rely on BESS discharge.' 
          : 'Stable atmospheric transparency through 16:30. Max PV yield projected at 13:15.'
      },
      hourly,
      daily
    };
  }

  /**
   * Pre-generate 24-hour baseline history
   */
  generate24hHistory() {
    const data = [];
    const now = new Date();
    const currentHour = now.getHours();

    for (let i = 0; i < 24; i++) {
      const hour = (currentHour - 23 + i + 24) % 24;
      const hourStr = `${hour.toString().padStart(2, '0')}:00`;

      let solar = 0;
      if (hour >= 6 && hour <= 19) {
        const phase = Math.sin(((hour - 6) / 13) * Math.PI);
        solar = Number((this.solarMaxCapacityKw * Math.pow(phase, 1.4) * (0.85 + Math.random() * 0.15)).toFixed(1));
      }

      let load = 65;
      if (hour >= 8 && hour <= 17) {
        load = 120 + Math.sin(((hour - 8) / 9) * Math.PI) * 50 + (Math.random() * 15);
      } else if (hour >= 18 && hour <= 22) {
        load = 145 + Math.sin(((hour - 18) / 4) * Math.PI) * 35 + (Math.random() * 10);
      }
      load = Number(load.toFixed(1));

      let soc = 60 + Math.sin(((hour - 4) / 24) * 2 * Math.PI) * 25 + (Math.random() * 4);
      soc = Math.min(96, Math.max(22, Number(soc.toFixed(1))));

      const net = solar - load;
      const batteryFlow = net > 0 ? Math.min(net, 80) : -Math.min(Math.abs(net), 90);
      const gridExchange = net > 0 ? -(net - batteryFlow) : (Math.abs(net) - Math.abs(batteryFlow));

      data.push({
        time: hourStr,
        hour: hour,
        solarKw: solar,
        loadKw: load,
        batteryFlowKw: Number(batteryFlow.toFixed(1)),
        gridExchangeKw: Number(gridExchange.toFixed(1)),
        batterySoC: soc,
        isPast: i < 23,
      });
    }

    return data;
  }

  /**
   * Update real-time curves for charts
   */
  updateRealtimeCurves() {
    if (!this.historical24h || this.historical24h.length === 0) {
      this.historical24h = this.generate24hHistory();
      return;
    }

    const lastIndex = this.historical24h.length - 1;
    if (this.currentMetrics) {
      this.historical24h[lastIndex].solarKw = this.currentMetrics.solarOutputKw;
      this.historical24h[lastIndex].loadKw = this.currentMetrics.loadConsumptionKw;
      this.historical24h[lastIndex].batterySoC = this.currentMetrics.batterySoC;
      this.historical24h[lastIndex].batteryFlowKw = this.currentMetrics.batteryFlowKw;
      this.historical24h[lastIndex].gridExchangeKw = this.currentMetrics.gridFlowKw;
    }
  }

  /**
   * Compute Battery Runtime Forecast for What-If Simulator
   */
  calculateWhatIfProjection(customIrradianceRed, customDemandInc) {
    const irrRed = customIrradianceRed !== undefined ? customIrradianceRed : this.whatIfParams.irradianceReduction;
    const demInc = customDemandInc !== undefined ? customDemandInc : this.whatIfParams.demandIncrease;

    const currentMetrics = this.currentMetrics || {
      solarOutputKw: 110,
      loadConsumptionKw: 135,
      batterySoC: this.batterySoC,
      batteryCapacityKwh: this.batteryCapacityKwh
    };

    const adjustedSolar = currentMetrics.solarOutputKw * (1 - irrRed / 100);
    const adjustedLoad = currentMetrics.loadConsumptionKw * (1 + demInc / 100);
    const netDischargeKw = Math.max(0, adjustedLoad - adjustedSolar);

    const usableSoCPct = Math.max(0, this.batterySoC - 15);
    const usableEnergyKwh = (usableSoCPct / 100) * this.batteryCapacityKwh;

    let runtimeHours = 0;
    let runtimeMinutes = 0;
    let islandingSurvivalProb = 95;

    if (netDischargeKw > 0) {
      runtimeHours = usableEnergyKwh / netDischargeKw;
      const totalMinutes = Math.round(runtimeHours * 60);
      runtimeHours = Math.floor(totalMinutes / 60);
      runtimeMinutes = totalMinutes % 60;

      if (runtimeHours >= 12) islandingSurvivalProb = 98;
      else if (runtimeHours >= 6) islandingSurvivalProb = 85;
      else if (runtimeHours >= 3) islandingSurvivalProb = 62;
      else if (runtimeHours >= 1) islandingSurvivalProb = 35;
      else islandingSurvivalProb = 12;
    } else {
      runtimeHours = 99;
      runtimeMinutes = 0;
      islandingSurvivalProb = 99;
    }

    const projectionTimeline = [];
    let simSoc = this.batterySoC;
    const nowHour = new Date().getHours();

    for (let h = 0; h <= 12; h++) {
      const forecastHour = (nowHour + h) % 24;
      const label = `+${h}h (${forecastHour.toString().padStart(2, '0')}:00)`;
      
      const baseDischargeRate = Math.max(0, (currentMetrics.loadConsumptionKw - currentMetrics.solarOutputKw) / this.batteryCapacityKwh * 100);
      const baselineForecastSoc = Math.max(0, Math.min(100, this.batterySoC - (baseDischargeRate * h * 0.8)));

      const simDischargeRate = (netDischargeKw / this.batteryCapacityKwh) * 100;
      simSoc = Math.max(0, Math.min(100, this.batterySoC - (simDischargeRate * h)));

      projectionTimeline.push({
        time: label,
        baselineSoc: Number(baselineForecastSoc.toFixed(1)),
        simulatedSoc: Number(simSoc.toFixed(1)),
        autoShedLimit: 30,
        reserveLimit: 15,
      });
    }

    return {
      runtimeHours,
      runtimeMinutes,
      islandingSurvivalProb,
      adjustedSolar: Number(adjustedSolar.toFixed(1)),
      adjustedLoad: Number(adjustedLoad.toFixed(1)),
      netDeficitKw: Number(netDischargeKw.toFixed(1)),
      usableEnergyKwh: Number(usableEnergyKwh.toFixed(1)),
      projectionTimeline
    };
  }

  /**
   * Action: Toggle Emergency Load Shed
   */
  async setEmergencyLoadShed(enable) {
    this.emergencyLoadShed = enable;

    try {
      await fetch(`${this.controlUrl}/emergency-shed`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emergencyShed: enable, timestamp: new Date().toISOString() })
      });
    } catch (e) {
      // local fallback
    }

    if (enable) {
      this.alerts.unshift({
        id: `alt-${Date.now()}`,
        title: 'EMERGENCY LOAD SHED ACTIVATED',
        description: 'Operator triggered emergency load shed. All non-critical microgrid circuits have been disconnected immediately.',
        severity: 'critical',
        category: 'Emergency Dispatch',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        resolved: false,
      });
    } else {
      this.alerts.unshift({
        id: `alt-${Date.now()}`,
        title: 'Emergency Load Shed Deactivated',
        description: 'Normal microgrid circuit prioritization restored. Non-critical loads re-energized under automatic SoC constraints.',
        severity: 'info',
        category: 'Emergency Dispatch',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        resolved: true,
      });
    }

    this.stepSimulation();
    this.notify();
  }

  /**
   * Action: Toggle specific circuit
   */
  async toggleCircuit(circuitId, targetState) {
    const circuit = this.circuits.find(c => c.id === circuitId);
    if (!circuit || circuit.locked) return;

    circuit.active = targetState !== undefined ? targetState : !circuit.active;

    try {
      await fetch(`${this.controlUrl}/circuit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ circuitId, active: circuit.active })
      });
    } catch (e) {
      // local update
    }

    this.stepSimulation();
    this.notify();
  }

  /**
   * Action: Apply AI Optimization suggestion
   */
  async applyOptimization(optId) {
    const opt = this.aiOptimizations.find(o => o.id === optId);
    if (!opt) return;

    opt.applied = true;

    try {
      await fetch(`${this.controlUrl}/optimization`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ optimizationId: optId, applied: true })
      });
    } catch (e) {
      // local update
    }

    this.alerts.unshift({
      id: `alt-opt-${Date.now()}`,
      title: `AI Optimization Applied: ${opt.title}`,
      description: `Dispatched optimization parameters. Estimated benefit: ${opt.estimatedSavings} (${opt.co2Reduction}).`,
      severity: 'optimization',
      category: 'AI Autonomous Engine',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      resolved: true,
    });

    this.stepSimulation();
    this.notify();
  }

  /**
   * Action: Update What-If simulation parameters
   */
  updateWhatIf(newParams) {
    this.whatIfParams = { ...this.whatIfParams, ...newParams };
    this.stepSimulation();
    this.notify();
  }

  /**
   * Action: Set Preset Scenario
   */
  setPreset(preset) {
    this.activePreset = preset;
    if (preset === 'storm') {
      this.whatIfParams.irradianceReduction = 70;
      this.whatIfParams.demandIncrease = 15;
    } else if (preset === 'peak_demand') {
      this.whatIfParams.irradianceReduction = 10;
      this.whatIfParams.demandIncrease = 60;
    } else if (preset === 'normal') {
      this.whatIfParams.irradianceReduction = 0;
      this.whatIfParams.demandIncrease = 0;
    }
    this.stepSimulation();
    this.notify();
  }

  /**
   * Get complete current state snapshot
   */
  getCurrentState() {
    if (!this.currentMetrics) {
      this.stepSimulation();
    }

    const autoShedActive = this.batterySoC < 30 || this.emergencyLoadShed;
    const whatIfProjection = this.calculateWhatIfProjection();
    const weatherForecast = this.getWeatherForecast();

    return {
      isBackendOnline: this.isBackendOnline,
      pingLatencyMs: this.lastLatency,
      lastUpdated: this.lastUpdated,
      emergencyLoadShed: this.emergencyLoadShed,
      autoShedActive: autoShedActive,
      activePreset: this.activePreset,
      metrics: this.currentMetrics,
      circuits: this.circuits.map(c => ({
        ...c,
        isShed: c.category === 'non-critical' && autoShedActive,
      })),
      historical24h: this.historical24h,
      alerts: this.alerts,
      aiOptimizations: this.aiOptimizations,
      whatIfParams: this.whatIfParams,
      whatIfProjection: whatIfProjection,
      weather: weatherForecast,
    };
  }
}

// Singleton API service instance
export const apiService = new MicrogridApiService();
export default apiService;
