import Link from "next/link";
import { getCurrentUser } from "@/server/auth-helpers";
import { getPreparationItems, getUserHasCompletedMock } from "@/server/queries/preparation";
import { getCompanies, getCompanyIntelligence } from "@/server/queries/companies";
import {
  getAllPlacementDrivesWithStats,
  getCompanyPlacementInformation,
} from "@/server/queries/placement";
import {
  calculateReadinessScore,
  extractDrivePreparationProfile,
} from "@/server/readiness/calculator";
import { PlatformPageHeader } from "@/components/ui/platform-page-header";
import { PrepareWorkspaceClient } from "@/components/prepare/prepare-workspace-client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Interview Preparation Workspace — Beyond the Rumour Mill",
  description:
    "Structured syllabus across all 5 evaluation pillars, paired with company-specific checklist tracking and readiness diagnostics.",
};

export default async function PreparePage({ searchParams }) {
  const user = await getCurrentUser().catch(() => null);

  const resolvedSearchParams = await searchParams;
  const selectedCompanyId = resolvedSearchParams?.company || null;

  let allItems = [];
  let companiesList = [];
  let drives = [];
  let hasCompletedMock = false;

  try {
    if (user) {
      [allItems, companiesList, drives, hasCompletedMock] = await Promise.all([
        getPreparationItems(),
        getCompanies(),
        getAllPlacementDrivesWithStats(),
        getUserHasCompletedMock(user.id),
      ]);
    } else {
      [companiesList, drives] = await Promise.all([
        getCompanies(),
        getAllPlacementDrivesWithStats(),
      ]);
      allItems = [
        { id: "guest-1", title: "Review high-frequency LeetCode questions (Trees & Dynamic Programming)", category: "dsa", completedAt: null, source: "drive" },
        { id: "guest-2", title: "Practice distributed caching & microservice design on whiteboard", category: "design", completedAt: null, source: "drive" },
        { id: "guest-3", title: "Prepare 3-minute project defense using the STAR method", category: "resume", completedAt: null, source: "drive" },
        { id: "guest-4", title: "Rehearse Core CS Fundamentals (DBMS Normalization & OS Scheduling)", category: "cs_fundamentals", completedAt: null, source: "drive" },
        { id: "guest-5", title: "Book a 1-on-1 alumni technical mock interview", category: "mock", completedAt: null, source: "mock" },
      ];
    }
  } catch (err) {
    console.error("Failed to load prepare hub base data:", err);
  }

  const activeItems = selectedCompanyId
    ? allItems.filter((i) => i.companyId === selectedCompanyId)
    : allItems;

  const selectedCompany = selectedCompanyId
    ? companiesList.find((c) => c.id === selectedCompanyId)
    : null;

  let selectedCompanyDrives = [];
  let selectedCompanyIntel = null;

  if (selectedCompanyId) {
    try {
      [selectedCompanyDrives, selectedCompanyIntel] = await Promise.all([
        getCompanyPlacementInformation(selectedCompanyId),
        getCompanyIntelligence(selectedCompanyId),
      ]);
    } catch (err) {
      console.error("Failed to load target company intelligence:", err);
    }
  }

  const drivePrepProfile = extractDrivePreparationProfile(selectedCompanyDrives);
  const combinedTopics = selectedCompany
    ? Array.from(
        new Set([
          ...drivePrepProfile.suggestedTopics,
          ...(selectedCompany.topTopics?.map((t) => t.topic) || []),
        ])
      )
    : [];

  const readiness = calculateReadinessScore({
    items: activeItems,
    companyRequiredSkills:
      drivePrepProfile.requiredSkills.length > 0
        ? drivePrepProfile.requiredSkills
        : undefined,
    companyTopTopics: combinedTopics.length > 0 ? combinedTopics : undefined,
    hasCompletedMock,
  });

  const totalTasks = activeItems.length;
  const completedTasks = activeItems.filter((i) => i.completedAt !== null).length;
  const progressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const userTargetCompanyIds = Array.from(
    new Set(allItems.map((i) => i.companyId).filter(Boolean))
  );
  const targetCompanies = companiesList.filter((c) =>
    userTargetCompanyIds.includes(c.id)
  );
  if (
    selectedCompany &&
    !targetCompanies.some((c) => c.id === selectedCompany.id)
  ) {
    targetCompanies.unshift(selectedCompany);
  }

  return (
    <div className="min-h-screen bg-[#FAF7F3]">
      {/* Guest Mode Notice */}
      {!user && (
        <div className="bg-[#FAF7F3] border-b border-[#E5E2DC] py-2 px-4 text-center text-xs font-mono text-[#55515D] flex items-center justify-center gap-2">
          <span>Viewing placement preparation workspace in guest mode.</span>
          <Link
            href="/signup?next=/prepare"
            className="font-bold text-[#155A38] hover:underline"
          >
            Create account to save milestones →
          </Link>
        </div>
      )}

      {/* Professional Editorial Hero */}
      <PlatformPageHeader
        badge="TECHNICAL INTERVIEW PREPARATION"
        pill="LPU Placement Syllabus"
        title={<>Interview Preparation &amp; <br />Readiness Workspace</>}
        description="Structured syllabus across all 5 evaluation pillars, paired with company-specific checklist tracking and readiness diagnostics for campus placement drives."
        checklist={[
          "5-pillar curriculum roadmap (DSA, OS, DBMS)",
          "Company readiness diagnostics & skills match",
          "1-on-1 alumni mock interview practice",
        ]}
        primaryAction={{
          label: "Start preparing",
          href: "#prepare-workspace",
        }}
        secondaryAction={{
          label: "Find alumni mentor",
          href: "/alumni",
        }}
        floatingBadge={{
          title: "Curriculum roadmap",
          subtitle: "Lovely Professional University",
        }}
        metrics={[
          { label: "Checklist Completion", value: `${progressPct}%` },
          { label: "Completed Milestones", value: `${completedTasks} / ${totalTasks}` },
          { label: "Target Scope", value: selectedCompany ? selectedCompany.name : "All Companies" },
        ]}
      />

      <div id="prepare-workspace" className="mx-auto max-w-[1360px] py-6 sm:py-8 px-4 sm:px-6 md:px-8">
        <PrepareWorkspaceClient
          selectedCompany={selectedCompany}
          selectedCompanyId={selectedCompanyId}
          targetCompanies={targetCompanies}
          activeItems={activeItems}
          readiness={readiness}
          drivePrepProfile={drivePrepProfile}
          selectedCompanyDrives={selectedCompanyDrives}
          user={user}
        />
      </div>
    </div>
  );
}
