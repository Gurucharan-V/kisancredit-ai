"use client";

import { LocaleCode, TRANSLATIONS } from "@/lib/i18n";

interface ScoreGaugeProps {
  score: number;
  threshold: number;
  isApproved: boolean;
  locale?: LocaleCode;
}

export function ScoreGauge({
  score,
  threshold,
  isApproved,
  locale = "en",
}: ScoreGaugeProps) {
  const t = TRANSLATIONS[locale];
  const min = 300;
  const max = 900;
  const clamped = Math.max(min, Math.min(max, score));
  const ratio = (clamped - min) / (max - min);
  const thresholdRatio = (threshold - min) / (max - min);

  const radius = 84;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  const thresholdAngle = Math.PI * (1 - thresholdRatio);
  const tx = 110 + radius * Math.cos(thresholdAngle);
  const ty = 104 - radius * Math.sin(thresholdAngle);

  const arcColor = isApproved
    ? score >= 740
      ? "#1B3B2B"
      : "#D4A33A"
    : "#C85A32";

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative w-[220px] max-w-full h-[132px]">
        <svg viewBox="0 0 220 126" className="w-full h-full overflow-visible">
          <path
            d="M 26 104 A 84 84 0 0 1 194 104"
            fill="none"
            stroke="#DDD7CA"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 26 104 A 84 84 0 0 1 194 104"
            fill="none"
            stroke={arcColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
          />
          <circle
            cx={tx}
            cy={ty}
            r="4.5"
            fill="#F7F4EE"
            stroke="#1B3B2B"
            strokeWidth="2"
          />
        </svg>

        <div className="absolute inset-x-0 bottom-1 flex flex-col items-center px-6">
          <span className="max-w-[136px] text-center font-mono text-[10px] uppercase tracking-[0.04em] leading-tight text-[#466153]">
            {t.agriCreditScore}
          </span>
          <span className="font-serif text-5xl font-semibold tracking-tight text-[#1B3B2B] tabular-nums leading-none mt-1">
            {score}
          </span>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-center">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider transition-colors ${
            isApproved
              ? "border-[#1B3B2B]/30 bg-[#1B3B2B] text-[#F7F4EE]"
              : "border-[#C85A32]/40 bg-[#F7E8E1] text-[#C85A32]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              isApproved ? "bg-[#D4A33A]" : "bg-[#C85A32]"
            }`}
          />
          {isApproved ? t.approved : t.reviewRejected}
        </span>
        <span className="font-mono text-[11px] text-[#466153] tabular-nums">
          {t.minLabel} {threshold} · {t.maxLabel} 900
        </span>
      </div>
    </div>
  );
}
