import { db } from "@/server/db";
import { questions, companies, roleTitles } from "@/server/db/schema";
import { eq, and, isNull, desc } from "drizzle-orm";
import { getCompanies } from "@/server/queries/companies";
import { PlatformPageHeader } from "@/components/ui/platform-page-header";
import { QuestionsIndexClient } from "@/components/questions/questions-index-client";

export const metadata = {
  title: "Placement Inquiry & Questions Forum | Beyond the Rumour Mill",
  description: "Unified public question slots answered by verified alumni across top campus employers at LPU.",
};

export const dynamic = "force-dynamic";

export default async function QuestionsIndexPage() {
  const [allQuestions, companyList] = await Promise.all([
    db
      .select({
        id: questions.id,
        title: questions.title,
        intent: questions.intent,
        status: questions.status,
        askCount: questions.askCount,
        answerCount: questions.answerCount,
        eligibleAnswerCount: questions.eligibleAnswerCount,
        createdAt: questions.createdAt,
        companyId: questions.companyId,
        companyName: companies.name,
        roleTitle: roleTitles.title,
      })
      .from(questions)
      .innerJoin(companies, eq(questions.companyId, companies.id))
      .leftJoin(roleTitles, eq(questions.roleFamilyId, roleTitles.id))
      .where(
        and(
          isNull(questions.deletedAt),
          eq(questions.moderationState, "visible")
        )
      )
      .orderBy(desc(questions.askCount), desc(questions.answerCount))
      .limit(60)
      .catch((err) => {
        console.error("Failed to query questions:", err);
        return [];
      }),
    getCompanies().catch(() => []),
  ]);

  const totalQuestions = allQuestions.length;
  const totalAnswers = allQuestions.reduce((acc, q) => acc + (q.answerCount || 0), 0);
  const consensusCount = allQuestions.filter((q) => (q.eligibleAnswerCount || 0) >= 2).length;

  return (
    <div className="min-h-screen bg-[#FAF7F3]">
      {/* 1. PROFESSIONAL EDITORIAL HERO */}
      <PlatformPageHeader
        badge="LPU PLACEMENT Q&A ARCHIVE"
        pill="Student & Alumni Q&A Forum"
        title={<>Campus Interview Questions &amp; <br />Recruitment Inquiries</>}
        description="Search recruitment inquiries organized by company and interview intent, answered with first-hand evidence by placed Lovely Professional University alumni."
        checklist={[
          "Company-specific question slots (OA, DSA, HR)",
          "Consensus answers by placed alumni",
          "Real campus recruitment patterns",
        ]}
        primaryAction={{
          label: "Explore questions",
          href: "#questions-index",
        }}
        secondaryAction={{
          label: "Find placed alumni",
          href: "/alumni",
        }}
        floatingBadge={{
          title: "Verified answers",
          subtitle: "Lovely Professional University",
        }}
        metrics={[
          { label: "Active Question Slots", value: totalQuestions },
          { label: "Alumni Answers", value: totalAnswers },
          { label: "Consensus Established", value: consensusCount },
        ]}
      />

      {/* 2. DISCUSSION INTERFACE */}
      <div id="questions-index" className="mx-auto max-w-[1360px] py-8 sm:py-10 px-4 sm:px-6 md:px-8">
        <QuestionsIndexClient
          questions={allQuestions}
          companyList={companyList}
        />
      </div>
    </div>
  );
}
