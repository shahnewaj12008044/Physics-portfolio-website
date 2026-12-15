"use client";

import { motion } from "framer-motion";
import {
  Award as AwardIcon,
  Briefcase,
  GraduationCap,
  Languages,
  Wrench,
} from "lucide-react";
import type {
  Award,
  LanguageTest,
  SkillGroup,
  TimelineEntry,
} from "@/lib/types";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Card({
  icon: Icon,
  title,
  children,
  className = "",
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={fadeUp}
      className={`glass rounded-2xl p-6 ${className}`}
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="inline-flex rounded-xl bg-quantum-cyan/10 p-2.5">
          <Icon className="h-5 w-5 text-quantum-cyan" />
        </div>
        <h3 className="font-display text-lg font-semibold text-white">
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  );
}

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="space-y-5">
      {entries.map((e) => (
        <li key={e.id} className="border-l-2 border-quantum-cyan/30 pl-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-quantum-cyan/80">
            {e.period}
          </p>
          <p className="mt-1 font-semibold text-white">{e.title}</p>
          <p className="text-sm text-slate-400">{e.org}</p>
          {e.detail && (
            <p className="mt-1 text-sm text-slate-400">{e.detail}</p>
          )}
          {e.points && e.points.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-300 marker:text-quantum-cyan/60">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Experience({
  education = [],
  experience = [],
  languages = [],
  skills = [],
  awards = [],
}: {
  education?: TimelineEntry[];
  experience?: TimelineEntry[];
  languages?: LanguageTest[];
  skills?: SkillGroup[];
  awards?: Award[];
}) {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="mb-14 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-quantum-cyan/20 bg-quantum-cyan/5 px-4 py-1.5 text-xs font-medium text-quantum-cyan">
          <GraduationCap className="h-3.5 w-3.5" />
          Experience
        </div>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Education & <span className="text-gradient">research experience</span>
        </h2>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {experience.length > 0 && (
          <Card icon={Briefcase} title="Research & work" className="lg:row-span-2">
            <Timeline entries={experience} />
          </Card>
        )}

        {education.length > 0 && (
          <Card icon={GraduationCap} title="Education">
            <Timeline entries={education} />
          </Card>
        )}

        {languages.map((test) => (
          <Card key={test.id} icon={Languages} title={test.title}>
            <div className="flex flex-wrap items-end gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500">
                  Overall band
                </p>
                <p className="font-display text-4xl font-bold text-quantum-cyan">
                  {test.overall}
                </p>
              </div>
              <div className="grid flex-1 grid-cols-4 gap-2">
                {test.bands.map((b) => (
                  <div
                    key={b.label}
                    className="rounded-lg border border-slate-700/60 bg-void-800/60 p-2 text-center"
                  >
                    <p className="text-[10px] text-slate-500">{b.label}</p>
                    <p className="font-semibold text-white">{b.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Test date: {test.date}
              {test.image && (
                <>
                  {" · "}
                  <a
                    href={test.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-quantum-cyan hover:underline"
                  >
                    View certificate
                  </a>
                </>
              )}
            </p>
          </Card>
        ))}

        {skills.length > 0 && (
          <Card icon={Wrench} title="Skills">
            <div className="space-y-5">
              {skills.map((g) => (
                <div key={g.group}>
                  <p className="mb-2.5 text-sm font-semibold uppercase tracking-wide text-quantum-cyan">
                    {g.group}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg border border-slate-500/60 bg-slate-700/60 px-3.5 py-1.5 text-sm font-medium text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {awards.length > 0 && (
          <Card icon={AwardIcon} title="Awards">
            <ul className="space-y-3">
              {awards.map((a) => (
                <li key={a.id} className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-slate-200">{a.title}</span>
                  <span className="shrink-0 text-xs text-slate-500">{a.period}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    </section>
  );
}
