import React from "react";
import { ShieldCheck, HelpCircle, BarChart3, AlertCircle } from "lucide-react";

export function InterviewIntelligence({ consensusData, companyName }) {
  if (!consensusData || !consensusData.snapshot) {
    return (
      <section className="space-y-3 p-5 sm:p-6 border border-[#E5E2DC] rounded-lg bg-white shadow-2xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#155A38]" />
          <h2 className="font-serif text-xl font-bold text-[#1A191D]">Interview Consensus Intelligence</h2>
        </div>
        <p className="text-xs text-[#55515D] leading-relaxed">
          No consensus intelligence snapshot has been calculated for {companyName} yet. Submitting verified interview experiences builds deterministic aggregate signals.
        </p>
      </section>
    );
  }

  const { snapshot, publishedTopics = [], publishedQuestions = [], insufficientEvidenceItems = [] } = consensusData;

  return (
    <section className="space-y-6 p-5 sm:p-6 border border-[#E5E2DC] rounded-lg bg-white shadow-2xs">
      {/* Header & Signal Philosophy */}
      <div className="space-y-2.5 border-b border-[#F0EFEA] pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-md bg-[#EAF5EF] text-[#155A38] border border-[#155A38]/20">
              <ShieldCheck className="size-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A191D]">Interview Consensus Intelligence</h2>
              <p className="text-xs text-[#736E7D] font-mono">Deterministic multi-candidate consensus for {companyName}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10.5px] font-mono font-bold bg-[#FAF7F3] text-[#155A38] border border-[#E5E2DC]">
            <ShieldCheck className="size-3" />
            Empirical Consensus
          </span>
        </div>

        <p className="text-xs text-[#55515D] leading-relaxed max-w-2xl font-sans">
          Signals represent frequency patterns in independently verified interview reports, calculated with 95% Wilson confidence intervals to eliminate hearsay.
        </p>
      </div>

      {/* Verification & Sample Base Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-md bg-[#FAF7F3] border border-[#E5E2DC] space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
            Evidence Strength
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-serif font-bold text-[#1A191D]">{snapshot.verificationScore}</span>
            <span className="text-xs font-mono text-[#736E7D]">/ 100</span>
          </div>
          <p className="text-[10.5px] text-[#736E7D] font-mono">Credibility &amp; recency weighted</p>
        </div>

        <div className="p-3.5 rounded-md bg-[#FAF7F3] border border-[#E5E2DC] space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
            Independent Reports
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-serif font-bold text-[#1A191D]">{snapshot.totalEligibleExperiences}</span>
            <span className="text-xs font-mono text-[#736E7D]">candidate loops</span>
          </div>
          <p className="text-[10.5px] text-[#736E7D] font-mono">Effective sample size: {snapshot.totalWeightedExperiences}</p>
        </div>

        <div className="p-3.5 rounded-md bg-[#FAF7F3] border border-[#E5E2DC] space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
            Recency Horizon
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-serif font-bold text-[#1A191D]">12-Month Decay</span>
          </div>
          <p className="text-[10.5px] text-[#736E7D] font-mono">Exponential decay weighting</p>
        </div>
      </div>

      {/* Frequent Topics */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="size-4 text-[#155A38]" />
          <h3 className="font-serif text-base font-bold text-[#1A191D]">Frequent Interview Topics</h3>
        </div>

        {publishedTopics.length > 0 ? (
          <div className="grid grid-cols-1 gap-2.5">
            {publishedTopics.map((topic) => {
              const pct = Math.round(topic.weightedPrevalence * 100);
              const lowPct = Math.round(topic.lowerBound * 100);
              const highPct = Math.round(topic.upperBound * 100);

              return (
                <div key={topic.id} className="p-3 rounded-md border border-[#E5E2DC] bg-[#FAF7F3]/50 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-xs text-[#1A191D]">{topic.entityLabel}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold font-mono text-[#155A38]">{pct}%</span>
                      <span className="text-[10.5px] font-mono text-[#736E7D]">
                        95% CI: [{lowPct}%–{highPct}%]
                      </span>
                    </div>
                  </div>

                  {/* Visual prevalence bar */}
                  <div className="w-full h-1.5 bg-[#E5E2DC] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#155A38] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10.5px] font-mono text-[#736E7D] pt-0.5">
                    <span>{topic.reportCount} independent reports</span>
                    <span>Effective sample size: {topic.effectiveSampleSize}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-[#736E7D] italic">
            No topics currently meet the 5-report publication threshold.
          </p>
        )}
      </div>

      {/* Reported Canonical Questions */}
      {publishedQuestions.length > 0 && (
        <div className="space-y-3 pt-2 border-t border-[#F0EFEA]">
          <div className="flex items-center gap-2">
            <HelpCircle className="size-4 text-[#155A38]" />
            <h3 className="font-serif text-base font-bold text-[#1A191D]">Consensus Interview Questions</h3>
          </div>
          <div className="space-y-2">
            {publishedQuestions.map((q) => (
              <div key={q.id} className="p-3 rounded-md border border-[#E5E2DC] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <p className="font-medium text-[#1A191D] font-sans">{q.entityLabel}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[10px] bg-[#FAF7F3] border border-[#E5E2DC] px-2 py-0.5 rounded text-[#55515D]">
                    {q.reportCount} reports
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Insufficient Evidence Notice */}
      {insufficientEvidenceItems.length > 0 && (
        <div className="p-3.5 rounded-md bg-[#FAF7F3] border border-[#E5E2DC] space-y-1.5">
          <div className="flex items-center gap-1.5 text-[#1A191D] font-bold text-xs font-mono">
            <AlertCircle className="size-3.5 text-amber-700" />
            <span>Emerging Signals (Awaiting Threshold Corroboration)</span>
          </div>
          <p className="text-[11px] text-[#55515D] leading-relaxed">
            The following items appeared in fewer than 5 independent candidate reports and are withheld from aggregate consensus:
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {insufficientEvidenceItems.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-[#E5E2DC] text-[10.5px] font-mono text-[#55515D]"
              >
                {item.entityLabel}
                <span className="text-amber-800 font-bold">({item.reportCount}/5)</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
