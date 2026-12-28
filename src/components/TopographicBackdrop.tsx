"use client";

export function TopographicBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.06]"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-80 180C120 140 260 240 460 210C660 180 790 70 1010 110C1230 150 1350 250 1520 200"
          stroke="#1B3B2B"
          strokeWidth="1.2"
        />
        <path
          d="M-80 230C140 190 280 290 490 255C700 220 820 115 1040 155C1260 195 1370 290 1520 245"
          stroke="#1B3B2B"
          strokeWidth="1"
        />
        <path
          d="M-80 285C160 245 310 345 520 305C730 265 850 165 1070 205C1290 245 1390 335 1520 295"
          stroke="#C85A32"
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <path
          d="M-80 560C180 510 360 630 600 590C840 550 970 430 1190 475C1360 510 1430 580 1520 560"
          stroke="#1B3B2B"
          strokeWidth="1.1"
        />
        <path
          d="M-80 620C190 570 380 690 620 645C860 600 990 490 1210 535C1375 570 1440 635 1520 615"
          stroke="#1B3B2B"
          strokeWidth="0.9"
        />
        <path
          d="M-80 760C220 710 420 810 680 770C940 730 1090 640 1320 685C1420 705 1470 740 1520 730"
          stroke="#D4A33A"
          strokeWidth="1"
        />
        <ellipse
          cx="1180"
          cy="210"
          rx="145"
          ry="72"
          transform="rotate(-12 1180 210)"
          stroke="#1B3B2B"
          strokeWidth="0.8"
        />
        <ellipse
          cx="1180"
          cy="210"
          rx="95"
          ry="44"
          transform="rotate(-12 1180 210)"
          stroke="#1B3B2B"
          strokeWidth="0.8"
        />
        <ellipse
          cx="260"
          cy="690"
          rx="170"
          ry="84"
          transform="rotate(8 260 690)"
          stroke="#1B3B2B"
          strokeWidth="0.8"
        />
        <ellipse
          cx="260"
          cy="690"
          rx="110"
          ry="50"
          transform="rotate(8 260 690)"
          stroke="#1B3B2B"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}
