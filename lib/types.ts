export type CandidateBand = "strong" | "moderate" | "weak" | "poor"

export type CandidateSummary = {
  id: string
  rank: number
  name: string
  overall_score: number
  overall_ci: number
  overall_band: CandidateBand

  competency_score: number
  competency_ci: number
  competency_band: CandidateBand

  skills_score: number
  skills_ci: number
  skills_band: CandidateBand

  traits_score: number
  traits_ci: number
  traits_band: CandidateBand

  highlights: string[]
  considerations: string[]

  action_suggestion: "schedule" | "consider" | "email" | "disqualify"
  core_skills_snapshot: string[]
  summary_flags: string[]
}

export type CandidateDetail = {
  id: string
  name: string
  title: string
  years_of_experience: number
  average_tenure: number
  best_fit_role: string

  archetype: {
    name: string
    description: string
    icon: string
  }

  overall_score: number
  overall_ci: number
  overall_band: CandidateBand

  competency_score: number
  competency_ci: number
  competency_band: CandidateBand

  skills_score: number
  skills_ci: number
  skills_band: CandidateBand

  traits_score: number
  traits_ci: number
  traits_band: CandidateBand

  why_hire: string[]
  considerations: string[]
  best_for: string[]

  traits_radar: Array<{
    label: string
    score: number
  }>

  competency_factors: Array<{
    label: string
    score: number
    is_highlight?: boolean
    is_risk?: boolean
  }>

  skills_groups: Array<{
    name: string
    skills: Array<{
      name: string
      fit: "Strong" | "Weak" | "Not Required"
      years: number
      level?: string
      evidence?: string
      notes?: string
    }>
  }>

  nice_to_haves_matched: string[]
  breadth_summary: string[]
  transferability_summary: string[]

  critical_gaps: string[]
  interview_focus_areas: Array<{
    title: string
    prompt: string
  }>
  critical_skills: string[]
}

export type ResultsPayload = {
  role_title: string
  total_candidates: number
  shortlisted_count: number
  candidates: CandidateSummary[]
  candidate_details: Record<string, CandidateDetail>
}