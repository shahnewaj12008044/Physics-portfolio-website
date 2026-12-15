"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Images, PlayCircle, Users } from "lucide-react";
import type { GalleryItem, GallerySection, TimelineEntry } from "@/lib/types";
import { paletteFor } from "@/lib/galleryPalette";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function countLabel(items: GalleryItem[]) {
  const photos = items.filter((i) => i.image).length;
  const videos = items.filter((i) => i.embed || i.video).length;
  const parts = [];
  if (photos) parts.push(`${photos} photo${photos > 1 ? "s" : ""}`);
  if (videos) parts.push(`${videos} video${videos > 1 ? "s" : ""}`);
  return parts.join(" · ");
}

export default function Leadership({
  leadership = [],
  sections = [],
}: {
  leadership?: TimelineEntry[];
  gallery?: GalleryItem[];
  sections?: GallerySection[];
}) {
  const groups = useMemo(
    () => [...sections].sort((a, b) => a.order - b.order),
    [sections]
  );

  if (leadership.length === 0 && groups.length === 0) return null;

  return (
    <section id="leadership" className="relative mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="mb-14 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-quantum-cyan/20 bg-quantum-cyan/5 px-4 py-1.5 text-xs font-medium text-quantum-cyan">
          <Users className="h-3.5 w-3.5" />
          Leadership
        </div>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Leadership & <span className="text-gradient">outreach</span>
        </h2>
      </motion.div>

      {leadership.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((e) => (
            <motion.div
              key={e.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="glass rounded-2xl p-5"
            >
              <p className="text-[11px] font-medium uppercase tracking-wider text-quantum-cyan">
                {e.period}
              </p>
              <p className="mt-1 font-semibold text-white">{e.title}</p>
              <p className="text-sm text-slate-400">{e.org}</p>
              {e.detail && (
                <p className="mt-2 text-sm text-slate-300">{e.detail}</p>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {groups.length > 0 && (
        <motion.div
          id="gallery"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mt-16"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
              <Images className="h-5 w-5 text-quantum-cyan" />
              Gallery
            </h3>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-quantum-cyan px-5 py-2.5 text-sm font-semibold text-void-950 shadow-glow transition-transform hover:-translate-y-0.5"
            >
              View full gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {groups.map((g, i) => {
              const pal = paletteFor(i);
              const cover =
                g.items.find((it) => it.id === g.cover && it.image) ??
                g.items.find((it) => it.image);
              return (
                <Link
                  key={g.id}
                  href={`/gallery#gallery-${g.id}`}
                  className={`group ${pal.card} flex flex-col overflow-hidden rounded-2xl transition-transform hover:-translate-y-1`}
                >
                  <div className="img-skeleton relative aspect-[4/3] w-full overflow-hidden bg-black/30">
                    {cover?.image ? (
                      <Image
                        src={cover.image}
                        alt={g.title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <PlayCircle className={`h-12 w-12 ${pal.accent}`} />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    {g.period && (
                      <p className={`text-[10px] font-semibold uppercase tracking-wider ${pal.accent}`}>
                        {g.period}
                      </p>
                    )}
                    <p className="mt-0.5 text-sm font-semibold leading-snug text-white">
                      {g.title}
                    </p>
                    <p className="mt-auto pt-2 text-xs text-slate-200">
                      {countLabel(g.items)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}
    </section>
  );
}
