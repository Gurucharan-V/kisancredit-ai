export interface DocumentVerificationResult {
  valid: boolean;
  reason: string;
  paperCoveragePct: number;
  textEdgeDensityPct: number;
  skinTonePct: number;
}

export function getRequiredDetailsHint(category: string): string {
  switch (category) {
    case "Verification":
      return "Printed receipt/ledger with Member or Mandi ID, weight (qtl), and date";
    case "Soil Data":
      return "Soil Health Card with Card ID, pH, Organic Carbon, and NPK values";
    case "Resilience":
      return "Printed micro-irrigation / DSR registration slip with plot survey no.";
    case "Institutional":
      return "FPO membership certificate or passbook with registration number";
    case "Agronomy":
      return "Printed agronomy / AWD field log with plot ID and seasonal dates";
    case "Sustainability":
      return "Printed carbon / mulching enrollment slip with parcel ID";
    default:
      return "Printed paper document with visible ID number, date, and stamp";
  }
}

export async function verifyDocumentPhoto(
  dataUrl: string
): Promise<DocumentVerificationResult> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (img.width < 120 || img.height < 120) {
        resolve({
          valid: false,
          reason:
            "Rejected: Image resolution too low to read printed document details.",
          paperCoveragePct: 0,
          textEdgeDensityPct: 0,
          skinTonePct: 0,
        });
        return;
      }

      const size = 220;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve({
          valid: false,
          reason: "Rejected: Unable to inspect document image.",
          paperCoveragePct: 0,
          textEdgeDensityPct: 0,
          skinTonePct: 0,
        });
        return;
      }

      ctx.drawImage(img, 0, 0, size, size);
      const { data } = ctx.getImageData(0, 0, size, size);

      const totalPixels = size * size;
      let paperPixels = 0;
      let skinPixels = 0;
      let textEdgePixels = 0;
      let darkInkPixels = 0;

      const lum = new Float32Array(totalPixels);

      for (let i = 0; i < totalPixels; i++) {
        const idx = i * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const spread = maxC - minC;
        const y = 0.299 * r + 0.587 * g + 0.114 * b;
        lum[i] = y;

        if (y >= 150 && spread <= 42) {
          paperPixels++;
        }

        if (y < 110 && spread <= 55) {
          darkInkPixels++;
        }

        const isSkin =
          r > 95 &&
          g > 40 &&
          b > 20 &&
          r > g &&
          r > b &&
          r - g > 14 &&
          r - b > 24 &&
          spread > 22;

        if (isSkin) {
          skinPixels++;
        }
      }

      for (let row = 1; row < size - 1; row++) {
        for (let col = 1; col < size - 1; col++) {
          const i = row * size + col;
          const dx = Math.abs(lum[i] - lum[i + 1]);
          const dy = Math.abs(lum[i] - lum[i + size]);
          const localMax = Math.max(lum[i], lum[i + 1], lum[i + size]);
          if ((dx > 30 || dy > 30) && localMax > 135) {
            textEdgePixels++;
          }
        }
      }

      const paperCoveragePct = Math.round((paperPixels / totalPixels) * 100);
      const skinTonePct = Math.round((skinPixels / totalPixels) * 100);
      const textEdgeDensityPct = Number(
        ((textEdgePixels / totalPixels) * 100).toFixed(1)
      );
      const darkInkPct = (darkInkPixels / totalPixels) * 100;

      if (skinTonePct >= 26 && paperCoveragePct < 30) {
        resolve({
          valid: false,
          reason:
            "Rejected: Hand, face, or skin-toned object detected instead of a paper document. Please photograph the printed paper record.",
          paperCoveragePct,
          textEdgeDensityPct,
          skinTonePct,
        });
        return;
      }

      if (paperCoveragePct < 20) {
        resolve({
          valid: false,
          reason:
            "Rejected: No clear white/cream paper document detected. Ensure the full paper page is well-lit and framed.",
          paperCoveragePct,
          textEdgeDensityPct,
          skinTonePct,
        });
        return;
      }

      if (textEdgeDensityPct < 1.8 || darkInkPct < 0.8) {
        resolve({
          valid: false,
          reason:
            "Rejected: Paper appears blank or too blurry — no printed text, numbers, or stamp details detected.",
          paperCoveragePct,
          textEdgeDensityPct,
          skinTonePct,
        });
        return;
      }

      resolve({
        valid: true,
        reason: `Paper & printed details verified (${paperCoveragePct}% paper sheet, ${textEdgeDensityPct}% text-edge density).`,
        paperCoveragePct,
        textEdgeDensityPct,
        skinTonePct,
      });
    };

    img.onerror = () => {
      resolve({
        valid: false,
        reason: "Rejected: Could not decode uploaded image file.",
        paperCoveragePct: 0,
        textEdgeDensityPct: 0,
        skinTonePct: 0,
      });
    };

    img.src = dataUrl;
  });
}
