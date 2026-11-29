"use client";

import Link from "next/link";
import { Calendar, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CompanyLogo } from "@/components/ui/company-logo";

export function ActiveDrivesRadar({ drives = [] }) {
  const activeDrives = drives.filter((d) => d.status === "Open" || d.status === "Upcoming").slice(0, 4);

  if (activeDrives.length === 0) return null;

  return (
    <div className="rounded-lg border border-[#E5E2DC] bg-white p-5 sm:p-6 space-y-4 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F0EFEA] pb-3">
        <div>
          <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1A191D] flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#155A38]" />
            <span>Active LPU Campus Placement Drives</span>
          </h2>
          <p className="text-xs text-[#55515D] mt-0.5">
            Official recruitment drives published by LPU Division of Career Services (DCS) via UMS.
          </p>
        </div>
        <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded bg-[#FAF7F3] border border-[#E5E2DC] text-[#155A38] self-start sm:self-auto">
          {activeDrives.length} Open Windows
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {activeDrives.map((d) => (
          <div
            key={d.id}
            className="p-4 rounded-md bg-[#FAF7F3]/70 border border-[#E5E2DC] hover:border-[#155A38]/40 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <CompanyLogo name={d.companyName} size="sm" className="mt-0.5 rounded" />
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif text-base font-bold text-[#1A191D] truncate">
                    {d.companyName}
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white border border-[#E5E2DC] text-[#55515D] font-medium">
                    {d.season || "Placement Drive"}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                      d.status === "Open"
                        ? "bg-[#EAF5EF] text-[#155A38] border-[#155A38]/20"
                        : "bg-blue-50 text-blue-800 border-blue-200"
                    }`}
                  >
                    ● {d.status}
                  </span>
                </div>

                <div className="text-xs text-[#736E7D] flex items-center gap-2 flex-wrap font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="size-3 text-[#155A38]" />
                    {d.date || "Date TBA"}
                  </span>
                  {d.location && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3" />
                        {d.location}
                      </span>
                    </>
                  )}
                  {d.rolesCount > 0 && (
                    <>
                      <span>•</span>
                      <span className="text-[#155A38] font-semibold">
                        {d.rolesCount} Role(s)
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#E5E2DC]/60 text-xs">
              <span className="text-[11px] text-[#736E7D] font-mono">
                {d.applicantCount !== undefined ? `${d.applicantCount} candidates registered` : "Registration open"}
              </span>
              <div className="flex items-center gap-2">
                <Link href={`/prepare?company=${d.companyId}`}>
                  <Button variant="outline" size="sm" className="text-xs h-7 px-2.5 rounded border-[#E5E2DC] bg-white">
                    Study Plan
                  </Button>
                </Link>
                <Link href={`/companies/${d.companyId}`}>
                  <Button size="sm" className="bg-[#155A38] hover:bg-[#11462B] text-white text-xs h-7 px-2.5 rounded gap-1">
                    <span>Overview</span>
                    <ArrowUpRight className="size-3" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
