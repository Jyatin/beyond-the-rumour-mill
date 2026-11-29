"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X, Plus, Calendar, ArrowRight, Briefcase } from "lucide-react";
import { CompanyLogo } from "@/components/ui/company-logo";
import { Button } from "@/components/ui/button";

export function ExperiencesBrowser({ experiences = [] }) {
  const [query, setQuery] = React.useState("");
  const [selectedCompany, setSelectedCompany] = React.useState("All");
  const [selectedRole, setSelectedRole] = React.useState("All");
  const [selectedYear, setSelectedYear] = React.useState("All");
  const [selectedOutcome, setSelectedOutcome] = React.useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = React.useState("All");

  const companies = React.useMemo(
    () => ["All", ...Array.from(new Set(experiences.map((e) => e.companyName).filter(Boolean)))],
    [experiences]
  );

  const roles = React.useMemo(
    () => ["All", ...Array.from(new Set(experiences.map((e) => e.role).filter(Boolean)))],
    [experiences]
  );

  const years = React.useMemo(
    () => ["All", ...Array.from(new Set(experiences.map((e) => e.year).filter(Boolean))).sort().reverse()],
    [experiences]
  );

  const outcomes = React.useMemo(
    () => ["All", ...Array.from(new Set(experiences.map((e) => e.outcome).filter(Boolean)))],
    [experiences]
  );

  const difficulties = React.useMemo(
    () => ["All", ...Array.from(new Set(experiences.map((e) => e.difficulty).filter(Boolean)))],
    [experiences]
  );

  const filtered = experiences.filter((exp) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      exp.companyName?.toLowerCase().includes(q) ||
      exp.role?.toLowerCase().includes(q) ||
      exp.summary?.toLowerCase().includes(q);

    const matchesCompany = selectedCompany === "All" || exp.companyName === selectedCompany;
    const matchesRole = selectedRole === "All" || exp.role === selectedRole;
    const matchesYear = selectedYear === "All" || String(exp.year) === String(selectedYear);
    const matchesOutcome = selectedOutcome === "All" || exp.outcome === selectedOutcome;
    const matchesDifficulty = selectedDifficulty === "All" || exp.difficulty === selectedDifficulty;

    return matchesQuery && matchesCompany && matchesRole && matchesYear && matchesOutcome && matchesDifficulty;
  });

  const hasActiveFilters =
    query ||
    selectedCompany !== "All" ||
    selectedRole !== "All" ||
    selectedYear !== "All" ||
    selectedOutcome !== "All" ||
    selectedDifficulty !== "All";

  const resetFilters = () => {
    setQuery("");
    setSelectedCompany("All");
    setSelectedRole("All");
    setSelectedYear("All");
    setSelectedOutcome("All");
    setSelectedDifficulty("All");
  };

  return (
    <div className="space-y-5">
      {/* Search and Multi-Faceted Filter Panel */}
      <div className="p-4 sm:p-5 rounded-lg border border-[#E5E2DC] bg-white space-y-4 shadow-2xs">
        {/* Top Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#736E7D]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by company, role, algorithmic topics, or interview question..."
              className="w-full h-10 pl-10 pr-9 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs sm:text-sm text-[#1A191D] placeholder:text-[#888590] focus:outline-none focus:border-[#155A38] focus:bg-white"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#736E7D] hover:text-[#1A191D]"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <Link href="/experiences/new">
            <Button size="sm" className="bg-[#155A38] hover:bg-[#11462B] text-white text-xs font-semibold px-4 h-10 rounded-md gap-1.5 shadow-2xs shrink-0 w-full sm:w-auto">
              <Plus className="size-4" />
              <span>Share Experience</span>
            </Button>
          </Link>
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 pt-2 border-t border-[#F0EFEA] text-xs">
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
              Company
            </label>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full h-8 px-2 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs text-[#1A191D] focus:outline-none focus:border-[#155A38]"
            >
              {companies.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
              Role
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full h-8 px-2 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs text-[#1A191D] focus:outline-none focus:border-[#155A38]"
            >
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
              Batch Year
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full h-8 px-2 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs text-[#1A191D] focus:outline-none focus:border-[#155A38]"
            >
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
              Hiring Outcome
            </label>
            <select
              value={selectedOutcome}
              onChange={(e) => setSelectedOutcome(e.target.value)}
              className="w-full h-8 px-2 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs text-[#1A191D] focus:outline-none focus:border-[#155A38]"
            >
              {outcomes.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
              Difficulty
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full h-8 px-2 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs text-[#1A191D] focus:outline-none focus:border-[#155A38]"
            >
              {difficulties.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters Reset Bar */}
        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-2 border-t border-[#F0EFEA] text-xs">
            <span className="text-[#736E7D] font-mono">
              Showing {filtered.length} of {experiences.length} reports
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-[#155A38] font-semibold hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {/* Experience Reports List */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-[#E5E2DC] rounded-lg bg-white p-6 space-y-3">
          <p className="text-sm font-semibold text-[#1A191D]">No interview experiences found</p>
          <p className="text-xs text-[#736E7D] max-w-sm mx-auto">
            Try adjusting your search keywords or resetting filters to browse all candidate reports.
          </p>
          {hasActiveFilters && (
            <Button variant="outline" size="sm" onClick={resetFilters} className="text-xs rounded-md border-[#E5E2DC]">
              Clear Filters
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((exp) => (
            <Link
              key={exp.id}
              href={`/experiences/${exp.id}`}
              className="block p-5 rounded-lg border border-[#E5E2DC] bg-white hover:border-[#155A38]/50 hover:shadow-2xs transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <CompanyLogo name={exp.companyName} size="md" className="shrink-0 mt-0.5 rounded-md border border-[#E5E2DC]" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-serif text-lg font-bold text-[#1A191D] hover:text-[#155A38] transition-colors truncate">
                        {exp.companyName}
                      </h3>
                      <span className="text-xs text-[#C8C2B7]">·</span>
                      <span className="text-xs font-semibold text-[#1A191D]">
                        {exp.role}
                      </span>
                      {exp.year && (
                        <span className="text-[11px] font-mono text-[#736E7D]">
                          (Batch {exp.year})
                        </span>
                      )}
                    </div>

                    {exp.summary && (
                      <p className="text-xs text-[#55515D] line-clamp-2 leading-relaxed font-sans">
                        {exp.summary}
                      </p>
                    )}

                    <div className="flex items-center gap-3 pt-1 text-[11px] font-mono text-[#736E7D] flex-wrap">
                      <span>{exp.rounds || 1} Interview Round(s)</span>
                      <span>•</span>
                      <span>Difficulty: <strong className="text-[#1A191D]">{exp.difficulty || "Medium"}</strong></span>
                      <span>•</span>
                      <span className="text-[#888590]">
                        Reported by {exp.isAnonymous ? "Anonymous Candidate" : exp.studentName || "Candidate"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-[#F0EFEA]">
                  {exp.outcome && (
                    <span
                      className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded border ${
                        exp.outcome === "Offer"
                          ? "bg-[#EAF5EF] text-[#155A38] border-[#155A38]/20"
                          : exp.outcome === "Rejected"
                            ? "bg-rose-50 text-rose-800 border-rose-200"
                            : "bg-[#FAF7F3] text-[#55515D] border-[#E5E2DC]"
                      }`}
                    >
                      ● {exp.outcome}
                    </span>
                  )}

                  <span className="text-xs font-semibold text-[#155A38] flex items-center gap-1 group-hover:underline">
                    View Breakdown →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
