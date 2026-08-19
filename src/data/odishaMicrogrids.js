/**
 * Odisha Rural Microgrid Fleet Metadata & Geolocation (5 Core Sites)
 * Tailored for OREDA (Odisha Renewable Energy Development Agency)
 */

export const odishaDistricts = [
  { id: "koraput", name: "Koraput", nameOr: "କୋରାପୁଟ", nameHi: "कोरापुट", hq: "Koraput", region: "South Odisha", coordinates: { x: 135, y: 390 } },
  { id: "mayurbhanj", name: "Mayurbhanj", nameOr: "ମୟୂରଭଞ୍ଜ", nameHi: "मयूरभंज", hq: "Baripada", region: "North Odisha", coordinates: { x: 420, y: 85 } },
  { id: "sundargarh", name: "Sundargarh", nameOr: "ସୁନ୍ଦରଗଡ଼", nameHi: "सुंदरगढ़", hq: "Sundargarh", region: "North-West Odisha", coordinates: { x: 230, y: 70 } },
  { id: "kalahandi", name: "Kalahandi", nameOr: "କଳାହାଣ୍ଡି", nameHi: "कालाहांडी", hq: "Bhawanipatna", region: "South-West Odisha", coordinates: { x: 155, y: 295 } },
  { id: "keonjhar", name: "Keonjhar", nameOr: "କେନ୍ଦୁଝର", nameHi: "केन्दुझर", hq: "Kendujhar", region: "North-Central Odisha", coordinates: { x: 345, y: 125 } },
];

export const initialMicrogrids = [
  {
    id: "mg-kpt-01",
    assetId: "Solar Unit #012",
    name: "Sunabeda Highland Microgrid",
    nameOr: "ସୁନାବେଡ଼ା ପାର୍ବତ୍ୟ ସୌର ମାଇକ୍ରୋଗ୍ରୀଡ୍",
    nameHi: "सुनाबेड़ा पर्वतीय सौर माइक्रोग्रिड",
    districtId: "koraput",
    districtName: "Koraput",
    districtNameOr: "କୋରାପୁଟ",
    block: "Semiliguda Block",
    panchayat: "Sunabeda Gram Panchayat",
    solarCapacityKw: 75,
    batteryCapacityKwh: 140,
    batteryChemistry: "LiFePO4 (Lithium Iron Phosphate)",
    voltageClass: "415V 3-Phase 50Hz",
    householdsServed: 185,
    criticalLoads: ["Primary Health Centre (PHC) Vaccine Cooler", "Community Safe Water Plant", "Telecom Tower"],
    daysSinceLastMaint: 14,
    healthStatus: "healthy",
    commissionedDate: "2023-11-15",
    officerInCharge: "Er. Debasis Mohanty",
    contactNumber: "+91 94370 12345",
    
    telemetry: {
      solarKw: 58.4,
      demandKw: 34.2,
      batterySoC: 78.5,
      batteryVoltage: 384.2,
      batteryCurrent: 42.6,
      cellTempC: 31.8,
      inverterEffPct: 97.4,
      solarIrradianceWm2: 840,
      gridFrequencyHz: 50.02,
      gridVoltageV: 231.4,
      dieselAvoidedTodayLiters: 48.6,
      co2AvoidedTodayKg: 128.4
    },

    circuits: [
      { id: "c-kpt-phc", name: "PHC Clinic & Vaccine Cooler", category: "critical", powerKw: 8.4, active: true, locked: true },
      { id: "c-kpt-ro", name: "Safe Drinking Water Plant", category: "critical", powerKw: 6.2, active: true, locked: true },
      { id: "c-kpt-dom1", name: "Tribal Village Feeder 1 (110 Homes)", category: "domestic", powerKw: 12.8, active: true, locked: false },
      { id: "c-kpt-dom2", name: "Tribal Village Feeder 2 (75 Homes)", category: "domestic", powerKw: 9.4, active: true, locked: false },
      { id: "c-kpt-street", name: "Village Street Lights (45 Poles)", category: "municipal", powerKw: 3.5, active: true, locked: false }
    ]
  },
  
  {
    id: "mg-mbj-02",
    assetId: "Solar Unit #024",
    name: "Similipal Eco-Village Microgrid",
    nameOr: "ଶିମିଳିପାଳ ଇକୋ-ଭିଲେଜ ସୌର ମାଇକ୍ରୋଗ୍ରୀଡ୍",
    nameHi: "सिमिलिपाल इको-विलेज सौर माइक्रोग्रिड",
    districtId: "mayurbhanj",
    districtName: "Mayurbhanj",
    districtNameOr: "ମୟୂରଭଞ୍ଜ",
    block: "Jashipur Block",
    panchayat: "Gudgudia Gram Panchayat",
    solarCapacityKw: 50,
    batteryCapacityKwh: 95,
    batteryChemistry: "LiFePO4 Smart Bank",
    voltageClass: "415V 3-Phase 50Hz",
    householdsServed: 124,
    criticalLoads: ["Forest Guard Anti-Poaching Base", "Eklavya School Digital Lab", "Eco-Cold Hub"],
    daysSinceLastMaint: 28,
    healthStatus: "healthy",
    commissionedDate: "2024-02-10",
    officerInCharge: "Er. Subhalaxmi Rout",
    contactNumber: "+91 94371 67890",
    
    telemetry: {
      solarKw: 41.2,
      demandKw: 22.8,
      batterySoC: 84.1,
      batteryVoltage: 382.6,
      batteryCurrent: 36.4,
      cellTempC: 29.4,
      inverterEffPct: 96.8,
      solarIrradianceWm2: 875,
      gridFrequencyHz: 49.98,
      gridVoltageV: 229.8,
      dieselAvoidedTodayLiters: 34.2,
      co2AvoidedTodayKg: 91.5
    },

    circuits: [
      { id: "c-mbj-forest", name: "Forest Guard Base Station", category: "critical", powerKw: 4.8, active: true, locked: true },
      { id: "c-mbj-school", name: "Village School & Digital Lab", category: "critical", powerKw: 6.5, active: true, locked: true },
      { id: "c-mbj-dom", name: "Gudgudia Village Residential", category: "domestic", powerKw: 14.5, active: true, locked: false },
      { id: "c-mbj-street", name: "LED Street Lighting (30 Poles)", category: "municipal", powerKw: 2.2, active: true, locked: false }
    ]
  },

  {
    id: "mg-sng-03",
    assetId: "Solar Unit #031",
    name: "Bonai Tribal Agri-Solar Microgrid",
    nameOr: "ବଣାଇ ଆଦିବାସୀ କୃଷି ସୌର ମାଇକ୍ରୋଗ୍ରୀଡ୍",
    nameHi: "बोनाई आदिवासी कृषि सौर माइक्रोग्रिड",
    districtId: "sundargarh",
    districtName: "Sundargarh",
    districtNameOr: "ସୁନ୍ଦରଗଡ଼",
    block: "Bonai Block",
    panchayat: "Bonaigarh Panchayat",
    solarCapacityKw: 60,
    batteryCapacityKwh: 110,
    batteryChemistry: "LiFePO4 Heavy Rack",
    voltageClass: "415V 3-Phase 50Hz",
    householdsServed: 156,
    criticalLoads: ["Maa Gruha Maternity Hub", "Panchayat Internet Kiosk"],
    daysSinceLastMaint: 19,
    healthStatus: "healthy",
    commissionedDate: "2023-08-20",
    officerInCharge: "Er. Alok Ranjan Nayak",
    contactNumber: "+91 94372 45678",

    telemetry: {
      solarKw: 47.6,
      demandKw: 28.5,
      batterySoC: 79.2,
      batteryVoltage: 383.5,
      batteryCurrent: 38.1,
      cellTempC: 32.5,
      inverterEffPct: 97.1,
      solarIrradianceWm2: 860,
      gridFrequencyHz: 50.01,
      gridVoltageV: 230.5,
      dieselAvoidedTodayLiters: 42.0,
      co2AvoidedTodayKg: 112.3
    },

    circuits: [
      { id: "c-sng-maa", name: "Maa Gruha Maternity Hub", category: "critical", powerKw: 5.5, active: true, locked: true },
      { id: "c-sng-dom", name: "Bonai Village Residential Feeder", category: "domestic", powerKw: 15.2, active: true, locked: false },
      { id: "c-sng-pump", name: "Community Solar Irrigation Pump", category: "agricultural", powerKw: 7.5, active: true, locked: false },
      { id: "c-sng-street", name: "Solar Street Light Feeder", category: "municipal", powerKw: 2.8, active: true, locked: false }
    ]
  },

  {
    id: "mg-klh-05",
    assetId: "Solar Unit #045",
    name: "Karlapat Sanctuary Border Grid",
    nameOr: "କର୍ଲାପାଟ ଅଭୟାରଣ୍ୟ ସୌର ଗ୍ରୀଡ୍",
    nameHi: "कर्लापाट अभयारण्य सौर ग्रिड",
    districtId: "kalahandi",
    districtName: "Kalahandi",
    districtNameOr: "କଳାହାଣ୍ଡି",
    block: "Bhawanipatna Block",
    panchayat: "Karlapat Sanctuary Border",
    solarCapacityKw: 80,
    batteryCapacityKwh: 150,
    batteryChemistry: "LiFePO4 Utility Grade",
    voltageClass: "415V 3-Phase 50Hz",
    householdsServed: 215,
    criticalLoads: ["Community First Aid Post", "Paddy Husking Micro-Mill", "Forest Wireless Hub"],
    daysSinceLastMaint: 9,
    healthStatus: "healthy",
    commissionedDate: "2024-01-05",
    officerInCharge: "Er. Sunita Patra",
    contactNumber: "+91 94374 33221",

    telemetry: {
      solarKw: 67.2,
      demandKw: 41.6,
      batterySoC: 81.3,
      batteryVoltage: 386.2,
      batteryCurrent: 49.5,
      cellTempC: 33.1,
      inverterEffPct: 97.8,
      solarIrradianceWm2: 895,
      gridFrequencyHz: 50.04,
      gridVoltageV: 232.8,
      dieselAvoidedTodayLiters: 58.2,
      co2AvoidedTodayKg: 154.0
    },

    circuits: [
      { id: "c-klh-health", name: "Community First Aid Post", category: "critical", powerKw: 5.2, active: true, locked: true },
      { id: "c-klh-mill", name: "Community Paddy Processing Mill", category: "commercial", powerKw: 14.5, active: true, locked: false },
      { id: "c-klh-dom", name: "Karlapat Village Residential", category: "domestic", powerKw: 16.4, active: true, locked: false },
      { id: "c-klh-street", name: "Central Street Lighting", category: "municipal", powerKw: 4.0, active: true, locked: false }
    ]
  },

  {
    id: "mg-knj-07",
    assetId: "Solar Unit #058",
    name: "Barbil Peripheral Solar Station",
    nameOr: "ବଡ଼ବିଲ ସୌର ବିଦ୍ୟୁତ କେନ୍ଦ୍ର",
    nameHi: "बड़बिल सौर ऊर्जा केंद्र",
    districtId: "keonjhar",
    districtName: "Keonjhar",
    districtNameOr: "କେନ୍ଦୁଝର",
    block: "Joda Block",
    panchayat: "Bileipada Gram Panchayat",
    solarCapacityKw: 55,
    batteryCapacityKwh: 90,
    batteryChemistry: "LiFePO4 Dust-Proof Enclosure",
    voltageClass: "415V 3-Phase 50Hz",
    householdsServed: 135,
    criticalLoads: ["Tribal Health Dispensary", "Vocational Training Center"],
    daysSinceLastMaint: 35,
    healthStatus: "healthy",
    commissionedDate: "2023-12-01",
    officerInCharge: "Er. Jyoti Prakash Das",
    contactNumber: "+91 94376 99887",

    telemetry: {
      solarKw: 42.8,
      demandKw: 25.4,
      batterySoC: 74.4,
      batteryVoltage: 380.5,
      batteryCurrent: 31.8,
      cellTempC: 33.6,
      inverterEffPct: 96.5,
      solarIrradianceWm2: 830,
      gridFrequencyHz: 49.97,
      gridVoltageV: 228.9,
      dieselAvoidedTodayLiters: 36.8,
      co2AvoidedTodayKg: 97.4
    },

    circuits: [
      { id: "c-knj-dispensary", name: "Tribal Health Dispensary", category: "critical", powerKw: 6.4, active: true, locked: true },
      { id: "c-knj-skill", name: "Skill Training Center", category: "critical", powerKw: 7.2, active: true, locked: false },
      { id: "c-knj-dom", name: "Bileipada Residential Settlement", category: "domestic", powerKw: 15.6, active: true, locked: false },
      { id: "c-knj-street", name: "Solar Streetlight Line", category: "municipal", powerKw: 2.8, active: true, locked: false }
    ]
  }
];
