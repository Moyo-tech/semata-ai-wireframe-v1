"use client"
import type { CandidateDetail } from "@/lib/types"
import { SectionTitle, ScoreWithCI } from "@/components/ui-elements"
import { AiAssistantPanel } from "@/components/ai-assistant-panel"
import { AiChatbot } from "@/components/ai-chatbot"
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Calendar,
  Share2,
  X,
  Trophy,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Eye,
  Mail,
  XCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

interface CandidateDetailPanelProps {
  candidate?: CandidateDetail | null
  onClose: () => void
}

export function CandidateDetailPanel({ candidate, onClose }: CandidateDetailPanelProps) {
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false)
  const [isAiChatbotOpen, setIsAiChatbotOpen] = useState(false)

  if (!candidate) return null

  const handleAction = (action: string, candidateId: string) => {
    console.log(`Action: ${action} for candidate: ${candidateId}`)
  }

  const candidatePrompts = [
    "Summarize this candidate in 5 bullets.",
    "Explain this archetype.",
    "What should I probe in this interview?",
    "What are the critical gaps?",
    "Compare this candidate to the shortlist average.",
    "Is this a risky hire?",
    "Does this candidate fit a high-autonomy environment?",
  ]

  const allSkills = candidate.skills_groups
    .filter((group) => group.name !== "Soft Skills")
    .flatMap((group) => group.skills)

  return (
    <TooltipProvider>
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-in fade-in duration-200"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 w-full max-w-3xl bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header Section */}
        <div className="bg-gradient-to-br from-primary/5 to-transparent border-b border-neutral-100 p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-neutral-900 tracking-tight mb-1">{candidate.name}</h2>
              <p className="text-lg text-neutral-600 font-medium">{candidate.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAiChatbotOpen(true)}
                className="px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Ask Semata
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/80 text-neutral-500 hover:text-neutral-900 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-8 mb-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Overall</span>
              <ScoreWithCI score={candidate.overall_score} ci={candidate.overall_ci} band={candidate.overall_band} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Competency</span>
              <ScoreWithCI
                score={candidate.competency_score}
                ci={candidate.competency_ci}
                band={candidate.competency_band}
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Skills</span>
              <ScoreWithCI score={candidate.skills_score} ci={candidate.skills_ci} band={candidate.skills_band} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Traits</span>
              <ScoreWithCI score={candidate.traits_score} ci={candidate.traits_ci} band={candidate.traits_band} />
            </div>
            <div className="w-px bg-neutral-200 mx-2" />
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Experience</span>
              <span className="text-lg font-bold text-neutral-900">
                {candidate.years_of_experience} <span className="text-sm font-normal text-neutral-500">yrs</span>
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Avg Tenure</span>
              <span className="text-lg font-bold text-neutral-900">
                {candidate.average_tenure} <span className="text-sm font-normal text-neutral-500">yrs</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative group overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white rounded-xl pl-2 pr-5 py-2 flex items-center gap-3 shadow-lg shadow-indigo-200 border border-indigo-500/20 transition-all hover:shadow-indigo-300 hover:scale-[1.02]">
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="bg-white/20 rounded-lg p-2 backdrop-blur-md shadow-inner">
                <span className="text-2xl leading-none filter drop-shadow-md">{candidate.archetype.icon}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-100 leading-none mb-1 opacity-80">
                  Archetype
                </span>
                <span className="text-base font-bold text-white leading-none tracking-wide">
                  {candidate.archetype.name}
                </span>
              </div>
              <Tooltip>
                <TooltipTrigger>
                  <HelpCircle className="w-4 h-4 text-indigo-200 hover:text-white transition-colors ml-2 opacity-70 hover:opacity-100" />
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  className="max-w-xs bg-slate-900 text-slate-50 border-slate-800 p-3 shadow-xl"
                >
                  <p className="text-sm leading-relaxed font-medium">{candidate.archetype.description}</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          {/* 5. Traits Radar Visualization */}
          <div>
            <SectionTitle>Traits Profile</SectionTitle>
            <div className="flex justify-center py-8">
              {/* Placeholder for Radar Chart - using a simple visual representation for now */}
              <div className="relative w-64 h-56">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 border border-neutral-200 rounded-full opacity-20" />
                  <div className="w-32 h-32 border border-neutral-200 rounded-full opacity-20 absolute" />
                  <div className="w-16 h-16 border border-neutral-200 rounded-full opacity-20 absolute" />
                </div>
                {/* Triangle vertices */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                  <span className="text-xs font-bold text-neutral-900 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm border border-neutral-100 hover:scale-110 transition-transform">
                    {candidate.traits_radar[0].label}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-mono mt-0.5">
                    {candidate.traits_radar[0].score}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 flex flex-col items-center z-10 -translate-x-4">
                  <span className="text-xs font-bold text-neutral-900 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm border border-neutral-100 hover:scale-110 transition-transform">
                    {candidate.traits_radar[1].label}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-mono mt-0.5">
                    {candidate.traits_radar[1].score}
                  </span>
                </div>
                <div className="absolute bottom-0 right-0 flex flex-col items-center z-10 translate-x-4">
                  <span className="text-xs font-bold text-neutral-900 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm border border-neutral-100 hover:scale-110 transition-transform">
                    {candidate.traits_radar[2].label}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-mono mt-0.5">
                    {candidate.traits_radar[2].score}
                  </span>
                </div>
                {/* Polygon representation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-32 h-32 bg-primary/10 border border-primary/30 rotate-12 hover:bg-primary/20 transition-colors duration-300"
                    style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-neutral-100" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Why Hire */}
            <div className="bg-success/5 rounded-xl p-5 border border-success/10">
              <div className="flex items-center gap-2 text-success font-bold text-sm mb-4 uppercase tracking-wide">
                <CheckCircle2 className="w-4 h-4" /> Why Hire
              </div>
              <ul className="space-y-3">
                {candidate.why_hire.map((item, i) => (
                  <li key={i} className="text-sm text-neutral-700 leading-relaxed flex gap-2">
                    <span className="block w-1.5 h-1.5 rounded-full bg-success/60 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Considerations */}
            <div className="bg-amber-50 rounded-xl p-5 border border-amber-100">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-sm mb-4 uppercase tracking-wide">
                <AlertTriangle className="w-4 h-4" /> Considerations
              </div>
              <ul className="space-y-3">
                {candidate.considerations.map((item, i) => (
                  <li key={i} className="text-sm text-neutral-700 leading-relaxed flex gap-2">
                    <span className="block w-1.5 h-1.5 rounded-full bg-amber-500/60 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Best For */}
            <div className="bg-primary/5 rounded-xl p-5 border border-primary/10">
              <div className="flex items-center gap-2 text-primary font-bold text-sm mb-4 uppercase tracking-wide">
                <Trophy className="w-4 h-4" /> Best For
              </div>
              <ul className="space-y-3">
                {candidate.best_for.map((item, i) => (
                  <li key={i} className="text-sm text-neutral-700 leading-relaxed flex gap-2">
                    <span className="block w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="h-px bg-neutral-100" />

          {/* 6. Competency Breakdown */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <SectionTitle>Competency Breakdown</SectionTitle>
              <Tooltip>
                <TooltipTrigger>
                  <HelpCircle className="w-4 h-4 text-neutral-400" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs">
                    Competency = what level of real-world performance and progression this person demonstrates.
                  </p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="space-y-4">
              {candidate.competency_factors.map((factor, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-44 font-medium text-neutral-700 text-sm flex items-center gap-2">
                    {factor.label}
                    {factor.is_highlight && <Trophy className="w-3.5 h-3.5 text-primary" />}
                    {factor.is_risk && <AlertCircle className="w-3.5 h-3.5 text-danger" />}
                  </div>
                  <div className="flex-1 h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all", factor.is_risk ? "bg-danger" : "bg-primary")}
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                  <div className="w-14 text-right font-mono text-sm font-medium text-neutral-700">{factor.score}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-neutral-100" />

          {/* 7. Skills Table */}
          <div>
            <SectionTitle>Skills Analysis</SectionTitle>
            <div className="mt-6 border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-neutral-50 text-neutral-500 text-xs uppercase tracking-wider border-b border-neutral-200 sticky top-0">
                    <tr>
                      <th className="px-5 py-3 font-medium w-[20%]">Skill</th>
                      <th className="px-5 py-3 font-medium w-[15%]">Fit</th>
                      <th className="px-5 py-3 font-medium w-[10%]">Yrs</th>
                      <th className="px-5 py-3 font-medium w-[30%]">Evidence</th>
                      <th className="px-5 py-3 font-medium w-[25%]">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {allSkills.map((skill: any, i: number) => (
                      <tr key={i} className="bg-white hover:bg-neutral-50/50 transition-colors">
                        <td className="px-5 py-3">
                          <div className="font-medium text-neutral-900">{skill.name}</div>
                          {skill.level && <div className="text-xs text-neutral-500 mt-0.5">{skill.level}</div>}
                        </td>
                        <td className="px-5 py-3">
                          <FitBadge fit={skill.fit} />
                        </td>
                        <td className="px-5 py-3 text-neutral-600">{skill.years}</td>
                        <td className="px-5 py-3 text-neutral-600 text-xs leading-relaxed">
                          {skill.evidence || <span className="text-neutral-400 italic">-</span>}
                        </td>
                        <td className="px-5 py-3 text-neutral-600 text-xs leading-relaxed">
                          {skill.notes || <span className="text-neutral-400 italic">-</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Critical Gaps */}
            {candidate.critical_gaps.length > 0 && (
              <div className="mt-8 bg-red-50 border border-red-100 rounded-xl p-6">
                <h4 className="text-sm font-bold text-red-800 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Critical Gaps
                </h4>
                <ul className="space-y-3">
                  {candidate.critical_gaps.map((gap, i) => (
                    <li key={i} className="text-sm text-red-700 flex items-start gap-3 leading-relaxed">
                      <span className="block w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                      {gap}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="h-px bg-neutral-100" />

          {/* 8. Interview Focus Areas */}
          <div>
            <SectionTitle>Interview Focus Areas</SectionTitle>
            <div className="space-y-4 mt-4">
              {candidate.interview_focus_areas.map((area, i) => (
                <div key={i} className="bg-neutral-50 rounded-xl p-5 border border-neutral-100">
                  <h4 className="text-sm font-semibold text-neutral-900 mb-2">{area.title}</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed italic">"{area.prompt}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-neutral-200 bg-white flex flex-wrap gap-3 justify-end shadow-lg">
          <button className="px-5 py-2.5 text-sm font-semibold text-neutral-600 hover:text-neutral-900 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-all flex items-center gap-2">
            <Download className="w-4 h-4" /> Download
          </button>
          <button className="px-5 py-2.5 text-sm font-semibold text-neutral-600 hover:text-neutral-900 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-all flex items-center gap-2">
            <Share2 className="w-4 h-4" /> Share
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
                Actions <ChevronDown className="w-4 h-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem onClick={() => handleAction("schedule", candidate.id)}>
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Interview
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAction("consider", candidate.id)}>
                <Eye className="w-4 h-4 mr-2" />
                Consider
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAction("email", candidate.id)}>
                <Mail className="w-4 h-4 mr-2" />
                Email
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => handleAction("disqualify", candidate.id)}
                className="text-red-600 focus:text-red-600"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Disqualify
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <AiChatbot
        isOpen={isAiChatbotOpen}
        onClose={() => setIsAiChatbotOpen(false)}
        onExpand={() => {
          setIsAiChatbotOpen(false)
          setIsAiPanelOpen(true)
        }}
        title="Ask Semata about this candidate"
        suggestedPrompts={candidatePrompts}
      />
      <AiAssistantPanel
        isOpen={isAiPanelOpen}
        onClose={() => setIsAiPanelOpen(false)}
        title="Ask Semata about this candidate"
        suggestedPrompts={candidatePrompts}
      />
    </TooltipProvider>
  )
}

function FitBadge({ fit }: { fit: "Strong" | "Weak" | "Not Required" }) {
  switch (fit) {
    case "Strong":
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
          Strong
        </span>
      )
    case "Weak":
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
          Weak
        </span>
      )
    case "Not Required":
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
          Not Required
        </span>
      )
    default:
      return null
  }
}