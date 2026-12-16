"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import type { GalleryItem, GallerySection } from "@/lib/types";
import { paletteFor, type EventPalette } from "@/lib/galleryPalette";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/**
 * A Facebook video plugin URL carries a fixed width (sized for the small
 * card). In the large viewer, ask Facebook for a bigger player instead.
 */
function largeEmbedUrl(src: string): string {
  if (!src.includes("facebook.com/plugins/video.php")) return src;
  try {
    const u = new URL(src);
    u.searchParams.set("width", "500");
    return u.toString();
  } catch {
    return src;
  }
}

export default function GalleryTimeline({
  sections = [],
}: {
  sections?: GallerySection[];
}) {
  const groups = useMemo(
    () =>
      [...sections]
        .sort((a, b) => a.order - b.order)
        .map((s) => ({
          ...s,
          items: [...s.items].sort((a, b) => a.order - b.order),
        })),
    [sections]
  );
  const [open, setOpen] = useState<GalleryItem | null>(null);

  // Close the viewer with Escape, as people expect from a lightbox.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Photos above an event change height as they load, which pushes a
  // "#gallery-..." jump off its heading. Re-align once they have loaded.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    const timers = [300, 1200, 2500].map((ms) => window.setTimeout(go, ms));
    window.addEventListener("load", go, { once: true });
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", go);
    };
  }, []);

  const card = (p: GalleryItem, pal: EventPalette) =>
    p.video ? (
      <div
        key={p.id}
        className={`${pal.card} mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl`}
      >
        <video
          controls
          preload="metadata"
          playsInline
          poster={p.poster}
          className="block aspect-video w-full bg-black"
        >
          <source src={p.video} type="video/mp4" />
          {p.subtitles && (
            <track kind="subtitles" srcLang="en" label="English" src={p.subtitles} />
          )}
        </video>
        <div className="p-4">
          <p className="text-sm font-semibold text-white">{p.title}</p>
          {(p.caption || p.date) && (
            <p className="mt-1 text-xs text-slate-200">
              {[p.caption, p.date].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </div>
    ) : p.embed ? (
      <div
        key={p.id}
        className={`${pal.card} mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl`}
      >
        <div
          className={
            p.portrait
              ? "relative mx-auto aspect-[9/16] w-full max-w-[320px] bg-black"
              : "relative aspect-video w-full bg-black"
          }
        >
          <button
            type="button"
            onClick={() => setOpen(p)}
            aria-label={`Play video: ${p.title}`}
            className={`group absolute inset-0 flex h-full w-full justify-center ${
              p.poster && p.portrait ? "items-end pb-10" : "items-center"
            }`}
          >
            {p.poster ? (
              <Image
                src={p.poster}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <span className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900" />
            )}
            <span className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/5" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110">
              <Play className="ml-1 h-7 w-7 fill-slate-900 text-slate-900" />
            </span>
          </button>
        </div>
        <div className="p-4">
          <p className="text-sm font-semibold text-white">{p.title}</p>
          {(p.caption || p.date) && (
            <p className="mt-1 text-xs text-slate-200">
              {[p.caption, p.date].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </div>
    ) : p.image ? (
      <button
        key={p.id}
        onClick={() => setOpen(p)}
        className={`group ${pal.card} mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl text-left transition-transform hover:-translate-y-0.5`}
      >
        <div className="img-skeleton overflow-hidden">
          <Image
            src={p.image}
            alt={p.title}
            width={800}
            height={600}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <p className="text-sm font-semibold text-white">{p.title}</p>
          {(p.caption || p.date) && (
            <p className="mt-1 text-xs text-slate-200">
              {[p.caption, p.date].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </button>
    ) : null;

  return (
    <>
      <ol className="relative space-y-16 border-l border-slate-500/30 pl-6 sm:pl-10">
        {groups.map((g, i) => {
          const pal = paletteFor(i);
          return (
            <motion.li
              key={g.id}
              id={`gallery-${g.id}`}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="relative scroll-mt-28"
            >
              <span
                className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full sm:-left-[47px] ${pal.dot}`}
              />
              {g.period && (
                <p className={`text-[11px] font-semibold uppercase tracking-wider ${pal.accent}`}>
                  {g.period}
                </p>
              )}
              <h3 className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">
                {g.title}
              </h3>
              {g.intro && (
                <p className="mt-2 max-w-3xl text-sm text-slate-300">{g.intro}</p>
              )}
              <div className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
                {g.items.map((p) => card(p, pal))}
              </div>
            </motion.li>
          );
        })}
      </ol>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="theme-dark fixed inset-0 z-[60] flex items-center justify-center bg-void-950/90 p-4 backdrop-blur"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`glass-strong relative max-h-[90vh] overflow-auto rounded-2xl ${
                open.embed && open.portrait ? "w-auto" : "w-full max-w-4xl"
              } ${open.embed && !open.portrait ? "lg:max-w-5xl" : ""}`}
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-3 top-3 z-10 rounded-lg bg-void-950/70 p-2 text-slate-300 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              {open.embed ? (
                <div
                  className={
                    open.portrait
                      ? "relative mx-auto aspect-[9/16] bg-black"
                      : "relative aspect-video w-full bg-black"
                  }
                  style={
                    open.portrait
                      ? { width: "min(calc(75vh * 9 / 16), calc(100vw - 2rem))" }
                      : undefined
                  }
                >
                  <iframe
                    src={largeEmbedUrl(open.embed)}
                    title={open.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              ) : (
                <Image
                  src={open.image ?? ""}
                  alt={open.title}
                  width={1600}
                  height={1200}
                  className="h-auto w-full"
                />
              )}
              <div className="p-5">
                <p className="pr-8 font-semibold text-white">{open.title}</p>
                {(open.caption || open.date) && (
                  <p className="mt-1 text-sm text-slate-300">
                    {[open.caption, open.date].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
