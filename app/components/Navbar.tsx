import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-emerald-100/80 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo mark */}
        <Link href="/" className="group flex items-center gap-3">
          {/* Icon badge */}
          <div className="relative w-9 h-9 flex-shrink-0">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-md shadow-amber-300/50 group-hover:shadow-amber-400/60 group-hover:scale-105 transition-all duration-200" />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </div>
          </div>

          {/* Wordmark */}
          <div className="flex flex-col leading-none select-none">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-500 group-hover:text-amber-600 transition-colors">
              Nature
            </span>
            <span className="text-[18px] font-black tracking-tight text-stone-900 leading-tight">
              Catalog
            </span>
          </div>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          <Link
            href="/dinosaurs"
            className="group/link flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-stone-500 hover:text-amber-700 hover:bg-amber-50 transition-all duration-200"
          >
            <span className="text-base">🦕</span>
            <span className="hidden sm:inline">Dinosaurs</span>
          </Link>

          <div className="w-px h-4 bg-stone-200 mx-1" />

          <Link
            href="/marine"
            className="group/link flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-stone-500 hover:text-blue-700 hover:bg-blue-50 transition-all duration-200"
          >
            <span className="text-base">🐋</span>
            <span className="hidden sm:inline">Marine Mammals</span>
          </Link>
        </div>

      </div>
    </nav>
  );
}
