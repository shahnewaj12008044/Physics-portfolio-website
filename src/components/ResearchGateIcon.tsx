import type { SVGProps } from "react";

// ResearchGate "RG" mark, drawn to sit beside the lucide icons (same 24px box,
// colour from currentColor). lucide-react has no ResearchGate icon.
export default function ResearchGateIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x="5.2"
        y="17.2"
        fill="currentColor"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="11.5"
        fontWeight="700"
      >
        R
      </text>
      <text
        x="12.6"
        y="11.4"
        fill="currentColor"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="7.5"
        fontWeight="700"
      >
        G
      </text>
    </svg>
  );
}
