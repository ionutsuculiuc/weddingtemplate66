/* ═══════════════════════════════════════
   ORNATE FLOURISH DIVIDER
   Scrollwork with center diamond
   ═══════════════════════════════════════ */
export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center py-5 ${className}`}
      aria-hidden="true"
    >
      <svg
        width="280"
        height="28"
        viewBox="0 0 280 28"
        fill="none"
        className="w-[200px] text-gold sm:w-[280px]"
      >
        {/* Left flourish */}
        <path
          d="M0 14 Q8 14, 16 10 Q24 6, 32 8 Q40 10, 48 7 Q56 4, 64 8 Q72 12, 80 10 Q88 8, 96 12 Q104 14, 112 14"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M20 14 Q28 18, 36 16 Q44 14, 52 16 Q60 18, 68 14 Q76 10, 84 14 Q92 16, 100 14"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          opacity="0.4"
        />
        {/* Center ornament - double diamond with dot */}
        <path
          d="M125 4 L140 14 L125 24 L110 14 Z"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M129 8 L140 14 L129 20 L118 14 Z"
          fill="currentColor"
          opacity="0.15"
        />
        <circle cx="140" cy="14" r="2" fill="currentColor" opacity="0.7" />
        <path
          d="M155 4 L170 14 L155 24 L140 14 Z"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M151 8 L162 14 L151 20 L140 14 Z"
          fill="currentColor"
          opacity="0.15"
        />
        {/* Right flourish (mirrored) */}
        <path
          d="M280 14 Q272 14, 264 10 Q256 6, 248 8 Q240 10, 232 7 Q224 4, 216 8 Q208 12, 200 10 Q192 8, 184 12 Q176 14, 168 14"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M260 14 Q252 18, 244 16 Q236 14, 228 16 Q220 18, 212 14 Q204 10, 196 14 Q188 16, 180 14"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          opacity="0.4"
        />
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════
   SMALL ORNAMENT (for tighter spaces)
   ═══════════════════════════════════════ */
export function OrnamentSmall({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 py-3 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px w-10 bg-gradient-to-r from-transparent to-gold/40 sm:w-16" />
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="text-gold"
      >
        <path
          d="M8 0 L10 6 L16 8 L10 10 L8 16 L6 10 L0 8 L6 6 Z"
          fill="currentColor"
          opacity="0.4"
        />
      </svg>
      <div className="h-px w-10 bg-gradient-to-l from-transparent to-gold/40 sm:w-16" />
    </div>
  );
}

/* ═══════════════════════════════════════
   ORNATE CORNER FLOURISH
   Scrollwork with leaf detail
   ═══════════════════════════════════════ */
export function OrnamentCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      width="70"
      height="70"
      viewBox="0 0 70 70"
      fill="none"
      className={`text-gold ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 3 C3 3, 3 30, 15 42 C27 54, 45 56, 60 50"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M3 3 C3 3, 3 18, 12 27 C21 36, 33 42, 48 38"
        stroke="currentColor"
        strokeWidth="0.6"
        fill="none"
        opacity="0.35"
      />
      <path
        d="M6 3 C6 3, 6 38, 22 50 C38 62, 55 62, 67 55"
        stroke="currentColor"
        strokeWidth="0.5"
        fill="none"
        opacity="0.25"
      />
      <path
        d="M10 10 C14 7, 18 9, 16 14 C14 19, 9 16, 10 10Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path
        d="M8 20 C12 18, 14 22, 11 25 C8 28, 6 24, 8 20Z"
        fill="currentColor"
        opacity="0.15"
      />
      <circle cx="3" cy="3" r="1.5" fill="currentColor" opacity="0.5" />
      <circle cx="25" cy="35" r="1" fill="currentColor" opacity="0.25" />
    </svg>
  );
}

/* ═══════════════════════════════════════
   PAGE FRAME CORNER — small accent on the thick frame
   ═══════════════════════════════════════ */
export function PageFrameCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      className={`text-gold-bright ${className}`}
      aria-hidden="true"
    >
      {/* Scrollwork curl from corner */}
      <path
        d="M4 4 C4 4, 4 22, 14 32 C24 42, 38 46, 52 44"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M4 4 C4 4, 22 4, 32 14 C42 24, 46 38, 44 52"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.6"
      />
      {/* Inner curl */}
      <path
        d="M8 8 C8 8, 8 18, 16 24 C24 30, 32 32, 40 30"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        opacity="0.35"
      />
      <path
        d="M8 8 C8 8, 18 8, 24 16 C30 24, 32 32, 30 40"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        opacity="0.35"
      />
      {/* Leaf at corner */}
      <path
        d="M8 8 C14 5, 18 8, 14 14 C10 20, 4 14, 8 8Z"
        fill="currentColor"
        opacity="0.2"
      />
      <circle cx="5" cy="5" r="2" fill="currentColor" opacity="0.4" />
    </svg>
  );
}

/* ═══════════════════════════════════════
   PAGE FRAME COMPONENT
   Fixed overlay — thick gilded molding with small corner accents
   ═══════════════════════════════════════ */
export function PageFrame() {
  return (
    <div className="page-frame" aria-hidden="true">
      {/* 4 corner ornaments — small accents sitting on the frame */}
      <PageFrameCorner className="absolute top-[1px] left-[1px]" />
      <PageFrameCorner className="absolute top-[1px] right-[1px] -scale-x-100" />
      <PageFrameCorner className="absolute bottom-[1px] left-[1px] -scale-y-100" />
      <PageFrameCorner className="absolute right-[1px] bottom-[1px] scale-[-1]" />
    </div>
  );
}

/* ═══════════════════════════════════════
   SECTION WRAPPER
   Transparent — lets page background show through
   ═══════════════════════════════════════ */
export function SectionWrapper({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`fade-section relative px-6 py-20 sm:px-10 sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-4xl">{children}</div>
    </section>
  );
}

/* ═══════════════════════════════════════
   CROWN ORNAMENT (for hero)
   ═══════════════════════════════════════ */
export function CrownOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      width="60"
      height="36"
      viewBox="0 0 60 36"
      fill="none"
      className={`text-gold ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 30 L8 14 L18 22 L30 8 L42 22 L52 14 L52 30 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <circle cx="30" cy="6" r="2.5" fill="currentColor" opacity="0.4" />
      <circle cx="8" cy="12" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="52" cy="12" r="1.5" fill="currentColor" opacity="0.3" />
      <line
        x1="6"
        y1="30"
        x2="54"
        y2="30"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.4"
      />
      <line
        x1="6"
        y1="33"
        x2="54"
        y2="33"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.2"
      />
    </svg>
  );
}
