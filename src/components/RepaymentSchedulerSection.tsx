"use client";

import { useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { CalendarClock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { FarmerProfile } from "@/data/farmers";
import { RepaymentSchedulePoint, formatInr } from "@/lib/creditEngine";
import { LENDER_TRANSLATIONS, LocaleCode } from "@/lib/i18n";

interface RepaymentSchedulerSectionProps {
  farmer: FarmerProfile;
  schedule: RepaymentSchedulePoint[];
  loanAmount: number;
  locale: LocaleCode;
}

export function RepaymentSchedulerSection({
  farmer,
  schedule,
  loanAmount,
  locale,
}: RepaymentSchedulerSectionProps) {
  const lt = LENDER_TRANSLATIONS[locale];
  const [mode, setMode] = useState<"harvest" | "standard">("harvest");

  const standardDeficitMonths = schedule.filter((p) => p.standardGap < 0).length;
  const harvestDeficitMonths = schedule.filter((p) => p.harvestGap < 0).length;

  const chartData = schedule.map((p) => {
    const due = mode === "standard" ? p.standardEmi : p.harvestLinkedDue;
    const gap = mode === "standard" ? p.standardGap : p.harvestGap;
    return {
      month: p.month,
      phase: p.phase,
      cashFlowNet: p.cashFlowNet,
      due,
      isDeficit: gap < 0,
      gap,
    };
  });

  return (
    <section className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD7CA] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#466153]">
            <CalendarClock className="h-3.5 w-3.5 text-[#1B3B2B]" />
            <span>{lt.sec3Eyebrow}</span>
          </div>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B]">
            {lt.sec3Title}
          </h2>
          <p className="mt-0.5 text-sm text-[#466153]">
            Compare rigid monthly EMIs against harvest-timed installments for{" "}
            <span className="font-mono font-medium text-[#1B3B2B] tabular-nums">
              {formatInr(loanAmount)}
            </span>{" "}
            at {farmer.monsoonModel.interestRateAnnual}% p.a.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-[#DDD7CA] bg-[#F7F4EE] p-1">
          <button
            type="button"
            onClick={() => setMode("standard")}
            className={`rounded-md px-3.5 py-1.5 font-mono text-xs font-medium transition-all cursor-pointer ${
              mode === "standard"
                ? "bg-[#C85A32] text-[#F7F4EE]"
                : "text-[#466153] hover:text-[#1B3B2B]"
            }`}
          >
            {lt.standardEmiBtn}
          </button>
          <button
            type="button"
            onClick={() => setMode("harvest")}
            className={`rounded-md px-3.5 py-1.5 font-mono text-xs font-medium transition-all cursor-pointer ${
              mode === "harvest"
                ? "bg-[#1B3B2B] text-[#F7F4EE]"
                : "text-[#466153] hover:text-[#1B3B2B]"
            }`}
          >
            {lt.harvestLinkedBtn}
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          className={`rounded-xl border p-4 transition-colors ${
            mode === "standard"
              ? "border-[#C85A32]/50 bg-[#F7E8E1]"
              : "border-[#DDD7CA] bg-[#F7F4EE]"
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#466153]">
            <span>{lt.deficitMonthsTitle}</span>
            {mode === "standard" ? (
              <AlertTriangle className="h-4 w-4 text-[#C85A32]" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-[#1B3B2B]" />
            )}
          </div>
          <div className="mt-1.5 font-serif text-2xl font-semibold text-[#1B3B2B] tabular-nums">
            {mode === "standard" ? standardDeficitMonths : harvestDeficitMonths} of 12 months
          </div>
          <div className="mt-0.5 text-xs text-[#466153]">
            {mode === "standard"
              ? "Growing-season EMIs force informal moneylender borrowing"
              : `${standardDeficitMonths - harvestDeficitMonths} fewer distress months vs standard EMI`}
          </div>
        </div>

        <div className="rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#466153]">
            {mode === "standard" ? "Fixed Monthly EMI" : "Growing-Season Token Due"}
          </div>
          <div className="mt-1.5 font-serif text-2xl font-semibold text-[#1B3B2B] tabular-nums">
            {mode === "standard"
              ? formatInr(schedule[0]?.standardEmi ?? 0)
              : formatInr(500)}
            <span className="text-sm font-normal text-[#466153]"> / mo</span>
          </div>
          <div className="mt-0.5 text-xs text-[#466153]">
            {mode === "standard"
              ? "Charged uniformly even during sowing & weeding"
              : "Minimal ₹500 upkeep during sowing & growing months"}
          </div>
        </div>

        <div className="rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#466153]">
            {lt.mandiDatesTitle}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[#1B3B2B]">
            {farmer.harvestRepaymentDates.join(" · ")}
          </div>
          <div className="mt-1 text-xs text-[#466153]">
            Aligned to {farmer.crop} harvest & e-NAM settlement
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-[#1B3B2B]">
            {lt.chartTitle}
          </span>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[#466153]">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#1B3B2B]" />
              Net Cash Surplus
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#C85A32]" />
              Deficit Gap (Distress)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-4 bg-[#D4A33A]" />
              Scheduled Repayment
            </span>
          </div>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={chartData}
              margin={{ top: 12, right: 12, left: 6, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#DDD7CA" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: "#466153", fontSize: 11, fontFamily: "var(--font-jetbrains)" }}
                axisLine={{ stroke: "#DDD7CA" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#466153", fontSize: 11, fontFamily: "var(--font-jetbrains)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(val: number) =>
                  val >= 1000 || val <= -1000 ? `₹${Math.round(val / 1000)}k` : `₹${val}`
                }
              />
              <ReferenceLine y={0} stroke="#C5BDB0" strokeWidth={1} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FBF9F5",
                  borderColor: "#DDD7CA",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontFamily: "var(--font-jetbrains)",
                  color: "#1B3B2B",
                }}
                formatter={(value, name) => [
                  formatInr(Number(value)),
                  name === "cashFlowNet" ? "Net Farm Cash Flow" : "Repayment Due",
                ]}
              />
              <Bar dataKey="cashFlowNet" radius={[4, 4, 0, 0]} maxBarSize={32}>
                {chartData.map((entry, idx) => (
                  <Cell
                    key={`cf-${idx}`}
                    fill={entry.isDeficit ? "#C85A32" : "#1B3B2B"}
                    fillOpacity={entry.isDeficit ? 0.88 : 0.85}
                  />
                ))}
              </Bar>
              <Line
                type="monotone"
                dataKey="due"
                stroke="#D4A33A"
                strokeWidth={3}
                dot={{ r: 4, fill: "#D4A33A", stroke: "#1B3B2B", strokeWidth: 1.5 }}
                activeDot={{ r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
