"use client";

import { CloudDrizzle, Droplets, Gauge, ShieldAlert, Sparkles } from "lucide-react";
import { FarmerProfile } from "@/data/farmers";
import { MonsoonLevel, StressTestResult, formatInr } from "@/lib/creditEngine";
import { LENDER_TRANSLATIONS, LocaleCode } from "@/lib/i18n";

interface MonsoonStressSectionProps {
  farmer: FarmerProfile;
  rainfallPct: number;
  onChangeRainfall: (value: number) => void;
  stressResult: StressTestResult;
  locale: LocaleCode;
}

export function MonsoonStressSection({
  farmer,
  rainfallPct,
  onChangeRainfall,
  stressResult,
  locale,
}: MonsoonStressSectionProps) {
  const lt = LENDER_TRANSLATIONS[locale];
  const presets: { label: string; pct: MonsoonLevel; sub: string }[] = [
    { label: lt.normalMonsoon, pct: 100, sub: "100%" },
    { label: lt.weakMonsoon, pct: 75, sub: "75%" },
    { label: lt.severeDrought, pct: 50, sub: "50%" },
  ];
  const isSevere = rainfallPct <= 60;
  const isWeak = rainfallPct > 60 && rainfallPct < 90;

  return (
    <section className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD7CA] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#466153]">
            <CloudDrizzle className="h-3.5 w-3.5 text-[#C85A32]" />
            <span>{lt.sec2Eyebrow}</span>
          </div>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B]">
            {lt.sec2Title}
          </h2>
          <p className="mt-0.5 text-sm text-[#466153]">
            {lt.sec2Subtitle}
          </p>
        </div>

        <div
          className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium ${
            stressResult.stressPass
              ? "border-[#1B3B2B]/30 bg-[#EFEAE0] text-[#1B3B2B]"
              : "border-[#C85A32]/40 bg-[#F7E8E1] text-[#C85A32]"
          }`}
        >
          {stressResult.stressPass ? lt.stressPass : lt.stressCaution}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#466153]">
                {lt.simRainfallLabel}
              </span>
              <span
                className={`font-mono text-base font-semibold tabular-nums ${
                  isSevere
                    ? "text-[#C85A32]"
                    : isWeak
                      ? "text-[#8B6413]"
                      : "text-[#1B3B2B]"
                }`}
              >
                {rainfallPct}% · {rainfallPct >= 90 ? lt.normalMonsoon : rainfallPct >= 65 ? lt.weakMonsoon : lt.severeDrought}
              </span>
            </div>

            <div className="mt-4">
              <input
                type="range"
                min={50}
                max={100}
                step={1}
                value={rainfallPct}
                onChange={(e) => onChangeRainfall(Number(e.target.value))}
                aria-label="Simulated monsoon rainfall percentage"
                className="ledger-slider w-full"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#466153] tabular-nums">
                <span>50% Severe Drought</span>
                <span>75% Weak</span>
                <span>100% Normal</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {presets.map((preset) => {
                const active = rainfallPct === preset.pct;
                return (
                  <button
                    key={preset.pct}
                    type="button"
                    onClick={() => onChangeRainfall(preset.pct)}
                    className={`rounded-lg border px-2.5 py-2 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F7F4EE]"
                        : "border-[#DDD7CA] bg-[#FBF9F5] text-[#1B3B2B] hover:border-[#C5BDB0]"
                    }`}
                  >
                    <div className="font-mono text-xs font-semibold tabular-nums">
                      {preset.sub}
                    </div>
                    <div
                      className={`text-[11px] leading-tight mt-0.5 ${
                        active ? "text-[#F7F4EE]/80" : "text-[#466153]"
                      }`}
                    >
                      {preset.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-[#D4A33A]/50 bg-[#FBF3DF] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8B6413]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>{lt.safeLimitTitle}</span>
              </div>
              <span className="font-mono text-[11px] text-[#466153] tabular-nums">
                {lt.requestedLabel}: {formatInr(farmer.monsoonModel.requestedLoan)}
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="font-serif text-3xl font-semibold text-[#1B3B2B] tabular-nums">
                {formatInr(stressResult.safeLoanLimitInr)}
              </span>
              <span className="font-mono text-xs text-[#466153]">
                1.35x DSCR Buffer
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5 transition-all">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#466153]">
                {lt.projYieldTitle}
              </span>
              <Droplets className="h-4 w-4 text-[#1B3B2B]" />
            </div>
            <div className="my-4">
              <div className="font-serif text-3xl font-semibold text-[#1B3B2B] tabular-nums">
                {stressResult.projectedYieldQtl} <span className="text-lg font-normal">qtl</span>
              </div>
              <div className="mt-1 font-mono text-xs text-[#466153] tabular-nums">
                Gross: {formatInr(stressResult.projectedRevenueInr)}
              </div>
            </div>
            <div className="border-t border-[#DDD7CA] pt-2.5 font-mono text-[11px] text-[#466153] tabular-nums">
              Normal Baseline: {farmer.monsoonModel.normalYieldQtl} qtl
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5 transition-all">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#466153]">
                {lt.projDscrTitle}
              </span>
              <Gauge className="h-4 w-4 text-[#D4A33A]" />
            </div>
            <div className="my-4">
              <div
                className={`font-serif text-3xl font-semibold tabular-nums ${
                  stressResult.dscr >= 1.25
                    ? "text-[#1B3B2B]"
                    : stressResult.dscr >= 1.05
                      ? "text-[#8B6413]"
                      : "text-[#C85A32]"
                }`}
              >
                {stressResult.dscr.toFixed(2)}x
              </div>
              <div className="mt-1 font-mono text-xs text-[#466153] tabular-nums">
                Net Surplus: {formatInr(stressResult.netSurplusInr)}
              </div>
            </div>
            <div className="border-t border-[#DDD7CA] pt-2.5 font-mono text-[11px] text-[#466153]">
              Target Policy Floor: 1.15x
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5 transition-all">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#466153]">
                {lt.defaultProbTitle}
              </span>
              <ShieldAlert
                className={`h-4 w-4 ${
                  stressResult.defaultProbabilityPct > 10
                    ? "text-[#C85A32]"
                    : "text-[#1B3B2B]"
                }`}
              />
            </div>
            <div className="my-4">
              <div
                className={`font-serif text-3xl font-semibold tabular-nums ${
                  stressResult.defaultProbabilityPct > 10
                    ? "text-[#C85A32]"
                    : "text-[#1B3B2B]"
                }`}
              >
                {stressResult.defaultProbabilityPct.toFixed(1)}%
              </div>
              <div className="mt-1 font-mono text-xs text-[#466153]">
                {stressResult.defaultProbabilityPct <= 6
                  ? "Low Risk Tier"
                  : stressResult.defaultProbabilityPct <= 11
                    ? "Moderate Watch"
                    : "High Stress Alert"}
              </div>
            </div>
            <div className="border-t border-[#DDD7CA] pt-2.5 font-mono text-[11px] text-[#466153]">
              90-DPD Model Estimate
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
