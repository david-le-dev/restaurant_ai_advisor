"use client";

import ChatBox from "@/components/ChatBox";

export default function ChatPage() {
  return (
    <section className="container-page">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
            Phase 1 Voice Support
          </p>
          <h1 className="text-3xl font-bold text-slate-900">AI Food Recommendation Chat</h1>
          <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
            Type or speak your food preferences, then review matched dishes, allergy warnings,
            and a spoken summary.
          </p>
        </div>
        <ChatBox />
      </div>
    </section>
  );
}
