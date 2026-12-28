"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  Sprout,
  MapPin,
  CheckCircle2,
  AlertCircle,
  FileCheck2,
  Languages,
  Lock,
  LogOut,
} from "lucide-react";
import { FARMERS } from "@/data/farmers";
import {
  computeLiveScore,
  computeMonsoonStress,
  buildRepaymentSchedule,
  formatInr,
} from "@/lib/creditEngine";
import {
  LANGUAGES,
  LENDER_TRANSLATIONS,
  LocaleCode,
  TRANSLATIONS,
} from "@/lib/i18n";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { NeighbourFairSection } from "@/components/NeighbourFairSection";
import { MonsoonStressSection } from "@/components/MonsoonStressSection";
import { RepaymentSchedulerSection } from "@/components/RepaymentSchedulerSection";
import {
  FarmerCompanionView,
  UploadedDocumentProof,
} from "@/components/FarmerCompanionView";
import {
  LoanApprovalDrawer,
  SanctionRecord,
} from "@/components/LoanApprovalDrawer";
import { PortalAuthGate, PortalSession } from "@/components/PortalAuthGate";

const SANCTION_STORAGE_KEY = "kisancredit_sanctioned_v1";
const DOCS_STORAGE_KEY = "kisancredit_docs_v1";
const SESSION_STORAGE_KEY = "kisancredit_portal_v1";

export default function HomePage() {
  const [portalSession, setPortalSession] = useState<PortalSession | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = window.localStorage.getItem(SESSION_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [locale, setLocale] = useState<LocaleCode>("en");
  const [selectedFarmerId, setSelectedFarmerId] = useState<string>(FARMERS[0].id);
  const [rainfallByFarmer, setRainfallByFarmer] = useState<Record<string, number>>({});
  const [uploadedDocsByFarmer, setUploadedDocsByFarmer] = useState<
    Record<string, Record<string, UploadedDocumentProof>>
  >(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem(DOCS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [sanctionedByFarmer, setSanctionedByFarmer] = useState<
    Record<string, SanctionRecord>
  >(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem(SANCTION_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const t = TRANSLATIONS[locale];
  const lt = LENDER_TRANSLATIONS[locale];

  const activeFarmerId =
    portalSession?.role === "farmer"
      ? portalSession.farmerId
      : selectedFarmerId;

  const farmer = useMemo(
    () => FARMERS.find((f) => f.id === activeFarmerId) ?? FARMERS[0],
    [activeFarmerId]
  );

  const defaultRainfall =
    farmer.villageWeatherRisk === "Severe Drought"
      ? 65
      : farmer.villageWeatherRisk === "Moderate Deficit"
        ? 82
        : 100;

  const rainfallPct = rainfallByFarmer[farmer.id] ?? defaultRainfall;

  const farmerDocs = useMemo(
    () => uploadedDocsByFarmer[farmer.id] ?? {},
    [uploadedDocsByFarmer, farmer.id]
  );

  const completedActionIds = useMemo(
    () => Object.keys(farmerDocs),
    [farmerDocs]
  );

  const liveMetrics = useMemo(
    () => computeLiveScore(farmer, completedActionIds),
    [farmer, completedActionIds]
  );

  const stressResult = useMemo(
    () => computeMonsoonStress(farmer, rainfallPct, liveMetrics.liveScore),
    [farmer, rainfallPct, liveMetrics.liveScore]
  );

  const recommendedLoan = Math.min(
    liveMetrics.maxEligibleLoanInr,
    Math.max(stressResult.safeLoanLimitInr, farmer.monsoonModel.requestedLoan)
  );

  const schedule = useMemo(
    () => buildRepaymentSchedule(farmer, recommendedLoan, rainfallPct),
    [farmer, recommendedLoan, rainfallPct]
  );

  const currentSanction = sanctionedByFarmer[farmer.id];

  const handleLogin = (session: PortalSession) => {
    setPortalSession(session);
    if (session.role === "farmer") {
      setSelectedFarmerId(session.farmerId);
    }
    try {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      return;
    }
  };

  const handleSwitchPortal = () => {
    setPortalSession(null);
    setDrawerOpen(false);
    try {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      return;
    }
  };

  const handleUploadDoc = (actionId: string, proof: UploadedDocumentProof) => {
    setUploadedDocsByFarmer((prev) => {
      const next = {
        ...prev,
        [farmer.id]: {
          ...(prev[farmer.id] ?? {}),
          [actionId]: proof,
        },
      };
      try {
        window.localStorage.setItem(DOCS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        return next;
      }
      return next;
    });
  };

  const handleRemoveDoc = (actionId: string) => {
    setUploadedDocsByFarmer((prev) => {
      const current = { ...(prev[farmer.id] ?? {}) };
      delete current[actionId];
      const next = {
        ...prev,
        [farmer.id]: current,
      };
      try {
        window.localStorage.setItem(DOCS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        return next;
      }
      return next;
    });
  };

  const handleConfirmSanction = () => {
    if (!liveMetrics.isApproved || currentSanction) return;
    const record: SanctionRecord = {
      amountInr: recommendedLoan,
      sanctionedAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      scoreAtSanction: liveMetrics.liveScore,
    };
    setSanctionedByFarmer((prev) => {
      const next = { ...prev, [farmer.id]: record };
      try {
        window.localStorage.setItem(SANCTION_STORAGE_KEY, JSON.stringify(next));
      } catch {
        return next;
      }
      return next;
    });
  };

  const handleChangeRainfall = (val: number) => {
    setRainfallByFarmer((prev) => ({ ...prev, [farmer.id]: val }));
  };

  if (!portalSession) {
    return (
      <PortalAuthGate
        locale={locale}
        onChangeLocale={setLocale}
        onLogin={handleLogin}
      />
    );
  }

  return (
    <div className="relative min-h-screen text-[#1B3B2B]">
      <TopographicBackdrop />

      <header className="sticky top-0 z-30 border-b border-[#DDD7CA] bg-[#F7F4EE]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1B3B2B] bg-[#1B3B2B] text-[#D4A33A]">
              {portalSession.role === "lender" ? (
                <Building2 className="h-5 w-5" />
              ) : (
                <Sprout className="h-5 w-5" />
              )}
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h1 className="font-serif text-xl font-semibold tracking-tight text-[#1B3B2B]">
                  KisanCredit AI
                </h1>
                <span className="rounded border border-[#DDD7CA] bg-[#FBF9F5] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#1B3B2B]">
                  {portalSession.role === "lender"
                    ? `${t.lenderDesk} · ${portalSession.lenderId}`
                    : `${t.farmerCompanion} · ${portalSession.kisanId}`}
                </span>
              </div>
              <p className="font-mono text-[11px] text-[#466153]">
                {portalSession.role === "lender"
                  ? "Neighbour-Fair Scoring & Harvest-Linked Underwriting"
                  : `${farmer.name} · ${farmer.village}, ${farmer.district}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] px-2.5 py-1.5">
              <Languages className="h-3.5 w-3.5 text-[#C85A32]" />
              <select
                aria-label="Select Indian Language"
                value={locale}
                onChange={(e) => setLocale(e.target.value as LocaleCode)}
                className="bg-transparent font-mono text-xs font-medium text-[#1B3B2B] focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeLabel} ({lang.englishLabel})
                  </option>
                ))}
              </select>
            </div>

            {portalSession.role === "lender" && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition-all cursor-pointer ${
                  currentSanction
                    ? "border-[#1B3B2B] bg-[#EFEAE0] text-[#1B3B2B]"
                    : !liveMetrics.isApproved
                      ? "border-[#C85A32]/50 bg-[#F7E8E1] text-[#C85A32]"
                      : "border-[#1B3B2B] bg-[#1B3B2B] text-[#F7F4EE] hover:bg-[#1B3B2B]/90"
                }`}
              >
                {currentSanction ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1B3B2B]" />
                ) : !liveMetrics.isApproved ? (
                  <Lock className="h-3.5 w-3.5 text-[#C85A32]" />
                ) : (
                  <FileCheck2 className="h-3.5 w-3.5 text-[#D4A33A]" />
                )}
                <span>
                  {currentSanction ? t.sanctionIssuedBtn : t.approveLoan}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleSwitchPortal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] px-3 py-2 font-mono text-xs font-medium text-[#466153] transition-colors hover:border-[#1B3B2B] hover:text-[#1B3B2B] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Switch Portal</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {portalSession.role === "lender" ? (
          <>
            <section aria-label="Farmer Profile Selector" className="mb-6">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#466153]">
                  {lt.dossierSelectorLabel}
                </span>
                <span className="font-mono text-[11px] text-[#466153] tabular-nums">
                  {farmer.acreage} Acres · {farmer.soilType} · Requested{" "}
                  {formatInr(farmer.monsoonModel.requestedLoan)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {FARMERS.map((f) => {
                  const selected = f.id === farmer.id;
                  const fDocs = uploadedDocsByFarmer[f.id] ?? {};
                  const fScore = computeLiveScore(f, Object.keys(fDocs));
                  const fSanctioned = Boolean(sanctionedByFarmer[f.id]);

                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFarmerId(f.id)}
                      className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F7F4EE]"
                          : "border-[#DDD7CA] bg-[#FBF9F5]/95 text-[#1B3B2B] hover:border-[#C5BDB0]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={f.imageUrl}
                            alt={f.name}
                            className={`h-10 w-10 shrink-0 rounded-lg object-cover border ${
                              selected ? "border-[#D4A33A]" : "border-[#DDD7CA]"
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="font-serif text-base font-semibold leading-tight truncate">
                              {f.name}
                            </div>
                            <div
                              className={`mt-0.5 flex items-center gap-1 text-[11px] truncate ${
                                selected ? "text-[#F7F4EE]/75" : "text-[#466153]"
                              }`}
                            >
                              <MapPin className="h-3 w-3 shrink-0" />
                              <span className="truncate">
                                {f.district}, {f.state}
                              </span>
                            </div>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                            selected
                              ? "bg-[#D4A33A] text-[#1B3B2B]"
                              : fScore.isApproved
                                ? "bg-[#EFEAE0] text-[#1B3B2B]"
                                : "bg-[#F7E8E1] text-[#C85A32]"
                          }`}
                        >
                          {fScore.liveScore}
                        </span>
                      </div>

                      <div
                        className={`mt-3 flex items-center justify-between border-t pt-2 font-mono text-[10px] ${
                          selected
                            ? "border-[#F7F4EE]/20 text-[#F7F4EE]/85"
                            : "border-[#DDD7CA] text-[#466153]"
                        }`}
                      >
                        <span className="truncate">{f.kisanId}</span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          {fSanctioned ? (
                            <>
                              <CheckCircle2
                                className={`h-3 w-3 ${
                                  selected ? "text-[#D4A33A]" : "text-[#1B3B2B]"
                                }`}
                              />
                              <span>{t.sanctionDoneBadge}</span>
                            </>
                          ) : fScore.isApproved ? (
                            <>
                              <CheckCircle2
                                className={`h-3 w-3 ${
                                  selected ? "text-[#D4A33A]" : "text-[#1B3B2B]"
                                }`}
                              />
                              <span>{t.approved}</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="h-3 w-3 text-[#C85A32]" />
                              <span>Review</span>
                            </>
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="space-y-6">
              <NeighbourFairSection
                farmer={farmer}
                liveScore={liveMetrics.liveScore}
                isApproved={liveMetrics.isApproved}
                locale={locale}
              />

              <MonsoonStressSection
                farmer={farmer}
                rainfallPct={rainfallPct}
                onChangeRainfall={handleChangeRainfall}
                stressResult={stressResult}
                locale={locale}
              />

              <RepaymentSchedulerSection
                farmer={farmer}
                schedule={schedule}
                loanAmount={recommendedLoan}
                locale={locale}
              />
            </div>
          </>
        ) : (
          <FarmerCompanionView
            farmer={farmer}
            locale={locale}
            uploadedDocs={farmerDocs}
            onUploadDoc={handleUploadDoc}
            onRemoveDoc={handleRemoveDoc}
            liveScore={liveMetrics.liveScore}
            isApproved={liveMetrics.isApproved}
            verifiedPct={liveMetrics.verifiedPct}
            selfReportedPct={liveMetrics.selfReportedPct}
            maxEligibleLoanInr={liveMetrics.maxEligibleLoanInr}
            isSanctioned={Boolean(currentSanction)}
            onOpenApproval={() => setDrawerOpen(true)}
          />
        )}
      </main>

      <LoanApprovalDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        farmer={farmer}
        locale={locale}
        liveScore={liveMetrics.liveScore}
        isApproved={liveMetrics.isApproved}
        loanAmount={recommendedLoan}
        stressResult={stressResult}
        sanctionedRecord={currentSanction}
        onConfirmSanction={handleConfirmSanction}
        readOnly={portalSession.role === "farmer"}
      />
    </div>
  );
}
