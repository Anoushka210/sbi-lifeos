"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GoalInput() {
  const [goal, setGoal] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    if (!goal.trim()) return;
    router.push(`/dashboard?goal=${encodeURIComponent(goal)}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 px-4">
      <div className="max-w-xl w-full text-center">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">SBI LifeOS</h1>
        <p className="text-slate-500 mb-10">
          Your personal financial operating system
        </p>

        <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
          <label className="block text-lg font-medium text-slate-700 mb-4">
            What&apos;s your life goal?
          </label>
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="I want to start a startup in 2 years"
            className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
          />
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
          >
            Build My Roadmap
          </button>
        </div>

        <p className="text-slate-400 text-sm mt-6">
          Studying abroad · Buying a home · Starting a business · Retiring early
        </p>
      </div>
    </div>
  );
}