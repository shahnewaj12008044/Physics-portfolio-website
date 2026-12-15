import { getContent } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Research from "@/components/Research";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Leadership from "@/components/Leadership";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";

// Always read the latest JSON so admin edits appear without a rebuild.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getContent();

  return (
    <main className="relative min-h-screen bg-void-950">
      <Navbar
        showLeadership={
          (content.leadership?.length ?? 0) > 0 ||
          (content.gallery?.length ?? 0) > 0 ||
          (content.gallerySections?.length ?? 0) > 0
        }
      />
      <Hero profile={content.profile} />
      <div className="theme-light pb-24 md:pb-0">
        <div className="hero-to-light" aria-hidden />
        <Research papers={content.papers} />
        <About profile={content.profile} />
        <Experience
          education={content.education}
          experience={content.experience}
          languages={content.languages}
          skills={content.skills}
          awards={content.awards}
        />
        <Leadership
          leadership={content.leadership}
          gallery={content.gallery}
          sections={content.gallerySections}
        />
        <Certificates
          categories={content.categories}
          certificates={content.certificates}
        />
        <Contact profile={content.profile} />
      </div>
    </main>
  );
}
