import { notFound } from "next/navigation";
import { getExperienceById } from "@/server/queries/experiences";
import { getCurrentUser } from "@/server/auth-helpers";
import Link from "next/link";
import { getExperienceWithRounds } from "@/server/queries/rounds";
import { ReportExperienceDialog } from "@/components/experiences/report-experience-dialog";
import { CompanyLogo } from "@/components/ui/company-logo";
import { ArrowLeft, CheckCircle2, FileText, Calendar, Building2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ExperienceDetailPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;

  if (!id) return notFound();

  const [experience, user, rounds] = await Promise.all([
    getExperienceById(id),
    getCurrentUser().catch(() => null),
    getExperienceWithRounds(id).catch(() => []),
  ]);

  if (!experience) return notFound();

  // Protect non-published experiences from unauthorized viewers
  if (experience.status !== "published" && experience.authorId !== user?.id && user?.role !== "admin") {
    return notFound();
  }

  const isOwner = user?.id === experience.authorId;

  // Check verification for non-anonymous experiences only
  let isAuthorVerified = false;
  if (!experience.isAnonymous && experience.authorId) {
    const { isAuthorVerifiedAtCompany } = await import('@/server/queries/verification');
    isAuthorVerified = await isAuthorVerifiedAtCompany(experience.authorId, experience.companyId);
  }

  return (
    <div className="min-h-screen bg-[#FAF7F3] py-8 sm:py-12">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <Link
            href="/experiences"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-500 hover:text-[#1B635C] transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Interview Repository</span>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-semibold">{experience.companyName} Debrief</span>
          </Link>

          <div className="flex items-center gap-3">
            {isOwner ? (
              <Link
                href={`/experiences/${experience.id}/edit`}
                className="text-xs font-semibold text-[#1B635C] border border-teal-300 px-3 py-1 rounded hover:bg-teal-50 transition-colors"
              >
                Edit Report
              </Link>
            ) : user ? (
              <ReportExperienceDialog experienceId={experience.id} />
            ) : null}
          </div>
        </div>

        {/* Master Experience Report */}
        <div className="rounded-xl border border-gray-200/90 bg-white overflow-hidden shadow-xs">
          {/* Header Banner */}
          <div className="p-6 sm:p-8 border-b border-gray-100 bg-gray-50/60 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10.5px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-700">
                {experience.type || "Interview Report"}
              </span>
              {experience.outcome && (
                <span
                  className={`text-[10.5px] font-mono font-semibold px-2.5 py-0.5 rounded border ${experience.outcome === "Offer"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200/80"
                    : experience.outcome === "Rejected"
                      ? "bg-rose-50 text-rose-800 border-rose-200/80"
                      : "bg-white text-gray-800 border-gray-200"
                    }`}
                >
                  ● {experience.outcome === "Offer" ? "Verified Offer Extended" : experience.outcome}
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <CompanyLogo name={experience.companyName} size="lg" className="rounded-lg border border-gray-200 shadow-xs" />
              <div className="space-y-1">
                <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
                  {experience.companyName}
                </h1>
                <p className="text-sm sm:text-base font-medium text-gray-600 font-sans">
                  {experience.role} {experience.year ? `• Batch ${experience.year}` : ""}
                </p>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gray-600 pt-2 border-t border-gray-200/60">
              {experience.rounds && (
                <span className="px-2.5 py-1 rounded bg-white border border-gray-200 text-gray-800">
                  Total Rounds: <strong>{experience.rounds}</strong>
                </span>
              )}
              {experience.difficulty && (
                <span className="px-2.5 py-1 rounded bg-white border border-gray-200 text-gray-800">
                  Difficulty: <strong>{experience.difficulty}</strong>
                </span>
              )}
              {experience.timeline && (
                <span className="px-2.5 py-1 rounded bg-white border border-gray-200 text-gray-800 flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-[#1B635C]" />
                  <span>Timeline: {experience.timeline}</span>
                </span>
              )}
            </div>
          </div>

          {/* Candidate Attribution Bar */}
          <div className="p-4 sm:p-6 border-b border-gray-100 bg-white flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-[#1B635C] text-white flex items-center justify-center font-bold text-xs">
                {experience.isAnonymous ? "?" : (experience.studentName?.charAt(0) || "C")}
              </div>
              <div>
                <span className="font-semibold text-sm text-gray-900 block">
                  {experience.isAnonymous ? "Shared Anonymously" : (experience.studentName || "Candidate")}
                </span>
                <span className="text-gray-500 font-mono text-[11px]">
                  {experience.isAnonymous ? "Identity protected by academic moderation shield" : "Verified LPU student submission"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAuthorVerified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200/80">
                  <CheckCircle2 className="size-3" />
                  <span>Verified Employment</span>
                </span>
              )}
            </div>
          </div>

          {/* Detailed Content & Rounds */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* Executive Summary */}
            {experience.summary && (
              <section className="space-y-2.5">
                <h3 className="font-serif text-xl font-bold text-gray-900">
                  Candidate Overview
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-gray-700 whitespace-pre-wrap font-sans">
                  {experience.summary}
                </p>
              </section>
            )}

            {/* Structured Rounds */}
            {rounds.length > 0 ? (
              <section className="space-y-5">
                <h3 className="font-serif text-xl font-bold text-gray-900">
                  Interview Round Breakdown ({rounds.length} Rounds)
                </h3>
                <div className="space-y-4">
                  {rounds.map((round, idx) => (
                    <div
                      key={round.id || idx}
                      className="border border-gray-200/90 rounded-lg p-5 space-y-3 bg-gray-50/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200/60 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="size-5 rounded bg-[#1B635C] text-white flex items-center justify-center font-mono font-bold text-[11px]">
                            {idx + 1}
                          </span>
                          <h4 className="font-serif text-lg font-bold text-gray-900">
                            {round.roundTypeName || `Round ${idx + 1}`}
                          </h4>
                        </div>
                        {round.difficulty && (
                          <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-700">
                            {round.difficulty}
                          </span>
                        )}
                      </div>

                      {round.title && (
                        <p className="font-semibold text-xs sm:text-sm text-gray-900">
                          {round.title}
                        </p>
                      )}

                      {round.summary && (
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                          {round.summary}
                        </p>
                      )}

                      {round.topics && round.topics.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold block">
                            Core Topics Tested
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {round.topics.map((t) => (
                              <span
                                key={t}
                                className="text-[11px] px-2 py-0.5 rounded bg-white border border-gray-200/80 text-gray-800 font-medium"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {round.questions && round.questions.length > 0 && (
                        <div className="space-y-2 pt-2 border-t border-gray-200/60">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold block">
                            Specific Questions &amp; Problems Encountered
                          </span>
                          <ul className="space-y-2 text-xs text-gray-800">
                            {round.questions.map((q) => (
                              <li
                                key={q.id}
                                className="p-2.5 rounded bg-white border border-gray-200/80 flex items-start gap-2"
                              >
                                <span className="text-[#1B635C] font-bold">•</span>
                                <div className="space-y-0.5 flex-1 font-sans">
                                  <p className="font-medium text-gray-900">{q.text}</p>
                                  {(q.difficulty || q.topic) && (
                                    <span className="text-[10px] font-mono text-gray-500">
                                      {[q.topic, q.difficulty].filter(Boolean).join(" · ")}
                                    </span>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ) : experience.content ? (
              <section className="space-y-2.5">
                <h3 className="font-serif text-xl font-bold text-gray-900">
                  Interview Transcript &amp; Account
                </h3>
                <div className="p-5 rounded-lg bg-gray-50/60 border border-gray-200 text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-wrap font-sans">
                  {experience.content}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
