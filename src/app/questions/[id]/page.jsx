import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";
import { getQuestionById, getQuestionAsks, getRankedQuestionAnswers } from "@/server/queries/questions";
import { getCompanyById } from "@/server/queries/companies";
import { getCurrentUser } from "@/server/auth-helpers";
import { QuestionThread } from "@/components/questions/question-thread";
import { AnswerComposer } from "@/components/questions/answer-composer";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const question = await getQuestionById(resolvedParams.id);
  if (!question) return { title: "Question Not Found" };
  return {
    title: `${question.title} | Beyond the Rumour Mill`,
    description: `Verified alumni answers and candidate context for ${question.title}.`,
  };
}

export default async function QuestionDetailPage({ params }) {
  const resolvedParams = await params;
  const questionId = resolvedParams.id;

  const [question, asks, answers, user] = await Promise.all([
    getQuestionById(questionId),
    getQuestionAsks(questionId),
    getRankedQuestionAnswers(questionId),
    getCurrentUser().catch(() => null),
  ]);

  if (!question) return notFound();

  const company = await getCompanyById(question.companyId);

  return (
    <div className="min-h-screen bg-[#FAF7F3] py-8 sm:py-12">
      <div className="mx-auto max-w-[1020px] px-4 sm:px-6 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 pb-3">
          <Link
            href={company ? `/companies/${company.id}` : "/questions"}
            className="inline-flex items-center gap-2 text-xs font-mono text-gray-500 hover:text-[#1B635C] transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Return to {company ? `${company.name} Profile` : "Question Index"}</span>
          </Link>

          {company && (
            <Link
              href={`/companies/${company.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1B635C] font-semibold hover:underline"
            >
              <Building2 className="size-3.5" />
              <span>Explore All {company.name} Questions →</span>
            </Link>
          )}
        </div>

        {/* Question Thread & Ranked Answers */}
        <QuestionThread
          question={question}
          asks={asks}
          answers={answers}
          currentUserId={user?.id}
        />

        {/* Answer Composer for Alumni / Users */}
        <div className="pt-2">
          <AnswerComposer
            questionId={question.id}
            questionTitle={question.title}
            companyName={company?.name || "Company"}
          />
        </div>
      </div>
    </div>
  );
}
