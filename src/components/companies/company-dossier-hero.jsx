"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck, Briefcase, Users, Calendar, Building2, CheckCircle2 } from "lucide-react";
import { CompanyLogo } from "@/components/ui/company-logo";

export function CompanyDossierHero({
  companyName,
  industry = "Technology",
  experienceCount = 0,
  drivesCount = 0,
  alumniCount = 0,
  action,
}) {
  return (
    <div className="border border-gray-200/90 rounded-xl bg-white p-6 sm:p-8 mb-8 shadow-xs">
      <div className="space-y-6">
        {/* Navigation Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <Link
            href="/companies"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-500 hover:text-[#1B635C] transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Employer Directory</span>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-semibold">{companyName}</span>
          </Link>

          {action && <div className="flex items-center gap-2">{action}</div>}
        </div>

        {/* Master Corporate Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Identity & Core Details */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-teal-50 border border-teal-200/80 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1B635C]">
                <ShieldCheck className="size-3 text-[#1B635C]" />
                <span>Verified Campus Employer</span>
              </span>
              <span className="text-xs font-mono text-gray-400">•</span>
              <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">{industry}</span>
            </div>

            <div className="flex items-center gap-4">
              <CompanyLogo name={companyName} size="lg" className="rounded-lg border border-gray-200/80 shadow-xs" />
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                  {companyName}
                </h1>
                <p className="text-xs font-mono text-gray-500 mt-1">
                  Official Placement Overview &amp; Technical Interview Archives
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-gray-600 max-w-xl">
              Consolidated recruitment records for {companyName} at Lovely Professional University, including multi-candidate interview rounds, hiring consensus, eligibility cutoffs, and verified placed alumni.
            </p>
          </div>

          {/* Right: Institutional Metrics Panel */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            <div className="p-4 rounded-lg bg-gray-50/80 border border-gray-200/80 text-center space-y-1">
              <div className="flex items-center justify-center text-[#1B635C] mb-1">
                <Briefcase className="size-4" />
              </div>
              <div className="text-2xl font-serif font-bold text-gray-900">{experienceCount}</div>
              <div className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">Reports</div>
            </div>

            <div className="p-4 rounded-lg bg-gray-50/80 border border-gray-200/80 text-center space-y-1">
              <div className="flex items-center justify-center text-[#1B635C] mb-1">
                <Calendar className="size-4" />
              </div>
              <div className="text-2xl font-serif font-bold text-gray-900">{drivesCount}</div>
              <div className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">Drives</div>
            </div>

            <div className="p-4 rounded-lg bg-gray-50/80 border border-gray-200/80 text-center space-y-1">
              <div className="flex items-center justify-center text-[#1B635C] mb-1">
                <Users className="size-4" />
              </div>
              <div className="text-2xl font-serif font-bold text-gray-900">{alumniCount}</div>
              <div className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">Alumni</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
