// ---------------------------------------------------------------------------
// Central TypeScript interfaces for all dynamic portfolio content.
// These mirror the JSON structure persisted in data/content.json and returned
// by the /api/content route. The admin panel edits objects of these shapes.
// ---------------------------------------------------------------------------

export type CertificateCategory =
  | "voluntary"
  | "academic"
  | "leadership"
  | "physics";

export interface CategoryMeta {
  id: CertificateCategory;
  label: string;
  description: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string; // ISO or human-readable, e.g. "2023-06" or "June 2023"
  description: string;
  category: CertificateCategory;
  image: string; // path under /public or remote URL
  order: number; // sort order within its category
}

export interface ResearchPaper {
  id: string;
  title: string;
  abstract: string;
  authors: string;
  venue: string; // journal / conference / repository
  date: string;
  // Google Drive file id OR full drive share link. The reader normalizes it.
  driveLink: string;
  // Extra public links shown as buttons, e.g. a preprint page.
  links?: { label: string; href: string }[];
  tags: string[];
  order: number;
}

export interface SocialLink {
  label: string;
  value: string; // display value (email address, username)
  href: string; // clickable target
  icon: "email" | "github" | "linkedin" | "researchgate";
}

export interface Profile {
  name: string;
  headline: string;
  bio: string;
  location: string;
  avatar?: string;
  // Public, web-safe CV PDF. The download button is hidden when empty.
  cvUrl?: string;
  // Several CV formats (e.g. Europass and US academic). Takes precedence over cvUrl.
  cvLinks?: { label: string; href: string }[];
  // Short facts shown as chips in the hero, e.g. CGPA or test scores.
  highlights?: { label: string; value: string }[];
  socials: SocialLink[];
}

export interface TimelineEntry {
  id: string;
  title: string;
  org: string;
  period: string;
  detail?: string;
  points?: string[];
}

export interface LanguageTest {
  id: string;
  title: string;
  overall: string;
  date: string;
  bands: { label: string; value: string }[];
  // Certificate image; leave empty until a copy with ID numbers hidden exists.
  image?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Award {
  id: string;
  title: string;
  period: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption?: string;
  date?: string;
  image?: string; // path under /public or remote URL (photos)
  embed?: string; // iframe src for a video (Google Drive preview or a public Facebook video)
  portrait?: boolean; // tall video frame (reels)
  video?: string; // self-hosted video file under /public
  poster?: string; // still shown before the video plays
  subtitles?: string; // WebVTT file for the video's CC button
  order: number;
}

export interface GallerySection {
  id: string;
  title: string;
  period?: string; // e.g. "1st year"
  intro?: string;
  order: number;
  cover?: string; // id of the item shown on the main-page preview tile
  items: GalleryItem[];
}

export interface PortfolioContent {
  profile: Profile;
  categories: CategoryMeta[];
  certificates: Certificate[];
  papers: ResearchPaper[];
  education?: TimelineEntry[];
  experience?: TimelineEntry[];
  languages?: LanguageTest[];
  skills?: SkillGroup[];
  leadership?: TimelineEntry[];
  awards?: Award[];
  gallery?: GalleryItem[];
  gallerySections?: GallerySection[];
}
