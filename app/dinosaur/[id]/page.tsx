import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import dinosaurs from "@/data/dinosaurs.json";
import { getWikipediaImage } from "@/lib/wikipedia";
import Navbar from "@/app/components/Navbar";
import MobileBackBar from "@/app/components/MobileBackBar";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return dinosaurs.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const dino = dinosaurs.find((d) => d.id === id);
  if (!dino) return {};
  return { title: `${dino.name} — Nature Catalog` };
}

export default async function DinosaurDetailPage({ params }: Props) {
  const { id } = await params;
  const dino = dinosaurs.find((d) => d.id === id);
  if (!dino) notFound();

  const imageUrl = await getWikipediaImage(dino.wikiTitle);

  return (
    <div className="min-h-screen font-sans">
      <Navbar />

      {/* Hero image */}
      <div className="relative h-[55vh] min-h-72 bg-emerald-950 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={dino.name}
            fill
            className="object-cover opacity-80"
            priority
          />
        ) : (
          <div className="flex items-center justify-center h-full text-8xl">
            🦕
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/30 to-transparent" />

        {/* Breadcrumb */}
        <div className="absolute top-6 left-6 flex items-center gap-2 text-white/60 text-xs font-semibold uppercase tracking-widest">
          <Link href="/dinosaurs" className="hover:text-white transition-colors">
            ← Dinosaurs
          </Link>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 px-8 pb-10">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Dinosaur
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight drop-shadow-lg">
              {dino.name}
            </h1>
          </div>
        </div>
      </div>

      {/* Mobile back bar */}
      <MobileBackBar href="/dinosaurs" label="Back to Dinosaurs" variant="emerald" />

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 pb-28 sm:pb-12">
        {/* Overview */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-emerald-100 shadow-sm p-8 mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">
            Overview
          </h2>
          <p className="text-stone-700 text-lg leading-relaxed">
            {dino.description}
          </p>
        </div>

        {/* Fun Facts */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-emerald-100 shadow-sm p-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-6">
            Fun Facts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dino.funFacts.map((fact, i) => (
              <div
                key={i}
                className="flex gap-4 items-start bg-emerald-50 border border-emerald-100 rounded-xl p-5"
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-black">
                  {i + 1}
                </span>
                <p className="text-stone-700 text-sm leading-relaxed">{fact}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/dinosaurs"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            ← Back to all dinosaurs
          </Link>
        </div>
      </main>
    </div>
  );
}
