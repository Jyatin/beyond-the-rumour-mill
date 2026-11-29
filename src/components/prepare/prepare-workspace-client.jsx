"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Code2,
  Cpu,
  Layers,
  Users2,
  CheckCircle2,
  Circle,
  BookOpen,
  Calendar,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  UserCheck,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Briefcase,
  Building2,
  Filter,
} from "lucide-react";
import { CompanyLogo } from "@/components/ui/company-logo";
import { Button } from "@/components/ui/button";
import { PreparationChecklist } from "@/components/profile/preparation-checklist";
import { GeneratePrepPlanButton } from "@/components/companies/generate-prep-plan-button";

const CURRICULUM_PILLARS = [
  {
    id: "dsa",
    number: "01",
    title: "Data Structures & Algorithms",
    icon: Code2,
    badge: "Problem Solving",
    summary: "Algorithmic patterns tested during Online Assessments (OA) and technical rounds at top product firms.",
    coreTopics: [
      { name: "Arrays, Two Pointers & Sliding Window", frequency: "Very High" },
      { name: "Trees, Binary Search Trees & Heaps", frequency: "Very High" },
      { name: "Dynamic Programming (1D, 2D, Knapsack)", frequency: "High" },
      { name: "Graph Traversals (BFS, DFS, Dijkstra, Topo Sort)", frequency: "High" },
      { name: "Backtracking, Recursion & Bit Manipulation", frequency: "Medium" },
    ],
    standardReferences: [
      "Blind 75 & NeetCode 150 Core Patterns",
      "Striver's SDE Sheet & CP-Algorithms",
      "Time & Space Complexity Standard Cheatsheet",
    ],
  },
  {
    id: "cs_fundamentals",
    number: "02",
    title: "Core Computer Science",
    icon: Cpu,
    badge: "CS Foundations",
    summary: "Operating systems, relational database theory, and networking fundamentals asked in campus technical rounds.",
    coreTopics: [
      { name: "DBMS: Normalization (1NF to BCNF), Indexing (B-Trees), ACID Transactions", frequency: "Very High" },
      { name: "OS: Process vs Thread, Scheduling Algorithms, Virtual Memory, Deadlocks", frequency: "Very High" },
      { name: "CN: TCP/IP 3-Way Handshake, HTTP/2 vs HTTP/3, DNS & Sockets", frequency: "High" },
      { name: "OOP: Inheritance, Polymorphism, Abstraction, Encapsulation, SOLID Principles", frequency: "Very High" },
    ],
    standardReferences: [
      "Operating System Concepts (Silberschatz) Core Summaries",
      "Database System Concepts (Korth) Notes",
      "Computer Networks: Top-Down Approach Notes",
    ],
  },
  {
    id: "system_design",
    number: "03",
    title: "System Design & Architecture",
    icon: Layers,
    badge: "LLD & HLD",
    summary: "Low-level machine coding (design patterns) and high-level distributed systems architecture concepts.",
    coreTopics: [
      { name: "Low-Level Design: Factory, Strategy, Observer, Singleton Design Patterns", frequency: "High" },
      { name: "Database Schema Design: Relational vs Document NoSQL Tradeoffs", frequency: "High" },
      { name: "Scalability: Horizontal Scaling, Reverse Proxies, Load Balancers", frequency: "Medium" },
      { name: "Caching & Queues: Redis Invalidation, Kafka & RabbitMQ Pub/Sub", frequency: "Medium" },
    ],
    standardReferences: [
      "System Design Primer Core Guide",
      "Head First Design Patterns (LLD)",
      "Designing Data-Intensive Applications (Kleppmann)",
    ],
  },
  {
    id: "programming",
    number: "04",
    title: "Programming Fundamentals",
    icon: Code2,
    badge: "Tech Stack",
    summary: "Language idioms, standard libraries, memory models, and practical web/software engineering.",
    coreTopics: [
      { name: "Core Language Deep Dive (Java JVM / C++ STL / Python Internals / JS V8)", frequency: "Very High" },
      { name: "Memory Management & Garbage Collection Lifecycles", frequency: "High" },
      { name: "Multithreading, Concurrency, Mutex Locks & Race Conditions", frequency: "High" },
      { name: "RESTful API Design, Error Handling & Authentication Protocols", frequency: "Medium" },
    ],
    standardReferences: [
      "Language Standard Library Documentation & Cheatsheets",
      "Clean Code & Refactoring Guidelines",
      "Effective Java / C++ Core Guidelines",
    ],
  },
  {
    id: "behavioral",
    number: "05",
    title: "HR & Behavioral Interviews",
    icon: Users2,
    badge: "Culture & Leadership",
    summary: "STAR framework responses, leadership principles, conflict management, and project defense.",
    coreTopics: [
      { name: "STAR Method Formulation (Situation, Task, Action, Result)", frequency: "Very High" },
      { name: "Project Walkthrough & Engineering Decision Defense", frequency: "Very High" },
      { name: "Handling Failure & Navigating Team Disagreements", frequency: "High" },
      { name: "Company Leadership Principles (Amazon LP, Google Googliness)", frequency: "High" },
      { name: "Strategic Questions to Ask Interviewers at End of Loops", frequency: "High" },
    ],
    standardReferences: [
      "STAR Scenario Drafting Framework",
      "Company Cultural Principles Compendium",
      "Offer & Compensation Negotiation Guide",
    ],
  },
];

export function PrepareWorkspaceClient({
  selectedCompany,
  selectedCompanyId,
  targetCompanies = [],
  activeItems = [],
  readiness,
  drivePrepProfile,
  selectedCompanyDrives = [],
  user,
}) {
  const [activeTab, setActiveTab] = React.useState("curriculum"); // "curriculum" | "checklist" | "intelligence"
  const [selectedPillarId, setSelectedPillarId] = React.useState("dsa");

  const totalTasks = activeItems.length;
  const completedTasks = activeItems.filter((i) => i.completedAt !== null).length;
  const progressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const activePillar =
    CURRICULUM_PILLARS.find((p) => p.id === selectedPillarId) || CURRICULUM_PILLARS[0];

  const getPillarStats = (pillarId) => {
    const matching = activeItems.filter((i) => {
      const cat = (i.category || i.title || "").toLowerCase();
      if (pillarId === "dsa") return cat.includes("dsa") || cat.includes("algorithm") || cat.includes("leetcode");
      if (pillarId === "cs_fundamentals") return cat.includes("fundamental") || cat.includes("os") || cat.includes("dbms") || cat.includes("sql");
      if (pillarId === "system_design") return cat.includes("design") || cat.includes("system") || cat.includes("architecture");
      if (pillarId === "programming") return cat.includes("tech") || cat.includes("programming") || cat.includes("javascript");
      if (pillarId === "behavioral") return cat.includes("behavioral") || cat.includes("hr") || cat.includes("star") || cat.includes("mock");
      return false;
    });
    return {
      total: matching.length,
      completed: matching.filter((i) => i.completedAt !== null).length,
      items: matching,
    };
  };

  const pillarStats = getPillarStats(activePillar.id);

  return (
    <div className="space-y-6">
      {/* 1. Target Scope Switcher Bar */}
      <div className="bg-white border border-[#E5E2DC] rounded-lg p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-md bg-[#FAF7F3] border border-[#E5E2DC] flex items-center justify-center text-[#155A38] shrink-0">
            <Building2 className="size-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold">
                Target Preparation Scope
              </span>
              {selectedCompany && (
                <span className="text-[10px] font-mono font-semibold px-2 py-0.2 rounded bg-[#EAF5EF] text-[#155A38] border border-[#155A38]/20">
                  Target Active
                </span>
              )}
            </div>
            <h2 className="font-serif text-lg font-bold text-[#1A191D]">
              {selectedCompany ? selectedCompany.name : "All Target Companies (General Preparation)"}
            </h2>
          </div>
        </div>

        {/* Target Company Switcher Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <Link
            href="/prepare"
            className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all whitespace-nowrap cursor-pointer ${
              !selectedCompanyId
                ? "bg-[#155A38] text-white font-semibold"
                : "bg-[#FAF7F3] text-[#55515D] border border-[#E5E2DC] hover:text-[#1A191D]"
            }`}
          >
            All Companies ({activeItems.length})
          </Link>
          {targetCompanies.map((c) => (
            <Link
              key={c.id}
              href={`/prepare?company=${c.id}`}
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedCompanyId === c.id
                  ? "bg-[#155A38] text-white font-semibold"
                  : "bg-[#FAF7F3] text-[#55515D] border border-[#E5E2DC] hover:text-[#1A191D]"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      {/* 2. Main Cockpit Layout: 8 cols Workspace + 4 cols Intelligence Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Primary Workspace */}
        <div className="lg:col-span-8 space-y-4">
          {/* Workspace Tabs Header */}
          <div className="bg-white border border-[#E5E2DC] rounded-lg p-1.5 flex items-center justify-between gap-1 shadow-2xs">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setActiveTab("curriculum")}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "curriculum"
                    ? "bg-[#FAF7F3] text-[#155A38] border border-[#E5E2DC] shadow-2xs"
                    : "text-[#55515D] hover:text-[#1A191D] hover:bg-[#FAF7F3]/60"
                }`}
              >
                Curriculum Roadmap (5 Pillars)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("checklist")}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === "checklist"
                    ? "bg-[#FAF7F3] text-[#155A38] border border-[#E5E2DC] shadow-2xs"
                    : "text-[#55515D] hover:text-[#1A191D] hover:bg-[#FAF7F3]/60"
                }`}
              >
                Personal Checklist ({completedTasks}/{totalTasks})
              </button>
              {selectedCompany && (
                <button
                  type="button"
                  onClick={() => setActiveTab("intelligence")}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === "intelligence"
                      ? "bg-[#FAF7F3] text-[#155A38] border border-[#E5E2DC] shadow-2xs"
                      : "text-[#55515D] hover:text-[#1A191D] hover:bg-[#FAF7F3]/60"
                  }`}
                >
                  {selectedCompany.name} Skills &amp; Cutoffs
                </button>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-2 pr-2 text-xs font-mono text-[#736E7D]">
              <span>Completion:</span>
              <strong className="text-[#1A191D] font-sans">{progressPct}%</strong>
            </div>
          </div>

          {/* TAB 1: CURRICULUM ROADMAP (5 PILLARS) */}
          {activeTab === "curriculum" && (
            <div className="bg-white border border-[#E5E2DC] rounded-lg overflow-hidden shadow-2xs">
              {/* Pillar Selector Sub-Navigation */}
              <div className="border-b border-[#E5E2DC] bg-[#FAF7F3] p-2 flex flex-wrap gap-1.5">
                {CURRICULUM_PILLARS.map((pillar) => {
                  const isActive = selectedPillarId === pillar.id;
                  const stats = getPillarStats(pillar.id);

                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedPillarId(pillar.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-white text-[#155A38] font-bold border border-[#E5E2DC] shadow-2xs"
                          : "text-[#55515D] hover:text-[#1A191D] hover:bg-white/60"
                      }`}
                    >
                      <span className="font-mono text-[10px] text-[#736E7D]">{pillar.number}</span>
                      <span>{pillar.title.split(" ")[0]}</span>
                      {stats.total > 0 && (
                        <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${isActive ? "bg-[#EAF5EF] text-[#155A38]" : "bg-black/5 text-[#736E7D]"}`}>
                          {stats.completed}/{stats.total}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Selected Pillar Detailed Content */}
              <div className="p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#F0EFEA] pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#FAF7F3] border border-[#E5E2DC] text-[#155A38] font-bold">
                        {activePillar.badge}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A191D]">
                        {activePillar.number}. {activePillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#55515D] leading-relaxed max-w-2xl">
                      {activePillar.summary}
                    </p>
                  </div>

                  <span className="text-xs font-mono text-[#736E7D] shrink-0 self-start sm:self-auto bg-[#FAF7F3] px-2.5 py-1 rounded border border-[#E5E2DC]">
                    {pillarStats.total > 0 ? `${pillarStats.completed} of ${pillarStats.total} milestones checked` : "Standard Academic Syllabus"}
                  </span>
                </div>

                {/* Two-Column Pillar Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {/* Left: Core Technical Topics */}
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                      High-Yield Interview Topics
                    </span>
                    <div className="space-y-2">
                      {activePillar.coreTopics.map((topic, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-md border border-[#E5E2DC] bg-[#FAF7F3]/70 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="font-mono text-[11px] text-[#155A38] font-bold mt-0.5">
                              0{idx + 1}
                            </span>
                            <span className="font-medium text-[#1A191D] leading-snug">
                              {topic.name}
                            </span>
                          </div>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded shrink-0 font-semibold border ${
                            topic.frequency === "Very High"
                              ? "bg-rose-50 text-rose-800 border-rose-200"
                              : topic.frequency === "High"
                                ? "bg-amber-50 text-amber-800 border-amber-200"
                                : "bg-blue-50 text-blue-800 border-blue-200"
                          }`}>
                            {topic.frequency}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: References & Connected Tasks */}
                  <div className="md:col-span-5 space-y-4">
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                        Canonical References
                      </span>
                      <div className="space-y-2">
                        {activePillar.standardReferences.map((ref, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 rounded-md border border-[#E5E2DC] bg-white text-xs flex items-center gap-2 text-[#1A191D]"
                          >
                            <BookOpen className="size-3.5 text-[#155A38] shrink-0" />
                            <span className="font-medium truncate">{ref}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Linked Tasks */}
                    {pillarStats.items.length > 0 && (
                      <div className="space-y-2 pt-3 border-t border-[#F0EFEA]">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                          Your Active Linked Milestones ({pillarStats.items.length})
                        </span>
                        <div className="space-y-1.5">
                          {pillarStats.items.map((item) => (
                            <div
                              key={item.id}
                              className="p-2 rounded border border-[#E5E2DC] bg-[#FAF7F3] flex items-center gap-2 text-xs"
                            >
                              {item.completedAt ? (
                                <CheckCircle2 className="size-3.5 text-[#155A38] shrink-0" />
                              ) : (
                                <Circle className="size-3.5 text-[#736E7D] shrink-0" />
                              )}
                              <span className={`truncate text-xs ${item.completedAt ? "line-through text-[#736E7D]" : "text-[#1A191D] font-medium"}`}>
                                {item.title}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INTERACTIVE CHECKLIST */}
          {activeTab === "checklist" && (
            <div className="bg-white border border-[#E5E2DC] rounded-lg p-6 shadow-2xs space-y-4">
              <div className="border-b border-[#F0EFEA] pb-3">
                <h3 className="font-serif text-xl font-bold text-[#1A191D]">
                  Personal Placement Checklist
                </h3>
                <p className="text-xs text-[#55515D] mt-0.5">
                  Check off items as you rehearse. Each completed milestone increases your company readiness score.
                </p>
              </div>

              <PreparationChecklist
                initialItems={activeItems}
                companyId={selectedCompanyId || undefined}
                companyName={selectedCompany?.name}
              />
            </div>
          )}

          {/* TAB 3: TARGET COMPANY INTELLIGENCE & SKILLS */}
          {activeTab === "intelligence" && selectedCompany && (
            <div className="bg-white border border-[#E5E2DC] rounded-lg p-6 shadow-2xs space-y-6">
              <div className="border-b border-[#F0EFEA] pb-3">
                <h3 className="font-serif text-xl font-bold text-[#1A191D]">
                  {selectedCompany.name} Placement Intelligence
                </h3>
                <p className="text-xs text-[#55515D] mt-0.5">
                  Extracted from official Training &amp; Placement Office drives and candidate interview consensus.
                </p>
              </div>

              {/* Skills Required */}
              {drivePrepProfile?.requiredSkills?.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                    Required Technical Skills in Campus Drives
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {drivePrepProfile.requiredSkills.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 rounded-md bg-[#FAF7F3] border border-[#E5E2DC] text-xs font-mono font-medium text-[#1A191D]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Historical Round Topics */}
              {selectedCompany.topTopics?.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                    Frequently Tested Topics in Interview Loops
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedCompany.topTopics.map((t, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-md border border-[#E5E2DC] bg-[#FAF7F3] flex items-center justify-between text-xs"
                      >
                        <span className="font-semibold text-[#1A191D]">{t.topic}</span>
                        <span className="font-mono text-[10.5px] text-[#736E7D]">
                          {t.count} questions
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Placement Drives Summary */}
              {selectedCompanyDrives.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-[#F0EFEA]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                    Official Drive Registration Schedules
                  </span>
                  <div className="space-y-2">
                    {selectedCompanyDrives.map((d) => (
                      <div
                        key={d.id}
                        className="p-3.5 rounded-md border border-[#E5E2DC] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-[#1A191D]">{d.season || "Placement Drive"}</span>
                            <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                              d.status === "Open"
                                ? "bg-[#EAF5EF] text-[#155A38] border-[#155A38]/20"
                                : "bg-blue-50 text-blue-800 border-blue-200"
                            }`}>
                              ● {d.status}
                            </span>
                          </div>
                          <p className="text-[#736E7D] font-mono text-[11px] mt-0.5">
                            {d.date || "Date TBA"} {d.deadline ? `· Deadline: ${d.deadline}` : ""}
                          </p>
                        </div>

                        <Link
                          href={`/companies/${selectedCompany.id}`}
                          className="text-xs font-semibold text-[#155A38] hover:underline shrink-0"
                        >
                          View Company Profile →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Intelligence Rail (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Readiness Score Card Widget */}
          {readiness && (
            <div className="bg-white border border-[#E5E2DC] rounded-lg p-5 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                    Readiness Score
                  </span>
                  <h4 className="font-serif text-lg font-bold text-[#1A191D]">
                    {selectedCompany ? `${selectedCompany.name} Index` : "Campus Index"}
                  </h4>
                </div>
                <div className="text-right">
                  <div className="font-serif text-3xl font-bold text-[#1A191D]">
                    {readiness.score}
                    <span className="text-xs font-mono text-[#736E7D]">/100</span>
                  </div>
                </div>
              </div>

              {/* Progress Breakdown Bars */}
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between font-mono text-[11px] text-[#736E7D] mb-1">
                    <span>Skills Match (35%)</span>
                    <strong className="text-[#1A191D]">{readiness.breakdown.skillCoveragePct}%</strong>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#FAF7F3] border border-[#E5E2DC] overflow-hidden">
                    <div
                      className="h-full bg-[#155A38] rounded-full"
                      style={{ width: `${readiness.breakdown.skillCoveragePct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-[11px] text-[#736E7D] mb-1">
                    <span>Round Topics (30%)</span>
                    <strong className="text-[#1A191D]">{readiness.breakdown.topicCoveragePct}%</strong>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#FAF7F3] border border-[#E5E2DC] overflow-hidden">
                    <div
                      className="h-full bg-teal-600 rounded-full"
                      style={{ width: `${readiness.breakdown.topicCoveragePct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-[11px] text-[#736E7D] mb-1">
                    <span>Mock Interview (20%)</span>
                    <strong className="text-[#1A191D]">{readiness.breakdown.mockRehearsalPct}%</strong>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#FAF7F3] border border-[#E5E2DC] overflow-hidden">
                    <div
                      className="h-full bg-amber-600 rounded-full"
                      style={{ width: `${readiness.breakdown.mockRehearsalPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Critical Gaps if any */}
              {readiness.criticalGaps?.length > 0 && (
                <div className="pt-2 border-t border-[#F0EFEA] space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-rose-700 font-bold block flex items-center gap-1">
                    <AlertTriangle className="size-3" /> Focus Priority
                  </span>
                  <ul className="text-xs text-[#55515D] space-y-1 pl-3 list-disc">
                    {readiness.criticalGaps.slice(0, 2).map((gap, idx) => (
                      <li key={idx}>{gap}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Sync Plan Action */}
          {selectedCompany && (
            <div className="bg-white border border-[#E5E2DC] rounded-lg p-5 space-y-3 shadow-2xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#736E7D] font-bold block">
                Plan Automation
              </span>
              <h4 className="font-serif text-base font-bold text-[#1A191D]">
                Auto-Generate Study Plan
              </h4>
              <p className="text-xs text-[#55515D] leading-relaxed">
                Derive custom preparation items directly from {selectedCompany.name}&apos;s required skills and historical rounds.
              </p>
              <GeneratePrepPlanButton
                companyId={selectedCompany.id}
                companyName={selectedCompany.name}
                driveId={selectedCompanyDrives[0]?.id}
                hasTasks={activeItems.length > 0}
              />
            </div>
          )}

          {/* LPU DCS Placement Policy Guideline Card with Campus Banner */}
          <div className="bg-white border border-[#E5E2DC] rounded-xl overflow-hidden shadow-2xs">
            <div className="relative aspect-[16/9] w-full bg-stone-100">
              <Image
                src="/lpu-campus.jpg"
                alt="Lovely Professional University Campus"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 360px"
              />
            </div>
            <div className="p-5 space-y-2.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#155A38] font-bold block flex items-center gap-1">
                <span>●</span> Division of Career Services (DCS)
              </span>
              <h4 className="font-serif text-base font-bold text-[#1A191D]">
                Campus Eligibility Rules
              </h4>
              <ul className="text-xs text-[#55515D] space-y-1.5 list-disc pl-4 font-sans leading-relaxed">
                <li><strong>Super Dream (20+ LPA)</strong>: Typically requires 7.5+ CGPA and 0 standing arrears at drive announcement.</li>
                <li><strong>Dream Offers (10-20 LPA)</strong>: 7.0+ CGPA cutoff across B.Tech CSE / IT / ECE.</li>
                <li><strong>UMS Registration</strong>: Mandatory drive confirmation before registration deadline on UMS portal.</li>
              </ul>
            </div>
          </div>

          {/* Book Alumni Mock Card */}
          <div className="bg-[#FAF7F3] border border-[#E5E2DC] rounded-lg p-5 space-y-3 shadow-2xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#155A38] font-bold block">
              Peer Rehearsal
            </span>
            <h4 className="font-serif text-base font-bold text-[#1A191D]">
              Book 1-on-1 Alumni Mock
            </h4>
            <p className="text-xs text-[#55515D] leading-relaxed">
              Schedule a technical interview with alumni who cleared campus placement loops at {selectedCompany ? selectedCompany.name : "top firms"}.
            </p>
            <Link href="/alumni" className="block pt-1">
              <Button className="w-full bg-[#155A38] hover:bg-[#11462B] text-white text-xs h-9 rounded-md gap-1.5 shadow-2xs">
                <UserCheck className="size-3.5" />
                <span>Find an Alumni Mentor</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
