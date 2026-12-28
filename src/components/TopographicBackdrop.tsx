"use client";

export function TopographicBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <img
        src="/images/farmland-backdrop.jpg"
        alt=""
        className="h-full w-full object-cover object-center opacity-35 saturate-[0.85]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F7F4EE]/75 via-[#F7F4EE]/82 to-[#EFEAE0]/90" />
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.08]"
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
      </svg>
    </div>
  );
}
