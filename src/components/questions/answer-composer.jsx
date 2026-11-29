"use client";

import * as React from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, Plus, Trash2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitAnswerAction } from "@/server/actions/questions";

const AVAILABLE_ROUND_KINDS = [
  { value: "oa", label: "Online Assessment (OA)" },
  { value: "technical", label: "Technical Interview" },
  { value: "machine_coding", label: "Machine Coding / Live Pair" },
  { value: "system_design", label: "System Design" },
  { value: "project", label: "Project & Resume Deep Dive" },
  { value: "managerial", label: "Managerial Round" },
  { value: "hr", label: "HR / Cultural Values" },
];

export function AnswerComposer({ questionId, questionTitle, companyName }) {
  const [basis, setBasis] = React.useState("own_interview");
  const [hiringCycle, setHiringCycle] = React.useState("2026/27");
  const [displayMode, setDisplayMode] = React.useState("named");
  const [roundSequence, setRoundSequence] = React.useState(["oa", "technical", "technical", "hr"]);
  const [oaMode, setOaMode] = React.useState("online");
  const [oaDifficulty, setOaDifficulty] = React.useState("Medium");
  const [dsaDifficulty, setDsaDifficulty] = React.useState("Medium-Hard");
  const [body, setBody] = React.useState("");

  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");

  const handleAddRound = () => {
    setRoundSequence((prev) => [...prev, "technical"]);
  };

  const handleRemoveRound = (index) => {
    setRoundSequence((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRoundChange = (index, value) => {
    setRoundSequence((prev) => {
      const copy = [...prev];
      copy[index] = value;
      return copy;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (roundSequence.length === 0) {
      setError("Please add at least one round in the process sequence.");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      await submitAnswerAction({
        questionId,
        hiringCycle,
        basis,
        displayMode,
        roundSequence,
        oaMode,
        oaDifficulty,
        dsaDifficulty,
        body: body.trim() || undefined,
      });

      setSuccess("Your structured answer was published successfully!");
      setTimeout(() => {
        window.location.reload();
      }, 1200);
    } catch (err) {
      setError(err?.message || "Failed to submit answer.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border border-[#E5E2DC] bg-white p-5 sm:p-7 rounded-lg shadow-2xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0EFEA] pb-3.5">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-[#155A38]" />
            <span className="text-[10px] uppercase tracking-wider text-[#155A38] font-bold font-mono">
              ALUMNI ANSWER COMPOSER
            </span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A191D] mt-0.5">
            Answer: {questionTitle}
          </h3>
          <p className="text-xs text-[#736E7D]">
            Answers capture structured claims for deterministic consensus without social noise.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10.5px] font-mono font-bold bg-[#FAF7F3] text-[#155A38] border border-[#E5E2DC]">
          <ShieldCheck className="size-3" /> Blind Answering Active
        </span>
      </div>

      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-xs flex items-center gap-2">
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-md text-xs flex items-center gap-2">
          <CheckCircle2 className="size-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Basis & Hiring Cycle */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#1A191D] mb-1 font-mono">
              Your Knowledge Basis
            </label>
            <select
              value={basis}
              onChange={(e) => setBasis(e.target.value)}
              className="w-full rounded-md border border-[#E5E2DC] bg-[#FAF7F3] p-2 text-xs text-[#1A191D] focus:outline-none focus:border-[#155A38]"
            >
              <option value="own_interview">I interviewed here (Eligible for consensus)</option>
              <option value="secondhand">I know someone who interviewed</option>
              <option value="general_advice">General hiring advice</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A191D] mb-1 font-mono">
              Interview Hiring Cycle
            </label>
            <select
              value={hiringCycle}
              onChange={(e) => setHiringCycle(e.target.value)}
              className="w-full rounded-md border border-[#E5E2DC] bg-[#FAF7F3] p-2 text-xs text-[#1A191D] focus:outline-none focus:border-[#155A38]"
            >
              <option value="2026/27">2026 / 2027 Campus Season</option>
              <option value="2025/26">2025 / 2026 Campus Season</option>
              <option value="2024/25">2024 / 2025 Prior Season</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A191D] mb-1 font-mono">
              Display Mode
            </label>
            <select
              value={displayMode}
              onChange={(e) => setDisplayMode(e.target.value)}
              className="w-full rounded-md border border-[#E5E2DC] bg-[#FAF7F3] p-2 text-xs text-[#1A191D] focus:outline-none focus:border-[#155A38]"
            >
              <option value="named">Display My Name</option>
              <option value="anonymous_verified">Anonymous Verified Candidate</option>
            </select>
          </div>
        </div>

        {/* Structured Process Sequence */}
        <div className="space-y-2.5 p-3.5 bg-[#FAF7F3] border border-[#E5E2DC] rounded-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#1A191D] font-mono">
              Structured Round Sequence ({roundSequence.length} rounds derived)
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddRound}
              className="text-xs h-7 px-2.5 rounded-md border-[#E5E2DC] bg-white cursor-pointer"
            >
              <Plus className="size-3 mr-1" /> Add Round
            </Button>
          </div>

          <div className="space-y-1.5">
            {roundSequence.map((roundKind, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#155A38] w-6">
                  0{idx + 1}
                </span>
                <select
                  value={roundKind}
                  onChange={(e) => handleRoundChange(idx, e.target.value)}
                  className="flex-1 rounded-md border border-[#E5E2DC] bg-white p-1.5 text-xs text-[#1A191D]"
                >
                  {AVAILABLE_ROUND_KINDS.map((k) => (
                    <option key={k.value} value={k.value}>
                      {k.label}
                    </option>
                  ))}
                </select>
                {roundSequence.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveRound(idx)}
                    className="p-1 text-[#736E7D] hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* OA & DSA Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#1A191D] mb-1 font-mono">
              OA Mode
            </label>
            <select
              value={oaMode}
              onChange={(e) => setOaMode(e.target.value)}
              className="w-full rounded-md border border-[#E5E2DC] bg-[#FAF7F3] p-2 text-xs text-[#1A191D]"
            >
              <option value="online">Online / Proctored</option>
              <option value="offline">On-Campus Lab</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A191D] mb-1 font-mono">
              OA Difficulty
            </label>
            <select
              value={oaDifficulty}
              onChange={(e) => setOaDifficulty(e.target.value)}
              className="w-full rounded-md border border-[#E5E2DC] bg-[#FAF7F3] p-2 text-xs text-[#1A191D]"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Medium-Hard">Medium-Hard</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A191D] mb-1 font-mono">
              DSA Expected Level
            </label>
            <select
              value={dsaDifficulty}
              onChange={(e) => setDsaDifficulty(e.target.value)}
              className="w-full rounded-md border border-[#E5E2DC] bg-[#FAF7F3] p-2 text-xs text-[#1A191D]"
            >
              <option value="Easy">Easy (Arrays, Basic Math)</option>
              <option value="Medium">Medium (Trees, Binary Search, Sliding Window)</option>
              <option value="Medium-Hard">Medium-Hard (Graphs, DP, Trie)</option>
              <option value="Hard">Hard (Segment Trees, State DP)</option>
            </select>
          </div>
        </div>

        {/* Free text commentary */}
        <div>
          <label className="block text-xs font-semibold text-[#1A191D] mb-1 font-mono">
            Observations &amp; Context (Max 2000 chars)
          </label>
          <textarea
            rows={3}
            maxLength={2000}
            placeholder="Share specific round tips, evaluation criteria, and practical guidance..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full rounded-md border border-[#E5E2DC] bg-[#FAF7F3] p-2.5 text-xs text-[#1A191D] placeholder:text-[#888590]"
          />
          <span className="text-[10.5px] font-mono text-[#736E7D] block text-right mt-0.5">
            {body.length} / 2000 characters
          </span>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-1">
          <Button
            type="submit"
            disabled={isLoading}
            className="rounded-md bg-[#155A38] hover:bg-[#11462B] text-white px-5 h-9 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-3.5 animate-spin mr-1.5" /> Publishing...
              </>
            ) : (
              <>
                <Send className="size-3.5 mr-1.5" /> Publish Answer
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
