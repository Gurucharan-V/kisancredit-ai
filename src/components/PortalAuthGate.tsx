"use client";

import { useState } from "react";
import {
  Building2,
  Sprout,
  KeyRound,
  ArrowRight,
  AlertCircle,
  Languages,
} from "lucide-react";
import { FARMERS } from "@/data/farmers";
import { LANGUAGES, LocaleCode, TRANSLATIONS } from "@/lib/i18n";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";

export type PortalSession =
  | { role: "lender"; lenderId: string }
  | { role: "farmer"; farmerId: string; kisanId: string };

interface PortalAuthGateProps {
  locale: LocaleCode;
  onChangeLocale: (locale: LocaleCode) => void;
  onLogin: (session: PortalSession) => void;
}

const VALID_LENDER_IDS = ["BANK-AGRI-01", "NABARD-LO-04", "SBI-KCC-12"];

export function PortalAuthGate({
  locale,
  onChangeLocale,
  onLogin,
}: PortalAuthGateProps) {
  const [lenderInput, setLenderInput] = useState("BANK-AGRI-01");
  const [kisanInput, setKisanInput] = useState("");
  const [lenderError, setLenderError] = useState("");
  const [farmerError, setFarmerError] = useState("");

  const t = TRANSLATIONS[locale];

  const handleLenderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lenderInput.trim().toUpperCase();
    if (!cleaned || cleaned.length < 5) {
      setLenderError("Enter a valid Bank / Lender ID (e.g., BANK-AGRI-01).");
      return;
    }
    setLenderError("");
    onLogin({ role: "lender", lenderId: cleaned });
  };

  const handleFarmerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = kisanInput.trim().toUpperCase();
    const match = FARMERS.find((f) => f.kisanId.toUpperCase() === cleaned);
    if (!match) {
      setFarmerError(
        "Kisan ID not found. Select or enter one of the registered IDs below."
      );
      return;
    }
    setFarmerError("");
    onLogin({ role: "farmer", farmerId: match.id, kisanId: match.kisanId });
  };

  return (
    <div className="relative min-h-screen text-[#1B3B2B]">
      <TopographicBackdrop />

      <header className="relative z-10 border-b border-[#DDD7CA] bg-[#F7F4EE]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1B3B2B] bg-[#1B3B2B] text-[#D4A33A]">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h1 className="font-serif text-xl font-semibold tracking-tight text-[#1B3B2B]">
                  KisanCredit AI
                </h1>
                <span className="hidden rounded border border-[#DDD7CA] bg-[#FBF9F5] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#466153] sm:inline-block">
                  Agrarian Ledger
                </span>
              </div>
              <p className="font-mono text-[11px] text-[#466153]">
                Dual-Portal Underwriting &amp; Farmer Companion
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD7CA] bg-[#FBF9F5] px-2.5 py-1.5">
            <Languages className="h-3.5 w-3.5 text-[#C85A32]" />
            <select
              aria-label="Select Indian Language"
              value={locale}
              onChange={(e) => onChangeLocale(e.target.value as LocaleCode)}
              className="bg-transparent font-mono text-xs font-medium text-[#1B3B2B] focus:outline-none cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeLabel} ({lang.englishLabel})
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-8 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#466153]">
            Unified Farm Intelligence &amp; Credit-Risk Platform
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1B3B2B] sm:text-4xl">
            Choose Your Portal to Continue
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#466153]">
            Sign in to the Lender Portal with your Bank Officer ID to underwrite and sanction loans, or sign in to the Farmer Portal using your personal Kisan ID.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#DDD7CA] bg-[#FBF9F5]/95 p-6">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1B3B2B] bg-[#1B3B2B] text-[#D4A33A]">
                  <Building2 className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-[#DDD7CA] bg-[#F7F4EE] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                  Bank &amp; NBFC Officers
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1B3B2B]">
                {t.lenderDesk}
              </h3>
              <p className="mt-1.5 text-sm text-[#466153] leading-relaxed">
                Access Neighbour-Fair credit scores, run Monsoon Stress Tests, compare Harvest-Linked repayment schedules, and issue loan sanctions.
              </p>

              <form onSubmit={handleLenderSubmit} className="mt-5 space-y-3">
                <div>
                  <label
                    htmlFor="lender-id-input"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#466153]"
                  >
                    Lender / Officer ID
                  </label>
                  <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#C5BDB0] bg-[#F7F4EE] px-3 py-2 focus-within:border-[#1B3B2B]">
                    <KeyRound className="h-4 w-4 text-[#466153]" />
                    <input
                      id="lender-id-input"
                      type="text"
                      value={lenderInput}
                      onChange={(e) => {
                        setLenderInput(e.target.value);
                        setLenderError("");
                      }}
                      placeholder="BANK-AGRI-01"
                      className="w-full bg-transparent font-mono text-sm text-[#1B3B2B] focus:outline-none"
                    />
                  </div>
                </div>

                {lenderError && (
                  <div className="flex items-center gap-1.5 text-xs text-[#C85A32]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{lenderError}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {VALID_LENDER_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setLenderInput(id);
                        setLenderError("");
                      }}
                      className="rounded border border-[#DDD7CA] bg-[#F7F4EE] px-2 py-0.5 font-mono text-[10px] text-[#466153] hover:border-[#1B3B2B] hover:text-[#1B3B2B] cursor-pointer"
                    >
                      {id}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-[#1B3B2B] bg-[#1B3B2B] px-4 py-2.5 font-mono text-xs font-medium text-[#F7F4EE] transition-all hover:bg-[#1B3B2B]/90 cursor-pointer"
                >
                  <span>Enter Lender Portal</span>
                  <ArrowRight className="h-4 w-4 text-[#D4A33A]" />
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#DDD7CA] bg-[#FBF9F5]/95 p-6">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4A33A] bg-[#FBF3DF] text-[#1B3B2B]">
                  <Sprout className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-[#D4A33A]/50 bg-[#FBF3DF] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#8B6413]">
                  Smallholder Farmers
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1B3B2B]">
                {t.farmerCompanion}
              </h3>
              <p className="mt-1.5 text-sm text-[#466153] leading-relaxed">
                Sign in with your Kisan ID to view your Agri-Credit Score, landholding dossier, upload document photos, and listen in your local language.
              </p>

              <form onSubmit={handleFarmerSubmit} className="mt-5 space-y-3">
                <div>
                  <label
                    htmlFor="kisan-id-input"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#466153]"
                  >
                    Enter Your Kisan ID
                  </label>
                  <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#C5BDB0] bg-[#F7F4EE] px-3 py-2 focus-within:border-[#1B3B2B]">
                    <KeyRound className="h-4 w-4 text-[#C85A32]" />
                    <input
                      id="kisan-id-input"
                      type="text"
                      value={kisanInput}
                      onChange={(e) => {
                        setKisanInput(e.target.value);
                        setFarmerError("");
                      }}
                      placeholder="e.g. TN-THJ-48291"
                      className="w-full bg-transparent font-mono text-sm text-[#1B3B2B] focus:outline-none"
                    />
                  </div>
                </div>

                {farmerError && (
                  <div className="flex items-center gap-1.5 text-xs text-[#C85A32]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{farmerError}</span>
                  </div>
                )}

                <div>
                  <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[#466153]">
                    Quick-Fill Registered Kisan IDs:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {FARMERS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          setKisanInput(f.kisanId);
                          setFarmerError("");
                        }}
                        className="rounded border border-[#DDD7CA] bg-[#F7F4EE] px-2 py-1 text-left font-mono text-[10px] text-[#1B3B2B] hover:border-[#1B3B2B] cursor-pointer"
                      >
                        <span className="font-semibold">{f.kisanId}</span>{" "}
                        <span className="text-[#466153]">({f.name.split(" ")[0]})</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-[#1B3B2B] bg-[#1B3B2B] px-4 py-2.5 font-mono text-xs font-medium text-[#F7F4EE] transition-all hover:bg-[#1B3B2B]/90 cursor-pointer"
                >
                  <span>Enter Farmer Portal</span>
                  <ArrowRight className="h-4 w-4 text-[#D4A33A]" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
