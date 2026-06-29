import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 py-28 text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-stone-300 mb-8">
            🌍 Natural History Collection
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6">
            Explore the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
              Natural World
            </span>
          </h1>
          <p className="text-stone-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
            Curated catalogs of prehistoric giants and intelligent ocean rulers,
            brought to life with real photography.
          </p>
        </div>
      </section>

      {/* Category Cards */}
      <section className="max-w-5xl mx-auto px-6 -mt-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/dinosaurs"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-700 via-amber-800 to-stone-900 text-white shadow-2xl hover:shadow-amber-900/40 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-56 h-56 bg-amber-400/20 rounded-full -translate-y-1/3 translate-x-1/3 blur-2xl pointer-events-none" />
            <div className="relative p-10 flex flex-col h-72 justify-between">
              <span className="text-6xl drop-shadow-lg">🦕</span>
              <div>
                <h2 className="text-3xl font-black mb-2 tracking-tight">
                  Dinosaurs
                </h2>
                <p className="text-amber-200/75 text-sm leading-relaxed mb-5">
                  Fearsome rulers of the Mesozoic Era, 66–252 million years ago
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 group-hover:gap-3 transition-all duration-200">
                  Browse catalog <span>→</span>
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/marine"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-cyan-900 text-white shadow-2xl hover:shadow-blue-900/40 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-56 h-56 bg-cyan-400/20 rounded-full -translate-y-1/3 translate-x-1/3 blur-2xl pointer-events-none" />
            <div className="relative p-10 flex flex-col h-72 justify-between">
              <span className="text-6xl drop-shadow-lg">🐋</span>
              <div>
                <h2 className="text-3xl font-black mb-2 tracking-tight">
                  Marine Mammals
                </h2>
                <p className="text-blue-200/75 text-sm leading-relaxed mb-5">
                  Intelligent giants of the deep ocean, from dolphins to blue whales
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 group-hover:gap-3 transition-all duration-200">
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
              className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 text-center"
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
