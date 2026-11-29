"use client";

import * as React from "react";
import { AlertTriangle, CheckCircle } from "lucide-react";

export function ReadinessScoreCard({ readiness, companyName }) {
  if (!readiness) return null;

  const { score, badge, color, summary, breakdown, criticalGaps, strengths } = readiness;

  return (
    <div className="p-5 sm:p-6 rounded-xl border border-gray-200/90 bg-white space-y-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-gray-500 font-bold">
              Placement Readiness Index
            </span>
            <span className={`text-[10.5px] font-mono px-2 py-0.5 rounded font-semibold border ${color}`}>
              {badge}
            </span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mt-1">
            {companyName ? `${companyName} Preparation Readiness` : "Campus Placement Readiness"}
          </h3>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="font-serif text-4xl sm:text-5xl font-bold text-gray-900">
            {score}
          </span>
          <span className="text-xs font-mono text-gray-400">/ 100</span>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
        {summary}
      </p>

      {/* Progress Bars Breakdown */}
      <div className="space-y-3 pt-1">
        <div>
          <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
            <span>Core Technical Skills Match (Weight: 35%)</span>
            <span className="font-bold text-gray-900">{breakdown.skillCoveragePct}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full bg-[#1B635C] rounded-full transition-all duration-500"
              style={{ width: `${breakdown.skillCoveragePct}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
            <span>Historical Round Topics (Weight: 30%)</span>
            <span className="font-bold text-gray-900">{breakdown.topicCoveragePct}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full bg-teal-600 rounded-full transition-all duration-500"
              style={{ width: `${breakdown.topicCoveragePct}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
            <span>Mock Interview Rehearsal (Weight: 20%)</span>
            <span className="font-bold text-gray-900">{breakdown.mockRehearsalPct}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full bg-amber-600 rounded-full transition-all duration-500"
              style={{ width: `${breakdown.mockRehearsalPct}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
            <span>Behavioral &amp; Company Research (Weight: 15%)</span>
            <span className="font-bold text-gray-900">{breakdown.behavioralPct}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-500"
              style={{ width: `${breakdown.behavioralPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Gaps & Strengths */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-gray-100">
        {criticalGaps.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase font-bold text-rose-700 flex items-center gap-1">
              <AlertTriangle className="size-3.5" />
              Focus Areas (Action Items)
            </span>
            <ul className="text-xs text-gray-600 space-y-1 list-disc pl-4">
              {criticalGaps.map((gap, idx) => (
                <li key={idx}>{gap}</li>
              ))}
            </ul>
          </div>
        )}

        {strengths.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase font-bold text-emerald-800 flex items-center gap-1">
              <CheckCircle className="size-3.5" />
              Verified Strengths
            </span>
            <ul className="text-xs text-gray-600 space-y-1 list-disc pl-4">
              {strengths.map((str, idx) => (
                <li key={idx}>{str}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
