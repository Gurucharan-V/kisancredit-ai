"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { CloudRain, ShieldCheck, ArrowUpRight, ArrowDownRight, Layers } from "lucide-react";
import { FarmerProfile } from "@/data/farmers";
import { LENDER_TRANSLATIONS, LocaleCode } from "@/lib/i18n";
import { ScoreGauge } from "@/components/ScoreGauge";

interface NeighbourFairSectionProps {
  farmer: FarmerProfile;
  liveScore: number;
  isApproved: boolean;
  locale: LocaleCode;
}

export function NeighbourFairSection({
  farmer,
  liveScore,
  isApproved,
  locale,
}: NeighbourFairSectionProps) {
  const lt = LENDER_TRANSLATIONS[locale];
  const weatherBadgeStyle =
    farmer.villageWeatherRisk === "Severe Drought"
      ? "border-[#C85A32]/40 bg-[#F7E8E1] text-[#C85A32]"
      : farmer.villageWeatherRisk === "Moderate Deficit"
        ? "border-[#D4A33A]/50 bg-[#FBF3DF] text-[#8B6413]"
        : "border-[#1B3B2B]/25 bg-[#EFEAE0] text-[#1B3B2B]";

  return (
    <section className="rounded-xl border border-[#DDD7CA] bg-[#FBF9F5] p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD7CA] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#466153]">
            <Layers className="h-3.5 w-3.5 text-[#D4A33A]" />
            <span>{lt.sec1Eyebrow}</span>
          </div>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B]">
            {lt.sec1Title}
          </h2>
          <p className="mt-0.5 text-sm text-[#466153]">
            {lt.sec1Subtitle}{" "}
            <span className="font-medium text-[#1B3B2B]">{farmer.clusterName}</span>
          </p>
        </div>

        <div className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${weatherBadgeStyle}`}>
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
            <CloudRain className="h-3.5 w-3.5" />
            <span>{lt.villageWeatherLabel}: {farmer.villageWeatherRisk}</span>
          </div>
          <div className="mt-0.5 font-mono text-[11px] opacity-85 tabular-nums">
            -{farmer.villageRainfallDeficitPct}% seasonal rainfall vs 10-yr normal
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5">
          <ScoreGauge
            score={liveScore}
            threshold={farmer.approvalThreshold}
            isApproved={isApproved}
            locale={locale}
          />

          <div className="mt-2 space-y-2.5 border-t border-[#DDD7CA] pt-4">
            <div className="flex items-center justify-between rounded-lg border border-[#C85A32]/30 bg-[#F7E8E1]/70 px-3 py-2.5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#C85A32]">
                  {lt.systemicRiskTitle}
                </div>
                <div className="text-xs text-[#466153]">
                  {lt.systemicRiskSub}
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-semibold text-[#C85A32] tabular-nums">
                  {farmer.systemicWeatherImpactRaw} pts
                </span>
                <div className="font-mono text-[10px] uppercase text-[#1B3B2B]">
                  {lt.neutralizedLabel}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#1B3B2B]/25 bg-[#FBF9F5] px-3 py-2.5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#1B3B2B]">
                  {lt.farmMgmtTitle}
                </div>
                <div className="text-xs text-[#466153]">
                  Top {100 - farmer.peerPercentile}% in village cluster
                </div>
              </div>
              <div className="flex items-center gap-1 font-mono text-base font-semibold text-[#1B3B2B] tabular-nums">
                <ShieldCheck className="h-4 w-4 text-[#D4A33A]" />
                <span>{farmer.farmManagementScore}/100</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5">
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#1B3B2B]">
                {lt.peerBenchmarkTitle}
              </h3>
              <p className="text-xs text-[#466153]">
                {lt.peerBenchmarkSub}
              </p>
            </div>
            <span className="rounded-md border border-[#D4A33A]/50 bg-[#FBF3DF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#8B6413] tabular-nums">
              {farmer.peerPercentile}th %ile
            </span>
          </div>

          <div className="mt-4 h-[215px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={farmer.peerYieldComparison}
                margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#DDD7CA" vertical={false} />
                <XAxis
                  dataKey="label"
                  interval={0}
                  tick={{ fill: "#466153", fontSize: 10, fontFamily: "var(--font-jetbrains)" }}
                  axisLine={{ stroke: "#DDD7CA" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#466153", fontSize: 11, fontFamily: "var(--font-jetbrains)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#EFEAE0" }}
                  contentStyle={{
                    backgroundColor: "#FBF9F5",
                    borderColor: "#DDD7CA",
                    borderRadius: "8px",
                    fontSize: "12px",
                    fontFamily: "var(--font-jetbrains)",
                    color: "#1B3B2B",
                  }}
                  formatter={(value) => [`${value} qtl/ac`, "Yield"]}
                />
                <Bar dataKey="yieldQtlPerAcre" radius={[4, 4, 0, 0]} maxBarSize={36}>
                  {farmer.peerYieldComparison.map((entry, idx) => {
                    const fill = entry.isTarget
                      ? "#1B3B2B"
                      : entry.isClusterAvg
                        ? "#D4A33A"
                        : "#C5BDB0";
                    return <Cell key={`cell-${idx}`} fill={fill} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-[#DDD7CA] pt-2.5 font-mono text-[11px] text-[#466153]">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#1B3B2B]" />
              {farmer.name.split(" ")[0]}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#D4A33A]" />
              Cluster Avg
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#C5BDB0]" />
              Nearby Peers
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col rounded-xl border border-[#DDD7CA] bg-[#F7F4EE] p-5">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#1B3B2B]">
              {lt.xaiTitle}
            </h3>
            <p className="text-xs text-[#466153]">
              {lt.xaiSub}
            </p>
          </div>

          <div className="mt-4 space-y-2.5">
            {farmer.xaiFactors.map((factor) => {
              const isPos = factor.category === "positive";
              return (
                <div
                  key={factor.id}
                  className="rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] p-3 transition-colors hover:border-[#C5BDB0]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B]">
                      {isPos ? (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#1B3B2B]" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 shrink-0 text-[#C85A32]" />
                      )}
                      <span>{factor.label}</span>
                    </div>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums ${
                        isPos
                          ? "bg-[#EFEAE0] text-[#1B3B2B]"
                          : "bg-[#F7E8E1] text-[#C85A32]"
                      }`}
                    >
                      {isPos ? `+${factor.points}` : factor.points} pts
                    </span>
                  </div>
                  <p className="mt-1 pl-5 text-xs text-[#466153] leading-relaxed">
                    {factor.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
