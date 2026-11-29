"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X, MessageSquare, CheckCircle2, Clock } from "lucide-react";
import { CompanyLogo } from "@/components/ui/company-logo";
import { QuestionSlotDialog } from "@/components/questions/question-slot-dialog";

const CATEGORIES = [
  { id: "All", label: "All Questions" },
  { id: "oa", label: "Online Assessments", intents: ["oa"] },
  { id: "tech", label: "Technical Rounds", intents: ["development", "interview_rounds", "selection_process"] },
  { id: "dsa", label: "DSA & Problem Solving", intents: ["dsa"] },
  { id: "fundamentals", label: "Core Computer Science", intents: ["fundamentals"] },
  { id: "hr", label: "HR & Behavioral", intents: ["hr"] },
  { id: "projects", label: "Resume & Projects", intents: ["projects"] },
];

export function QuestionsIndexClient({
  questions = [],
  companyList = [],
}) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [selectedCompany, setSelectedCompany] = React.useState("All");

  const defaultCompany = companyList.find(c => c.id === "philips") || companyList[0] || { id: "philips", name: "Philips" };

  const filteredQuestions = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const activeCategoryDef = CATEGORIES.find((c) => c.id === selectedCategory);

    return questions.filter((item) => {
      const matchesSearch =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.companyName?.toLowerCase().includes(q) ||
        item.roleTitle?.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === "All" ||
        (activeCategoryDef?.intents && activeCategoryDef.intents.includes(item.intent));

      const matchesCompany =
        selectedCompany === "All" ||
        item.companyId === selectedCompany ||
        item.companyName?.toLowerCase() === selectedCompany.toLowerCase();

      return matchesSearch && matchesCategory && matchesCompany;
    });
  }, [questions, searchQuery, selectedCategory, selectedCompany]);

  const getIntentBadge = (intent) => {
    switch (intent) {
      case "oa":
        return { label: "OA Pattern", color: "bg-blue-50 text-blue-700 border-blue-200" };
      case "dsa":
        return { label: "DSA & Algorithmic", color: "bg-emerald-50 text-emerald-800 border-emerald-200" };
      case "fundamentals":
        return { label: "Core CS", color: "bg-purple-50 text-purple-700 border-purple-200" };
      case "hr":
        return { label: "HR / Behavioral", color: "bg-amber-50 text-amber-800 border-amber-200" };
      case "projects":
        return { label: "Resume Defense", color: "bg-indigo-50 text-indigo-700 border-indigo-200" };
      default:
        return { label: "Technical Rounds", color: "bg-slate-50 text-slate-700 border-slate-200" };
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Search & Category Filter Navigation */}
      <div className="space-y-3.5 p-4 sm:p-5 rounded-lg border border-[#E5E2DC] bg-white shadow-2xs">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#736E7D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search placement inquiry slots by question, company, or topic..."
              className="w-full h-10 pl-10 pr-9 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs sm:text-sm text-[#1A191D] placeholder:text-[#888590] focus:outline-none focus:border-[#155A38] focus:bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#736E7D] hover:text-[#1A191D]"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Company Filter Dropdown */}
          <div className="shrink-0 flex items-center gap-2">
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="h-10 px-3 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs sm:text-sm font-medium text-[#1A191D] focus:outline-none focus:border-[#155A38] focus:bg-white cursor-pointer"
            >
              <option value="All">All Companies</option>
              {companyList.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <QuestionSlotDialog
              companyList={companyList}
              companyId={selectedCompany !== "All" ? selectedCompany : undefined}
              companyName={selectedCompany !== "All" ? companyList.find(c => c.id === selectedCompany)?.name : undefined}
            />
          </div>
        </div>

        {/* Horizontal Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-[#F0EFEA] no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#155A38] text-white font-semibold shadow-2xs"
                    : "text-[#55515D] hover:text-[#1A191D] hover:bg-[#FAF7F3]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1 text-xs text-[#736E7D] font-mono">
          <span>
            Showing {filteredQuestions.length} of {questions.length} question slots
          </span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="text-[#155A38] font-semibold hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-[#E5E2DC] rounded-lg bg-white p-6 space-y-3">
            <p className="text-sm font-semibold text-[#1A191D]">No question slots found</p>
            <p className="text-xs text-[#736E7D] max-w-sm mx-auto">
              No existing placement questions match this category. You can initiate a new question slot for alumni to answer.
            </p>
            <QuestionSlotDialog
              companyList={companyList}
              companyId={selectedCompany !== "All" ? selectedCompany : undefined}
              companyName={selectedCompany !== "All" ? companyList.find(c => c.id === selectedCompany)?.name : undefined}
            />
          </div>
        ) : (
          <div className="divide-y divide-[#F0EFEA] rounded-lg border border-[#E5E2DC] bg-white overflow-hidden shadow-2xs">
            {filteredQuestions.map((q) => {
              const badge = getIntentBadge(q.intent);
              const hasAnswers = (q.answerCount || 0) > 0;
              const hasConsensus = (q.eligibleAnswerCount || 0) >= 2;

              return (
                <div
                  key={q.id}
                  className="p-4 sm:p-5 hover:bg-[#FAF7F3]/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <CompanyLogo name={q.companyName} size="sm" className="mt-0.5 shrink-0 rounded border border-[#E5E2DC]" />
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-xs text-[#1A191D]">
                          {q.companyName}
                        </span>
                        {q.roleTitle && (
                          <>
                            <span className="text-xs text-[#C8C2B7]">·</span>
                            <span className="text-xs text-[#736E7D] font-mono">
                              {q.roleTitle}
                            </span>
                          </>
                        )}
                        <span
                          className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${badge.color}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <Link
                        href={`/questions/${q.id}`}
                        className="font-serif text-base sm:text-lg font-bold text-[#1A191D] hover:text-[#155A38] transition-colors block leading-snug"
                      >
                        {q.title}
                      </Link>

                      <div className="flex items-center gap-3 text-[11px] font-mono text-[#736E7D] flex-wrap">
                        <span>{q.askCount || 1} student request(s)</span>
                        <span>•</span>
                        {hasAnswers ? (
                          <span className="text-[#155A38] font-semibold flex items-center gap-1">
                            <CheckCircle2 className="size-3 text-[#155A38]" />
                            {q.answerCount} Verified Answer(s)
                          </span>
                        ) : (
                          <span className="text-amber-800 font-medium flex items-center gap-1">
                            <Clock className="size-3 text-amber-700" />
                            Awaiting Alumni Answers
                          </span>
                        )}
                        {hasConsensus && (
                          <>
                            <span>•</span>
                            <span className="text-[#155A38] font-semibold">
                              Consensus Established
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 self-end sm:self-auto">
                    <Link
                      href={`/questions/${q.id}`}
                      className="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] hover:bg-white text-[#155A38] hover:border-[#155A38]/40 transition-colors"
                    >
                      <span>View Thread</span>
                      <span className="ml-1">→</span>
                    </Link>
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
