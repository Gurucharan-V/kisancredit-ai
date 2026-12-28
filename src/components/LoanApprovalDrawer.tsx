"use client";

import {
  X,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Sprout,
  Lock,
} from "lucide-react";
import { FarmerProfile } from "@/data/farmers";
import { StressTestResult, formatInr } from "@/lib/creditEngine";
import { LocaleCode, TRANSLATIONS } from "@/lib/i18n";

export interface SanctionRecord {
  amountInr: number;
  sanctionedAt: string;
  scoreAtSanction: number;
}

interface LoanApprovalDrawerProps {
  open: boolean;
  onClose: () => void;
  farmer: FarmerProfile;
  locale: LocaleCode;
  liveScore: number;
  isApproved: boolean;
  loanAmount: number;
  stressResult: StressTestResult;
  sanctionedRecord?: SanctionRecord;
  onConfirmSanction: () => void;
  readOnly?: boolean;
}

export function LoanApprovalDrawer({
  open,
  onClose,
  farmer,
  locale,
  liveScore,
  isApproved,
  loanAmount,
  stressResult,
  sanctionedRecord,
  onConfirmSanction,
  readOnly = false,
}: LoanApprovalDrawerProps) {
  if (!open) return null;

  const t = TRANSLATIONS[locale];
  const alreadySanctioned = Boolean(sanctionedRecord);
  const canSanction = isApproved && !alreadySanctioned;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1B3B2B]/40 backdrop-blur-[2px]">
      <div className="relative flex h-full w-full max-w-lg flex-col justify-between border-l border-[#DDD7CA] bg-[#F7F4EE] p-6 overflow-y-auto">
        <div>
          <div className="flex items-start justify-between border-b border-[#DDD7CA] pb-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#466153]">
                Sanction Ledger · Harvest-Linked Credit
              </span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B]">
                {t.approveLoan}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close approval drawer"
              className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-2 text-[#466153] hover:text-[#1B3B2B] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={farmer.imageUrl}
                  alt={farmer.name}
                  className="h-12 w-12 shrink-0 rounded-lg border border-[#DDD7CA] object-cover"
                />
                <div>
                  <div className="font-serif text-xl font-semibold text-[#1B3B2B]">
                    {farmer.name}
                  </div>
                  <div className="text-xs text-[#466153]">
                    {farmer.village}, {farmer.district}, {farmer.state}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                  Live Agri-Score
                </div>
                <div className="font-serif text-2xl font-semibold text-[#1B3B2B] tabular-nums">
                  {liveScore}
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#DDD7CA] pt-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                  stressResult.stressPass
                    ? "border-[#1B3B2B]/30 bg-[#EFEAE0] text-[#1B3B2B]"
                    : "border-[#C85A32]/40 bg-[#F7E8E1] text-[#C85A32]"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {stressResult.stressPass
                  ? `Stress Test Pass (${stressResult.rainfallPct}% Rain)`
                  : `Stress Caution (${stressResult.rainfallPct}% Rain)`}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD7CA] bg-[#F7F4EE] px-2.5 py-0.5 font-mono text-[11px] text-[#466153]">
                <Sprout className="h-3.5 w-3.5 text-[#D4A33A]" />
                {farmer.crop}
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                  Sanctioned Principal
                </div>
                <div className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B] tabular-nums">
                  {formatInr(
                    sanctionedRecord ? sanctionedRecord.amountInr : loanAmount
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                  Interest Rate (p.a.)
                </div>
                <div className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B] tabular-nums">
                  {farmer.monsoonModel.interestRateAnnual}%
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#466153]">
                <Calendar className="h-3.5 w-3.5 text-[#1B3B2B]" />
                <span>Harvest-Linked Repayment Dates</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {farmer.harvestRepaymentDates.map((date) => (
                  <span
                    key={date}
                    className="rounded-lg border border-[#D4A33A]/50 bg-[#FBF3DF] px-3 py-1 font-mono text-xs font-medium text-[#1B3B2B]"
                  >
                    {date}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-[#466153] leading-relaxed">
                Principal and interest auto-align with e-NAM mandi settlements. Growing-season dues remain capped at ₹500/month.
              </p>
            </div>
          </div>

          {!isApproved && !alreadySanctioned && (
            <div className="mt-4 rounded-xl border border-[#C85A32]/50 bg-[#F7E8E1] p-4 text-xs text-[#C85A32]">
              <div className="flex items-center gap-2 font-mono font-semibold uppercase tracking-wider">
                <Lock className="h-4 w-4 shrink-0" />
                <span>{t.sanctionBlockedTitle}</span>
              </div>
              <p className="mt-1.5 leading-relaxed">
                Live Agri-Credit Score ({liveScore}) is below the {farmer.approvalThreshold} minimum threshold and safe limit is constrained. Open Farmer Companion and upload required document photos in Path to Yes to unlock sanction.
              </p>
            </div>
          )}

          {sanctionedRecord && (
            <div className="mt-5 rounded-xl border border-[#1B3B2B] bg-[#1B3B2B] p-4 text-[#F7F4EE]">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D4A33A]">
                <CheckCircle2 className="h-4 w-4" />
                <span>{t.alreadySanctionedTitle}</span>
              </div>
              <p className="mt-1.5 text-sm text-[#F7F4EE]/90">
                {t.alreadySanctionedDesc}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-3 border-t border-[#F7F4EE]/20 pt-2.5 font-mono text-[11px] text-[#F7F4EE]/80 tabular-nums">
                <span>Amount: {formatInr(sanctionedRecord.amountInr)}</span>
                <span>Score: {sanctionedRecord.scoreAtSanction}</span>
                <span>Recorded: {sanctionedRecord.sanctionedAt}</span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-[#DDD7CA] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] px-4 py-2.5 font-mono text-xs font-medium text-[#466153] hover:text-[#1B3B2B] cursor-pointer"
          >
            Close
          </button>
          {!readOnly && (
            <button
              type="button"
              onClick={onConfirmSanction}
              disabled={!canSanction}
              className="flex-[2] rounded-lg border border-[#1B3B2B] bg-[#1B3B2B] px-4 py-2.5 font-mono text-xs font-medium text-[#F7F4EE] transition-all hover:bg-[#1B3B2B]/90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {alreadySanctioned
                ? t.sanctionIssuedBtn
                : !isApproved
                  ? t.sanctionBlockedTitle
                  : t.confirmSanction}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
