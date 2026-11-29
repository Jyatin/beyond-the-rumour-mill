import { getCompanies } from "@/server/queries/companies";
import { getAllPlacementDrivesWithStats } from "@/server/queries/placement";
import { PlatformPageHeader } from "@/components/ui/platform-page-header";
import { ActiveDrivesRadar } from "@/components/companies/active-drives-radar";
import { CompaniesDirectoryClient } from "@/components/companies/companies-directory-client";
import ErrorState from "@/components/ui/error-state";

export const metadata = {
  title: "Employer Directory — Beyond the Rumour Mill",
  description: "Explore hiring companies, active campus drives, eligibility criteria, and verified interview experiences at LPU.",
};

export const dynamic = "force-dynamic";

export default async function CompaniesPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const selectedIndustry = resolvedParams?.industry || "All";

  let companies = [];
  let drives = [];
  try {
    [companies, drives] = await Promise.all([
      getCompanies(),
      getAllPlacementDrivesWithStats(),
    ]);
  } catch (error) {
    console.error(error);
    return <ErrorState message="Failed to load companies data." retry={() => location.reload()} />;
  }

  // Map drives to companies
  const drivesByCompany = {};
  for (const d of drives) {
    if (!drivesByCompany[d.companyId]) {
      drivesByCompany[d.companyId] = [];
    }
    drivesByCompany[d.companyId].push(d);
  }

  // Industries list
  const industries = ["All", ...Array.from(new Set(companies.map((c) => c.industry).filter(Boolean)))];

  const activeDrivesCount = drives.filter((d) => d.status === "Open" || d.status === "Upcoming").length;
  const totalExperiences = companies.reduce((acc, c) => acc + (c.experienceCount || 0), 0);

  return (
    <div className="min-h-screen bg-[#FAF7F3]">
      {/* 1. PROFESSIONAL EDITORIAL HERO */}
      <PlatformPageHeader
        badge="LPU CAMPUS RECRUITERS DIRECTORY"
        pill="Verified Campus Employers"
        title={<>LPU Placement Partners &amp; <br />Employers</>}
        description="Official campus hiring directory for Lovely Professional University. Explore visiting recruiters, active Division of Career Services (DCS) drives, CGPA eligibility cutoffs, and verified student interview debriefs."
        checklist={[
          "Active campus drives via UMS",
          "Verified technical interview rounds",
          "Eligibility & CGPA cutoffs",
        ]}
        primaryAction={{
          label: "Explore companies",
          href: "#companies-directory",
        }}
        secondaryAction={{
          label: "Placement policy",
          href: "/prepare",
        }}
        floatingBadge={{
          title: "Verified employers",
          subtitle: "Lovely Professional University",
        }}
        metrics={[
          { label: "Indexed Campus Employers", value: companies.length },
          { label: "Active LPU Drives", value: activeDrivesCount },
          { label: "Student Debriefs", value: totalExperiences },
        ]}
      />

      <div id="companies-directory" className="mx-auto max-w-[1360px] py-8 sm:py-10 px-4 sm:px-6 md:px-8 space-y-8">
        {/* 2. ACTIVE CAMPUS PLACEMENT DRIVES RADAR */}
        <ActiveDrivesRadar drives={drives} />

        {/* 3. STRUCTURED DIRECTORY WITH SEARCH & FILTERS */}
        <CompaniesDirectoryClient
          companies={companies}
          drivesByCompany={drivesByCompany}
          industries={industries}
          initialIndustry={selectedIndustry}
        />
      </div>
    </div>
  );
}
