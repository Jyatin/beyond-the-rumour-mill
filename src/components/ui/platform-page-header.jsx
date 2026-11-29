import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Editorial, university-grade platform page hero header.
 * Exactly matches the approved LPU campus hero layout:
 * - Breadcrumb: Lovely Professional University / Career Services / [badge]
 * - Pill badge: ● [pill]
 * - Large editorial serif title
 * - Description text
 * - 3 checklist bullets with green check circles
 * - 2 pill action buttons (primary green + secondary outline)
 * - Right: Widescreen LPU campus image in rounded-3xl with overlapping floating verified card
 */
export function PlatformPageHeader({
  badge,
  pill,
  title,
  description,
  checklist = [],
  primaryAction,
  secondaryAction,
  floatingBadge,
  actions,
  metrics = [],
  children,
  className,
  showCampusHero = true,
}) {
  const defaultFloatingTitle = floatingBadge?.title || "Verified graduates";
  const defaultFloatingSubtitle = floatingBadge?.subtitle || "Lovely Professional University";

  return (
    <header className={cn("border-b border-[#EBE4D8] bg-[#FAF7F3] pt-8 sm:pt-11 pb-10 sm:pb-14", className)}>
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 md:px-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          {/* Left Content Column */}
          <div className="max-w-xl space-y-5">
            {/* Institutional Breadcrumb */}
            {badge && (
              <div className="flex items-center gap-2 text-[10.5px] font-mono tracking-wider uppercase font-semibold">
                <span className="text-[#55515D]">Lovely Professional University</span>
                <span className="text-[#C8C2B7]">/</span>
                <span className="text-[#55515D]">Career Services</span>
                <span className="text-[#C8C2B7]">/</span>
                <span className="text-[#155A38] font-bold">{badge}</span>
              </div>
            )}

            {/* Pill Badge */}
            {pill && (
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E5E2DC] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1A191D] shadow-2xs">
                  <span className="size-2 rounded-full bg-[#155A38]" />
                  {pill}
                </span>
              </div>
            )}

            {/* Large Editorial Serif Title */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-tight text-[#1A191D] leading-[1.12]">
              {title}
            </h1>

            {/* Factual Description */}
            {description && (
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#55515D] font-sans max-w-lg">
                {description}
              </p>
            )}

            {/* 3 Core Value Checklist Bullets */}
            {checklist.length > 0 && (
              <ul className="space-y-2.5 pt-1">
                {checklist.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-sm font-medium text-[#1A191D]">
                    <span className="size-4.5 rounded-full bg-[#155A38] text-white flex items-center justify-center shrink-0">
                      <Check className="size-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Action Buttons */}
            {(primaryAction || secondaryAction || actions) && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {primaryAction && (
                  primaryAction.href ? (
                    <Link
                      href={primaryAction.href}
                      className="inline-flex items-center justify-center rounded-full bg-[#155A38] hover:bg-[#11462B] text-white px-7 py-3 text-sm font-medium shadow-sm transition-all active:scale-98 cursor-pointer"
                    >
                      {primaryAction.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={primaryAction.onClick}
                      className="inline-flex items-center justify-center rounded-full bg-[#155A38] hover:bg-[#11462B] text-white px-7 py-3 text-sm font-medium shadow-sm transition-all active:scale-98 cursor-pointer"
                    >
                      {primaryAction.label}
                    </button>
                  )
                )}

                {secondaryAction && (
                  secondaryAction.href ? (
                    <Link
                      href={secondaryAction.href}
                      className="inline-flex items-center justify-center rounded-full bg-white hover:bg-stone-50 border border-[#E5E2DC] text-[#1A191D] px-7 py-3 text-sm font-medium shadow-2xs transition-all active:scale-98 cursor-pointer"
                    >
                      {secondaryAction.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={secondaryAction.onClick}
                      className="inline-flex items-center justify-center rounded-full bg-white hover:bg-stone-50 border border-[#E5E2DC] text-[#1A191D] px-7 py-3 text-sm font-medium shadow-2xs transition-all active:scale-98 cursor-pointer"
                    >
                      {secondaryAction.label}
                    </button>
                  )
                )}

                {actions}
              </div>
            )}
          </div>

          {/* Right Hero: LPU Campus Photo & Overlapping Floating Verified Card */}
          {showCampusHero && (
            <div className="relative shrink-0 w-full lg:w-[480px] xl:w-[540px] mt-4 lg:mt-0">
              <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-xl border border-white/80 bg-white">
                <Image
                  src="/lpu-campus.jpg"
                  alt="Lovely Professional University Campus"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 540px"
                />
              </div>

              {/* Overlapping Floating Verified Card */}
              <div className="absolute -bottom-4 -left-3 sm:-bottom-5 sm:-left-5 bg-white rounded-2xl p-3 sm:p-4 shadow-xl border border-stone-100 flex items-center gap-3.5 z-10">
                <div className="size-9 rounded-xl bg-[#EAF5EF] text-[#155A38] flex items-center justify-center shrink-0">
                  <Check className="size-5 stroke-[2.5]" />
                </div>
                <div className="text-left leading-tight pr-1">
                  <span className="block font-bold text-xs sm:text-[13px] text-[#1A191D]">
                    {defaultFloatingTitle}
                  </span>
                  <span className="block text-[11px] text-[#736E7D] mt-0.5 font-medium">
                    {defaultFloatingSubtitle}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Metrics Strip if provided */}
        {metrics.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#EBE4D8]/80">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5E2DC] text-xs font-mono text-[#55515D] shadow-2xs"
              >
                <span className="text-[#736E7D]">{m.label}:</span>
                <strong className="text-[#1A191D] font-semibold font-sans">{m.value}</strong>
              </div>
            ))}
          </div>
        )}

        {children}
      </div>
    </header>
  );
}
