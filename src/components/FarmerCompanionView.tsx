"use client";

import { useEffect, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Volume2,
  VolumeX,
  ShieldCheck,
  FileText,
  Sparkles,
  ArrowRight,
  Trash2,
  AlertTriangle,
  Loader2,
  User,
  Map,
  Wheat,
} from "lucide-react";
import { FarmerProfile } from "@/data/farmers";
import { formatInr } from "@/lib/creditEngine";
import { verifyDocumentPhoto } from "@/lib/documentVerifier";
import {
  LANGUAGES,
  LocaleCode,
  TRANSLATIONS,
  buildVoiceSummary,
  getTranslatedAction,
  getTranslatedCategory,
  getTranslatedRequiredHint,
} from "@/lib/i18n";
import { ScoreGauge } from "@/components/ScoreGauge";

export interface UploadedDocumentProof {
  fileName: string;
  previewUrl: string;
  uploadedAt: string;
  paperCoveragePct: number;
  textEdgeDensityPct: number;
}

interface FarmerCompanionViewProps {
  farmer: FarmerProfile;
  locale: LocaleCode;
  uploadedDocs: Record<string, UploadedDocumentProof>;
  onUploadDoc: (actionId: string, proof: UploadedDocumentProof) => void;
  onRemoveDoc: (actionId: string) => void;
  liveScore: number;
  isApproved: boolean;
  verifiedPct: number;
  selfReportedPct: number;
  maxEligibleLoanInr: number;
  isSanctioned: boolean;
  onOpenApproval: () => void;
}

export function FarmerCompanionView({
  farmer,
  locale,
  uploadedDocs,
  onUploadDoc,
  onRemoveDoc,
  liveScore,
  isApproved,
  verifiedPct,
  selfReportedPct,
  maxEligibleLoanInr,
  isSanctioned,
  onOpenApproval,
}: FarmerCompanionViewProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [scanningActionId, setScanningActionId] = useState<string | null>(null);
  const [rejectionByAction, setRejectionByAction] = useState<
    Record<string, { reason: string; paperPct: number; edgePct: number }>
  >({});
  const t = TRANSLATIONS[locale];
  const completedCount = farmer.pathToYesActions.filter(
    (a) => Boolean(uploadedDocs[a.id])
  ).length;

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [farmer.id, locale]);

  const handleFileChange = (
    actionId: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setScanningActionId(actionId);
    setRejectionByAction((prev) => {
      const next = { ...prev };
      delete next[actionId];
      return next;
    });

    const reader = new FileReader();
    reader.onload = async () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      if (!result) {
        setScanningActionId(null);
        return;
      }

      const verification = await verifyDocumentPhoto(result);
      setScanningActionId(null);

      if (!verification.valid) {
        setRejectionByAction((prev) => ({
          ...prev,
          [actionId]: {
            reason: verification.reason,
            paperPct: verification.paperCoveragePct,
            edgePct: verification.textEdgeDensityPct,
          },
        }));
        return;
      }

      onUploadDoc(actionId, {
        fileName: file.name,
        previewUrl: result,
        uploadedAt: new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        paperCoveragePct: verification.paperCoveragePct,
        textEdgeDensityPct: verification.textEdgeDensityPct,
      });
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleVoiceExplainer = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const remainingActions = farmer.pathToYesActions.filter(
      (a) => !uploadedDocs[a.id]
    );
    const pointsNeeded = Math.max(0, farmer.approvalThreshold - liveScore);
    const text = buildVoiceSummary(
      locale,
      farmer.name,
      liveScore,
      isApproved,
      maxEligibleLoanInr,
      pointsNeeded,
      remainingActions.map(
        (a) =>
          getTranslatedAction(
            locale,
            farmer.id,
            a.id,
            a.title,
            a.description
          ).title
      )
    );

    const langConfig = LANGUAGES.find((l) => l.code === locale);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langConfig?.speechLang ?? "en-IN";
    utterance.rate = 0.94;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const pointsNeeded = Math.max(0, farmer.approvalThreshold - liveScore);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5]/95 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD7CA] pb-5">
          <div className="flex items-center gap-4">
            <img
              src={farmer.imageUrl}
              alt={farmer.name}
              className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-xl border border-[#DDD7CA] object-cover"
            />
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#466153]">
                {t.farmerCompanion} · {farmer.village}, {farmer.district}
              </span>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1B3B2B]">
                {t.greetingPrefix}, {farmer.name}
              </h2>
              <p className="mt-0.5 text-sm text-[#466153]">
                {farmer.acreage} acres · {farmer.crop} ({farmer.season}) · {farmer.irrigationType}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleVoiceExplainer}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 font-mono text-xs font-medium transition-all cursor-pointer ${
                isSpeaking
                  ? "border-[#C85A32] bg-[#C85A32] text-[#F7F4EE]"
                  : "border-[#1B3B2B] bg-[#F7F4EE] text-[#1B3B2B] hover:bg-[#EFEAE0]"
              }`}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-4 w-4" />
                  <span>{t.voiceStop}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-[#D4A33A]" />
                  <span>{t.voicePlay}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenApproval}
              className="inline-flex items-center gap-2 rounded-lg border border-[#1B3B2B] bg-[#1B3B2B] px-4 py-2.5 font-mono text-xs font-medium text-[#F7F4EE] transition-all hover:bg-[#1B3B2B]/90 cursor-pointer"
            >
              <span>
                {isSanctioned ? t.sanctionIssuedBtn : t.reviewOfferBtn}
              </span>
              <ArrowRight className="h-4 w-4 text-[#D4A33A]" />
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5">
            <ScoreGauge
              score={liveScore}
              threshold={farmer.approvalThreshold}
              isApproved={isApproved}
              locale={locale}
            />

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#DDD7CA] pt-4">
              <div className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                  {t.eligibleLimit}
                </div>
                <div className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B] tabular-nums">
                  {formatInr(maxEligibleLoanInr)}
                </div>
              </div>

              <div className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                  {t.approvalGap}
                </div>
                <div
                  className={`mt-1 font-serif text-2xl font-semibold tabular-nums ${
                    isApproved ? "text-[#1B3B2B]" : "text-[#C85A32]"
                  }`}
                >
                  {isApproved ? t.cleared : `+${pointsNeeded} pts`}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#466153]">
                  <ShieldCheck className="h-4 w-4 text-[#1B3B2B]" />
                  <span>{t.trustMeterTitle}</span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#1B3B2B] tabular-nums">
                  {verifiedPct}% {t.verifiedLabel} · {selfReportedPct}% {t.selfReportedLabel}
                </span>
              </div>

              <div className="mt-3 h-5 w-full overflow-hidden rounded-full border border-[#C5BDB0] bg-[#EFEAE0] flex">
                <div
                  style={{ width: `${verifiedPct}%` }}
                  className="h-full bg-[#1B3B2B] transition-all duration-500 ease-out flex items-center justify-end pr-2"
                >
                  <span className="font-mono text-[10px] font-medium text-[#F7F4EE] tabular-nums">
                    {verifiedPct}%
                  </span>
                </div>
                <div
                  style={{ width: `${selfReportedPct}%` }}
                  className="h-full bg-[#D4A33A]/70 transition-all duration-500 ease-out flex items-center justify-center"
                >
                  {selfReportedPct >= 12 && (
                    <span className="font-mono text-[10px] font-medium text-[#1B3B2B] tabular-nums">
                      {selfReportedPct}%
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#466153]">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#1B3B2B]" />
                  {t.verifiedLabel} (Land, Mandi, Satellite)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#D4A33A]/80" />
                  {t.selfReportedLabel}
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#1B3B2B]">
                  {t.verifiedLabel}
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-[#466153]">
                  {farmer.trustBreakdown.verifiedItems.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B3B2B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#8B6413]">
                  {t.selfReportedLabel}
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-[#466153]">
                  {farmer.trustBreakdown.selfReportedItems.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <FileText className="mt-0.5 h-3 w-3 shrink-0 text-[#D4A33A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5]/95 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD7CA] pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#466153]">
              <User className="h-3.5 w-3.5 text-[#1B3B2B]" />
              <span>{t.dossierEyebrow}</span>
            </div>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B]">
              {t.dossierTitle}
            </h3>
          </div>
          <span className="rounded-lg border border-[#DDD7CA] bg-[#F7F4EE] px-3 py-1 font-mono text-xs text-[#1B3B2B] tabular-nums">
            Kisan ID: {farmer.kisanId}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#466153]">
              <User className="h-3.5 w-3.5 text-[#1B3B2B]" />
              <span>{t.personalHouseholdTitle}</span>
            </div>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.fullNameLabel}</dt>
                <dd className="font-medium text-[#1B3B2B] text-right">{farmer.name}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.ageHouseholdLabel}</dt>
                <dd className="font-mono text-[#1B3B2B] tabular-nums">
                  {farmer.age} {t.yearsUnit} · {farmer.householdMembers} {t.membersUnit}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.mobileLabel}</dt>
                <dd className="font-mono text-[#1B3B2B] tabular-nums">{farmer.phoneMasked}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.villageDistrictLabel}</dt>
                <dd className="font-medium text-[#1B3B2B] text-right">
                  {farmer.village}, {farmer.district}, {farmer.state}
                </dd>
              </div>
              <div className="flex justify-between gap-2 pt-1 border-t border-[#DDD7CA]">
                <dt className="text-[#466153]">{t.fpoLabel}</dt>
                <dd className="font-medium text-[#1B3B2B] text-right">{farmer.fpoName}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#466153]">
              <Map className="h-3.5 w-3.5 text-[#D4A33A]" />
              <span>{t.landSoilTitle}</span>
            </div>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.totalLandLabel}</dt>
                <dd className="font-mono font-semibold text-[#1B3B2B] tabular-nums">
                  {farmer.acreage} {t.acresUnit} ({(farmer.acreage * 0.4047).toFixed(2)} {t.haUnit})
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.landRecordLabel}</dt>
                <dd className="font-mono text-[#1B3B2B] text-right">{farmer.landRecordNo}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.ownershipLabel}</dt>
                <dd className="font-medium text-[#1B3B2B] text-right">{farmer.ownershipType}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.soilLabel}</dt>
                <dd className="font-medium text-[#1B3B2B] text-right">{farmer.soilType}</dd>
              </div>
              <div className="flex justify-between gap-2 pt-1 border-t border-[#DDD7CA]">
                <dt className="text-[#466153]">{t.irrigationLabel}</dt>
                <dd className="font-medium text-[#1B3B2B] text-right">{farmer.irrigationType}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#466153]">
              <Wheat className="h-3.5 w-3.5 text-[#C85A32]" />
              <span>{t.cropsOutputTitle}</span>
            </div>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.primaryCropLabel}</dt>
                <dd className="font-medium text-[#1B3B2B] text-right">{farmer.crop}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.seasonLabel}</dt>
                <dd className="font-mono text-[#1B3B2B]">{farmer.season}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#466153]">{t.annualIncomeLabel}</dt>
                <dd className="font-mono font-semibold text-[#1B3B2B] tabular-nums">
                  {formatInr(farmer.avgAnnualIncomeInr)}
                </dd>
              </div>
              <div className="pt-1 border-t border-[#DDD7CA]">
                <dt className="text-[#466153] mb-1.5">{t.allCropsLabel}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {farmer.cultivatedCrops.map((cropName) => (
                    <span
                      key={cropName}
                      className="rounded-md border border-[#DDD7CA] bg-[#FBF9F5] px-2 py-0.5 font-mono text-[11px] text-[#1B3B2B]"
                    >
                      {cropName}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5]/95 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD7CA] pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#466153]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4A33A]" />
              <span>Path to Yes · Document Photo Verification</span>
            </div>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B]">
              {t.pathToYesTitle}
            </h3>
            <p className="mt-0.5 text-sm text-[#466153]">{t.pathToYesSubtitle}</p>
          </div>
          <span className="rounded-lg border border-[#DDD7CA] bg-[#F7F4EE] px-3 py-1.5 font-mono text-xs text-[#1B3B2B] tabular-nums">
            {completedCount} / {farmer.pathToYesActions.length} {t.verifiedCountSuffix}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {farmer.pathToYesActions.map((action) => {
            const proof = uploadedDocs[action.id];
            const verified = Boolean(proof);
            const isScanning = scanningActionId === action.id;
            const rejection = rejectionByAction[action.id];
            const requiredHint = getTranslatedRequiredHint(locale, action.category);
            const translatedCategory = getTranslatedCategory(locale, action.category);
            const localizedAction = getTranslatedAction(
              locale,
              farmer.id,
              action.id,
              action.title,
              action.description
            );

            return (
              <div
                key={action.id}
                className={`flex flex-col justify-between rounded-xl border p-4 transition-all ${
                  verified
                    ? "border-[#1B3B2B] bg-[#EFEAE0]"
                    : rejection
                      ? "border-[#C85A32]/60 bg-[#F7F4EE]"
                      : "border-[#DDD7CA] bg-[#F7F4EE]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded border border-[#DDD7CA] bg-[#FBF9F5] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                      {translatedCategory}
                    </span>
                    {verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#1B3B2B] px-2 py-0.5 font-mono text-[10px] font-medium text-[#F7F4EE]">
                        <CheckCircle2 className="h-3 w-3 text-[#D4A33A]" />
                        {t.verifiedLabel}
                      </span>
                    )}
                  </div>

                  <h4 className="mt-3 font-serif text-lg font-semibold text-[#1B3B2B] leading-snug">
                    {localizedAction.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#466153] leading-relaxed">
                    {localizedAction.description}
                  </p>
                  <p className="mt-2 rounded border border-[#DDD7CA] bg-[#FBF9F5] px-2.5 py-1.5 font-mono text-[10px] text-[#466153]">
                    {t.requiredPrefix} {requiredHint}
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-[#DDD7CA] pt-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums">
                    <span className="rounded bg-[#1B3B2B] px-2 py-0.5 font-medium text-[#F7F4EE]">
                      +{action.impactPts} {t.ptsLabel}
                    </span>
                    <span className="rounded border border-[#D4A33A]/50 bg-[#FBF3DF] px-2 py-0.5 text-[#8B6413]">
                      +{formatInr(action.loanBoostInr)} {t.limitLabel}
                    </span>
                    <span className="text-[#466153]">
                      +{action.trustBoostPct}% {t.trustLabel}
                    </span>
                  </div>

                  {rejection && !proof && (
                    <div className="rounded-lg border border-[#C85A32]/50 bg-[#F7E8E1] p-2.5 text-[11px] text-[#C85A32]">
                      <div className="flex items-start gap-1.5 font-medium">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{rejection.reason}</span>
                      </div>
                      <div className="mt-1 pl-5 font-mono text-[10px] opacity-85 tabular-nums">
                        Scan: {rejection.paperPct}% paper · {rejection.edgePct}% print edges
                      </div>
                    </div>
                  )}

                  {proof ? (
                    <div className="rounded-lg border border-[#1B3B2B]/30 bg-[#FBF9F5] p-2.5">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={proof.previewUrl}
                          alt={proof.fileName}
                          className="h-12 w-12 shrink-0 rounded-md border border-[#DDD7CA] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-mono text-[10px] font-semibold text-[#1B3B2B]">
                            {t.docVerifiedLabel}
                          </div>
                          <div className="truncate font-mono text-[10px] text-[#466153]">
                            {proof.fileName} · {proof.uploadedAt}
                          </div>
                          <div className="font-mono text-[10px] text-[#466153] tabular-nums">
                            {proof.paperCoveragePct}% paper · {proof.textEdgeDensityPct}% print edges
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveDoc(action.id)}
                          aria-label="Remove uploaded document"
                          className="rounded border border-[#DDD7CA] p-1.5 text-[#466153] hover:border-[#C85A32] hover:text-[#C85A32] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#1B3B2B]/50 bg-[#FBF9F5] px-3 py-2.5 font-mono text-xs font-medium text-[#1B3B2B] transition-colors hover:bg-[#EFEAE0] cursor-pointer">
                      {isScanning ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#1B3B2B]" />
                          <span>{t.scanningDoc}</span>
                        </>
                      ) : (
                        <>
                          <Camera className="h-4 w-4 text-[#C85A32]" />
                          <span>{t.uploadDocBtn}</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        disabled={isScanning}
                        onChange={(e) => handleFileChange(action.id, e)}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
