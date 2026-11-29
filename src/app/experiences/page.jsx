import { getPublishedExperiences } from "@/server/queries/experiences";
import { ExperiencesBrowser } from "@/components/experiences/experiences-browser";
import { PlatformPageHeader } from "@/components/ui/platform-page-header";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Interview Experience Repository — Beyond the Rumour Mill",
  description:
    "Verified interview experiences from candidates and alumni, organized to help LPU students prepare with authentic evidence.",
};

export default async function ExperiencesPage() {
  const experiences = await getPublishedExperiences();

  const totalReports = experiences.length;
  const verifiedOffers = experiences.filter((e) => e.outcome === "Offer").length;
  const uniqueCompanies = new Set(experiences.map((e) => e.companyName).filter(Boolean)).size;

  return (
    <div className="min-h-screen bg-[#FAF7F3]">
      {/* 1. PROFESSIONAL EDITORIAL HERO */}
      <PlatformPageHeader
        badge="LPU INTERVIEW DEBRIEF ARCHIVE"
        pill="Verified Student Debriefs"
        title={<>LPU Candidate Interview <br />Experiences &amp; Debriefs</>}
        description="Authentic first-hand interview accounts from Lovely Professional University students across campus recruitment rounds, online assessments, technical interviews, and final placement offers."
        checklist={[
          "Round-by-round assessment breakdowns",
          "Actual technical questions asked",
          "Verified Super Dream & Dream offers",
        ]}
        primaryAction={{
          label: "Browse experiences",
          href: "#experiences-browser",
        }}
        secondaryAction={{
          label: "Share your interview",
          href: "/experiences/new",
        }}
        floatingBadge={{
          title: "Verified debriefs",
          subtitle: "Lovely Professional University",
        }}
        metrics={[
          { label: "Verified LPU Reports", value: totalReports },
          { label: "Campus Offers Verified", value: verifiedOffers },
          { label: "Recruiting Companies", value: uniqueCompanies },
        ]}
      />

      {/* 2. REPOSITORY BROWSER */}
      <div id="experiences-browser" className="mx-auto max-w-[1360px] py-8 sm:py-10 px-4 sm:px-6 md:px-8">
        <ExperiencesBrowser experiences={experiences} />
      </div>
    </div>
  );
}
