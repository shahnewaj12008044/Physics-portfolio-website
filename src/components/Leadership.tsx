"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Images, Users, X } from "lucide-react";
import type { GalleryItem, TimelineEntry } from "@/lib/types";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Leadership({
  leadership = [],
  gallery = [],
}: {
  leadership?: TimelineEntry[];
  gallery?: GalleryItem[];
}) {
  const photos = useMemo(
    () => [...gallery].sort((a, b) => a.order - b.order),
    [gallery]
  );
  const [open, setOpen] = useState<GalleryItem | null>(null);

  if (leadership.length === 0 && photos.length === 0) return null;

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
              <p className="text-[11px] font-medium uppercase tracking-wider text-quantum-cyan/80">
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

      {photos.length > 0 && (
        <div id="gallery" className="mt-16">
          <h3 className="mb-6 flex items-center justify-center gap-2 font-display text-xl font-semibold text-white">
            <Images className="h-5 w-5 text-quantum-cyan" />
            Gallery
          </h3>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {photos.map((p) => (
              <button
                key={p.id}
                onClick={() => setOpen(p)}
                className="group glass mb-4 block w-full overflow-hidden rounded-2xl text-left"
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  width={800}
                  height={600}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-4">
                  <p className="text-sm font-semibold text-white">{p.title}</p>
                  {(p.caption || p.date) && (
                    <p className="mt-1 text-xs text-slate-400">
                      {[p.caption, p.date].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-void-950/90 p-4 backdrop-blur"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-2xl"
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-3 top-3 z-10 rounded-lg bg-void-950/70 p-2 text-slate-300 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <Image
                src={open.image}
                alt={open.title}
                width={1600}
                height={1200}
                className="h-auto w-full"
              />
              <div className="p-5">
                <p className="font-semibold text-white">{open.title}</p>
                {(open.caption || open.date) && (
                  <p className="mt-1 text-sm text-slate-400">
                    {[open.caption, open.date].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
