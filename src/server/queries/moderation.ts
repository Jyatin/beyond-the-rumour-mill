import "server-only";

import { eq, and, desc } from "drizzle-orm";
import { db } from "../db";
import { experiences, reports, auditLog, evidence, alumniProfiles, profiles, user } from "../db/schema";
import { requireRole, requireTpoOrAdmin } from "../auth-helpers";

export async function getPendingExperiences() {
  await requireRole("admin");
  try {
    return await db
      .select()
      .from(experiences)
      .where(eq(experiences.status, "pending"))
      .orderBy(desc(experiences.updatedAt));
  } catch (err) {
    console.error("Failed to fetch pending experiences:", err);
    return [];
  }
}

export async function getFlaggedExperiences() {
  await requireRole("admin");
  try {
    return await db
      .select()
      .from(experiences)
      .where(eq(experiences.status, "flagged"))
      .orderBy(desc(experiences.updatedAt));
  } catch (err) {
    console.error("Failed to fetch flagged experiences:", err);
    return [];
  }
}

export async function getOpenReports() {
  await requireRole("admin");
  try {
    return await db
      .select()
      .from(reports)
      .where(eq(reports.status, "open"))
      .orderBy(desc(reports.createdAt));
  } catch (err) {
    console.error("Failed to fetch open reports:", err);
    return [];
  }
}

export async function getPendingEvidenceSubmissions() {
  await requireRole("admin");
  try {
    const rows = await db
      .select({
        evidence: evidence,
        employment: alumniProfiles,
        experience: experiences,
        applicant: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      })
      .from(evidence)
      .leftJoin(alumniProfiles, eq(evidence.employmentId, alumniProfiles.id))
      .leftJoin(experiences, eq(evidence.experienceId, experiences.id))
      .leftJoin(user, eq(alumniProfiles.userId, user.id))
      .where(eq(evidence.status, "pending"))
      .orderBy(desc(evidence.createdAt));

    return rows;
  } catch (err) {
    console.error("Failed to fetch pending evidence submissions:", err);
    return [];
  }
}

export async function getExperienceModerationHistory(experienceId: string) {
  await requireRole("admin");
  try {
    return await db
      .select()
      .from(auditLog)
      .where(
        and(
          eq(auditLog.entityType, "experience"),
          eq(auditLog.entityId, experienceId)
        )
      )
      .orderBy(desc(auditLog.createdAt));
  } catch (err) {
    console.error("Failed to fetch moderation history:", err);
    return [];
  }
}

export async function getRegisteredPlacedStudents() {
  await requireTpoOrAdmin();
  try {
    const rows = await db
      .select({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
        },
        alumniProfile: {
          id: alumniProfiles.id,
          company: alumniProfiles.company,
          role: alumniProfiles.role,
          college: alumniProfiles.college,
          year: alumniProfiles.year,
          verifiedStatus: alumniProfiles.verifiedStatus,
        },
        profile: {
          headline: profiles.headline,
          college: profiles.college,
          gradYear: profiles.gradYear,
        },
      })
      .from(user)
      .leftJoin(alumniProfiles, eq(alumniProfiles.userId, user.id))
      .leftJoin(profiles, eq(profiles.userId, user.id))
      .where(eq(user.role, "alumni"))
      .orderBy(desc(user.createdAt));

    return rows.map((r) => ({
      userId: r.user.id,
      name: r.user.name,
      email: r.user.email,
      createdAt: r.user.createdAt,
      alumniProfileId: r.alumniProfile?.id || null,
      company: r.alumniProfile?.company || r.profile?.headline || "Not specified",
      jobRole: r.alumniProfile?.role || "Placed Alumni",
      college: r.alumniProfile?.college || r.profile?.college || "LPU",
      gradYear: r.alumniProfile?.year || r.profile?.gradYear || null,
      verifiedStatus: r.alumniProfile?.verifiedStatus || "pending",
    }));
  } catch (err) {
    console.error("Failed to fetch registered placed students:", err);
    return [];
  }
}
