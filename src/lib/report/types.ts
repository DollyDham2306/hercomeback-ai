/**
 * Shape of a HerComeback AI report. The demo dashboard renders sample data in
 * this shape today; the AI analysis step will return the same shape later.
 *
 * Every claim carries a `source`:
 *  - "resume"   → directly supported by text in the resume (quote in `evidence`)
 *  - "inferred" → an AI judgement that the user should confirm
 */
export type ClaimSource = "resume" | "inferred";

export type CompetencyStatus =
  | "demonstrated" // clearly shown in the resume
  | "transferable" // shown in a different context, applies to the target role
  | "validate" // not mentioned — may exist, ask the user / prove it
  | "gap" // genuinely needed and confirmed absent or clearly not yet shown
  | "outdated"; // shown, but tools/practices have moved on

export interface ResumeSummary {
  headline: string;
  yearsExperience: string;
  careerBreak: string;
  previousRoles: { title: string; organisation: string; period: string }[];
  education: string[];
  overview: string;
}

export interface TransferableSkill {
  skill: string;
  evidence: string; // quote or close paraphrase from the resume
  fromRole: string;
  relevance: string; // why it matters for the target role
  source: ClaimSource;
}

export interface Competency {
  name: string;
  status: CompetencyStatus;
  note: string;
  evidence?: string;
  source: ClaimSource;
}

export interface FreeCourse {
  title: string;
  provider: string;
  url: string;
  duration: string;
  covers: string;
  note?: string; // e.g. "Free to audit; certificate costs extra"
}

export interface Certification {
  title: string;
  provider: string;
  url: string;
  fee: string; // always explicit
  optionalBecause: string;
}

export interface PortfolioProject {
  title: string;
  description: string;
  proves: string[];
  effort: string;
}

export interface ResumeImprovement {
  area: string;
  suggestion: string;
  why: string;
}

export interface RoadmapPhase {
  label: "First 30 days" | "Days 31-60" | "Days 61-90";
  focus: string;
  actions: string[];
}
export interface LinkedInOptimisation {
  headline: string;
  aboutSection: string;
  skillsToHighlight: string[];
  profileActions: string[];
}

export interface InterviewPreparation {
  likelyQuestions: {
    question: string;
    whyAsked: string;
    answerGuidance: string;
  }[];
  careerBreakGuidance: string;
  preparationActions: string[];
}

export interface ComebackReport {
  isDemo: boolean;
  candidateName: string;
  targetRole: string;
  industry?: string;
  generatedAt: string;
  summary: ResumeSummary;
  transferableSkills: TransferableSkill[];
  competencies: Competency[];
  freeCourses: FreeCourse[];
  certifications: Certification[];
  portfolioProjects: PortfolioProject[];
  resumeImprovements: ResumeImprovement[];
  roadmap: RoadmapPhase[];
  linkedInOptimisation: LinkedInOptimisation;
  interviewPreparation: InterviewPreparation;
}
