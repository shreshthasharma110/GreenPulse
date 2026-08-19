/**
 * GreenPulse Localization Dictionary
 * Languages: English (en), Odia / ଓଡ଼ିଆ (or), Hindi / हिन्दी (hi)
 */

export const translations = {
  en: {
    appTitle: "GreenPulse",
    appSubtitle: "Intelligent Rural Microgrid Operations & Oversight Platform",
    govAgency: "OREDA — Odisha Renewable Energy Development Agency",
    govSubtitle: "Government of Odisha • Department of Energy",
    demoMode: "Evaluator Demo Controls",
    simSpeed: "Sim Speed",
    simTime: "Sim Time",
    injectAnomaly: "Inject Live Anomaly",
    resetFleet: "Reset Fleet",
    exportReport: "Export OREDA Audit Report",
    
    // Nav Tabs
    tabExecutive: "Executive Overview",
    tabMap: "Odisha District Map",
    tabTelemetry: "Site Telemetry",
    tabAnomalies: "Anomaly Intelligence",
    tabMaintenance: "Maintenance & Tickets",
    tabPredictive: "Demand Forecasting",
    
    // Status
    statusHealthy: "Healthy",
    statusAttention: "Attention Required",
    statusCritical: "Critical Anomaly",
    statusAll: "All Sites",
    
    // Executive Metrics
    fleetCapacity: "Total Fleet Capacity",
    liveGeneration: "Live Generation",
    fleetDemand: "Aggregate Load",
    fleetSoC: "Avg Battery Reserve",
    activeAnomalies: "Active Anomalies",
    pendingTickets: "Pending Work Orders",
    dieselAvoided: "Diesel Avoided Today",
    carbonOffset: "Carbon Offset (CO₂)",
    fleetUptime: "Fleet Uptime (30d)",
    
    // Site Telemetry
    solarGeneration: "Solar PV Generation",
    windGeneration: "Wind Generation",
    communityDemand: "Community Load",
    batterySoC: "Battery State of Charge",
    batteryVoltage: "Battery Bank Voltage",
    batteryCurrent: "DC Current Flow",
    cellTemperature: "Battery Cell Temp",
    inverterEfficiency: "Inverter Efficiency",
    solarIrradiance: "Solar Irradiance",
    gridFrequency: "Bus Frequency",
    gridVoltage: "AC Bus Voltage",
    
    // Anomaly Engine
    anomalyTitle: "Statistical Baseline Anomaly Detection",
    anomalySubtitle: "Comparing real-time telemetry against 7-day rolling hourly operating baselines (μ ± 1.5σ)",
    deviationLabel: "Deviation from Expected Baseline",
    confidenceLabel: "Statistical Confidence",
    expectedBaseline: "Expected Baseline",
    measuredOutput: "Measured Live Output",
    anomalyDescriptionText: "System detected behavior significantly different from historical operating pattern",
    autoTicketCreated: "Auto-generated maintenance ticket created",
    noActiveAnomalies: "All microgrid sites currently operating within normal baseline bounds.",
    
    // Maintenance
    ticketId: "Ticket ID",
    assetId: "Asset ID",
    location: "Location / District",
    priority: "Priority",
    priorityLow: "Low",
    priorityMedium: "Medium",
    priorityHigh: "High",
    priorityCritical: "Critical",
    statusPending: "Pending Dispatch",
    statusAssigned: "Technician Assigned",
    statusInProgress: "In Progress",
    statusResolved: "Resolved & Closed",
    daysSinceMaint: "Days Since Last Service",
    assignedOfficer: "Assigned Field Officer",
    assignOfficer: "Assign Officer",
    resolveTicket: "Mark Resolved",
    viewDetails: "View Telemetry Snapshot",
    createManualTicket: "New Inspection Ticket",
    
    // Predictive
    forecastTitle: "Next-Day Peak Demand & Yield Forecasting",
    forecastSubtitle: "Dynamic load regression model identifying critical rural peak demand windows and storage advisories",
    peakWindow: "Predicted Peak Window",
    predictedPeakLoad: "Expected Peak Demand",
    batteryAdvisoryTitle: "Operational Battery Storage Advisory",
    batteryAdvisoryMsg: "Expected peak demand 7:00 PM – 9:15 PM — maintain battery reserve ≥ 38% before 6:00 PM to prevent load shedding.",
    solarSurplusTitle: "Clean Energy Dispatch Window",
    solarSurplusMsg: "High solar surplus anticipated 11:30 AM – 2:00 PM. Recommended activation of community cold storage and agricultural irrigation feeders.",
    
    // District Map
    clickToFilter: "Click a district to inspect localized microgrid clusters",
    selectedDistrict: "Selected District",
    totalMicrogrids: "Installed Microgrids",
    districtHealth: "District Health Index",
    viewAllDistricts: "View All Districts",
    
    // Non-claims badge
    nonClaimsNotice: "Prototype for SIH PS Code TTS25-20: Integrated rural monitoring + statistical anomaly detection + maintenance workflow + multi-site government oversight tailored for Odisha terrain.",
  },
  
  or: {
    appTitle: "ଗ୍ରୀନ୍ ପଲ୍ସ (GreenPulse)",
    appSubtitle: "ଗ୍ରାମୀଣ ମାଇକ୍ରୋଗ୍ରୀଡ୍ ସଞ୍ଚାଳନ ଓ ତଦାରଖ ପ୍ଲାଟଫର୍ମ",
    govAgency: "ଓରେଡା (OREDA) — ଓଡ଼ିଶା ଅକ୍ଷୟ ଶକ୍ତି ବିକାଶ ସଂସ୍ଥା",
    govSubtitle: "ଓଡ଼ିଶା ସରକାର • ଶକ୍ତି ବିଭାଗ",
    demoMode: "ଡେମୋ ନିୟନ୍ତ୍ରଣ ପ୍ୟାନେଲ",
    simSpeed: "ସିମ୍ୟୁଲେସନ ଗତି",
    simTime: "ସମୟ",
    injectAnomaly: "ତ୍ରୁଟି ଅନୁକରଣ (Anomaly)",
    resetFleet: "ପୁନଃ ସ୍ଥାପନ (Reset)",
    exportReport: "ଓରେଡା ଅଡିଟ ରିପୋର୍ଟ ଡାଉନଲୋଡ",
    
    // Nav Tabs
    tabExecutive: "ମୁଖ୍ୟ ସମୀକ୍ଷା",
    tabMap: "ଓଡ଼ିଶା ଜିଲ୍ଲା ମ୍ୟାପ୍",
    tabTelemetry: "ଲାଇଭ୍ ଟେଲିମେଟ୍ରି",
    tabAnomalies: "ତ୍ରୁଟି ଚିହ୍ନଟ (Anomalies)",
    tabMaintenance: "ରକ୍ଷଣାବେକ୍ଷଣ ଓ ଟିକେଟ",
    tabPredictive: "ଚାହିଦା ପୂର୍ବାନୁମାନ",
    
    // Status
    statusHealthy: "ସୁସ୍ଥ (Healthy)",
    statusAttention: "ଧ୍ୟାନ ଆବଶ୍ୟକ",
    statusCritical: "ଗୁରୁତର ତ୍ରୁଟି (Critical)",
    statusAll: "ସମସ୍ତ ସାଇଟ୍",
    
    // Executive Metrics
    fleetCapacity: "ମୋଟ ସ୍ଥାପିତ କ୍ଷମତା",
    liveGeneration: "ଚାଲୁ ଥିବା ବିଦ୍ୟୁତ ଉତ୍ପାଦନ",
    fleetDemand: "ମୋଟ ଗ୍ରାମୀଣ ଚାହିଦା",
    fleetSoC: "ହାରାହାରି ବ୍ୟାଟେରୀ ଚାର୍ଜ",
    activeAnomalies: "ସକ୍ରିୟ ତ୍ରୁଟି ସଂଖ୍ୟା",
    pendingTickets: "ବକେୟା କାର୍ଯ୍ୟାଦେଶ (Tickets)",
    dieselAvoided: "ସଞ୍ଚିତ ଡିଜେଲ (ଲିଟର)",
    carbonOffset: "କାର୍ବନ ସଞ୍ଚୟ (CO₂)",
    fleetUptime: "ସିଷ୍ଟମ ଉପଲବ୍ଧତା (Uptime)",
    
    // Site Telemetry
    solarGeneration: "ସୌର ଶକ୍ତି ଉତ୍ପାଦନ",
    windGeneration: "ପବନ ଶକ୍ତି ଉତ୍ପାଦନ",
    communityDemand: "ଗ୍ରାମୀଣ ବିଦ୍ୟୁତ ବ୍ୟବହାର",
    batterySoC: "ବ୍ୟାଟେରୀ ଚାର୍ଜ ସ୍ଥିତି (SoC)",
    batteryVoltage: "ବ୍ୟାଟେରୀ ଭୋଲଟେଜ",
    batteryCurrent: "ବିଦ୍ୟୁତ ପ୍ରବାହ (Current)",
    cellTemperature: "ବ୍ୟାଟେରୀ ତାପମାତ୍ରା",
    inverterEfficiency: "ଇନଭର୍ଟର ଦକ୍ଷତା",
    solarIrradiance: "ସୂର୍ଯ୍ୟ କିରଣ ତୀବ୍ରତା",
    gridFrequency: "ଗ୍ରୀଡ୍ ଫ୍ରିକ୍ୱେନ୍ସି",
    gridVoltage: "ଏସି ଭୋଲଟେଜ",
    
    // Anomaly Engine
    anomalyTitle: "ପରିସଂଖ୍ୟାନ ଭିତ୍ତିକ ତ୍ରୁଟି ଚିହ୍ନଟ ପ୍ରଣାଳୀ",
    anomalySubtitle: "୭-ଦିନର ଘଣ୍ଟା ଅନୁଯାୟୀ ଐତିହାସିକ ବେସଲାଇନ୍ (μ ± 1.5σ) ସହିତ ଲାଇଭ୍ ତୁଳନା",
    deviationLabel: "ପ୍ରତ୍ୟାଶିତ ବେସଲାଇନ୍ ଠାରୁ ପାର୍ଥକ୍ୟ",
    confidenceLabel: "ପରିସଂଖ୍ୟାନ ବିଶ୍ୱସନୀୟତା",
    expectedBaseline: "ପ୍ରତ୍ୟାଶିତ ବେସଲାଇନ୍",
    measuredOutput: "ପ୍ରତ୍ୟକ୍ଷ ଲାଇଭ୍ ଉତ୍ପାଦନ",
    anomalyDescriptionText: "ଐତିହାସିକ କାର୍ଯ୍ୟକ୍ଷମତା ତୁଳନାରେ ଅସ୍ୱାଭାବିକ ପରିବର୍ତ୍ତନ ଚିହ୍ନଟ ହୋଇଛି",
    autoTicketCreated: "ସ୍ୱୟଂକ୍ରିୟ ରକ୍ଷଣାବେକ୍ଷଣ ଟିକେଟ ଜାରି ହୋଇଛି",
    noActiveAnomalies: "ସମସ୍ତ ମାଇକ୍ରୋଗ୍ରୀଡ୍ ବର୍ତ୍ତମାନ ସ୍ୱାଭାବିକ ପରିସର ମଧ୍ୟରେ କାର୍ଯ୍ୟ କରୁଛି।",
    
    // Maintenance
    ticketId: "ଟିକେଟ ନମ୍ବର",
    assetId: "ଉପକରଣ ID",
    location: "ସ୍ଥାନ / ଜିଲ୍ଲା",
    priority: "ପ୍ରାଥମିକତା",
    priorityLow: "ସାଧାରଣ",
    priorityMedium: "ମଧ୍ୟମ",
    priorityHigh: "ଜରୁରୀ",
    priorityCritical: "ଅତି ଜରୁରୀ",
    statusPending: "ପଠାଯିବା ବାକି",
    statusAssigned: "କର୍ମଚାରୀ ନିଯୁକ୍ତ",
    statusInProgress: "ମରାମତି ଚାଲିଛି",
    statusResolved: "ସମାପ୍ତ ହୋଇଛି",
    daysSinceMaint: "ଶେଷ ସର୍ଭିସିଂ ଠାରୁ ଦିନ",
    assignedOfficer: "ଦାୟିତ୍ୱରେ ଥିବା ଅଧିକାରୀ",
    assignOfficer: "ଅଧିକାରୀ ନିଯୁକ୍ତ କରନ୍ତୁ",
    resolveTicket: "ସମାପ୍ତ ଚିହ୍ନଟ କରନ୍ତୁ",
    viewDetails: "ତଥ୍ୟ ସ୍ନାପସଟ୍ ଦେଖନ୍ତୁ",
    createManualTicket: "ନୂତନ ଯାଞ୍ଚ ଟିକେଟ",
    
    // Predictive
    forecastTitle: "ଆଗାମୀ ଦିନର ବିଦ୍ୟୁତ ଚାହିଦା ଓ ଉତ୍ପାଦନ ପୂର୍ବାନୁମାନ",
    forecastSubtitle: "ଗ୍ରାମୀଣ ସନ୍ଧ୍ୟାକାଳୀନ ବିଦ୍ୟୁତ ଚାହିଦା ଏବଂ ବ୍ୟାଟେରୀ ସଂରକ୍ଷଣ ପରାମର୍ଶ",
    peakWindow: "ଅତ୍ୟଧିକ ଚାହିଦା ସମୟ",
    predictedPeakLoad: "ସମ୍ଭାବ୍ୟ ସର୍ବାଧିକ ଲୋଡ୍",
    batteryAdvisoryTitle: "ବ୍ୟାଟେରୀ ସଂରକ୍ଷଣ ପରାମର୍ଶ",
    batteryAdvisoryMsg: "ସନ୍ଧ୍ୟା ୭:୦୦ ରୁ ରାତି ୯:୧୫ ମଧ୍ୟରେ ଅତ୍ୟଧିକ ଚାହିଦା ଆଶଙ୍କା — ସନ୍ଧ୍ୟା ୬:୦୦ ପୂର୍ବରୁ ବ୍ୟାଟେରୀ ସଂରକ୍ଷଣ ≥ ୩୮% ରଖନ୍ତୁ।",
    solarSurplusTitle: "ସୌର ଶକ୍ତି ବ୍ୟବହାର ସମୟ",
    solarSurplusMsg: "ପୂର୍ବାହ୍ନ ୧୧:୩୦ ରୁ ଅପରାହ୍ନ ୨:୦୦ ମଧ୍ୟରେ ପ୍ରଚୁର ସୌର ବିଦ୍ୟୁତ ଉପଲବ୍ଧ। ଗ୍ରାମୀଣ କୋଲ୍ଡ ଷ୍ଟୋରେଜ୍ ଏବଂ କୃଷି ଜଳସେଚନ ପମ୍ପ ଚଳାଇବା ପାଇଁ ଅନୁରୋଧ।",
    
    // District Map
    clickToFilter: "ମାଇକ୍ରୋଗ୍ରୀଡ୍ ଦେଖିବା ପାଇଁ ଜିଲ୍ଲା ଉପରେ କ୍ଲିକ୍ କରନ୍ତୁ",
    selectedDistrict: "ମନୋନୀତ ଜିଲ୍ଲା",
    totalMicrogrids: "ମାଇକ୍ରୋଗ୍ରୀଡ୍ ସଂଖ୍ୟା",
    districtHealth: "ଜିଲ୍ଲା ସ୍ୱାସ୍ଥ୍ୟ ସୂଚକାଙ୍କ",
    viewAllDistricts: "ସମସ୍ତ ଜିଲ୍ଲା ଦେଖନ୍ତୁ",
    
    // Non-claims badge
    nonClaimsNotice: "SIH PS Code TTS25-20 ପାଇଁ ପ୍ରୋଟୋଟାଇପ୍: ଓଡ଼ିଶାର ଗ୍ରାମାଞ୍ଚଳ ପାଇଁ ମନିଟରିଂ + ତ୍ରୁଟି ଚିହ୍ନଟ + ରକ୍ଷଣାବେକ୍ଷଣ + ସରକାରୀ ତଦାରଖ ବ୍ୟବସ୍ଥା।",
  },
  
  hi: {
    appTitle: "ग्रीनपल्स (GreenPulse)",
    appSubtitle: "ग्रामीण माइक्रोग्रिड इंटेलिजेंट ऑपरेशंस व निगरानी प्लेटफॉर्म",
    govAgency: "ओरेडा (OREDA) — ओडिशा नवीकरणीय ऊर्जा विकास एजेंसी",
    govSubtitle: "ओडिशा सरकार • ऊर्जा विभाग",
    demoMode: "डेमो नियंत्रण कक्ष",
    simSpeed: "सिमुलेशन गति",
    simTime: "समय",
    injectAnomaly: "खराबी सिमुलेट करें (Anomaly)",
    resetFleet: "रीसेट करें",
    exportReport: "ओरेडा ऑडिट रिपोर्ट डाउनलोड",
    
    // Nav Tabs
    tabExecutive: "कार्यकारी समीक्षा",
    tabMap: "ओडिशा जिला मानचित्र",
    tabTelemetry: "लाइव टेलीमेट्री",
    tabAnomalies: "विसंगति पहचान (Anomalies)",
    tabMaintenance: "रखरखाव व कार्य आदेश",
    tabPredictive: "मांग पूर्वानुमान",
    
    // Status
    statusHealthy: "स्वस्थ (Healthy)",
    statusAttention: "समीक्षा आवश्यक",
    statusCritical: "गंभीर विसंगति (Critical)",
    statusAll: "सभी साइट्स",
    
    // Executive Metrics
    fleetCapacity: "कुल स्थापित क्षमता",
    liveGeneration: "लाइव विद्युत उत्पादन",
    fleetDemand: "कुल ग्रामीण भार (Load)",
    fleetSoC: "औसत बैटरी रिजर्व",
    activeAnomalies: "सक्रिय विसंगतियां",
    pendingTickets: "लंबित कार्य आदेश (Tickets)",
    dieselAvoided: "बचत किया गया डीजल",
    carbonOffset: "कार्बन कटौती (CO₂)",
    fleetUptime: "सिस्टम अपटाइम (30d)",
    
    // Site Telemetry
    solarGeneration: "सौर ऊर्जा उत्पादन",
    windGeneration: "पवन ऊर्जा उत्पादन",
    communityDemand: "ग्रामीण विद्युत मांग",
    batterySoC: "बैटरी चार्ज स्तर (SoC)",
    batteryVoltage: "बैटरी बैंक वोल्टेज",
    batteryCurrent: "दिष्ट धारा प्रवाह (Current)",
    cellTemperature: "बैटरी सेल तापमान",
    inverterEfficiency: "इन्वर्टर दक्षता",
    solarIrradiance: "सौर विकिरण तीव्रता",
    gridFrequency: "ग्रिड आवृत्ति (Hz)",
    gridVoltage: "एसी वोल्टेज",
    
    // Anomaly Engine
    anomalyTitle: "सांख्यिकीय बेसलाइन विसंगति पहचान",
    anomalySubtitle: "7-दिवसीय प्रति घंटा ऐतिहासिक बेसलाइन (μ ± 1.5σ) के साथ लाइव तुलना",
    deviationLabel: "अपेक्षित बेसलाइन से विचलन",
    confidenceLabel: "सांख्यिकीय विश्वसनीयता",
    expectedBaseline: "अपेक्षित बेसलाइन",
    measuredOutput: "प्रत्यक्ष लाइव आउटपुट",
    anomalyDescriptionText: "सिस्टम ने ऐतिहासिक परिचालन पैटर्न से काफी भिन्न व्यवहार का पता लगाया है",
    autoTicketCreated: "स्वचालित रखरखाव टिकट जारी किया गया",
    noActiveAnomalies: "सभी माइक्रोग्रिड साइट वर्तमान में सामान्य बेसलाइन सीमा के भीतर काम कर रही हैं।",
    
    // Maintenance
    ticketId: "टिकट संख्या",
    assetId: "उपकरण ID",
    location: "स्थान / जिला",
    priority: "प्राथमिकता",
    priorityLow: "सामान्य",
    priorityMedium: "मध्यम",
    priorityHigh: "उच्च",
    priorityCritical: "अति आवश्यक",
    statusPending: "लंबित",
    statusAssigned: "अधिकारी नियुक्त",
    statusInProgress: "प्रगति पर",
    statusResolved: "हल हो गया",
    daysSinceMaint: "अंतिम सर्विस से दिन",
    assignedOfficer: "नियुक्त फील्ड अधिकारी",
    assignOfficer: "अधिकारी नियुक्त करें",
    resolveTicket: "हल चिह्नित करें",
    viewDetails: "टेलीमेट्री स्नैपशॉट",
    createManualTicket: "नया निरीक्षण टिकट",
    
    // Predictive
    forecastTitle: "अगले दिन की मांग व उत्पादन पूर्वानुमान",
    forecastSubtitle: "ग्रामीण शाम के पीक लोड और बैटरी भंडारण सुरक्षा के लिए सिफारिशें",
    peakWindow: "अनुमानित पीक समय",
    predictedPeakLoad: "अनुमानित पीक लोड",
    batteryAdvisoryTitle: "बैटरी भंडारण एडवाइजरी",
    batteryAdvisoryMsg: "शाम 7:00 से रात 9:15 तक पीक मांग की संभावना — लोड शेडिंग से बचने के लिए शाम 6:00 से पहले बैटरी रिजर्व ≥ 38% रखें।",
    solarSurplusTitle: "सौर अधिशेष उपयोग समय",
    solarSurplusMsg: "सुबह 11:30 से दोपहर 2:00 तक सौर अधिशेष उपलब्ध होगा। सामुदायिक कोल्ड स्टोरेज और सिंचाई पंप चालू करने की सिफारिश।",
    
    // District Map
    clickToFilter: "माइक्रोग्रिड देखने के लिए जिले पर क्लिक करें",
    selectedDistrict: "चयनित जिला",
    totalMicrogrids: "माइक्रोग्रिड संख्या",
    districtHealth: "जिला स्वास्थ्य सूचकांक",
    viewAllDistricts: "सभी जिले देखें",
    
    // Non-claims badge
    nonClaimsNotice: "SIH PS Code TTS25-20 के लिए प्रोटोटाइप: ओडिशा ग्रामीण माइक्रोग्रिड्स के लिए निगरानी + विसंगति पहचान + रखरखाव + सरकारी निरीक्षण।",
  }
};
