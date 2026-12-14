import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import NeutronCursor from "@/components/NeutronCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Md Shahnewaj Al Hasan | Nuclear Data & Reaction Modelling",
  description:
    "Research portfolio of Md Shahnewaj Al Hasan, final-year physics undergraduate at the University of Chittagong working on nuclear reaction modelling and nuclear data evaluation with TALYS, EXFOR, OpenMC and NJOY.",
  keywords: [
    "nuclear data",
    "nuclear reaction modelling",
    "neutron cross sections",
    "TALYS",
    "EXFOR",
    "OpenMC",
    "NJOY",
    "physics",
    "University of Chittagong",
  ],
  openGraph: {
    title: "Md Shahnewaj Al Hasan | Nuclear Data & Reaction Modelling",
    description:
      "Final-year physics undergraduate working on nuclear reaction modelling and nuclear data evaluation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <NeutronCursor />
        {children}
      </body>
    </html>
  );
}
