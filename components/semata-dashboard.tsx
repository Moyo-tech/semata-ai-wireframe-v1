"use client";

import React, { useState } from "react";
import { ResultsPayload } from "@/lib/types";
import { CandidateTable } from "@/components/candidate-table";
import { CandidateDetailPanel } from "@/components/candidate-detail-panel";
import { AiAssistantPanel } from "@/components/ai-assistant-panel";
import { AiChatbot } from "@/components/ai-chatbot";
import { Download, SlidersHorizontal, Sparkles } from 'lucide-react';

interface SemataDashboardProps {
  results: ResultsPayload;
}

export function SemataDashboard({ results }: SemataDashboardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false);
  const [isAiChatbotOpen, setIsAiChatbotOpen] = useState(false);

  const selectedCandidate = selectedId ? results.candidate_details[selectedId] : null;

  const shortlistPrompts = [
    "Who are the top 3 candidates and why?",
    "List all candidates with critical gaps.",
    "Summarize the shortlist in 5 bullets.",
    "Which candidates match the JD strongly?",
    "Compare the top 3 candidates.",
    "Show me candidates with VISA concerns.",
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-primary/10">
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-20">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg tracking-tighter shadow-lg shadow-primary/20">
              S
            </div>
            <div>
              <h1 className="text-base font-semibold text-neutral-900">{results.role_title}</h1>
              <p className="text-xs text-neutral-500">
                {results.shortlisted_count} of {results.total_candidates} candidates shortlisted
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-all flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <button className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-all flex items-center gap-2">
              <Download className="w-4 h-4" /> Export
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-neutral-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-neutral-900">Shortlisted Candidates</h2>
            <span className="text-sm text-neutral-500">Sorted by Rank</span>
          </div>
          <div className="overflow-auto">
            <CandidateTable 
              candidates={results.candidates} 
              selectedId={selectedId} 
              onSelect={setSelectedId} 
            />
          </div>
        </div>
      </main>

      <button
        onClick={() => setIsAiChatbotOpen(true)}
        className="fixed bottom-8 right-8 z-30 flex items-center gap-2 pl-4 pr-5 py-3 bg-primary text-white font-semibold rounded-full shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all transform hover:scale-105"
      >
        <Sparkles className="w-5 h-5" />
        Ask Semata ✨
      </button>

      <CandidateDetailPanel 
        candidate={selectedCandidate} 
        onClose={() => setSelectedId(null)}
      />

      <AiChatbot
        isOpen={isAiChatbotOpen}
        onClose={() => setIsAiChatbotOpen(false)}
        onExpand={() => {
          setIsAiChatbotOpen(false);
          setIsAiPanelOpen(true);
        }}
        title="Ask Semata about your shortlist"
        suggestedPrompts={shortlistPrompts}
      />
      <AiAssistantPanel
        isOpen={isAiPanelOpen}
        onClose={() => setIsAiPanelOpen(false)}
        title="Ask Semata about your shortlist"
        suggestedPrompts={shortlistPrompts}
      />
    </div>
  );
}