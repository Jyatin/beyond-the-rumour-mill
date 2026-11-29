"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X, Briefcase, Calendar, ArrowRight, LayoutGrid, List } from "lucide-react";
import { CompanyLogo } from "@/components/ui/company-logo";
import { Button } from "@/components/ui/button";

export function CompaniesDirectoryClient({
  companies = [],
  drivesByCompany = {},
  industries = [],
  initialIndustry = "All",
}) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedIndustry, setSelectedIndustry] = React.useState(initialIndustry);
  const [onlyHiring, setOnlyHiring] = React.useState(false);
  const [viewMode, setViewMode] = React.useState("grid"); // "grid" | "table"

  const filteredCompanies = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return companies.filter((c) => {
      const matchesSearch =
        !q ||
        c.name?.toLowerCase().includes(q) ||
        c.industry?.toLowerCase().includes(q) ||
        c.topTopics?.some((t) => t.topic?.toLowerCase().includes(q));

      const matchesIndustry = selectedIndustry === "All" || c.industry === selectedIndustry;

      const companyDrives = drivesByCompany[c.id] || [];
      const hasActiveDrive = companyDrives.some((d) => d.status === "Open" || d.status === "Upcoming");
      const matchesHiring = !onlyHiring || hasActiveDrive;

      return matchesSearch && matchesIndustry && matchesHiring;
    });
  }, [companies, drivesByCompany, searchQuery, selectedIndustry, onlyHiring]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sidebar Filter Column */}
      <aside className="lg:col-span-3 space-y-4 p-4 sm:p-5 rounded-lg bg-white border border-[#E5E2DC] shadow-2xs">
        <div className="space-y-1.5">
          <label className="text-[10.5px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
            Search Directory
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-[#736E7D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search companies..."
              className="w-full h-9 pl-9 pr-8 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] text-xs text-[#1A191D] placeholder:text-[#888590] focus:outline-none focus:border-[#155A38] focus:bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#736E7D] hover:text-[#1A191D]"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Filter: Actively Hiring */}
        <div className="pt-3 border-t border-[#F0EFEA]">
          <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-medium text-[#1A191D]">
            <input
              type="checkbox"
              checked={onlyHiring}
              onChange={(e) => setOnlyHiring(e.target.checked)}
              className="size-3.5 rounded border-[#E5E2DC] text-[#155A38] focus:ring-[#155A38]"
            />
            <span>Actively Hiring Drives Only</span>
          </label>
        </div>

        {/* Industry Filter List */}
        <div className="pt-3 border-t border-[#F0EFEA] space-y-1.5">
          <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block mb-1.5">
            Industry Classification
          </span>
          <nav className="space-y-0.5">
            {industries.map((ind) => {
              const isActive = selectedIndustry === ind;
              const count =
                ind === "All"
                  ? companies.length
                  : companies.filter((c) => c.industry === ind).length;

              return (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setSelectedIndustry(ind)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors text-left cursor-pointer ${
                    isActive
                      ? "bg-[#155A38] text-white font-semibold"
                      : "text-[#55515D] hover:bg-[#FAF7F3] hover:text-[#1A191D]"
                  }`}
                >
                  <span className="truncate pr-2">{ind}</span>
                  <span className={`font-mono text-[10px] ${isActive ? "text-white/80" : "text-[#736E7D]"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-3 border-t border-[#F0EFEA]">
          <Link
            href="/prepare"
            className="block text-center p-2 rounded-md bg-[#EAF5EF] border border-[#155A38]/20 text-[#155A38] text-xs font-semibold hover:bg-[#D4E8DC] transition-colors"
          >
            Preparation Workspace →
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="lg:col-span-9 space-y-4">
        {/* Top Controls Bar */}
        <div className="bg-white border border-[#E5E2DC] rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1A191D]">
              {selectedIndustry === "All" ? "All Indexed Employers" : `${selectedIndustry} Employers`}
            </h2>
            <p className="text-xs text-[#736E7D] mt-0.5">
              Showing {filteredCompanies.length} of {companies.length} campus hiring organizations
              {onlyHiring && " (active drive windows)"}
            </p>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {(selectedIndustry !== "All" || searchQuery || onlyHiring) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedIndustry("All");
                  setSearchQuery("");
                  setOnlyHiring(false);
                }}
                className="text-xs font-semibold text-[#155A38] hover:underline mr-2 cursor-pointer"
              >
                Reset filters
              </button>
            )}

            <div className="flex items-center border border-[#E5E2DC] rounded-md p-0.5 bg-[#FAF7F3]">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded text-xs transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#155A38] text-white shadow-2xs"
                    : "text-[#736E7D] hover:text-[#1A191D]"
                }`}
                title="Grid view"
              >
                <LayoutGrid className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`p-1.5 rounded text-xs transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-[#155A38] text-white shadow-2xs"
                    : "text-[#736E7D] hover:text-[#1A191D]"
                }`}
                title="Table view"
              >
                <List className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredCompanies.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-[#E5E2DC] rounded-lg bg-white p-6 space-y-3">
            <p className="text-sm font-semibold text-[#1A191D]">No employers found</p>
            <p className="text-xs text-[#736E7D] max-w-sm mx-auto">
              No companies match your current search and filter criteria.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedIndustry("All");
                setSearchQuery("");
                setOnlyHiring(false);
              }}
              className="text-xs rounded-md border-[#E5E2DC]"
            >
              Clear Filters
            </Button>
          </div>
        ) : viewMode === "grid" ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredCompanies.map((c) => {
              const companyDrives = drivesByCompany[c.id] || [];
              const activeDrive = companyDrives.find(
                (d) => d.status === "Open" || d.status === "Upcoming"
              );

              return (
                <div
                  key={c.id}
                  className="p-5 rounded-lg border border-[#E5E2DC] bg-white hover:border-[#155A38]/50 hover:shadow-2xs transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <CompanyLogo name={c.name} size="md" className="rounded-md border border-[#E5E2DC]" />
                        <div>
                          <h3 className="font-serif text-lg font-bold text-[#1A191D] leading-tight">
                            {c.name}
                          </h3>
                          <span className="text-xs font-mono uppercase tracking-wider text-[#736E7D]">
                            {c.industry || "Technology"}
                          </span>
                        </div>
                      </div>

                      {activeDrive && (
                        <span
                          className={`shrink-0 text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                            activeDrive.status === "Open"
                              ? "bg-[#EAF5EF] text-[#155A38] border-[#155A38]/20"
                              : "bg-blue-50 text-blue-800 border-blue-200"
                          }`}
                        >
                          ● {activeDrive.status}
                        </span>
                      )}
                    </div>

                    {/* Active Drive Details */}
                    {activeDrive && (
                      <div className="p-2.5 rounded-md bg-[#FAF7F3] border border-[#E5E2DC] text-xs space-y-1 font-mono">
                        <div className="font-semibold text-[#1A191D] flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-[11px]">
                            <Calendar className="size-3 text-[#155A38]" />
                            {activeDrive.season || "Placement Drive"}
                          </span>
                          {activeDrive.rolesCount > 0 && (
                            <span className="text-[#155A38] font-bold">
                              {activeDrive.rolesCount} Role(s)
                            </span>
                          )}
                        </div>
                        <div className="text-[#736E7D] flex items-center justify-between text-[10.5px]">
                          <span>Date: {activeDrive.date || "TBA"}</span>
                          {activeDrive.applicantCount !== undefined && (
                            <span>{activeDrive.applicantCount} applied</span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Frequent Topics */}
                    {c.topTopics && Array.isArray(c.topTopics) && c.topTopics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {c.topTopics.slice(0, 3).map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] px-2 py-0.5 rounded bg-[#FAF7F3] border border-[#E5E2DC] text-[#55515D]"
                          >
                            {t.topic}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-[#F0EFEA] flex items-center justify-between text-xs">
                    <span className="text-[#736E7D] flex items-center gap-1 font-mono text-[11px]">
                      <Briefcase className="size-3 text-[#155A38]" />
                      {c.experienceCount || 0} Reports
                    </span>

                    <Link
                      href={`/companies/${c.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#155A38] hover:text-[#11462B] transition-colors"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="size-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Table View */
          <div className="overflow-x-auto rounded-lg border border-[#E5E2DC] bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F3] border-b border-[#E5E2DC] text-[10.5px] font-mono text-[#736E7D] uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Industry</th>
                  <th className="py-3 px-4">Placement Status</th>
                  <th className="py-3 px-4">Verified Reports</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EFEA]">
                {filteredCompanies.map((c) => {
                  const companyDrives = drivesByCompany[c.id] || [];
                  const activeDrive = companyDrives.find(
                    (d) => d.status === "Open" || d.status === "Upcoming"
                  );

                  return (
                    <tr key={c.id} className="hover:bg-[#FAF7F3]/70 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <CompanyLogo name={c.name} size="sm" className="rounded border border-[#E5E2DC]" />
                          <span className="font-semibold text-sm text-[#1A191D]">{c.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[#55515D]">{c.industry || "Technology"}</td>
                      <td className="py-3 px-4">
                        {activeDrive ? (
                          <span
                            className={`inline-block text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                              activeDrive.status === "Open"
                                ? "bg-[#EAF5EF] text-[#155A38] border-[#155A38]/20"
                                : "bg-blue-50 text-blue-800 border-blue-200"
                            }`}
                          >
                            ● {activeDrive.status} ({activeDrive.season || "Drive"})
                          </span>
                        ) : (
                          <span className="text-[11px] text-[#888590] font-mono">Archived</span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-[#55515D]">
                        {c.experienceCount || 0}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/companies/${c.id}`}
                          className="font-semibold text-[#155A38] hover:underline"
                        >
                          View Profile →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
