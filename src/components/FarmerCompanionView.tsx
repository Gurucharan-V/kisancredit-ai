"use client";

import { useEffect, useState } from "react";
import {
  CheckSquare,
  Square,
  Volume2,
  VolumeX,
  ShieldCheck,
  FileText,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { FarmerProfile } from "@/data/farmers";
import { formatInr } from "@/lib/creditEngine";
import { ScoreGauge } from "@/components/ScoreGauge";

interface FarmerCompanionViewProps {
  farmer: FarmerProfile;
  completedActionIds: string[];
  onToggleAction: (actionId: string) => void;
  liveScore: number;
  isApproved: boolean;
  verifiedPct: number;
  selfReportedPct: number;
  maxEligibleLoanInr: number;
  onOpenApproval: () => void;
}

export function FarmerCompanionView({
  farmer,
  completedActionIds,
  onToggleAction,
  liveScore,
  isApproved,
  verifiedPct,
  selfReportedPct,
  maxEligibleLoanInr,
  onOpenApproval,
}: FarmerCompanionViewProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [farmer.id]);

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
      (a) => !completedActionIds.includes(a.id)
    );
    const statusText = isApproved
      ? `Your loan application is currently Approved for up to ${formatInr(maxEligibleLoanInr)}.`
      : `Your application is currently in Review. You need ${Math.max(0, farmer.approvalThreshold - liveScore)} more points to reach automatic approval.`;

    const stepsText =
      remainingActions.length > 0
        ? `To boost your score further, you can: ${remainingActions
            .map((a) => `${a.title} for plus ${a.impactPts} points`)
            .join(", ")}.`
        : "You have completed all verification steps on your Path to Yes.";

    const utterance = new SpeechSynthesisUtterance(
      `Namaste ${farmer.name}. Your live KisanCredit Agri-Score is ${liveScore} out of 900. ${statusText} ${stepsText}`
    );
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const pointsNeeded = Math.max(0, farmer.approvalThreshold - liveScore);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD7CA] pb-5">
          <div className="flex items-center gap-4">
            <img
              src={farmer.imageUrl}
              alt={farmer.name}
              className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-xl border border-[#DDD7CA] object-cover"
            />
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#466153]">
                Farmer Companion · {farmer.village}, {farmer.district}
              </span>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1B3B2B]">
                Namaste, {farmer.name}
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
                  <span>Stop Voice Explainer</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-[#D4A33A]" />
                  <span>Voice Explainer (Read Aloud)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenApproval}
              className="inline-flex items-center gap-2 rounded-lg border border-[#1B3B2B] bg-[#1B3B2B] px-4 py-2.5 font-mono text-xs font-medium text-[#F7F4EE] transition-all hover:bg-[#1B3B2B]/90 cursor-pointer"
            >
              <span>Review Harvest Loan Offer</span>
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
            />

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#DDD7CA] pt-4">
              <div className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                  Eligible Loan Limit
                </div>
                <div className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B] tabular-nums">
                  {formatInr(maxEligibleLoanInr)}
                </div>
              </div>

              <div className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                  Approval Gap
                </div>
                <div
                  className={`mt-1 font-serif text-2xl font-semibold tabular-nums ${
                    isApproved ? "text-[#1B3B2B]" : "text-[#C85A32]"
                  }`}
                >
                  {isApproved ? "Cleared" : `+${pointsNeeded} pts`}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#466153]">
                  <ShieldCheck className="h-4 w-4 text-[#1B3B2B]" />
                  <span>Trust Meter · Data Provenance</span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#1B3B2B] tabular-nums">
                  {verifiedPct}% Verified · {selfReportedPct}% Self-Reported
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
                  Verified Records (Land, Mandi, Satellite)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#D4A33A]/80" />
                  Self-Reported Estimates
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#1B3B2B]">
                  Verified Evidence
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
                  Self-Reported (Upgradeable)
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

      <section className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD7CA] pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#466153]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4A33A]" />
              <span>Path to Yes · Interactive Score & Limit Builder</span>
            </div>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B]">
              Actionable Steps to Unlock Better Credit Terms
            </h3>
            <p className="mt-0.5 text-sm text-[#466153]">
              Check any completed action below to watch your live Agri-Credit Score, Trust Meter, and Eligible Loan update in real time.
            </p>
          </div>
          <span className="rounded-lg border border-[#DDD7CA] bg-[#F7F4EE] px-3 py-1.5 font-mono text-xs text-[#1B3B2B] tabular-nums">
            {completedActionIds.length} / {farmer.pathToYesActions.length} Actions Completed
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {farmer.pathToYesActions.map((action) => {
            const checked = completedActionIds.includes(action.id);
            return (
              <button
                key={action.id}
                type="button"
                onClick={() => onToggleAction(action.id)}
                className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                  checked
                    ? "border-[#1B3B2B] bg-[#EFEAE0]"
                    : "border-[#DDD7CA] bg-[#F7F4EE] hover:border-[#C5BDB0]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded border border-[#DDD7CA] bg-[#FBF9F5] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                      {action.category}
                    </span>
                    {checked ? (
                      <CheckSquare className="h-5 w-5 shrink-0 text-[#1B3B2B]" />
                    ) : (
                      <Square className="h-5 w-5 shrink-0 text-[#C5BDB0] group-hover:text-[#1B3B2B]" />
                    )}
                  </div>

                  <h4 className="mt-3 font-serif text-lg font-semibold text-[#1B3B2B] leading-snug">
                    {action.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#466153] leading-relaxed">
                    {action.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DDD7CA] pt-3 font-mono text-[11px] tabular-nums">
                  <span className="rounded bg-[#1B3B2B] px-2 py-0.5 font-medium text-[#F7F4EE]">
                    +{action.impactPts} pts
                  </span>
                  <span className="rounded border border-[#D4A33A]/50 bg-[#FBF3DF] px-2 py-0.5 text-[#8B6413]">
                    +{formatInr(action.loanBoostInr)} limit
                  </span>
                  <span className="text-[#466153]">+{action.trustBoostPct}% trust</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
