"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const milestones = [
  {
    period: "Month 1 – 6",
    title: "Build Emergency Fund",
    detail: "Accumulate 6 months of expenses in liquid savings.",
  },
  {
    period: "Month 6 – 18",
    title: "Systematic Investment Plan",
    detail: "SIP initiated across equity and debt instruments.",
  },
  {
    period: "Month 18 – 30",
    title: "Business Preparation",
    detail: "MSME loan preparation and business registration.",
  },
  {
    period: "Month 30 – 36",
    title: "Launch",
    detail: "Startup capital deployed, SBI working capital line active.",
  },
];

function RoadmapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const goal = searchParams.get("goal") || "your goal";

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <p className="text-slate-500 mb-1">Your roadmap for</p>
        <h1 className="text-2xl font-bold text-slate-800 mb-10">&quot;{goal}&quot;</h1>

        <div className="relative border-l-2 border-blue-200 pl-8 space-y-10">
          {milestones.map((m, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[2.55rem] top-1 w-4 h-4 rounded-full bg-blue-600 border-4 border-blue-100" />
              <p className="text-blue-600 text-sm font-medium mb-1">
                {m.period}
              </p>
              <h3 className="text-lg font-semibold text-slate-800">
                {m.title}
              </h3>
              <p className="text-slate-500 text-sm">{m.detail}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() =>
            router.push(`/simulation?goal=${encodeURIComponent(goal)}`)
          }
          className="mt-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition"
        >
          Compare Future Paths →
        </button>
      </div>
    </div>
  );
}

export default function Roadmap() {
  return (
    <Suspense fallback={null}>
      <RoadmapContent />
    </Suspense>
  );
}