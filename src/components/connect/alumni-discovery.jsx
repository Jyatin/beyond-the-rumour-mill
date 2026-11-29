"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  X,
  ShieldCheck,
  ChevronDown,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlatformPageHeader } from "@/components/ui/platform-page-header";
import { CompanyLogo } from "@/components/ui/company-logo";

export function AlumniDiscovery({ alumniProfiles = [] }) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCompany, setSelectedCompany] = React.useState("All");
  const [selectedRole, setSelectedRole] = React.useState("All");
  const [selectedYear, setSelectedYear] = React.useState("All");

  const [selectedProfileAlumni, setSelectedProfileAlumni] = React.useState(null);

  const companiesList = React.useMemo(
    () => ["All", ...Array.from(new Set(alumniProfiles.map((a) => a.company).filter(Boolean)))],
    [alumniProfiles]
  );
  const rolesList = React.useMemo(
    () => ["All", ...Array.from(new Set(alumniProfiles.map((a) => a.role).filter(Boolean)))],
    [alumniProfiles]
  );
  const yearsList = React.useMemo(
    () => ["All", ...Array.from(new Set(alumniProfiles.map((a) => a.year).filter(Boolean))).sort().reverse()],
    [alumniProfiles]
  );

  const filteredAlumni = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return alumniProfiles.filter((item) => {
      const matchesSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.company?.toLowerCase().includes(q) ||
        item.role?.toLowerCase().includes(q) ||
        item.college?.toLowerCase().includes(q) ||
        item.tags?.some((t) => t.toLowerCase().includes(q));

      const matchesCompany = selectedCompany === "All" || item.company === selectedCompany;
      const matchesRole = selectedRole === "All" || item.role === selectedRole;
      const matchesYear = selectedYear === "All" || String(item.year) === String(selectedYear);

      return matchesSearch && matchesCompany && matchesRole && matchesYear;
    });
  }, [alumniProfiles, searchQuery, selectedCompany, selectedRole, selectedYear]);

  const hasActiveFilters =
    searchQuery ||
    selectedCompany !== "All" ||
    selectedRole !== "All" ||
    selectedYear !== "All";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCompany("All");
    setSelectedRole("All");
    setSelectedYear("All");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F3]">
      {/* 1. EDITORIAL LPU ALUMNI HERO */}
      <PlatformPageHeader
        badge="LPU ALUMNI & VERTOS NETWORK"
        pill="Verified LPU Graduates"
        title={<>Placed LPU Vertos &amp; <br />Alumni Network</>}
        description="Explore verified Lovely Professional University graduates across leading placement partners, interview preparation archives, and verified student debriefs."
        checklist={[
          "Verified placement records",
          "Company interview debriefs",
          "Campus hiring archives",
        ]}
        primaryAction={{
          label: "Explore Alumni Directory",
          href: "#alumni-grid",
        }}
        floatingBadge={{
          title: "Verified graduates",
          subtitle: "Lovely Professional University",
        }}
      />

      {/* 2. DIRECTORY CONTAINER */}
      <div id="alumni-grid" className="mx-auto max-w-[1360px] py-8 sm:py-10 px-4 sm:px-6 md:px-8 space-y-6">
        {/* Horizontal Pill Filter Bar */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Pill Input */}
          <div className="relative flex-1 min-w-[240px] sm:max-w-xs md:max-w-sm">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, company or role"
              className="w-full h-11 pl-5 pr-9 rounded-full border border-[#E5E2DC] bg-white text-xs text-[#1A191D] placeholder:text-[#8D8896] focus:outline-none focus:border-[#155A38] shadow-2xs transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Batch: All ▾ Pill */}
          <div className="relative">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="appearance-none h-11 pl-5 pr-8 rounded-full border border-[#E5E2DC] bg-white text-xs font-medium text-[#1A191D] focus:outline-none focus:border-[#155A38] shadow-2xs cursor-pointer hover:border-stone-300 transition-colors"
            >
              {yearsList.map((y) => (
                <option key={y} value={y}>
                  Batch: {y}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-[#736E7D] pointer-events-none" />
          </div>

          {/* Company: All ▾ Pill */}
          <div className="relative">
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="appearance-none h-11 pl-5 pr-8 rounded-full border border-[#E5E2DC] bg-white text-xs font-medium text-[#1A191D] focus:outline-none focus:border-[#155A38] shadow-2xs cursor-pointer hover:border-stone-300 transition-colors"
            >
              {companiesList.map((c) => (
                <option key={c} value={c}>
                  Company: {c}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-[#736E7D] pointer-events-none" />
          </div>

          {/* Role: All ▾ Pill */}
          <div className="relative">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="appearance-none h-11 pl-5 pr-8 rounded-full border border-[#E5E2DC] bg-white text-xs font-medium text-[#1A191D] focus:outline-none focus:border-[#155A38] shadow-2xs cursor-pointer hover:border-stone-300 transition-colors"
            >
              {rolesList.map((r) => (
                <option key={r} value={r}>
                  Role: {r}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-[#736E7D] pointer-events-none" />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-[#155A38] hover:underline px-2 py-1 cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Directory Counter Bar */}
        <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-3 pt-2">
          <p className="text-xs text-[#736E7D] font-mono">
            Showing <strong className="text-[#1A191D] font-sans">{filteredAlumni.length}</strong> of {alumniProfiles.length} verified LPU graduates
          </p>
          {hasActiveFilters && (
            <span className="text-[11px] font-mono text-[#155A38] font-semibold">
              Filtered View Active
            </span>
          )}
        </div>

        {/* Full-Width Alumni Mentor Grid */}
        {filteredAlumni.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-[#E5E2DC] rounded-xl bg-white p-6 space-y-3 shadow-2xs">
            <p className="text-sm font-semibold text-[#1A191D]">No alumni profiles match your filters</p>
            <p className="text-xs text-[#736E7D] max-w-sm mx-auto">
              Try resetting your company, role, or graduation batch filter.
            </p>
            <Button variant="outline" size="sm" onClick={resetFilters} className="text-xs rounded-full">
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAlumni.map((alumni) => {
              const isVerified =
                alumni.verifiedStatus === "verified" || alumni.verifiedStatus === "official";

              return (
                <div
                  key={alumni.id}
                  onClick={() => setSelectedProfileAlumni(alumni)}
                  className="p-5 rounded-xl border border-[#E5E2DC] bg-white hover:border-[#155A38]/40 hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between space-y-4 shadow-2xs group"
                >
                  <div className="space-y-3">
                    {/* Top Metadata */}
                    <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-2.5">
                      {isVerified ? (
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#EAF5EF] text-[#155A38] font-semibold border border-[#155A38]/20 flex items-center gap-1">
                          <ShieldCheck className="size-3 text-[#155A38]" /> Verified Graduate
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
                          Campus Alumni
                        </span>
                      )}

                      <span className="text-[11px] font-mono text-[#736E7D]">
                        Batch {alumni.year || 2024}
                      </span>
                    </div>

                    {/* Profile Header */}
                    <div className="flex items-start gap-3.5">
                      <div className="size-11 rounded-full bg-[#EAF5EF] border border-[#155A38]/20 flex items-center justify-center font-bold text-sm text-[#155A38] shrink-0 font-sans">
                        {alumni.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-base font-bold text-[#1A191D] truncate group-hover:text-[#155A38] transition-colors">
                          {alumni.name}
                        </h3>
                        <p className="text-xs text-[#55515D] truncate mt-0.5 font-sans">
                          {alumni.role}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <CompanyLogo name={alumni.company} size="xs" className="rounded" />
                          <span className="text-xs font-semibold text-[#155A38] truncate">
                            {alumni.company}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Quote / Advice if available */}
                    {alumni.quote && (
                      <p className="text-xs text-[#736E7D] italic line-clamp-2 bg-[#FAF7F3] p-2.5 rounded-lg border border-[#E5E2DC]">
                        &ldquo;{alumni.quote}&rdquo;
                      </p>
                    )}

                    {/* Skill Tags */}
                    {alumni.tags && alumni.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {alumni.tags.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="text-[10.5px] font-mono px-2 py-0.5 rounded bg-[#FAF7F3] border border-[#E5E2DC] text-[#55515D]"
                          >
                            {t}
                          </span>
                        ))}
                        {alumni.tags.length > 3 && (
                          <span className="text-[10px] font-mono text-[#736E7D] self-center">
                            +{alumni.tags.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Action Row */}
                  <div className="pt-2 border-t border-[#F0EFEA] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#736E7D]">
                      {alumni.college || "School of CSE"}
                    </span>

                    {alumni.hasSharedCv && alumni.userId ? (
                      <a
                        href={`/api/cv/${alumni.userId}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#155A38] hover:text-[#11462B] bg-[#EAF5EF] hover:bg-[#d6ede0] px-3 py-1 rounded-full transition-colors cursor-pointer"
                      >
                        <FileText className="size-3" />
                        <span>View CV ↗</span>
                      </a>
                    ) : (
                      <span className="text-[11px] text-[#736E7D] font-mono group-hover:text-[#155A38] transition-colors">
                        View Profile →
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. PROFILE DETAILS MODAL */}
      {selectedProfileAlumni && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-lg bg-white border border-[#E5E2DC] rounded-2xl p-6 sm:p-7 shadow-xl space-y-5">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setSelectedProfileAlumni(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
            >
              <X className="size-4" />
            </button>

            {/* Profile Header */}
            <div className="flex items-start gap-4">
              <div className="size-14 rounded-full bg-[#EAF5EF] border border-[#155A38]/20 flex items-center justify-center font-bold text-lg text-[#155A38] shrink-0 font-sans">
                {selectedProfileAlumni.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {selectedProfileAlumni.verifiedStatus === "verified" ||
                  selectedProfileAlumni.verifiedStatus === "official" ? (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#EAF5EF] text-[#155A38] font-semibold border border-[#155A38]/20">
                      ✓ Verified LPU Graduate
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
                      Campus Profile
                    </span>
                  )}
                  <span className="text-[11px] font-mono text-[#736E7D]">
                    Batch {selectedProfileAlumni.year}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1A191D]">
                  {selectedProfileAlumni.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <CompanyLogo name={selectedProfileAlumni.company} size="xs" className="rounded" />
                  <p className="text-xs font-semibold text-[#155A38]">
                    {selectedProfileAlumni.role} @ {selectedProfileAlumni.company}
                  </p>
                </div>
              </div>
            </div>

            {/* Academic details */}
            <div className="grid grid-cols-2 gap-3 text-xs p-3 bg-[#FAF7F3] border border-[#E5E2DC] rounded-xl font-mono text-[#55515D]">
              <div>
                <span className="text-[10px] text-[#736E7D] uppercase block">Department</span>
                <span className="text-[#1A191D] font-semibold">{selectedProfileAlumni.college || "School of Computer Science"}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#736E7D] uppercase block">Hiring Partner</span>
                <span className="text-[#1A191D] font-semibold">{selectedProfileAlumni.company}</span>
              </div>
            </div>

            {selectedProfileAlumni.quote && (
              <div className="p-3.5 bg-[#FAF7F3] border border-[#E5E2DC] rounded-xl">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block mb-1">
                  Interview Strategy Advice
                </span>
                <p className="text-xs text-[#1A191D] italic leading-relaxed font-serif">
                  &ldquo;{selectedProfileAlumni.quote}&rdquo;
                </p>
              </div>
            )}

            {selectedProfileAlumni.tags && selectedProfileAlumni.tags.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                  Core Technical Focus
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProfileAlumni.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#FAF7F3] border border-[#E5E2DC] text-[#1A191D]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F0EFEA]">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedProfileAlumni(null)}
                className="text-xs rounded-full"
              >
                Close
              </Button>
              {selectedProfileAlumni.hasSharedCv && selectedProfileAlumni.userId && (
                <a
                  href={`/api/cv/${selectedProfileAlumni.userId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#155A38] hover:bg-[#11462B] text-white text-xs px-4 py-2 rounded-full font-semibold transition-colors"
                >
                  <FileText className="size-3.5" />
                  <span>View Placement CV ↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
