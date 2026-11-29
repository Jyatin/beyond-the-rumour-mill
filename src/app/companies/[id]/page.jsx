import { notFound } from "next/navigation";
import Link from "next/link";
import { getCompanyIntelligence } from "@/server/queries/companies";
import { getCompanyPlacementInformation, getStudentApplicationForDrive } from "@/server/queries/placement";
import { getCurrentUser } from "@/server/auth-helpers";
import { getPreparationItems, getUserHasCompletedMock } from "@/server/queries/preparation";
import { PreparationChecklist } from "@/components/profile/preparation-checklist";
import { getLatestConsensusForCompany } from "@/server/consensus/queries";
import { InterviewIntelligence } from "@/components/companies/interview-intelligence";
import { listQuestionsForCompany } from "@/server/queries/questions";
import { QuestionSlotDialog } from "@/components/questions/question-slot-dialog";
import { GeneratePrepPlanButton } from "@/components/companies/generate-prep-plan-button";
import { DriveApplyButton } from "@/components/companies/drive-apply-button";
import { calculateReadinessScore, extractDrivePreparationProfile } from "@/server/readiness/calculator";
import { ReadinessScoreCard } from "@/components/companies/readiness-score-card";
import { CompanyDossierHero } from "@/components/companies/company-dossier-hero";
import { MapPin, UserCheck, Calendar, ArrowUpRight, CheckCircle2, Briefcase } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CompanyPage({ params }) {
  const resolvedParams = await params;
  const companyId = resolvedParams.id;

  const [data, placementDrives, user, consensusData, companyQuestionSlots] = await Promise.all([
    getCompanyIntelligence(companyId),
    getCompanyPlacementInformation(companyId),
    getCurrentUser().catch(() => null),
    getLatestConsensusForCompany(companyId),
    listQuestionsForCompany(companyId),
  ]);

  if (!data) return notFound();

  let companyPrepItems = [];
  let hasCompletedMock = false;
  const userApplicationsMap = {};
  if (user) {
    try {
      const [prepItemsRes, mockDone] = await Promise.all([
        getPreparationItems(companyId),
        getUserHasCompletedMock(user.id),
      ]);
      companyPrepItems = prepItemsRes;
      hasCompletedMock = mockDone;
      await Promise.all(
        placementDrives.map(async (d) => {
          const app = await getStudentApplicationForDrive(d.id, user.id);
          if (app) userApplicationsMap[d.id] = app;
        })
      );
    } catch {
      // Ignored
    }
  }

  const drivePrepProfile = extractDrivePreparationProfile(placementDrives);
  const combinedTopics = Array.from(
    new Set([
      ...drivePrepProfile.suggestedTopics,
      ...(data.company.topTopics?.map((t) => t.topic) || []),
    ])
  );

  const readiness = calculateReadinessScore({
    items: companyPrepItems,
    companyRequiredSkills:
      drivePrepProfile.requiredSkills.length > 0
        ? drivePrepProfile.requiredSkills
        : undefined,
    companyTopTopics: combinedTopics.length > 0 ? combinedTopics : undefined,
    hasCompletedMock,
  });

  return (
    <div className="min-h-screen bg-[#FAF7F3]">
      <div className="mx-auto max-w-[1360px] py-8 sm:py-10 px-4 sm:px-6 md:px-8 space-y-8">
        {/* Master Corporate Overview Header */}
        <CompanyDossierHero
          companyName={data.company.name}
          industry={data.company.industry || "Campus Hiring"}
          experienceCount={data.company.experienceCount || 0}
          drivesCount={placementDrives.length}
          alumniCount={data.alumni.length}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* 1. Interview Intelligence */}
            <InterviewIntelligence
              consensusData={consensusData}
              companyName={data.company.name}
            />

            {/* 2. Preparation Command Center */}
            {user && (
              <section className="p-6 rounded-xl border border-gray-200/90 bg-white space-y-5 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                      Preparation &amp; Readiness
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Tailored curriculum goals and readiness index for {data.company.name}.
                    </p>
                  </div>
                  <GeneratePrepPlanButton
                    companyId={companyId}
                    companyName={data.company.name}
                    driveId={placementDrives[0]?.id}
                    hasTasks={companyPrepItems.length > 0}
                  />
                </div>

                <ReadinessScoreCard
                  readiness={readiness}
                  companyName={data.company.name}
                />

                <PreparationChecklist
                  key={companyId}
                  initialItems={companyPrepItems}
                  companyId={companyId}
                  companyName={data.company.name}
                />
              </section>
            )}

            {/* 3. Placement Drives & Official Windows */}
            <section className="p-6 rounded-xl border border-gray-200/90 bg-white space-y-5 shadow-xs">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                  Placement Drives &amp; Eligibility
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Official on-campus and virtual recruitment schedules at LPU.
                </p>
              </div>

              {placementDrives.length > 0 ? (
                <div className="space-y-4">
                  {placementDrives.map((drive) => (
                    <div
                      key={drive.id}
                      className="p-5 border border-gray-200/80 rounded-lg bg-gray-50/50 space-y-4 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 border-b border-gray-200/60 pb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-serif font-bold text-base text-gray-900">
                              {drive.season || "Placement Drive"}
                            </span>
                            {drive.status && (
                              <span
                                className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${drive.status === "Open"
                                  ? "bg-emerald-50 text-emerald-800 border-emerald-200/80"
                                  : "bg-blue-50 text-blue-800 border-blue-200/80"
                                  }`}
                              >
                                ● {drive.status}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 font-mono">
                            {drive.date || "Date TBA"}
                            {drive.location ? ` · ${drive.location}` : ""}
                            {drive.deadline ? ` · Registration Deadline: ${drive.deadline}` : ""}
                          </p>
                        </div>

                        <DriveApplyButton
                          driveId={drive.id}
                          driveStatus={drive.status}
                          companyName={data.company.name}
                          existingApplication={userApplicationsMap[drive.id]}
                          user={user}
                        />
                      </div>

                      {drive.eligibleStudentInformation && (
                        <div className="p-3 rounded bg-white border border-gray-200/70 text-xs space-y-1">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500 font-bold block">
                            Eligibility Cutoffs &amp; Criteria
                          </span>
                          <p className="text-gray-800 leading-relaxed font-sans">
                            {drive.eligibleStudentInformation}
                          </p>
                        </div>
                      )}

                      {drive.roles && drive.roles.length > 0 && (
                        <div className="space-y-2">
                          <span className="font-mono text-[10.5px] uppercase tracking-wider text-gray-500 font-bold block">
                            Designated Hiring Roles ({drive.roles.length})
                          </span>
                          <div className="grid grid-cols-1 gap-2.5">
                            {drive.roles.map((dr) => (
                              <div
                                key={dr.id}
                                className="p-3.5 rounded bg-white border border-gray-200/80 space-y-2 text-xs"
                              >
                                <div className="flex flex-wrap justify-between items-center gap-2">
                                  <h5 className="font-semibold text-gray-900 text-sm">
                                    {dr.title}
                                  </h5>
                                  <div className="flex gap-2">
                                    {dr.employmentType && (
                                      <span className="font-mono text-[11px] bg-gray-100 px-2 py-0.5 rounded text-gray-700">
                                        {dr.employmentType}
                                      </span>
                                    )}
                                    {dr.ctc && (
                                      <span className="font-mono text-[11px] font-bold bg-teal-50 text-[#1B635C] border border-teal-200/70 px-2.5 py-0.5 rounded">
                                        CTC: {dr.ctc}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {dr.eligibility && (
                                  <div className="text-[11.5px] text-gray-600 flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-gray-100">
                                    {dr.eligibility.cgpa && (
                                      <span>CGPA Cutoff: <strong className="text-gray-900">{dr.eligibility.cgpa}</strong></span>
                                    )}
                                    {dr.eligibility.branches?.length > 0 && (
                                      <span>Branches: {dr.eligibility.branches.join(", ")}</span>
                                    )}
                                    {dr.eligibility.backlog && (
                                      <span>Active Backlogs: {dr.eligibility.backlog}</span>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 py-4 italic">
                  No upcoming placement drives currently registered for this employer.
                </p>
              )}
            </section>

            {/* 4. Placement Questions */}
            <section className="p-6 rounded-xl border border-gray-200/90 bg-white space-y-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                    Interview Discussion Slots
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Structured inquiries answered by verified {data.company.name} alumni.
                  </p>
                </div>
                <QuestionSlotDialog
                  companyId={companyId}
                  companyName={data.company.name}
                  roles={data.roles || []}
                />
              </div>

              {companyQuestionSlots.length > 0 ? (
                <div className="divide-y divide-gray-100 border border-gray-200/80 rounded-lg overflow-hidden bg-white">
                  {companyQuestionSlots.map((q) => (
                    <Link
                      key={q.id}
                      href={`/questions/${q.id}`}
                      className="block p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-semibold">
                          {q.intent.replace(/_/g, " ")}
                        </span>
                        <span className="text-[11px] text-gray-500 font-mono">
                          {q.askCount} ask{q.askCount !== 1 && "s"} · {q.answerCount} answer{q.answerCount !== 1 && "s"}
                        </span>
                      </div>
                      <p className="font-semibold text-sm text-gray-900 hover:text-[#1B635C] transition-colors">
                        {q.title}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 py-4 italic">
                  No question slots opened yet for this company.
                </p>
              )}
            </section>

            {/* 5. Recent Verified Experiences */}
            <section className="p-6 rounded-xl border border-gray-200/90 bg-white space-y-5 shadow-xs">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                  Verified Candidate Reports ({data.experiences.length})
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  First-hand interview rounds and questions submitted by candidates.
                </p>
              </div>

              {data.experiences.length > 0 ? (
                <div className="space-y-3">
                  {data.experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-4 border border-gray-200/80 rounded-lg bg-gray-50/40 space-y-2.5 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="font-semibold text-sm text-gray-900">
                            {exp.role}
                          </h4>
                          <p className="text-[11px] text-gray-500 font-mono mt-0.5">
                            {exp.type} · Batch {exp.year}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center rounded px-2 py-0.5 text-[10.5px] font-mono font-semibold border ${exp.verificationStatus === "verified"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200/80"
                            : "bg-gray-100 text-gray-700 border-gray-200/80"
                            }`}
                        >
                          {exp.verificationStatus === "verified" ? "✓ Verified Loop" : "Community Report"}
                        </span>
                      </div>

                      {exp.summary && (
                        <p className="text-xs leading-relaxed text-gray-600 line-clamp-3">
                          {exp.summary}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-gray-200/60 text-xs">
                        <div className="flex items-center gap-3 font-mono text-[11px] text-gray-500">
                          <span>{exp.rounds} rounds</span>
                          <span>•</span>
                          <span>Difficulty: <strong className="text-gray-800">{exp.difficulty}</strong></span>
                        </div>
                        <Link
                          href={`/experiences/${exp.id}`}
                          className="font-semibold text-xs text-[#1B635C] hover:underline"
                        >
                          Full Breakdown →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 py-4 italic">
                  No candidate experiences submitted yet for this company.
                </p>
              )}
            </section>
          </div>

          {/* Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Roles Directory */}
            <div className="p-5 rounded-xl border border-gray-200/90 bg-white space-y-3.5 shadow-xs">
              <h3 className="font-serif text-lg font-bold text-gray-900">
                Primary Recruitment Profiles
              </h3>
              {data.roles && data.roles.length > 0 ? (
                <ul className="divide-y divide-gray-100 text-xs">
                  {data.roles.map((r) => (
                    <li
                      key={r.id}
                      className="py-2.5 flex items-center justify-between text-gray-700 font-medium"
                    >
                      <span>{r.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                        Campus Loop
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-gray-500 italic">Standard Engineering &amp; Product roles.</p>
              )}
            </div>

            {/* Placed Alumni Network */}
            <div className="p-5 rounded-xl border border-gray-200/90 bg-white space-y-3.5 shadow-xs">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="font-serif text-lg font-bold text-gray-900">
                  Placed Alumni ({data.alumni.length})
                </h3>
                <Link href="/alumni" className="text-xs text-[#1B635C] hover:underline font-semibold font-mono">
                  Directory →
                </Link>
              </div>

              {data.alumni.length > 0 ? (
                <div className="space-y-2.5">
                  {data.alumni.map((alumnus) => (
                    <div
                      key={alumnus.id}
                      className="flex gap-3 items-center p-2.5 rounded-lg bg-gray-50/80 border border-gray-200/70"
                    >
                      <div className="size-8 rounded-full bg-[#1B635C] text-white flex items-center justify-center font-bold text-xs shrink-0">
                        {alumnus.name.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-gray-900 truncate">
                          {alumnus.name}
                        </p>
                        <p className="text-[11px] text-gray-500 truncate">
                          {alumnus.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 italic">No alumni profiles registered yet.</p>
              )}
            </div>

            {/* 1-on-1 Alumni Technical Mock Action */}
            <div className="p-5 rounded-xl border border-teal-200/80 bg-teal-50/40 space-y-3 shadow-xs">
              <div className="space-y-1">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#1B635C] font-bold block">
                  Peer Mentorship
                </span>
                <h4 className="font-serif text-base font-bold text-gray-900">
                  Rehearse {data.company.name} Rounds
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Request a structured technical mock interview with verified alumni who successfully cleared this recruitment cycle.
                </p>
              </div>
              <Link href="/alumni" className="block pt-1">
                <button className="w-full bg-[#1B635C] hover:bg-[#154D48] text-white text-xs font-semibold py-2.5 px-3 rounded-lg shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
                  <UserCheck className="size-3.5" />
                  <span>Request Alumni Mock</span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
