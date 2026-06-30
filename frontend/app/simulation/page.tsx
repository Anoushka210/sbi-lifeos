"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const futures = [
  {
    title: "Startup Route",
    bg: "bg-blue-50",
    border: "border-blue-300",
    projectedValue: "₹18.5L",
    risk: "High",
    riskColor: "bg-red-100 text-red-700",
    products: ["MSME Business Loan", "Term Insurance"],
  },
  {
    title: "MBA Abroad",
    bg: "bg-purple-50",
    border: "border-purple-300",
    projectedValue: "₹12L spent, +40% earning potential",
    risk: "Medium",
    riskColor: "bg-amber-100 text-amber-700",
    products: ["Education Loan", "Forex Card"],
  },
  {
    title: "Corporate Career",
    bg: "bg-emerald-50",
    border: "border-emerald-300",
    projectedValue: "₹22L",
    risk: "Low",
    riskColor: "bg-emerald-100 text-emerald-700",
    products: ["SIP Mutual Fund", "Recurring Deposit"],
  },
];

function SimulationContent() {
  const searchParams = useSearchParams();
  const goal = searchParams.get("goal") || "your goal";

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <p className="text-slate-500 mb-1">Parallel Future Simulation for</p>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">&quot;{goal}&quot;</h1>
        <p className="text-slate-500 mb-10">
          LifeOS simulates multiple paths so you can decide with confidence.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {futures.map((f) => (
            <div
              key={f.title}
              className={`rounded-2xl p-6 border-2 ${f.bg} ${f.border}`}
            >
              <h3 className="text-lg font-bold text-slate-800 mb-4">
                {f.title}
              </h3>

              <p className="text-slate-500 text-xs mb-1">
                Projected outcome (3 yrs)
              </p>
              <p className="text-slate-800 font-semibold mb-4">
                {f.projectedValue}
              </p>

              <p className="text-slate-500 text-xs mb-1">Risk level</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${f.riskColor}`}
              >
                {f.risk}
              </span>

              <p className="text-slate-500 text-xs mb-2">
                Recommended SBI products
              </p>
              <ul className="space-y-1">
                {f.products.map((p) => (
                  <li
                    key={p}
                    className="text-sm text-slate-700 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Simulation() {
  return (
    <Suspense fallback={null}>
      <SimulationContent />
    </Suspense>
  );
}