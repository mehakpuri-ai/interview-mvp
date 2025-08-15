"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function StartPage() {
  const router = useRouter();
  const [level, setLevel] = useState<"beginner" | "intermediate">("beginner");

  const handleStart = () => {
    // (We’ll wire analytics later)
    router.push(`/interview?level=${level}`);
  };

  return (
    <main className="relative min-h-dvh w-full">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-black/80" />

      <section className="relative z-10 max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-5xl font-semibold">
          Choose your skill level
        </h2>
        <p className="mt-3 text-white/70">
          We’ll serve 5 timed PM questions. Skip any, get instant feedback later.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => setLevel("beginner")}
            className={`rounded-2xl p-5 text-left border ${
              level === "beginner"
                ? "border-[#E83F6F] bg-[#E83F6F]/10"
                : "border-white/15 hover:bg-white/10"
            } transition`}
          >
            <div className="text-lg font-medium">Beginner</div>
            <div className="text-sm text-white/70">
              Entry-level, career switchers
            </div>
          </button>

          <button
            onClick={() => setLevel("intermediate")}
            className={`rounded-2xl p-5 text-left border ${
              level === "intermediate"
                ? "border-[#E83F6F] bg-[#E83F6F]/10"
                : "border-white/15 hover:bg-white/10"
            } transition`}
          >
            <div className="text-lg font-medium">Intermediate</div>
            <div className="text-sm text-white/70">
              1–3 years PM experience
            </div>
          </button>
        </div>

        <div className="mt-8">
          <button
            onClick={handleStart}
            className="rounded-xl px-6 py-3 bg-[#E83F6F] hover:opacity-90 transition text-base font-medium"
          >
            Start Questions
          </button>
        </div>
      </section>
    </main>
  );
}
