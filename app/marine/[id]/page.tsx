import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import marineAnimals from "@/data/marine.json";
import { getWikipediaImage } from "@/lib/wikipedia";
import Navbar from "@/app/components/Navbar";
import MobileBackBar from "@/app/components/MobileBackBar";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return marineAnimals.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const animal = marineAnimals.find((a) => a.id === id);
  if (!animal) return {};
  return { title: `${animal.name} — Nature Catalog` };
}

export default async function MarineDetailPage({ params }: Props) {
  const { id } = await params;
  const animal = marineAnimals.find((a) => a.id === id);
  if (!animal) notFound();

  const imageUrl = await getWikipediaImage(animal.wikiTitle);

  return (
    <div className="min-h-screen font-sans">
      <Navbar />

      {/* Hero image */}
      <div className="relative h-[55vh] min-h-72 bg-teal-950 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={animal.name}
            fill
            className="object-cover opacity-80"
            priority
          />
        ) : (
          <div className="flex items-center justify-center h-full text-8xl">
            🐋
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/30 to-transparent" />

        {/* Breadcrumb */}
        <div className="absolute top-6 left-6 flex items-center gap-2 text-white/60 text-xs font-semibold uppercase tracking-widest">
          <Link href="/marine" className="hover:text-white transition-colors">
            ← Marine Mammals
          </Link>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 px-8 pb-10">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block bg-teal-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Marine Mammal
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight drop-shadow-lg">
              {animal.name}
            </h1>
          </div>
        </div>
      </div>

      {/* Mobile back bar */}
      <MobileBackBar href="/marine" label="Back to Marine Mammals" variant="teal" />

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 pb-28 sm:pb-12">
        {/* Overview */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-teal-100 shadow-sm p-8 mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-teal-600 mb-4">
            Overview
          </h2>
          <p className="text-stone-700 text-lg leading-relaxed">
            {animal.description}
          </p>
        </div>

        {/* Fun Facts */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-teal-100 shadow-sm p-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-teal-600 mb-6">
            Fun Facts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {animal.funFacts.map((fact, i) => (
              <div
                key={i}
                className="flex gap-4 items-start bg-teal-50 border border-teal-100 rounded-xl p-5"
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-teal-700 text-white flex items-center justify-center text-xs font-black">
                  {i + 1}
                </span>
                <p className="text-stone-700 text-sm leading-relaxed">{fact}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/marine"
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors"
          >
            ← Back to all marine mammals
          </Link>
        </div>
      </main>
    </div>
  );
}
