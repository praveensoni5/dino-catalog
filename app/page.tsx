import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />

      {/* Hero — forest meets ocean */}
      <section className="relative bg-gradient-to-br from-emerald-950 via-teal-900 to-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          {/* Forest canopy light */}
          <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-3xl" />
          {/* Ocean bioluminescence */}
          <div className="absolute -bottom-24 right-1/4 w-[500px] h-[500px] bg-cyan-400/20 rounded-full blur-3xl" />
          {/* Coastal transition zone */}
          <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-teal-400/15 rounded-full blur-3xl" />
          {/* Horizon line shimmer */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 py-28 text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-300 mb-8">
            🌿 Natural History Collection
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6">
            Explore the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-400">
              Natural World
            </span>
          </h1>
          <p className="text-teal-200/70 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
            Curated catalogs of prehistoric giants and intelligent ocean rulers,
            brought to life with real photography.
          </p>
        </div>
      </section>

      {/* Category Cards */}
      <section className="max-w-5xl mx-auto px-6 -mt-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Dinosaurs — forest green */}
          <Link
            href="/dinosaurs"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-green-900 to-teal-900 text-white shadow-2xl hover:shadow-emerald-900/50 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-56 h-56 bg-emerald-400/20 rounded-full -translate-y-1/3 translate-x-1/3 blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-green-500/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl pointer-events-none" />
            <div className="relative p-10 flex flex-col h-72 justify-between">
              <span className="text-6xl drop-shadow-lg">🦕</span>
              <div>
                <h2 className="text-3xl font-black mb-2 tracking-tight">
                  Dinosaurs
                </h2>
                <p className="text-emerald-200/75 text-sm leading-relaxed mb-5">
                  Fearsome rulers of the Mesozoic Era, 66–252 million years ago
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 group-hover:gap-3 transition-all duration-200">
                  Browse catalog <span>→</span>
                </span>
              </div>
            </div>
          </Link>

          {/* Marine — deep ocean */}
          <Link
            href="/marine"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-800 via-cyan-900 to-blue-950 text-white shadow-2xl hover:shadow-teal-900/50 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-56 h-56 bg-cyan-400/20 rounded-full -translate-y-1/3 translate-x-1/3 blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-teal-500/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl pointer-events-none" />
            <div className="relative p-10 flex flex-col h-72 justify-between">
              <span className="text-6xl drop-shadow-lg">🐋</span>
              <div>
                <h2 className="text-3xl font-black mb-2 tracking-tight">
                  Marine Mammals
                </h2>
                <p className="text-cyan-200/75 text-sm leading-relaxed mb-5">
                  Intelligent giants of the deep ocean, from dolphins to blue whales
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 group-hover:gap-3 transition-all duration-200">
                  Browse catalog <span>→</span>
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Stats strip */}
        <div className="mt-12 grid grid-cols-3 gap-4">
          {[
            { value: "12", label: "Species" },
            { value: "2", label: "Categories" },
            { value: "48", label: "Fun Facts" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-emerald-100 shadow-sm p-6 text-center"
            >
              <div className="text-4xl font-black text-stone-900">{value}</div>
              <div className="text-sm text-stone-500 font-medium mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
