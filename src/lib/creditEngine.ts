import { FarmerProfile } from "@/data/farmers";

export type MonsoonLevel = 100 | 75 | 50;

export interface StressTestResult {
  rainfallPct: number;
  monsoonLabel: string;
  projectedYieldQtl: number;
  projectedRevenueInr: number;
  netSurplusInr: number;
  dscr: number;
  defaultProbabilityPct: number;
  safeLoanLimitInr: number;
  stressPass: boolean;
}

export interface RepaymentSchedulePoint {
  month: string;
  phase: string;
  cashFlowNet: number;
  income: number;
  expense: number;
  standardEmi: number;
  harvestLinkedDue: number;
  standardGap: number;
  harvestGap: number;
}

export function formatInr(amount: number): string {
  const rounded = Math.round(amount);
  return "₹" + rounded.toLocaleString("en-IN");
}

export function computeLiveScore(
  farmer: FarmerProfile,
  completedActionIds: string[]
): {
  liveScore: number;
  isApproved: boolean;
  verifiedPct: number;
  selfReportedPct: number;
  maxEligibleLoanInr: number;
} {
  const completedActions = farmer.pathToYesActions.filter((a) =>
    completedActionIds.includes(a.id)
  );
  const bonusPts = completedActions.reduce((sum, a) => sum + a.impactPts, 0);
  const trustBoost = completedActions.reduce(
    (sum, a) => sum + a.trustBoostPct,
    0
  );
  const loanBoost = completedActions.reduce(
    (sum, a) => sum + a.loanBoostInr,
    0
  );

  const liveScore = Math.min(900, farmer.baseScore + bonusPts);
  const verifiedPct = Math.min(98, farmer.trustBreakdown.verifiedPct + trustBoost);
  const selfReportedPct = Math.max(2, 100 - verifiedPct);
  const isApproved = liveScore >= farmer.approvalThreshold;
  const maxEligibleLoanInr = farmer.monsoonModel.requestedLoan + loanBoost;

  return {
    liveScore,
    isApproved,
    verifiedPct,
    selfReportedPct,
    maxEligibleLoanInr,
  };
}

export function computeMonsoonStress(
  farmer: FarmerProfile,
  rainfallPct: number,
  liveScore: number
): StressTestResult {
  const {
    normalYieldQtl,
    droughtResilience,
    pricePerQtl,
    inputCostTotal,
    requestedLoan,
    interestRateAnnual,
  } = farmer.monsoonModel;

  const deficitRatio = (100 - rainfallPct) / 100;
  const yieldRetention = Math.max(
    0.35,
    1 - deficitRatio * (1 - droughtResilience * 0.55)
  );
  const projectedYieldQtl = Number((normalYieldQtl * yieldRetention).toFixed(1));
  const projectedRevenueInr = Math.round(projectedYieldQtl * pricePerQtl);
  const netSurplusInr = Math.max(0, projectedRevenueInr - inputCostTotal);

  const totalDebtService = requestedLoan * (1 + interestRateAnnual / 100);
  const dscr = Number((netSurplusInr / totalDebtService).toFixed(2));

  const scoreFactor = Math.max(0.2, (900 - liveScore) / 600);
  const weatherPenalty = deficitRatio * 14.5 * (1.2 - droughtResilience * 0.4);
  const defaultProbabilityPct = Number(
    Math.min(34, Math.max(1.2, scoreFactor * 8.5 + weatherPenalty)).toFixed(1)
  );

  const rawSafeLimit = (netSurplusInr / 1.35) / (1 + interestRateAnnual / 100);
  const safeLoanLimitInr = Math.round(
    Math.max(25000, Math.min(requestedLoan * 1.3, rawSafeLimit)) / 1000
  ) * 1000;

  const monsoonLabel =
    rainfallPct >= 90
      ? "Normal Monsoon"
      : rainfallPct >= 65
        ? "Weak Monsoon"
        : "Severe Drought";

  const stressPass = dscr >= 1.15 && defaultProbabilityPct < 12;

  return {
    rainfallPct,
    monsoonLabel,
    projectedYieldQtl,
    projectedRevenueInr,
    netSurplusInr,
    dscr,
    defaultProbabilityPct,
    safeLoanLimitInr,
    stressPass,
  };
}

export function buildRepaymentSchedule(
  farmer: FarmerProfile,
  loanAmount: number,
  rainfallPct: number
): RepaymentSchedulePoint[] {
  const { interestRateAnnual, tenureMonths } = farmer.monsoonModel;
  const totalRepayable = Math.round(
    loanAmount * (1 + (interestRateAnnual / 100) * (tenureMonths / 12))
  );
  const standardMonthlyEmi = Math.round(totalRepayable / 12);
  const harvestCount = Math.max(1, farmer.harvestMonths.length);
  const tokenGrowingDue = 500;
  const nonHarvestCount = 12 - harvestCount;
  const remainingForHarvest = Math.max(
    0,
    totalRepayable - tokenGrowingDue * nonHarvestCount
  );
  const perHarvestDue = Math.round(remainingForHarvest / harvestCount);

  const rainfallScale = 0.55 + (rainfallPct / 100) * 0.45;

  return farmer.monthlyCashFlow.map((m) => {
    const scaledIncome = Math.round(
      m.phase === "Harvest" ? m.income * rainfallScale : m.income
    );
    const cashFlowNet = scaledIncome - m.expense;
    const isHarvest = farmer.harvestMonths.includes(m.month);
    const harvestLinkedDue = isHarvest ? perHarvestDue : tokenGrowingDue;

    const standardGap = cashFlowNet - standardMonthlyEmi;
    const harvestGap = cashFlowNet - harvestLinkedDue;

    return {
      month: m.month,
      phase: m.phase,
      cashFlowNet,
      income: scaledIncome,
      expense: m.expense,
      standardEmi: standardMonthlyEmi,
      harvestLinkedDue,
      standardGap,
      harvestGap,
    };
  });
}
