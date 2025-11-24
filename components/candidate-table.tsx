"use client"

import type React from "react"
import type { CandidateSummary } from "@/lib/types"
import { ScoreWithCI } from "@/components/ui-elements"
import { Trophy, Eye, MoreVertical, Calendar, Mail, XCircle, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { TooltipProvider } from "@/components/ui/tooltip"

interface CandidateTableProps {
  candidates: CandidateSummary[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function CandidateTable({ candidates, selectedId, onSelect }: CandidateTableProps) {
  const handleAction = (action: string, candidateId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    console.log(`Action: ${action} for candidate: ${candidateId}`)
  }

  return (
    <TooltipProvider>
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-y-2 text-left text-sm">
          <thead className="border-b border-neutral-100">
            <tr className="text-neutral-400 text-xs uppercase tracking-wider">
              <th className="px-4 py-2 font-medium w-12">#</th>
              <th className="px-4 py-2 font-medium w-48">Candidate</th>
              <th className="px-4 py-2 font-medium w-24">Overall (%)</th>
              <th className="px-4 py-2 font-medium w-24">Competency (%)</th>
              <th className="px-4 py-2 font-medium w-24">Skills (%)</th>
              <th className="px-4 py-2 font-medium w-24">Traits (%)</th>
              <th className="px-4 py-2 font-medium hidden xl:table-cell">Highlights</th>
              <th className="px-4 py-2 font-medium hidden lg:table-cell">Considerations</th>
              <th className="px-4 py-2 font-medium text-right w-24">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-50">
            {candidates.map((candidate) => {
              const isSelected = selectedId === candidate.id
              return (
                <tr
                  key={candidate.id}
                  onClick={() => onSelect(candidate.id)}
                  className={cn(
                    "group cursor-pointer transition-all duration-200",
                    isSelected ? "bg-neutral-50 shadow-sm" : "bg-white hover:bg-neutral-50/50",
                  )}
                >
                  {/* Rank */}
                  <td className="px-6 py-5 align-top">
                    <div className="flex items-center gap-2 font-semibold text-neutral-700">
                      {candidate.rank === 1 && <Trophy className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                      {candidate.rank === 2 && <Trophy className="w-4 h-4 text-neutral-400 fill-neutral-400" />}
                      {candidate.rank === 3 && <Trophy className="w-4 h-4 text-amber-700 fill-amber-700" />}
                      {candidate.rank > 3 && candidate.rank}
                    </div>
                  </td>

                  {/* Candidate Name */}
                  <td className="px-4 py-5 border-y border-transparent group-hover:border-neutral-100 align-top">
                    <div className="font-bold text-neutral-900">{candidate.name}</div>
                  </td>

                  {/* Overall Score */}
                  <td className="px-4 py-5 align-top">
                    <ScoreWithCI
                      score={candidate.overall_score}
                      ci={candidate.overall_ci}
                      band={candidate.overall_band}
                    />
                  </td>

                  {/* Competency Score */}
                  <td className="px-4 py-5 align-top">
                    <ScoreWithCI
                      score={candidate.competency_score}
                      ci={candidate.competency_ci}
                      band={candidate.competency_band}
                    />
                  </td>

                  {/* Skills Score */}
                  <td className="px-4 py-5 align-top">
                    <ScoreWithCI score={candidate.skills_score} ci={candidate.skills_ci} band={candidate.skills_band} />
                  </td>

                  {/* Traits Score */}
                  <td className="px-4 py-5 align-top">
                    <ScoreWithCI score={candidate.traits_score} ci={candidate.traits_ci} band={candidate.traits_band} />
                  </td>

                  {/* Highlights */}
                  <td className="px-4 py-5 border-y border-transparent group-hover:border-neutral-100 hidden xl:table-cell align-top">
                    <ul className="list-disc list-inside space-y-1">
                      {candidate.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-xs text-neutral-600 truncate max-w-[200px]">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </td>

                  {/* Considerations */}
                  <td className="px-4 py-5 border-y border-transparent group-hover:border-neutral-100 hidden lg:table-cell align-top">
                    <div className="space-y-1">
                      {candidate.considerations.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-xs text-amber-700">
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                          <span className="truncate max-w-[180px]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-5 rounded-r-lg border-y border-r border-transparent group-hover:border-neutral-100 text-right align-top">
                    <div className="flex items-center justify-end gap-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-700 transition-colors"
                          >
                            Actions
                            <MoreVertical className="w-3 h-3" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={(e) => handleAction("schedule", candidate.id, e as any)}>
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => handleAction("consider", candidate.id, e as any)}>
                            <Eye className="w-4 h-4 mr-2" />
                            Consider
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => handleAction("email", candidate.id, e as any)}>
                            <Mail className="w-4 h-4 mr-2" />
                            Email
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={(e) => handleAction("disqualify", candidate.id, e as any)}
                            className="text-red-600 focus:text-red-600"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Disqualify
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <button
                        className={cn(
                          "p-1.5 rounded-md transition-colors",
                          isSelected
                            ? "bg-primary text-white"
                            : "text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100",
                        )}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </TooltipProvider>
  )
}
