import Link from "next/link";
import Image from "next/image";
import marineAnimals from "@/data/marine.json";
import { getWikipediaImage } from "@/lib/wikipedia";
import Navbar from "@/app/components/Navbar";

export default async function MarinePage() {
  const items = await Promise.all(
    marineAnimals.map(async (animal) => ({
      ...animal,
      imageUrl: await getWikipediaImage(animal.wikiTitle),
    }))
  );

  return (
    <div className="min-h-screen font-sans">
      <Navbar />

      {/* Deep ocean hero */}
      <div className="relative bg-gradient-to-r from-teal-950 via-cyan-900 to-blue-950 text-white px-6 py-14 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-64 bg-cyan-400/15 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-72 h-48 bg-teal-400/10 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-cyan-400/70 text-xs font-semibold uppercase tracking-widest mb-4">
            <Link href="/" className="hover:text-cyan-300 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span>Marine Mammals</span>
          </div>
          <h1 className="text-5xl font-black tracking-tight mb-3">
            🐋 Marine Mammals
          </h1>
          <p className="text-cyan-200/70 text-lg max-w-xl">
            Intelligent ocean dwellers from every corner of the globe.
          </p>
        </div>
      </div>

      {/* Grid */}
      <main className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((animal) => (
            <Link
              key={animal.id}
              href={`/marine/${animal.id}`}
              className="group flex flex-col bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden border border-teal-100/80 shadow-sm hover:shadow-xl hover:shadow-teal-900/10 hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-stone-100">
                {animal.imageUrl ? (
                  <Image
                    src={animal.imageUrl}
                    alt={animal.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-5xl">
                    🐋
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-3 left-3 bg-teal-700 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                  Marine
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6">
                <h2 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-teal-700 transition-colors duration-200">
                  {animal.name}
                </h2>
                <p className="text-sm text-stone-500 leading-relaxed line-clamp-2 flex-1">
                  {animal.description}
                </p>
                <div className="flex items-center gap-1 mt-5 text-xs font-bold uppercase tracking-widest text-teal-600">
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
