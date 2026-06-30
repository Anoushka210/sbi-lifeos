"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const agents = [
  {
    name: "Planner Agent",
    icon: "🗺️",
    output: "36-month roadmap created across 4 milestones.",
    color: "border-blue-400",
  },
  {
    name: "Finance Agent",
    icon: "💰",
    output: "Optimized SIP of ₹15,000/month identified for goal timeline.",
    color: "border-emerald-400",
  },
  {
    name: "Risk Agent",
    icon: "⚠️",
    output: "2 vulnerabilities detected: no term insurance, low emergency fund.",
    color: "border-amber-400",
  },
  {
    name: "Opportunity Agent",
    icon: "🎯",
    output: "MSME startup scheme and 2 SBI grants matched to profile.",
    color: "border-purple-400",
  },
  {
    name: "Banking Agent",
    icon: "🏦",
    output: "3 SBI products recommended: SIP, Term Insurance, MSME Loan.",
    color: "border-rose-400",
  },
];

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const goal = searchParams.get("goal") || "your goal";

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <p className="text-slate-500 mb-1">Goal</p>
        <h1 className="text-2xl font-bold text-slate-800 mb-8">&quot;{goal}&quot;</h1>

        <p className="text-slate-600 mb-6">
          LifeOS has activated 5 specialized agents to build your roadmap:
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${agent.color} hover:shadow-md transition`}
            >
              <div className="text-2xl mb-2">{agent.icon}</div>
              <h3 className="font-semibold text-slate-800 mb-1">
                {agent.name}
              </h3>
              <p className="text-slate-500 text-sm">{agent.output}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() =>
            router.push(`/roadmap?goal=${encodeURIComponent(goal)}`)
          }
          className="mt-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition"
        >
          View Roadmap →
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={null}>
      <DashboardContent />
    </Suspense>
  );
}