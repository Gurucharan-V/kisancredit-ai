export type VillageWeatherRisk = "Normal" | "Moderate Deficit" | "Severe Drought";

export interface PeerYield {
  label: string;
  yieldQtlPerAcre: number;
  isTarget?: boolean;
  isClusterAvg?: boolean;
}

export interface XaiFactor {
  id: string;
  label: string;
  points: number;
  category: "positive" | "negative";
  detail: string;
}

export interface MonthlyFlow {
  month: string;
  income: number;
  expense: number;
  phase: "Sowing" | "Growing" | "Harvest" | "Off-Season";
}

export interface PathAction {
  id: string;
  title: string;
  impactPts: number;
  trustBoostPct: number;
  loanBoostInr: number;
  category: string;
  description: string;
}

export interface FarmerProfile {
  id: string;
  name: string;
  imageUrl: string;
  age: number;
  kisanId: string;
  phoneMasked: string;
  householdMembers: number;
  fpoName: string;
  landRecordNo: string;
  ownershipType: string;
  cultivatedCrops: string[];
  avgAnnualIncomeInr: number;
  village: string;
  district: string;
  state: string;
  crop: string;
  season: string;
  acreage: number;
  soilType: string;
  clusterName: string;
  irrigationType: string;
  baseScore: number;
  approvalThreshold: number;
  villageWeatherRisk: VillageWeatherRisk;
  villageRainfallDeficitPct: number;
  systemicWeatherImpactRaw: number;
  farmManagementScore: number;
  peerPercentile: number;
  peerYieldComparison: PeerYield[];
  xaiFactors: XaiFactor[];
  monsoonModel: {
    normalYieldQtl: number;
    droughtResilience: number;
    pricePerQtl: number;
    inputCostTotal: number;
    requestedLoan: number;
    interestRateAnnual: number;
    tenureMonths: number;
  };
  monthlyCashFlow: MonthlyFlow[];
  harvestMonths: string[];
  harvestRepaymentDates: string[];
  trustBreakdown: {
    verifiedPct: number;
    selfReportedPct: number;
    verifiedItems: string[];
    selfReportedItems: string[];
  };
  pathToYesActions: PathAction[];
}

export const FARMERS: FarmerProfile[] = [
  {
    id: "thanjavur-paddy",
    name: "Muthuvel Selvam",
    imageUrl: "/images/farmer-paddy.jpg",
    age: 44,
    kisanId: "TN-THJ-48291",
    phoneMasked: "+91 98421 •••74",
    householdMembers: 4,
    fpoName: "Cauvery Delta Paddy Growers FPO",
    landRecordNo: "Patta #418 / Survey 112-2B",
    ownershipType: "Owned · Clear Title",
    cultivatedCrops: ["Samba Paddy (CR-1009)", "Black Gram (T-9)", "Kuruvai Paddy"],
    avgAnnualIncomeInr: 221000,
    village: "Kumbakonam North",
    district: "Thanjavur",
    state: "Tamil Nadu",
    crop: "Samba Paddy",
    season: "Kharif–Rabi",
    acreage: 3.2,
    soilType: "Cauvery Delta Alluvial",
    clusterName: "Cluster TN-04 · Delta Clay Loam",
    irrigationType: "Canal + Borewell Backup",
    baseScore: 734,
    approvalThreshold: 650,
    villageWeatherRisk: "Moderate Deficit",
    villageRainfallDeficitPct: 22,
    systemicWeatherImpactRaw: -38,
    farmManagementScore: 86,
    peerPercentile: 84,
    peerYieldComparison: [
      { label: "Peer A", yieldQtlPerAcre: 16.4 },
      { label: "Peer B", yieldQtlPerAcre: 18.1 },
      { label: "Cluster Avg", yieldQtlPerAcre: 18.9, isClusterAvg: true },
      { label: "Peer C", yieldQtlPerAcre: 19.6 },
      { label: "Muthuvel", yieldQtlPerAcre: 23.4, isTarget: true },
    ],
    xaiFactors: [
      {
        id: "f1",
        label: "Consistent 3-Year Paddy Yield",
        points: 52,
        category: "positive",
        detail: "23.4 qtl/acre vs 18.9 qtl/acre village cluster baseline",
      },
      {
        id: "f2",
        label: "Outperformed Deficit-Year Peers",
        points: 34,
        category: "positive",
        detail: "Systemic -38 pt Mettur canal delay isolated from management score",
      },
      {
        id: "f3",
        label: "Verified e-NAM Mandi Receipts",
        points: 26,
        category: "positive",
        detail: "6 consecutive seasonal sale slips matched with TNCSC ledger",
      },
      {
        id: "f4",
        label: "Elevated Borewell Energy Cost",
        points: -18,
        category: "negative",
        detail: "Supplemental pumping raised input cost by 11% in dry weeks",
      },
    ],
    monsoonModel: {
      normalYieldQtl: 75,
      droughtResilience: 0.78,
      pricePerQtl: 2320,
      inputCostTotal: 54000,
      requestedLoan: 95000,
      interestRateAnnual: 9.2,
      tenureMonths: 12,
    },
    monthlyCashFlow: [
      { month: "Jun", income: 4000, expense: 14000, phase: "Sowing" },
      { month: "Jul", income: 3000, expense: 12500, phase: "Growing" },
      { month: "Aug", income: 3500, expense: 9500, phase: "Growing" },
      { month: "Sep", income: 4000, expense: 8500, phase: "Growing" },
      { month: "Oct", income: 18000, expense: 9000, phase: "Harvest" },
      { month: "Nov", income: 68000, expense: 11000, phase: "Harvest" },
      { month: "Dec", income: 46000, expense: 8500, phase: "Harvest" },
      { month: "Jan", income: 12000, expense: 7000, phase: "Off-Season" },
      { month: "Feb", income: 6000, expense: 9500, phase: "Sowing" },
      { month: "Mar", income: 5000, expense: 8500, phase: "Growing" },
      { month: "Apr", income: 38000, expense: 9000, phase: "Harvest" },
      { month: "May", income: 14000, expense: 6500, phase: "Off-Season" },
    ],
    harvestMonths: ["Nov", "Dec", "Apr"],
    harvestRepaymentDates: ["18 Nov 2026", "22 Dec 2026", "25 Apr 2027"],
    trustBreakdown: {
      verifiedPct: 82,
      selfReportedPct: 18,
      verifiedItems: [
        "TN Patta / Chitta Land Record (3.2 ac)",
        "e-NAM Mandi Receipts (2023–2025)",
        "Sentinel-2 NDVI Crop Vigour Series",
      ],
      selfReportedItems: [
        "Private Borewell Pump Hours Log",
        "Informal Input Dealer Credit Note",
      ],
    },
    pathToYesActions: [
      {
        id: "a1",
        title: "Link Thanjavur Delta FPO Ledger",
        impactPts: 20,
        trustBoostPct: 7,
        loanBoostInr: 15000,
        category: "Verification",
        description: "Sync collective fertilizer procurement and bulk paddy sales.",
      },
      {
        id: "a2",
        title: "Enable Alternate Wetting & Drying (AWD)",
        impactPts: 24,
        trustBoostPct: 5,
        loanBoostInr: 18000,
        category: "Agronomy",
        description: "Cuts borewell pumping cost by 22% during canal deficit windows.",
      },
      {
        id: "a3",
        title: "Upload Soil Health Card (2026)",
        impactPts: 14,
        trustBoostPct: 6,
        loanBoostInr: 10000,
        category: "Soil Data",
        description: "Confirms organic carbon & nitrogen balance for Rabi cycle.",
      },
    ],
  },
  {
    id: "vidarbha-cotton",
    name: "Sunita Deshmukh",
    imageUrl: "/images/farmer-cotton.jpg",
    age: 39,
    kisanId: "MH-YVT-73104",
    phoneMasked: "+91 94228 •••19",
    householdMembers: 5,
    fpoName: "Yavatmal Krishi Sakhi Producer Co.",
    landRecordNo: "7/12 Satbara #89 / Gat 204",
    ownershipType: "Owned · Joint Family Title",
    cultivatedCrops: ["Bt Cotton", "Tur (Pigeon Pea)", "Soybean (JS-335)"],
    avgAnnualIncomeInr: 260500,
    village: "Kalamb",
    district: "Yavatmal (Vidarbha)",
    state: "Maharashtra",
    crop: "Bt Cotton + Tur Intercrop",
    season: "Kharif",
    acreage: 4.5,
    soilType: "Deep Black Vertisol",
    clusterName: "Cluster MH-11 · Rainfed Vertisol",
    irrigationType: "Rainfed + Farm Pond",
    baseScore: 696,
    approvalThreshold: 650,
    villageWeatherRisk: "Severe Drought",
    villageRainfallDeficitPct: 41,
    systemicWeatherImpactRaw: -64,
    farmManagementScore: 89,
    peerPercentile: 91,
    peerYieldComparison: [
      { label: "Peer A", yieldQtlPerAcre: 4.2 },
      { label: "Peer B", yieldQtlPerAcre: 4.9 },
      { label: "Cluster Avg", yieldQtlPerAcre: 5.3, isClusterAvg: true },
      { label: "Peer C", yieldQtlPerAcre: 6.1 },
      { label: "Sunita", yieldQtlPerAcre: 7.8, isTarget: true },
    ],
    xaiFactors: [
      {
        id: "f1",
        label: "Outperformed Severe-Drought Peers",
        points: 58,
        category: "positive",
        detail: "7.8 qtl/acre vs 5.3 qtl/acre cluster average despite 41% rain deficit",
      },
      {
        id: "f2",
        label: "Tur Intercrop Risk Diversification",
        points: 31,
        category: "positive",
        detail: "Pulse intercropping stabilized household revenue by 28%",
      },
      {
        id: "f3",
        label: "Farm Pond Protective Irrigation",
        points: 22,
        category: "positive",
        detail: "Verified satellite water-body signature during Aug dry spell",
      },
      {
        id: "f4",
        label: "Low Soil Moisture Buffer (Sub-surface)",
        points: -24,
        category: "negative",
        detail: "Late-season boll-filling moisture stress detected via SAR",
      },
    ],
    monsoonModel: {
      normalYieldQtl: 36,
      droughtResilience: 0.72,
      pricePerQtl: 7150,
      inputCostTotal: 68000,
      requestedLoan: 110000,
      interestRateAnnual: 9.8,
      tenureMonths: 12,
    },
    monthlyCashFlow: [
      { month: "Jun", income: 2500, expense: 19500, phase: "Sowing" },
      { month: "Jul", income: 2000, expense: 15000, phase: "Growing" },
      { month: "Aug", income: 2500, expense: 13500, phase: "Growing" },
      { month: "Sep", income: 3000, expense: 10500, phase: "Growing" },
      { month: "Oct", income: 14000, expense: 8500, phase: "Harvest" },
      { month: "Nov", income: 78000, expense: 9000, phase: "Harvest" },
      { month: "Dec", income: 86000, expense: 8500, phase: "Harvest" },
      { month: "Jan", income: 42000, expense: 7000, phase: "Harvest" },
      { month: "Feb", income: 12000, expense: 6500, phase: "Off-Season" },
      { month: "Mar", income: 6000, expense: 6000, phase: "Off-Season" },
      { month: "Apr", income: 4500, expense: 6000, phase: "Off-Season" },
      { month: "May", income: 4000, expense: 8000, phase: "Sowing" },
    ],
    harvestMonths: ["Nov", "Dec", "Jan"],
    harvestRepaymentDates: ["25 Nov 2026", "28 Dec 2026", "30 Jan 2027"],
    trustBreakdown: {
      verifiedPct: 74,
      selfReportedPct: 26,
      verifiedItems: [
        "Maharashtra 7/12 Extract (Satbara)",
        "CCI Cotton Procurement Slip (2024)",
        "Sentinel-2 + SAR Moisture Index",
      ],
      selfReportedItems: [
        "Tur Local Haat Sales Estimate",
        "Hired Picking Labour Ledger",
      ],
    },
    pathToYesActions: [
      {
        id: "a1",
        title: "Upload Verified CCI Ginning Receipt",
        impactPts: 22,
        trustBoostPct: 10,
        loanBoostInr: 18000,
        category: "Verification",
        description: "Replaces self-reported cotton grade with mill-verified weight.",
      },
      {
        id: "a2",
        title: "Adopt Mulch & Broad-Bed Furrow",
        impactPts: 26,
        trustBoostPct: 6,
        loanBoostInr: 20000,
        category: "Resilience",
        description: "Retains +18% soil moisture during Vidarbha dry spells.",
      },
      {
        id: "a3",
        title: "Join Yavatmal Women's FPO",
        impactPts: 18,
        trustBoostPct: 8,
        loanBoostInr: 14000,
        category: "Institutional",
        description: "Provides collective price hedging and input discounts.",
      },
    ],
  },
  {
    id: "anantapur-groundnut",
    name: "Raghavendra Naidu",
    imageUrl: "/images/farmer-paddy.jpg",
    age: 51,
    kisanId: "AP-ATP-19452",
    phoneMasked: "+91 99630 •••82",
    householdMembers: 4,
    fpoName: "Rayalaseema Dryland Farmers Collective",
    landRecordNo: "Adangal Khata #217 / Sy 64-1",
    ownershipType: "Owned · Inherited Patta",
    cultivatedCrops: ["Groundnut (K6)", "Red Gram", "Castor"],
    avgAnnualIncomeInr: 159000,
    village: "Kalyandurg",
    district: "Anantapur",
    state: "Andhra Pradesh",
    crop: "Groundnut (K6)",
    season: "Kharif",
    acreage: 2.8,
    soilType: "Red Sandy Loam (Alfisols)",
    clusterName: "Cluster AP-09 · Semi-Arid Red Soil",
    irrigationType: "Rainfed",
    baseScore: 618,
    approvalThreshold: 650,
    villageWeatherRisk: "Severe Drought",
    villageRainfallDeficitPct: 46,
    systemicWeatherImpactRaw: -71,
    farmManagementScore: 76,
    peerPercentile: 74,
    peerYieldComparison: [
      { label: "Peer A", yieldQtlPerAcre: 3.1 },
      { label: "Peer B", yieldQtlPerAcre: 3.8 },
      { label: "Cluster Avg", yieldQtlPerAcre: 4.1, isClusterAvg: true },
      { label: "Peer C", yieldQtlPerAcre: 4.5 },
      { label: "Raghavendra", yieldQtlPerAcre: 5.4, isTarget: true },
    ],
    xaiFactors: [
      {
        id: "f1",
        label: "Above-Cluster Drought Yield",
        points: 38,
        category: "positive",
        detail: "5.4 qtl/acre vs 4.1 qtl/acre cluster average in 46% deficit",
      },
      {
        id: "f2",
        label: "Timely Seed Treatment & Spacing",
        points: 19,
        category: "positive",
        detail: "Verified Rythu Bharosa Kendra input purchase timestamps",
      },
      {
        id: "f3",
        label: "Unverified Last-Season Mandi Sale",
        points: -26,
        category: "negative",
        detail: "42% of household income data is currently self-reported",
      },
      {
        id: "f4",
        label: "Low Soil Moisture Buffer",
        points: -21,
        category: "negative",
        detail: "Red sandy loam requires supplemental micro-irrigation",
      },
    ],
    monsoonModel: {
      normalYieldQtl: 22,
      droughtResilience: 0.64,
      pricePerQtl: 6380,
      inputCostTotal: 39000,
      requestedLoan: 72000,
      interestRateAnnual: 10.4,
      tenureMonths: 12,
    },
    monthlyCashFlow: [
      { month: "Jun", income: 2000, expense: 12500, phase: "Sowing" },
      { month: "Jul", income: 2000, expense: 10500, phase: "Growing" },
      { month: "Aug", income: 2500, expense: 8500, phase: "Growing" },
      { month: "Sep", income: 3000, expense: 7000, phase: "Growing" },
      { month: "Oct", income: 52000, expense: 7500, phase: "Harvest" },
      { month: "Nov", income: 58000, expense: 6500, phase: "Harvest" },
      { month: "Dec", income: 16000, expense: 5500, phase: "Off-Season" },
      { month: "Jan", income: 8000, expense: 5500, phase: "Off-Season" },
      { month: "Feb", income: 5000, expense: 5000, phase: "Off-Season" },
      { month: "Mar", income: 4000, expense: 5000, phase: "Off-Season" },
      { month: "Apr", income: 4000, expense: 5000, phase: "Off-Season" },
      { month: "May", income: 3500, expense: 6500, phase: "Sowing" },
    ],
    harvestMonths: ["Oct", "Nov"],
    harvestRepaymentDates: ["20 Oct 2026", "24 Nov 2026"],
    trustBreakdown: {
      verifiedPct: 58,
      selfReportedPct: 42,
      verifiedItems: [
        "AP MeeBhoomi Adangal Record (2.8 ac)",
        "RBK Seed & Gypsum Subsidy Log",
        "Satellite NDVI Emergence Track",
      ],
      selfReportedItems: [
        "Local Trader Groundnut Sale Slip",
        "Cash Labour & Tractor Hire",
        "Dairy Side-Income Estimate",
      ],
    },
    pathToYesActions: [
      {
        id: "a1",
        title: "Upload Verified Last-Season Mandi Receipt",
        impactPts: 24,
        trustBoostPct: 16,
        loanBoostInr: 18000,
        category: "Verification",
        description: "Converts self-reported groundnut revenue into bank-grade proof.",
      },
      {
        id: "a2",
        title: "Adopt Portable Sprinkler / Drip Plan",
        impactPts: 35,
        trustBoostPct: 10,
        loanBoostInr: 22000,
        category: "Resilience",
        description: "Qualifies for AP Micro-Irrigation subsidy & cuts drought risk.",
      },
      {
        id: "a3",
        title: "Link Anantapur Oilseeds FPO Membership",
        impactPts: 18,
        trustBoostPct: 8,
        loanBoostInr: 12000,
        category: "Institutional",
        description: "Guarantees MSP floor price procurement & input credit.",
      },
    ],
  },
  {
    id: "kolhapur-sugarcane",
    name: "Prakash Patil",
    imageUrl: "/images/farmland-backdrop.jpg",
    age: 47,
    kisanId: "MH-KLP-60823",
    phoneMasked: "+91 98230 •••45",
    householdMembers: 6,
    fpoName: "Shree Datta Sahakari Sakhar Sangh",
    landRecordNo: "7/12 & 8A #502 / Gat 18-A",
    ownershipType: "Owned · Clear Title",
    cultivatedCrops: ["Sugarcane (Co-86032)", "Soybean", "Fodder Maize"],
    avgAnnualIncomeInr: 726000,
    village: "Shirol",
    district: "Kolhapur",
    state: "Maharashtra",
    crop: "Sugarcane (Co-86032)",
    season: "Suru (12-Month)",
    acreage: 5.0,
    soilType: "Deep Riverine Loam",
    clusterName: "Cluster MH-02 · Krishna Basin Irrigated",
    irrigationType: "Lift Irrigation + Drip",
    baseScore: 792,
    approvalThreshold: 650,
    villageWeatherRisk: "Normal",
    villageRainfallDeficitPct: 4,
    systemicWeatherImpactRaw: -4,
    farmManagementScore: 92,
    peerPercentile: 89,
    peerYieldComparison: [
      { label: "Peer A", yieldQtlPerAcre: 380 },
      { label: "Peer B", yieldQtlPerAcre: 415 },
      { label: "Cluster Avg", yieldQtlPerAcre: 430, isClusterAvg: true },
      { label: "Peer C", yieldQtlPerAcre: 455 },
      { label: "Prakash", yieldQtlPerAcre: 495, isTarget: true },
    ],
    xaiFactors: [
      {
        id: "f1",
        label: "Sugar Mill Contracted Offtake",
        points: 46,
        category: "positive",
        detail: "Direct FRP payment ledger from Shree Datta Sahakari Sakhar Karkhana",
      },
      {
        id: "f2",
        label: "Installed Sub-Surface Drip System",
        points: 38,
        category: "positive",
        detail: "15% higher cane recovery and 34% lower water draw",
      },
      {
        id: "f3",
        label: "Zero Late-Repayment History (5 Yrs)",
        points: 32,
        category: "positive",
        detail: "Clean cooperative society settlement across 5 crushing seasons",
      },
      {
        id: "f4",
        label: "High Ratoon Input Working Capital",
        points: -12,
        category: "negative",
        detail: "Concentrated fertilizer outlay during months 3–5",
      },
    ],
    monsoonModel: {
      normalYieldQtl: 2475,
      droughtResilience: 0.88,
      pricePerQtl: 315,
      inputCostTotal: 145000,
      requestedLoan: 185000,
      interestRateAnnual: 8.8,
      tenureMonths: 12,
    },
    monthlyCashFlow: [
      { month: "Jun", income: 8000, expense: 24000, phase: "Growing" },
      { month: "Jul", income: 6000, expense: 22000, phase: "Growing" },
      { month: "Aug", income: 6000, expense: 19000, phase: "Growing" },
      { month: "Sep", income: 7000, expense: 16000, phase: "Growing" },
      { month: "Oct", income: 12000, expense: 14000, phase: "Growing" },
      { month: "Nov", income: 45000, expense: 15000, phase: "Harvest" },
      { month: "Dec", income: 215000, expense: 18000, phase: "Harvest" },
      { month: "Jan", income: 245000, expense: 16000, phase: "Harvest" },
      { month: "Feb", income: 135000, expense: 14000, phase: "Harvest" },
      { month: "Mar", income: 28000, expense: 18000, phase: "Sowing" },
      { month: "Apr", income: 14000, expense: 16000, phase: "Growing" },
      { month: "May", income: 10000, expense: 15000, phase: "Growing" },
    ],
    harvestMonths: ["Dec", "Jan", "Feb"],
    harvestRepaymentDates: ["20 Dec 2026", "20 Jan 2027", "20 Feb 2027"],
    trustBreakdown: {
      verifiedPct: 91,
      selfReportedPct: 9,
      verifiedItems: [
        "Maharashtra 7/12 & 8A Land Ledger",
        "Sugar Mill Cane-Weighbridge Slips",
        "Drip Subsidy Geo-Tagged Asset",
      ],
      selfReportedItems: ["Intercrop Vegetable Cash Sales"],
    },
    pathToYesActions: [
      {
        id: "a1",
        title: "Enroll in Trash-Mulching Carbon Credit",
        impactPts: 16,
        trustBoostPct: 4,
        loanBoostInr: 25000,
        category: "Sustainability",
        description: "Eliminates post-harvest burning and adds verified soil bonus.",
      },
      {
        id: "a2",
        title: "Automate Mill Escrow Deduction",
        impactPts: 20,
        trustBoostPct: 5,
        loanBoostInr: 30000,
        category: "Verification",
        description: "Reduces lender servicing risk by 40 bps.",
      },
    ],
  },
  {
    id: "ludhiana-wheat",
    name: "Harpreet Kaur Gill",
    imageUrl: "/images/farmer-wheat.jpg",
    age: 42,
    kisanId: "PB-LDH-35910",
    phoneMasked: "+91 98142 •••63",
    householdMembers: 5,
    fpoName: "Jagraon Progressive Agri Co-op",
    landRecordNo: "Jamabandi Khewat #74 / Khasra 31",
    ownershipType: "Owned · Clear Title",
    cultivatedCrops: ["Wheat (HD-3086)", "Summer Moong", "Basmati Paddy"],
    avgAnnualIncomeInr: 444000,
    village: "Jagraon",
    district: "Ludhiana",
    state: "Punjab",
    crop: "Wheat (HD-3086) + Moong",
    season: "Rabi–Zaid",
    acreage: 6.2,
    soilType: "Indo-Gangetic Alluvial",
    clusterName: "Cluster PB-01 · Central Plains",
    irrigationType: "Tubewell + Solar Pump",
    baseScore: 761,
    approvalThreshold: 650,
    villageWeatherRisk: "Normal",
    villageRainfallDeficitPct: 9,
    systemicWeatherImpactRaw: -11,
    farmManagementScore: 88,
    peerPercentile: 82,
    peerYieldComparison: [
      { label: "Peer A", yieldQtlPerAcre: 18.2 },
      { label: "Peer B", yieldQtlPerAcre: 19.8 },
      { label: "Cluster Avg", yieldQtlPerAcre: 20.5, isClusterAvg: true },
      { label: "Peer C", yieldQtlPerAcre: 21.4 },
      { label: "Harpreet", yieldQtlPerAcre: 23.8, isTarget: true },
    ],
    xaiFactors: [
      {
        id: "f1",
        label: "J-Form Arthiya & MSP Verified",
        points: 44,
        category: "positive",
        detail: "100% digital J-Form settlement records across 4 Rabi cycles",
      },
      {
        id: "f2",
        label: "Happy Seeder Zero-Stubble Adoption",
        points: 29,
        category: "positive",
        detail: "Saved ₹14,500 in tillage and preserved topsoil moisture",
      },
      {
        id: "f3",
        label: "Solar Tubewell Energy Independence",
        points: 21,
        category: "positive",
        detail: "Zero diesel pump volatility during grain-filling stage",
      },
      {
        id: "f4",
        label: "Groundwater Table Decline Risk",
        points: -16,
        category: "negative",
        detail: "Block-level piezometer shows 0.8m annual water-table drop",
      },
    ],
    monsoonModel: {
      normalYieldQtl: 147,
      droughtResilience: 0.85,
      pricePerQtl: 2275,
      inputCostTotal: 89000,
      requestedLoan: 155000,
      interestRateAnnual: 9.0,
      tenureMonths: 12,
    },
    monthlyCashFlow: [
      { month: "Jun", income: 34000, expense: 14000, phase: "Harvest" },
      { month: "Jul", income: 8000, expense: 16000, phase: "Sowing" },
      { month: "Aug", income: 6000, expense: 13000, phase: "Growing" },
      { month: "Sep", income: 6000, expense: 11000, phase: "Growing" },
      { month: "Oct", income: 95000, expense: 18000, phase: "Harvest" },
      { month: "Nov", income: 18000, expense: 21000, phase: "Sowing" },
      { month: "Dec", income: 7000, expense: 14000, phase: "Growing" },
      { month: "Jan", income: 6000, expense: 11000, phase: "Growing" },
      { month: "Feb", income: 7000, expense: 11000, phase: "Growing" },
      { month: "Mar", income: 11000, expense: 12000, phase: "Growing" },
      { month: "Apr", income: 198000, expense: 15000, phase: "Harvest" },
      { month: "May", income: 48000, expense: 11000, phase: "Harvest" },
    ],
    harvestMonths: ["Apr", "May", "Oct"],
    harvestRepaymentDates: ["22 Apr 2027", "18 May 2027", "28 Oct 2026"],
    trustBreakdown: {
      verifiedPct: 86,
      selfReportedPct: 14,
      verifiedItems: [
        "Punjab Jamabandi Land Record (6.2 ac)",
        "Anaaj Kharid Portal J-Forms",
        "Solar Pump PM-KUSUM Registration",
      ],
      selfReportedItems: ["Summer Moong Local Mandi Sales"],
    },
    pathToYesActions: [
      {
        id: "a1",
        title: "Register Direct-Seeded Rice (DSR) Plot",
        impactPts: 22,
        trustBoostPct: 6,
        loanBoostInr: 22000,
        category: "Resilience",
        description: "Mitigates groundwater penalty with 30% lower water usage.",
      },
      {
        id: "a2",
        title: "Upload Summer Moong e-Receipt",
        impactPts: 15,
        trustBoostPct: 8,
        loanBoostInr: 15000,
        category: "Verification",
        description: "Verifies Zaid season supplementary cash flow.",
      },
    ],
  },
];
