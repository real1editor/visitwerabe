"use client";

import { useState } from "react";
import { WerabeChat } from "@/components/ai/WerabeChat";
import { SilteTryOnStudio } from "@/components/ai/SilteTryOnStudio";

export function AiStudioTabs() {
  const [tab, setTab] = useState<"chat" | "tryon">("chat");
  return (
    <div className="wrap py-16">
      <div role="tablist" aria-label="Werabe AI studio" className="flex gap-2">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "chat"}
          aria-pressed={tab === "chat"}
          aria-controls="ai-studio-panel"
          onClick={() => setTab("chat")}
          className={`rounded-full px-4 py-2 text-xs font-semibold ${tab === "chat" ? "bg-gold text-obsidian" : "border border-white/15 text-white/70"}`}
        >
          Werabe AI
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "tryon"}
          aria-pressed={tab === "tryon"}
          aria-controls="ai-studio-panel"
          onClick={() => setTab("tryon")}
          className={`rounded-full px-4 py-2 text-xs font-semibold ${tab === "tryon" ? "bg-gold text-obsidian" : "border border-white/15 text-white/70"}`}
        >
          Silte Style AI
        </button>
      </div>
      <div id="ai-studio-panel" role="tabpanel" className="mt-6">{tab === "chat" ? <WerabeChat /> : <SilteTryOnStudio />}</div>
    </div>
  );
}
