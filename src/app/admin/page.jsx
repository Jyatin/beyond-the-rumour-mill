import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/server/auth-helpers";
import { getAllPlacementDrivesWithStats } from "@/server/queries/placement";
import { getRegisteredPlacedStudents } from "@/server/queries/moderation";
import { EditorialPageHeader } from "@/components/ui/editorial-page-header";
import { PlacedStudentApprovalsClient } from "@/components/admin/placed-student-approvals-client";
import { Button } from "@/components/ui/button";
import { ArrowRight, Briefcase, ShieldCheck, UserCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin & TPO Portal — Beyond the Rumour Mill",
  description:
    "Unified Admin and TPO command center for approving registered placed students, managing placement drives, and moderating content.",
};

export default async function AdminPortalPage() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "tpo")) {
    redirect("/login?next=/admin");
  }

  const [placedStudents, drives] = await Promise.all([
    getRegisteredPlacedStudents().catch(() => []),
    getAllPlacementDrivesWithStats().catch(() => []),
  ]);

  const pendingApprovals = placedStudents.filter(
    (s) => s.verifiedStatus !== "official"
  ).length;
  const approvedCount = placedStudents.filter(
    (s) => s.verifiedStatus === "official"
  ).length;
  const activeDrives = drives.filter(
    (d) => d.status === "Open" || d.status === "Upcoming"
  ).length;

  const isAdmin = user.role === "admin";

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <EditorialPageHeader
        eyebrow={isAdmin ? "ADMINISTRATOR PORTAL" : "TPO COORDINATOR PORTAL"}
        title="Admin &amp; TPO Command Center"
        subtitle="Approve registered placed students, coordinate campus placement drives, and uphold repository verification standards."
        badges={[
          `Signed in as ${user.role.toUpperCase()}`,
          `${pendingApprovals} Pending Approvals`,
          `${activeDrives} Active Drives`,
        ]}
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/admin/drives">
              <Button
                size="sm"
                className="bg-[#1B635C] hover:bg-[#154D48] text-white rounded-full text-xs gap-1.5"
              >
                <Briefcase className="size-3.5" />
                <span>Placement Drives</span>
              </Button>
            </Link>
            {isAdmin && (
              <Link href="/admin/moderation">
                <Button variant="outline" size="sm" className="rounded-full text-xs gap-1.5">
                  <ShieldCheck className="size-3.5" />
                  <span>Moderation &amp; Evidence</span>
                </Button>
              </Link>
            )}
          </div>
        }
      />

      <div className="mx-auto max-w-[1360px] py-10 px-4 sm:px-6 md:px-8 space-y-10">
        {/* Metrics Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl border border-[#ECEAE5] bg-card shadow-2xs">
            <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
              Pending Placed Student Approvals
            </p>
            <p className="text-3xl font-bold font-editorial text-amber-700 dark:text-amber-400 mt-1">
              {pendingApprovals}
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-[#ECEAE5] bg-card shadow-2xs">
            <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
              Approved Placed Students
            </p>
            <p className="text-3xl font-bold font-editorial text-[#1B635C] mt-1">
              {approvedCount}
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-[#ECEAE5] bg-card shadow-2xs flex items-center justify-between">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Campus Placement Drives
              </p>
              <p className="text-3xl font-bold font-editorial text-foreground mt-1">
                {drives.length}
              </p>
            </div>
            <Link
              href="/admin/drives"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B635C] hover:underline"
            >
              <span>Manage</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Registered Placed Student Approval Queue */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <UserCheck className="size-5 text-[#1B635C]" />
            <h2 className="text-xl font-bold font-editorial text-foreground">
              Registered Placed Student Approvals
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Review students who registered as placed alumni and approve their verified status so their interview experiences and Q&amp;A answers carry official campus trust.
          </p>

          <PlacedStudentApprovalsClient initialPlacedStudents={placedStudents} />
        </section>
      </div>
    </div>
  );
}
