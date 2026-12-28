# KisanCredit AI

A unified farm intelligence and credit-risk underwriting platform for Indian smallholder farmers, built with a **Modern Agrarian Ledger** editorial interface.

**Live Application:** [kisancredit-ai.vercel.app](https://kisancredit-ai.vercel.app)  
**Repository:** [github.com/Gurucharan-V/kisancredit-ai](https://github.com/Gurucharan-V/kisancredit-ai)

---

## Overview

Traditional agricultural credit models penalize reliable farmers for village-wide weather shocks and enforce rigid monthly EMIs that clash with seasonal crop cash flows. **KisanCredit AI** separates systemic village weather risk from individual farm stewardship, stress-tests repayment capacity against monsoon variability, aligns installments with harvest and mandi sale dates, and gives farmers a transparent, multilingual path to unlock credit.

---

## Dual-Portal Architecture

The application opens with an ID-gated portal selector so bank officers and smallholder farmers operate in dedicated workspaces while sharing live verification and sanction state.

### 1. Lender Portal (Bank & NBFC Officers)
Sign in using a Lender ID (for example: `BANK-AGRI-01`, `NABARD-LO-04`, or `SBI-KCC-12`) to access the **Lender Command Desk**:

- **Neighbour-Fair Fairness Engine**
  - Displays the farmer's live Agri-Credit Score (`300–900`) against the `650` approval threshold.
  - Explicitly isolates **Systemic Village Weather Risk** from **Individual Farm Management Score** so drought-hit villages do not unfairly penalize top-performing farmers.
  - Plots peer yield benchmarks (quintals/acre) within the same soil and rainfall cluster alongside an Explainable AI (XAI) point-attribution ledger.
- **Monsoon Stress Test & Loan-Fit Suggester**
  - Interactive rainfall simulator (`50%` Severe Drought to `100%` Normal Monsoon) with quick presets.
  - Dynamically recalculates projected crop yield, Debt Service Coverage Ratio (DSCR), default probability, and a drought-safe loan limit.
- **Harvest-Linked Repayment Scheduler**
  - Interactive comparison between **Standard Monthly EMI** (highlighting growing-season cash-flow deficits) and **Harvest-Linked Schedule** (minimal upkeep dues during sowing/growing months, principal and interest aligned to mandi sale dates).
- **Policy-Gated Loan Sanctioning**
  - Enforces the `650` score threshold before sanctioning and persists sanctioned records per farmer (`Already Sanction Done`).

### 2. Farmer Portal (Kisan ID Companion)
Sign in with a personal **Kisan ID** to view an individual farmer's **Farmer Companion**:

- **Farmer Personal & Landholding Dossier**
  - Displays Kisan ID, household details, FPO affiliation, total land area (acres and hectares), survey/land record number, soil classification, irrigation source, and all cultivated crops.
- **Trust Meter & Data Provenance**
  - Splits verified evidence (land records, e-NAM/mandi receipts, satellite NDVI) from self-reported items.
- **Path to Yes (Document Photo Verification)**
  - Requires uploading a clear photo of supporting paper documents to unlock score, trust, and loan-limit increases.
  - Runs an in-browser `<canvas>` paper and print-edge verifier that rejects non-document images (such as hands, faces, or blank surfaces).
- **Multilingual UI & Voice Explainer**
  - Supports **English**, **Hindi**, **Tamil**, **Marathi**, **Telugu**, and **Punjabi**, with localized Web Speech API (`speechSynthesis`) audio summaries.

---

## Demo Profiles & Portal IDs

| Farmer | Kisan ID | Region | Primary Crop | Base Score |
| :--- | :--- | :--- | :--- | :---: |
| Muthuvel Selvam | `TN-THJ-48291` | Thanjavur, Tamil Nadu | Samba Paddy | 734 |
| Sunita Deshmukh | `MH-YVT-73104` | Yavatmal (Vidarbha), Maharashtra | Bt Cotton + Tur | 696 |
| Raghavendra Naidu | `AP-ATP-19452` | Anantapur, Andhra Pradesh | Groundnut (K6) | 618 |
| Prakash Patil | `MH-KLP-60823` | Kolhapur, Maharashtra | Sugarcane (Co-86032) | 792 |
| Harpreet Kaur Gill | `PB-LDH-35910` | Ludhiana, Punjab | Wheat (HD-3086) + Moong | 761 |

Demo Lender IDs: `BANK-AGRI-01`, `NABARD-LO-04`, `SBI-KCC-12`

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with custom parchment, forest loam, terracotta, and harvest gold tokens
- **Typography:** Fraunces, Plus Jakarta Sans, and JetBrains Mono (`next/font/google`)
- **Charts & Icons:** Recharts and Lucide React
- **Zero External API Keys:** Runs completely client/server-side out of the box

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To run lint and production build checks:

```bash
npm run lint
npm run build
```
