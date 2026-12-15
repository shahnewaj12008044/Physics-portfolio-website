import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Images } from "lucide-react";
import { getContent } from "@/lib/content";
import GalleryTimeline from "@/components/GalleryTimeline";

// Built once and served from the CDN; refreshed in the background at most hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Gallery | Md Shahnewaj Al Hasan",
  description:
    "Leadership, outreach and volunteering, event by event: SLDW, debate, Ek Takay Shikkha, CUCSU 2025 and the CU Physics Club.",
};

export default async function GalleryPage() {
  const content = await getContent();
  return (
    <main className="theme-soft min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-500/25 bg-[#0b1220]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/#leadership"
            className="inline-flex items-center gap-2 rounded-full border border-slate-500/40 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-quantum-cyan hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <span className="font-display text-sm font-semibold text-slate-100">
            Md Shahnewaj Al Hasan
          </span>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-quantum-cyan/30 bg-quantum-cyan/10 px-4 py-1.5 text-xs font-medium text-quantum-cyan">
            <Images className="h-3.5 w-3.5" />
            Gallery
          </div>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Leadership & outreach, event by event
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
            From my first year at university to now, in order.
          </p>
        </div>
        <GalleryTimeline sections={content.gallerySections} />
      </section>
    </main>
  );
}
