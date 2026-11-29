"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Circle, BookOpen, Code2, Layers, Cpu, Users2 } from "lucide-react";

const CURRICULUM_PILLARS = [
  {
    id: "dsa",
    title: "1. Data Structures & Algorithms",
    icon: Code2,
    badge: "Problem Solving",
    summary: "Algorithmic patterns tested during Online Assessments (OA) and Round 1/2 technical interviews.",
    coreTopics: [
      "Arrays, Strings & Two Pointers",
      "Binary Search & Slotted Windows",
      "Trees, BST & Binary Heaps",
      "Graph Traversals (BFS, DFS, Dijkstra)",
      "Dynamic Programming (1D, 2D, Knapsack)",
      "Recursion, Backtracking & Bit Manipulation",
    ],
    resources: [
      { name: "Blind 75 & NeetCode 150 Core Patterns", type: "Problem Set" },
      { name: "Time & Space Complexity Standard Cheatsheet", type: "Reference" },
    ],
  },
  {
    id: "cs_fundamentals",
    title: "2. Core Computer Science",
    icon: Cpu,
    badge: "CS Foundations",
    summary: "Operating systems, relational database theory, and networking fundamentals asked in technical rounds.",
    coreTopics: [
      "DBMS: Normalization (1NF to BCNF), Indexing (B-Trees), ACID Transactions",
      "OS: Process vs Thread, Scheduling Algorithms, Virtual Memory, Deadlocks",
      "CN: TCP vs UDP 3-Way Handshake, HTTP/1.1 vs HTTP/2/3, DNS Resolution",
      "OOP: Inheritance, Polymorphism, Abstraction, Encapsulation, SOLID",
    ],
    resources: [
      { name: "Gate / Standard Campus CS Fundamentals Notes", type: "Study Guide" },
      { name: "SQL Query Practice & Join Optimization", type: "Hands-on" },
    ],
  },
  {
    id: "system_design",
    title: "3. System Design & Architecture",
    icon: Layers,
    badge: "LLD & HLD",
    summary: "Object-oriented machine coding (LLD) and distributed systems architecture concepts (HLD).",
    coreTopics: [
      "Low-Level Design: Factory, Strategy, Observer, Singleton Design Patterns",
      "Schema Design: Relational vs Document NoSQL Tradeoffs",
      "Scalability: Horizontal Scaling, Reverse Proxies, Load Balancers",
      "Caching: Cache-Aside, Write-Through, Redis/Memcached Invalidation",
      "Asynchronous Processing: Message Queues (Kafka / RabbitMQ)",
    ],
    resources: [
      { name: "System Design Primer Core Concepts", type: "Reference" },
      { name: "Machine Coding Live Pair Walkthroughs", type: "Case Study" },
    ],
  },
  {
    id: "programming",
    title: "4. Programming Fundamentals",
    icon: Code2,
    badge: "Tech Stack",
    summary: "Language idioms, standard libraries, memory models, and practical web/software engineering.",
    coreTopics: [
      "Core Language Deep Dive (Java JVM / C++ STL / Python Internals / JS V8)",
      "Memory Management & Garbage Collection Lifecycles",
      "Multithreading, Concurrency & Mutex Locks",
      "RESTful API Design, Error Handling & Authentication Protocols",
      "Git Branching, CI/CD Pipeline & Unit Testing Principles",
    ],
    resources: [
      { name: "Language Standard Library Quick Reference", type: "Cheatsheet" },
      { name: "Clean Code & Refactoring Guidelines", type: "Best Practice" },
    ],
  },
  {
    id: "behavioral",
    title: "5. HR & Behavioral Interviews",
    icon: Users2,
    badge: "Culture & Values",
    summary: "STAR framework responses, leadership principles, conflict management, and project defense.",
    coreTopics: [
      "STAR Method Formulation (Situation, Task, Action, Result)",
      "Project Walkthrough & Engineering Decision Defense",
      "Handling Failure & Navigating Team Disagreements",
      "Company-Specific Leadership Principles (Amazon LP, Google Googliness)",
      "Smart Questions to Ask Interviewers at the End of Rounds",
    ],
    resources: [
      { name: "STAR Method Scenario Drafting Template", type: "Template" },
      { name: "Offer & Compensation Negotiation Guide", type: "Guide" },
    ],
  },
];

export function CurriculumSections({ checklistItems = [] }) {
  const [selectedSection, setSelectedSection] = React.useState("dsa");

  const getSectionTaskStats = (sectionId) => {
    const matchingItems = checklistItems.filter((i) => {
      const cat = (i.category || i.title || "").toLowerCase();
      if (sectionId === "dsa") return cat.includes("dsa") || cat.includes("algorithm") || cat.includes("leetcode");
      if (sectionId === "cs_fundamentals") return cat.includes("fundamental") || cat.includes("os") || cat.includes("dbms") || cat.includes("sql");
      if (sectionId === "system_design") return cat.includes("design") || cat.includes("system") || cat.includes("architecture");
      if (sectionId === "programming") return cat.includes("tech") || cat.includes("programming") || cat.includes("javascript");
      if (sectionId === "behavioral") return cat.includes("behavioral") || cat.includes("hr") || cat.includes("star") || cat.includes("mock");
      return false;
    });

    const total = matchingItems.length;
    const completed = matchingItems.filter((i) => i.completedAt !== null).length;
    return { matchingItems, total, completed };
  };

  const activePillar = CURRICULUM_PILLARS.find((p) => p.id === selectedSection) || CURRICULUM_PILLARS[0];
  const { matchingItems, total, completed } = getSectionTaskStats(activePillar.id);

  return (
    <div className="rounded-xl border border-gray-200/90 bg-white overflow-hidden shadow-xs">
      {/* Pillar Navigation Tabs */}
      <div className="border-b border-gray-200 bg-gray-50/70 p-2 flex flex-wrap gap-1">
        {CURRICULUM_PILLARS.map((pillar) => {
          const isActive = selectedSection === pillar.id;
          const { total: pTotal, completed: pCompleted } = getSectionTaskStats(pillar.id);

          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setSelectedSection(pillar.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-white text-[#1B635C] font-semibold border border-gray-200 shadow-xs"
                  : "text-gray-600 hover:text-gray-900 hover:bg-white/60"
              }`}
            >
              <span>{pillar.title.split(". ")[1]}</span>
              {pTotal > 0 && (
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${isActive ? "bg-teal-50 text-[#1B635C]" : "bg-gray-200 text-gray-700"}`}>
                  {pCompleted}/{pTotal}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Pillar Content */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-gray-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-mono uppercase px-2 py-0.5 rounded bg-teal-50 border border-teal-200/80 text-[#1B635C] font-semibold">
                {activePillar.badge}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">
                {activePillar.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl font-sans">
              {activePillar.summary}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-gray-500 font-mono">
              {total > 0 ? `${completed} of ${total} tasks completed` : "Standard Core Syllabus"}
            </span>
          </div>
        </div>

        {/* Two-Column Grid: Topics and Resources */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Core Technical Topics */}
          <div className="md:col-span-7 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold block">
              Core Technical Topics
            </span>
            <div className="space-y-2">
              {activePillar.coreTopics.map((topic, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg border border-gray-200/80 bg-gray-50/50 text-xs text-gray-900 flex items-start gap-2.5 font-medium"
                >
                  <span className="font-mono text-[10.5px] text-[#1B635C] font-bold mt-0.5">
                    {idx + 1}.
                  </span>
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Resources & Connected Tasks */}
          <div className="md:col-span-5 space-y-5">
            {/* Standard Learning References */}
            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold block">
                Standard References
              </span>
              <div className="space-y-2">
                {activePillar.resources.map((res, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-gray-200/80 bg-white flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="size-3.5 text-[#1B635C]" />
                      <span className="font-medium text-gray-900">{res.name}</span>
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                      {res.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* User's Related Checklist Items if any */}
            {matchingItems.length > 0 && (
              <div className="space-y-3 pt-3 border-t border-gray-100">
                <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold block">
                  Your Linked Checklist Items ({matchingItems.length})
                </span>
                <div className="space-y-2">
                  {matchingItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-lg border border-gray-200/70 bg-gray-50/60 flex items-center gap-2.5 text-xs"
                    >
                      {item.completedAt ? (
                        <CheckCircle2 className="size-4 text-emerald-700 shrink-0" />
                      ) : (
                        <Circle className="size-4 text-gray-400 shrink-0" />
                      )}
                      <span className={`truncate ${item.completedAt ? "line-through text-gray-400" : "text-gray-900 font-medium"}`}>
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
  );
}
