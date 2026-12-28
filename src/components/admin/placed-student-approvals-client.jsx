"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Search,
  ShieldCheck,
  UserCheck,
  XCircle,
} from "lucide-react";
import { reviewPlacedStudentAction } from "@/server/actions/moderation";
import { Button } from "@/components/ui/button";

export function PlacedStudentApprovalsClient({ initialPlacedStudents = [] }) {
  const router = useRouter();
  const [filter, setFilter] = useState("pending");
  const [query, setQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialPlacedStudents.filter((s) => {
      const isApproved = s.verifiedStatus === "official";
      if (filter === "pending" && isApproved) return false;
      if (filter === "approved" && !isApproved) return false;
      if (!q) return true;
      return (
        (s.name || "").toLowerCase().includes(q) ||
        (s.email || "").toLowerCase().includes(q) ||
        (s.company || "").toLowerCase().includes(q)
      );
    });
  }, [initialPlacedStudents, filter, query]);

  const pendingCount = initialPlacedStudents.filter(
    (s) => s.verifiedStatus !== "official"
  ).length;
  const approvedCount = initialPlacedStudents.filter(
    (s) => s.verifiedStatus === "official"
  ).length;

  const handleDecision = async (userId, decision) => {
    if (isProcessing) return;
    setError("");
    setSuccess("");
    setIsProcessing(true);
    setActiveId(userId);
    try {
      await reviewPlacedStudentAction({ userId, decision });
      setSuccess(
        decision === "approve"
          ? "Placed student approved and marked as verified."
          : "Placed student status marked as unverified."
      );
      router.refresh();
    } catch (e) {
      setError(e?.message || "Failed to update placed student status.");
    } finally {
      setIsProcessing(false);
      setActiveId(null);
    }
  };

  return (
    <div className="space-y-5">
      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 text-sm flex items-center gap-2"
        >
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="p-3.5 rounded-lg border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 text-sm flex items-center gap-2"
        >
          <CheckCircle2 className="size-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Filter Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter("pending")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              filter === "pending"
                ? "bg-[#1B635C] text-white"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Pending Approval ({pendingCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("approved")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              filter === "approved"
                ? "bg-[#1B635C] text-white"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Approved ({approvedCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              filter === "all"
                ? "bg-[#1B635C] text-white"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            All Registered ({initialPlacedStudents.length})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, or company..."
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#1B635C]/30"
          />
        </div>
      </div>

      {/* Placed Students List */}
      {filtered.length === 0 ? (
        <div className="p-8 rounded-2xl border border-dashed border-border bg-card/50 text-center text-sm text-muted-foreground">
          No registered placed students match the current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((student) => {
            const isApproved = student.verifiedStatus === "official";
            const busy = isProcessing && activeId === student.userId;

            return (
              <div
                key={student.userId}
                className="p-4 sm:p-5 rounded-2xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-base text-foreground truncate">
                      {student.name}
                    </span>
                    {isApproved ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-800">
                        <ShieldCheck className="size-3" />
                        APPROVED PLACED ALUMNI
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-800">
                        PENDING APPROVAL
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-muted-foreground">
                    {student.email}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Company: <strong className="text-foreground">{student.company}</strong> · Role:{" "}
                    <strong className="text-foreground">{student.jobRole}</strong>
                    {student.gradYear ? ` · Batch ${student.gradYear}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!isApproved ? (
                    <Button
                      size="sm"
                      disabled={isProcessing}
                      onClick={() => handleDecision(student.userId, "approve")}
                      className="bg-[#1B635C] hover:bg-[#154D48] text-white rounded-full text-xs gap-1.5"
                    >
                      <UserCheck className="size-3.5" />
                      {busy ? "Approving..." : "Approve Placed Student"}
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={isProcessing}
                      onClick={() => handleDecision(student.userId, "reject")}
                      className="rounded-full text-xs gap-1.5 text-rose-700 border-rose-200 hover:bg-rose-50 dark:text-rose-400 dark:border-rose-800"
                    >
                      <XCircle className="size-3.5" />
                      {busy ? "Updating..." : "Revoke Approval"}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
