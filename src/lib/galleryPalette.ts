// One colour family per gallery event, so each event's photo cards read as
// a group. All tints sit on dark backgrounds: titles stay near-white and the
// accent text uses the light shade of each hue for strong contrast.
export interface EventPalette {
  card: string; // card background + border
  accent: string; // period label, links
  dot: string; // timeline dot
  chip: string; // small label on highlight cards
}

const PALETTES: EventPalette[] = [
  {
    card: "bg-[#16284a] border border-[#3b82f6]/45",
    accent: "text-[#93c5fd]",
    dot: "bg-[#60a5fa] shadow-[0_0_12px_rgba(96,165,250,0.6)]",
    chip: "bg-[#1e3a6e] text-[#dbeafe]",
  },
  {
    card: "bg-[#2a1c48] border border-[#a855f7]/45",
    accent: "text-[#d8b4fe]",
    dot: "bg-[#c084fc] shadow-[0_0_12px_rgba(192,132,252,0.6)]",
    chip: "bg-[#40286b] text-[#f3e8ff]",
  },
  {
    card: "bg-[#3a2410] border border-[#f59e0b]/45",
    accent: "text-[#fcd34d]",
    dot: "bg-[#fbbf24] shadow-[0_0_12px_rgba(251,191,36,0.6)]",
    chip: "bg-[#5a3a12] text-[#fef3c7]",
  },
  {
    card: "bg-[#0f3326] border border-[#10b981]/45",
    accent: "text-[#6ee7b7]",
    dot: "bg-[#34d399] shadow-[0_0_12px_rgba(52,211,153,0.6)]",
    chip: "bg-[#14503a] text-[#d1fae5]",
  },
  {
    card: "bg-[#0c3140] border border-[#22d3ee]/45",
    accent: "text-[#67e8f9]",
    dot: "bg-[#22d3ee] shadow-[0_0_12px_rgba(34,211,238,0.6)]",
    chip: "bg-[#124a5e] text-[#cffafe]",
  },
  {
    card: "bg-[#3a1626] border border-[#f43f5e]/45",
    accent: "text-[#fda4af]",
    dot: "bg-[#fb7185] shadow-[0_0_12px_rgba(251,113,133,0.6)]",
    chip: "bg-[#5a1f36] text-[#ffe4e6]",
  },
];

export function paletteFor(index: number): EventPalette {
  return PALETTES[index % PALETTES.length];
}
