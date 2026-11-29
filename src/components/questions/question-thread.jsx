"use client";

import * as React from "react";
import {
  ShieldCheck,
  ThumbsUp,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { markAnswerHelpfulAction } from "@/server/actions/questions";

export function QuestionThread({ question, asks = [], answers = [], currentUserId }) {
  const [helpfulCounts, setHelpfulCounts] = React.useState(() => {
    const map = {};
    answers.forEach((a) => {
      map[a.id] = a.helpfulCount || 0;
    });
    return map;
  });

  const [helpfulSuccess, setHelpfulSuccess] = React.useState({});
  const [feedbackError, setFeedbackError] = React.useState({});

  const handleMarkHelpful = async (answerId) => {
    try {
      setFeedbackError((prev) => ({ ...prev, [answerId]: "" }));
      await markAnswerHelpfulAction({ answerId });
      setHelpfulCounts((prev) => ({
        ...prev,
        [answerId]: (prev[answerId] || 0) + 1,
      }));
      setHelpfulSuccess((prev) => ({ ...prev, [answerId]: true }));
    } catch (err) {
      setFeedbackError((prev) => ({
        ...prev,
        [answerId]: err?.message || "Failed to mark helpful.",
      }));
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Question Slot Header Card */}
      <div className="border border-[#E5E2DC] bg-white p-5 sm:p-7 rounded-lg shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0EFEA] pb-3.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#FAF7F3] text-[#155A38] font-bold border border-[#E5E2DC]">
              {question.intent.replace(/_/g, " ")}
            </span>
            {question.status === "well_covered" && (
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#EAF5EF] text-[#155A38] font-bold border border-[#155A38]/20 flex items-center gap-1">
                <CheckCircle2 className="size-3" /> Consensus Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-[#736E7D]">
            <span>{question.askCount} candidate ask{question.askCount !== 1 && "s"}</span>
            <span>·</span>
            <span>{question.answerCount} answer{question.answerCount !== 1 && "s"}</span>
          </div>
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A191D] leading-tight tracking-tight">
          {question.title}
        </h1>

        {/* Candidate Asks List */}
        {asks.length > 0 && (
          <div className="pt-2">
            <span className="text-[11px] uppercase tracking-wider text-[#736E7D] font-mono font-bold block mb-2">
              Candidate Questions ({asks.length}):
            </span>
            <div className="space-y-2">
              {asks.map((ask) => (
                <div
                  key={ask.id}
                  className="p-3.5 bg-[#FAF7F3] border border-[#E5E2DC] rounded-md text-xs font-sans"
                >
                  <div className="flex items-center justify-between text-[10.5px] font-mono text-[#736E7D] mb-1">
                    <span className="font-semibold text-[#1A191D]">{ask.userName || "Candidate"}</span>
                    <span>Hiring Cycle: {ask.hiringCycle}</span>
                  </div>
                  {ask.contextBody ? (
                    <p className="text-xs text-[#55515D] leading-relaxed italic">
                      &ldquo;{ask.contextBody}&rdquo;
                    </p>
                  ) : (
                    <p className="text-xs text-[#736E7D] italic">
                      Attached inquiry to standard placement slot.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. Answers Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-2">
          <h2 className="font-serif text-xl font-bold text-[#1A191D]">
            Verified Alumni Answers ({answers.length})
          </h2>
          <span className="text-xs text-[#736E7D] font-mono">
            Deterministic evidence consensus
          </span>
        </div>

        {answers.length === 0 ? (
          <div className="p-8 border border-dashed border-[#E5E2DC] rounded-lg bg-white text-center space-y-2">
            <p className="font-serif text-base text-[#1A191D] font-bold">
              No alumni answers submitted yet.
            </p>
            <p className="text-xs text-[#736E7D] max-w-sm mx-auto font-sans">
              Eligible alumni who interviewed for this role can contribute their first-hand loop below.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {answers.map((ans) => {
              const seqClaims = (ans.claims || []).filter((c) => c.dimension === "round_sequence");
              const oaModeClaim = (ans.claims || []).find((c) => c.dimension === "oa_mode");
              const oaDiffClaim = (ans.claims || []).find((c) => c.dimension === "oa_difficulty");
              const dsaDiffClaim = (ans.claims || []).find((c) => c.dimension === "dsa_difficulty");

              return (
                <div
                  key={ans.id}
                  className="border border-[#E5E2DC] bg-white p-5 sm:p-6 rounded-lg shadow-2xs space-y-3.5 hover:border-[#155A38]/30 transition-all"
                >
                  {/* Top Bar: Author, Verification, Score */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0EFEA] pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-base font-bold text-[#1A191D]">
                          {ans.authorName}
                        </span>
                        {ans.isVerifiedEmployment && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#EAF5EF] text-[#155A38] border border-[#155A38]/20">
                            <ShieldCheck className="size-3" /> Verified Employee
                          </span>
                        )}
                        {ans.basis === "own_interview" ? (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAF7F3] text-[#155A38] font-bold border border-[#E5E2DC]">
                            First-hand Loop
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 text-[#736E7D]">
                            {ans.basis.replace(/_/g, " ")}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#736E7D] font-mono mt-0.5">
                        Recruitment Cycle: {ans.hiringCycle} · {ans.isDated && <span className="text-amber-700 font-semibold">(Dated &gt;3 yrs)</span>}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <span className="font-mono text-sm font-bold text-[#155A38]">
                          {ans.rankScore} / 100
                        </span>
                        <span className="text-[10px] text-[#736E7D] block font-mono">
                          Evidence Score
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Round Sequence Flow */}
                  {seqClaims.length > 0 && (
                    <div className="p-3 bg-[#FAF7F3] border border-[#E5E2DC] rounded-md space-y-1">
                      <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                        Interview Round Sequence ({seqClaims.length} rounds):
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                        {seqClaims.map((round, rIdx) => (
                          <span key={rIdx} className="flex items-center gap-1.5">
                            <span className="px-2.5 py-1 rounded bg-white border border-[#E5E2DC] font-semibold text-[#1A191D]">
                              {round.valueText}
                            </span>
                            {rIdx < seqClaims.length - 1 && (
                              <span className="text-[#736E7D]">→</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Highlights (OA / DSA) */}
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    {oaModeClaim && (
                      <span className="px-2.5 py-1 rounded bg-[#FAF7F3] border border-[#E5E2DC] text-[#55515D]">
                        OA: {oaModeClaim.valueText} {oaDiffClaim ? `(${oaDiffClaim.valueText})` : ""}
                      </span>
                    )}
                    {dsaDiffClaim && (
                      <span className="px-2.5 py-1 rounded bg-[#EAF5EF] border border-[#155A38]/20 text-[#155A38] font-semibold">
                        DSA Level: {dsaDiffClaim.valueText}
                      </span>
                    )}
                  </div>

                  {/* Free text context */}
                  {ans.body && (
                    <p className="text-xs sm:text-sm leading-relaxed text-[#1A191D] pt-1 font-sans">
                      {ans.body}
                    </p>
                  )}

                  {/* Helpful feedback button */}
                  <div className="pt-2 border-t border-[#F0EFEA] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleMarkHelpful(ans.id)}
                        disabled={helpfulSuccess[ans.id]}
                        className="rounded-md text-xs h-7 px-3 gap-1.5 border-[#E5E2DC]"
                      >
                        <ThumbsUp className="size-3" />
                        <span>Helpful ({helpfulCounts[ans.id] || 0})</span>
                      </Button>
                      {helpfulSuccess[ans.id] && (
                        <span className="text-xs text-emerald-800 font-mono">
                          ✓ Marked helpful
                        </span>
                      )}
                    </div>

                    {feedbackError[ans.id] && (
                      <span className="text-xs text-red-600">
                        {feedbackError[ans.id]}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
