import Link from "next/link";
import Image from "next/image";
import dinosaurs from "@/data/dinosaurs.json";
import { getWikipediaImage } from "@/lib/wikipedia";
import Navbar from "@/app/components/Navbar";

export default async function DinosaursPage() {
  const items = await Promise.all(
    dinosaurs.map(async (dino) => ({
      ...dino,
      imageUrl: await getWikipediaImage(dino.wikiTitle),
    }))
  );

  return (
    <div className="min-h-screen font-sans">
      <Navbar />

      {/* Forest-green hero */}
      <div className="relative bg-gradient-to-r from-emerald-950 via-green-900 to-teal-900 text-white px-6 py-14 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-64 bg-emerald-400/15 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-72 h-48 bg-teal-400/10 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-emerald-400/70 text-xs font-semibold uppercase tracking-widest mb-4">
            <Link href="/" className="hover:text-emerald-300 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span>Dinosaurs</span>
          </div>
          <h1 className="text-5xl font-black tracking-tight mb-3">
            🦕 Dinosaurs
          </h1>
          <p className="text-emerald-200/70 text-lg max-w-xl">
            Prehistoric giants from the Mesozoic Era, 66–252 million years ago.
          </p>
        </div>
      </div>

      {/* Grid */}
      <main className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((dino) => (
            <Link
              key={dino.id}
              href={`/dinosaur/${dino.id}`}
              className="group flex flex-col bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden border border-emerald-100/80 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-stone-100">
                {dino.imageUrl ? (
                  <Image
                    src={dino.imageUrl}
                    alt={dino.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-5xl">
                    🦕
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-3 left-3 bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                  Dinosaur
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6">
                <h2 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors duration-200">
                  {dino.name}
                </h2>
                <p className="text-sm text-stone-500 leading-relaxed line-clamp-2 flex-1">
                  {dino.description}
                </p>
                <div className="flex items-center gap-1 mt-5 text-xs font-bold uppercase tracking-widest text-emerald-600">
                  Learn more
                  <span className="inline-block group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
