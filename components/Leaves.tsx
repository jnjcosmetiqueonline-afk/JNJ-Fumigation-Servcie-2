/**
 * Decorative neon leaf clusters for page corners.
 * Purely cosmetic — matches the foliage accents in the reference design.
 */
function Leaf({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M50 95C50 60 65 35 95 20C92 55 78 80 50 95Z"
        fill="url(#leafG)"
      />
      <path
        d="M50 95C50 60 35 35 5 20C8 55 22 80 50 95Z"
        fill="url(#leafG)"
        fillOpacity="0.8"
      />
      <path d="M50 92V40" stroke="#0a1a00" strokeWidth="1.5" opacity="0.4" />
      <defs>
        <linearGradient id="leafG" x1="0" y1="0" x2="100" y2="100">
          <stop stopColor="#8DFF00" />
          <stop offset="1" stopColor="#1f6b00" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Leaves() {
  return (
    <>
      {/* top-right cluster */}
      <div className="pointer-events-none absolute right-0 top-0 z-20 hidden h-40 w-48 overflow-hidden sm:block">
        <Leaf className="absolute -right-4 -top-6 h-28 w-28 rotate-[35deg] drop-shadow-[0_0_20px_rgba(141,255,0,0.35)]" />
        <Leaf className="absolute right-12 -top-2 h-20 w-20 rotate-[70deg] opacity-80" />
      </div>
      {/* bottom-left cluster */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-20 hidden h-40 w-48 overflow-hidden sm:block">
        <Leaf className="absolute -left-4 -bottom-6 h-28 w-28 rotate-[200deg] drop-shadow-[0_0_20px_rgba(141,255,0,0.35)]" />
        <Leaf className="absolute left-12 -bottom-2 h-20 w-20 rotate-[240deg] opacity-80" />
      </div>
    </>
  );
}
