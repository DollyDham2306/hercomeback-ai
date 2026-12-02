import type { ComebackReport } from "./types";

/**
 * DEMONSTRATION DATA — a fictional candidate, used only to show what a report
 * looks like. It is never presented as an analysis of the visitor's resume.
 * Fees and course details are illustrative; always check the provider's site.
 */
export const sampleReport: ComebackReport = {
  isDemo: true,
  candidateName: "Maya R. (fictional sample)",
  targetRole: "Project Coordinator",
  industry: "Technology / SaaS",
  generatedAt: "Sample report",
  summary: {
    headline: "Operations professional returning after a caregiving break",
    yearsExperience: "7 years before the break",
    careerBreak: "2018 – 2024 · caregiving",
    previousRoles: [
      { title: "Operations Supervisor", organisation: "Regional logistics company", period: "2014 – 2018" },
      { title: "Office Administrator", organisation: "Accounting firm", period: "2011 – 2014" },
    ],
    education: ["BA, Business Administration"],
    overview:
      "Resume describes running daily operations for a 12-person team, coordinating schedules with external carriers, and maintaining budgets in spreadsheets. During the break, it lists volunteer treasurer work for a school parent council.",
  },
  transferableSkills: [
    {
      skill: "Scheduling & coordination",
      evidence: "“Coordinated weekly delivery schedules across 4 external carriers.”",
      fromRole: "Operations Supervisor",
      relevance: "Core to keeping project timelines, meetings and dependencies on track.",
      source: "resume",
    },
    {
      skill: "Stakeholder communication",
      evidence: "“Main point of contact between warehouse staff and client accounts.”",
      fromRole: "Operations Supervisor",
      relevance: "Project coordinators relay status between teams, clients and leads.",
      source: "resume",
    },
    {
      skill: "Budget tracking",
      evidence: "“Maintained monthly operating budget of $40K in Excel.”",
      fromRole: "Operations Supervisor",
      relevance: "Supports tracking project spend and flagging overruns early.",
      source: "resume",
    },
    {
      skill: "Financial record-keeping",
      evidence: "“Volunteer treasurer — reconciled accounts and presented quarterly reports.”",
      fromRole: "Parent council (career break)",
      relevance: "Shows reporting discipline and presenting to a group.",
      source: "resume",
    },
    {
      skill: "Process improvement",
      evidence: "“Introduced a shared checklist that reduced missed pickups.”",
      fromRole: "Operations Supervisor",
      relevance:
        "Likely translates to improving project workflows. The resume doesn't give numbers, so the size of the impact is an inference.",
      source: "inferred",
    },
  ],
  competencies: [
    {
      name: "Schedule & task coordination",
      status: "demonstrated",
      note: "Directly shown in operations work.",
      evidence: "Coordinated weekly schedules across 4 carriers.",
      source: "resume",
    },
    {
      name: "Status reporting",
      status: "demonstrated",
      note: "Quarterly reports as volunteer treasurer.",
      evidence: "Presented quarterly reports.",
      source: "resume",
    },
    {
      name: "Stakeholder management",
      status: "transferable",
      note: "Shown with carriers and clients; applies to project stakeholders.",
      evidence: "Main point of contact between staff and client accounts.",
      source: "resume",
    },
    {
      name: "Risk & issue tracking",
      status: "transferable",
      note: "Handling missed pickups is close to tracking issues — confirm with an example.",
      source: "inferred",
    },
    {
      name: "Agile / Scrum ceremonies",
      status: "validate",
      note: "Not mentioned. Absence on a resume is not proof you lack it — confirm if you've used it.",
      source: "inferred",
    },
    {
      name: "Project management software (Jira, Asana, Monday)",
      status: "validate",
      note: "Not mentioned. You may have used similar tools — worth confirming.",
      source: "inferred",
    },
    {
      name: "Formal project lifecycle knowledge",
      status: "gap",
      note: "Target role postings commonly ask for this and the resume shows no project-lifecycle training. A short free course closes this.",
      source: "inferred",
    },
    {
      name: "Spreadsheet skills",
      status: "outdated",
      note: "Excel listed from 2018. Cloud collaboration (Google Sheets, shared workbooks) has become standard — a quick refresh helps.",
      evidence: "Maintained budget in Excel.",
      source: "resume",
    },
  ],
  freeCourses: [
    {
      title: "Foundations of Project Management",
      provider: "Google via Coursera",
      url: "https://www.coursera.org/learn/project-management-foundations",
      duration: "~18 hours",
      covers: "Project lifecycle, roles, and methodologies.",
      note: "Free to audit. The certificate itself is paid.",
    },
    {
      title: "Jira Fundamentals",
      provider: "Atlassian University",
      url: "https://university.atlassian.com/",
      duration: "~3 hours",
      covers: "Boards, issues and workflows used by most tech teams.",
    },
    {
      title: "Asana Academy",
      provider: "Asana",
      url: "https://academy.asana.com/",
      duration: "Self-paced",
      covers: "Task tracking and project timelines in a modern tool.",
    },
    {
      title: "Microsoft 365 / Excel training",
      provider: "Microsoft Learn",
      url: "https://learn.microsoft.com/training/",
      duration: "Self-paced",
      covers: "Refresh spreadsheet and collaboration skills.",
    },
  ],
  certifications: [
    {
      title: "Certified Associate in Project Management (CAPM)",
      provider: "PMI",
      url: "https://www.pmi.org/certifications/certified-associate-capm",
      fee: "Paid · approx. US$225 (PMI member) / US$300 (non-member) exam fee",
      optionalBecause: "Recognised entry credential, but many coordinator roles don't require it.",
    },
    {
      title: "Professional Scrum Master I (PSM I)",
      provider: "Scrum.org",
      url: "https://www.scrum.org/assessments/professional-scrum-master-i-certification",
      fee: "Paid · approx. US$200 assessment fee",
      optionalBecause: "Useful if targeting agile tech teams; free Scrum Guide covers the content.",
    },
  ],
  portfolioProjects: [
    {
      title: "Plan a real community event as a project",
      description:
        "Use a free Trello or Asana board to plan a school or community event end to end: scope, timeline, owners, risks and a short wrap-up report.",
      proves: ["Project lifecycle", "PM software", "Status reporting"],
      effort: "2–3 weeks, a few hours a week",
    },
    {
      title: "Process improvement case study",
      description:
        "Write a one-page case study of the delivery checklist you introduced: the problem, what you changed, and what happened. Only include results you can stand behind.",
      proves: ["Process improvement", "Written communication"],
      effort: "1 weekend",
    },
  ],
  resumeImprovements: [
    {
      area: "Career break",
      suggestion: "Add a short, confident line for 2018 – 2024 (e.g. “Career break — family caregiving; volunteer treasurer”).",
      why: "Naming the gap removes guesswork for recruiters.",
    },
    {
      area: "Headline",
      suggestion: "Lead with your target: “Operations professional moving into project coordination.”",
      why: "Helps a reader connect your past to the role in seconds.",
    },
    {
      area: "Results",
      suggestion: "Where you remember real figures (team size, budget, volume), add them. If you don't, leave them out.",
      why: "Concrete numbers strengthen claims — invented ones damage trust.",
    },
  ],
  roadmap: [
    {
      label: "First 30 days",
      focus: "Refresh & confirm",
      actions: [
        "Confirm the “needs validation” skills — note any you've used, even informally.",
        "Start Foundations of Project Management (audit for free).",
        "Update your resume headline and career-break line.",
      ],
    },
    {
      label: "Days 31-60",
      focus: "Build proof",
      actions: [
        "Complete Jira Fundamentals and Asana Academy basics.",
        "Run the community-event project on a free board.",
        "Reconnect with 5 former colleagues for a catch-up.",
      ],
    },
    {
     label: "Days 61-90",
      focus: "Apply with confidence",
      actions: [
        "Publish your process case study on LinkedIn.",
        "Apply to returnship and coordinator roles each week.",
        "Decide whether an optional paid certification is worth it for you.",
      ],
    },
  ],
    linkedInOptimisation: {
    headline:
      "Operations Professional | Aspiring Project Coordinator | Scheduling & Stakeholder Coordination",
    aboutSection:
      "Operations professional with experience in scheduling, coordination, administration and stakeholder communication. Interested in applying these transferable skills in a Project Coordinator role.",
    skillsToHighlight: [
      "Project coordination",
      "Scheduling",
      "Stakeholder communication",
      "Documentation",
      "Reporting",
    ],
    profileActions: [
      "Update your headline to reflect your target role.",
      "Add a professional About section.",
      "Highlight relevant skills and previous responsibilities.",
      "Connect with professionals in project coordination.",
    ],
  },
  interviewPreparation: {
    likelyQuestions: [
      {
        question: "Tell me about your previous coordination experience.",
        whyAsked:
          "The interviewer wants to understand how your previous responsibilities relate to project coordination.",
        answerGuidance:
          "Use a genuine example from your operations or administrative work. Explain the situation, your actions and the result.",
      },
      {
        question: "How do you manage competing priorities?",
        whyAsked:
          "Project coordinators often manage several deadlines and stakeholders.",
        answerGuidance:
          "Describe a real example of how you organised tasks, communicated priorities and followed up.",
      },
      {
        question: "Why are you interested in returning to work?",
        whyAsked:
          "The interviewer wants to understand your motivation and readiness.",
        answerGuidance:
          "Focus on your motivation, relevant strengths and the steps you have taken to prepare for your return.",
      },
    ],
    careerBreakGuidance:
      "If asked about a career break, explain it briefly in terms you are comfortable sharing, then redirect the conversation towards your experience, current readiness and interest in the role.",
    preparationActions: [
      "Practise answering role-specific questions using real examples.",
      "Prepare two or three examples of coordination and problem-solving.",
      "Review the job description and identify relevant skills.",
      "Prepare questions to ask the interviewer.",
    ],
  },
};
