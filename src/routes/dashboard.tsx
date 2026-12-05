import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  CalendarRange,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Info,
  Layers,
  Linkedin,
  MessagesSquare,
  PenLine,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { CompetencyMap } from "@/components/dashboard/competency-map";
import { ReportNav } from "@/components/dashboard/report-nav";
import { ReportSection } from "@/components/dashboard/report-section";
import { SourceBadge } from "@/components/dashboard/source-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getReport } from "@/lib/report/analysis-service";
import {
  deleteAllLocalData,
  readSubmission,
  type StoredSubmission,
} from "@/lib/session-store";

// --------------------------------------------------
// PORTFOLIO PROJECT RESOURCE TYPES
// --------------------------------------------------

type ProjectResource = {
  label: string;
  url: string;
};

// --------------------------------------------------
// PRACTICAL PROJECT RESOURCE LINKS
// --------------------------------------------------

function getProjectResources(
  title: string,
  description: string,
  targetRole: string,
): ProjectResource[] {
  const text = `${title} ${description} ${targetRole}`.toLowerCase();

  const resources: ProjectResource[] = [];

  const add = (label: string, url: string) => {
    if (!resources.some((resource) => resource.url === url)) {
      resources.push({ label, url });
    }
  };

  // AWS projects
  if (
    text.includes("aws") ||
    text.includes("amazon web services")
  ) {
    add(
      "AWS hands-on workshops",
      "https://catalog.workshops.aws/",
    );

    add(
      "AWS sample projects",
      "https://github.com/aws-samples",
    );
  }

  // Microsoft Azure projects
  if (
    text.includes("azure") ||
    text.includes("microsoft")
  ) {
    add(
      "Microsoft hands-on labs",
      "https://learn.microsoft.com/labs/",
    );

    add(
      "Azure sample projects",
      "https://github.com/Azure-Samples",
    );
  }

  // Google Cloud projects
  if (
    text.includes("gcp") ||
    text.includes("google cloud")
  ) {
    add(
      "Google Cloud Skills Boost",
      "https://www.cloudskillsboost.google/",
    );

    add(
      "Google Cloud sample projects",
      "https://github.com/GoogleCloudPlatform",
    );
  }

  // Kubernetes projects
  if (
    text.includes("kubernetes") ||
    text.includes("k8s") ||
    text.includes("eks") ||
    text.includes("aks") ||
    text.includes("gke")
  ) {
    add(
      "Kubernetes practice labs",
      "https://killercoda.com/examples",
    );

    add(
      "Kubernetes example projects",
      "https://github.com/kubernetes/examples",
    );
  }

  // Terraform projects
  if (text.includes("terraform")) {
    add(
      "Terraform hands-on tutorials",
      "https://developer.hashicorp.com/terraform/tutorials",
    );
  }

  // Docker projects
  if (
    text.includes("docker") ||
    text.includes("container")
  ) {
    add(
      "Docker getting-started guide",
      "https://docs.docker.com/get-started/",
    );
  }

  // GitLab / CI-CD projects
  if (
    text.includes("gitlab") ||
    text.includes("ci/cd")
  ) {
    add(
      "GitLab tutorials",
      "https://docs.gitlab.com/tutorials/",
    );
  }

  // General project resources when no specific technology is detected
  if (resources.length === 0) {
    add(
      "GitHub Skills",
      "https://skills.github.com/",
    );

    add(
      "Explore GitHub projects",
      "https://github.com/explore",
    );
  }

  return resources.slice(0, 4);
}

// --------------------------------------------------
// DASHBOARD ROUTE
// --------------------------------------------------

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your comeback report — HerComeback AI" },
      {
        name: "description",
        content:
          "Your personalised career comeback report: transferable skills, competency mapping, courses, certifications, LinkedIn optimisation, interview preparation and a 30/60/90-day plan.",
      },
      {
        property: "og:title",
        content: "Your comeback report — HerComeback AI",
      },
      {
        property: "og:description",
        content:
          "Explore your personalised HerComeback AI career comeback report.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),
  component: DashboardPage,
});

// --------------------------------------------------
// DASHBOARD PAGE
// --------------------------------------------------

function DashboardPage() {
  const report = getReport();

  const [submission, setSubmission] =
    useState<StoredSubmission | null>(null);

  useEffect(() => {
    setSubmission(readSubmission());
  }, []);

  return (
    <div className="comeback-report container-page py-10 md:py-14">

      {/* DEMONSTRATION NOTICE */}

      {report.isDemo && (
        <div
          role="note"
          className="mb-8 flex flex-col gap-3 rounded-2xl border border-validate/40 bg-validate-soft p-4 sm:flex-row sm:items-center sm:p-5"
        >
          <Badge variant="demo" className="w-fit">
            Demonstration
          </Badge>

          <p className="flex-1 text-sm text-foreground">
            This is{" "}
            <strong>
              sample data for a fictional person
            </strong>
            , shown to illustrate the report.
            AI analysis isn't connected yet, so{" "}
            {submission
              ? "your resume has not been analysed"
              : "no real resume has been analysed"}
            .
          </p>
        </div>
      )}

      {/* REPORT HEADER */}

      <div className="report-heading mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="report-print-brand hidden font-display text-xl text-primary">
            HerComeback AI
          </p>
          <p className="eyebrow text-teal">
            Comeback report
          </p>

          <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-3xl font-medium sm:text-4xl">
            {report.candidateName} →{" "}
            <span className="text-primary">
              {report.targetRole}
            </span>
          </h1>
            <Button
              type="button"
              className="report-print-hide shrink-0"
              title="Open the print dialog, then choose Save as PDF"
              onClick={() => window.print()}
            >
              <Download aria-hidden="true" /> Download PDF
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            {report.industry && (
              <>
                Industry: {report.industry} ·{" "}
              </>
            )}
            {report.generatedAt}
          </p>
        </div>

        {submission && (
          <div className="report-print-hide rounded-2xl border border-border bg-card p-4 text-sm shadow-soft md:max-w-xs">
            <p className="font-semibold">
              You entered
            </p>

            <p className="mt-1 text-muted-foreground">
              Role:{" "}
              <span className="text-foreground">
                {submission.targetRole}
              </span>

              {submission.industry && (
                <> · {submission.industry}</>
              )}
            </p>

            <p className="text-muted-foreground">
              Resume:{" "}
              {submission.resumeSource === "upload"
                ? submission.fileName
                : "pasted text"}{" "}
              (not uploaded)
            </p>

            <Button
              variant="ghost"
              size="sm"
              className="mt-2 -ml-2 text-destructive hover:text-destructive"
              onClick={() => {
                deleteAllLocalData();
                setSubmission(null);

                toast.success(
                  "Your details have been deleted from this browser.",
                );
              }}
            >
              <Trash2 /> Delete my data
            </Button>
          </div>
        )}
      </div>

      {/* LEGEND */}

      <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-secondary/50 p-4 text-sm">
        <Info className="size-4 text-muted-foreground" />

        <span className="font-medium">
          How to read this:
        </span>

        <span className="inline-flex items-center gap-2">
          <SourceBadge source="resume" />
          backed by text in the resume
        </span>

        <span className="inline-flex items-center gap-2">
          <SourceBadge source="inferred" />
          a suggestion to confirm — not a fact
        </span>
      </div>

      {/* MAIN REPORT LAYOUT */}

      <div className="report-layout grid gap-8 lg:grid-cols-[13rem_1fr]">
        <aside>
          <ReportNav />
        </aside>

        <div className="min-w-0 space-y-6">

          {/* RESUME SUMMARY */}

          <ReportSection
            id="summary"
            icon={FileText}
            title="Resume summary"
            description="What the resume says, in brief."
          >
            <div className="grid gap-6 md:grid-cols-[1fr_16rem]">
              <div className="space-y-3">
                <p className="font-display text-lg">
                  {report.summary.headline}
                </p>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {report.summary.overview}
                </p>

                <ul className="space-y-2 pt-2">
                  {report.summary.previousRoles.map((r) => (
                    <li
                      key={r.title}
                      className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl bg-secondary/60 px-4 py-3 text-sm"
                    >
                      <span>
                        <strong>{r.title}</strong> ·{" "}
                        {r.organisation}
                      </span>

                      <span className="text-muted-foreground">
                        {r.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="space-y-3 rounded-xl border border-border p-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">
                    Experience
                  </dt>

                  <dd className="font-medium">
                    {report.summary.yearsExperience}
                  </dd>
                </div>

                <div>
                  <dt className="text-muted-foreground">
                    Career break
                  </dt>

                  <dd className="font-medium">
                    {report.summary.careerBreak}
                  </dd>
                </div>

                <div>
                  <dt className="text-muted-foreground">
                    Education
                  </dt>

                  <dd className="font-medium">
                    {report.summary.education.join(", ")}
                  </dd>
                </div>
              </dl>
            </div>
          </ReportSection>

          {/* TRANSFERABLE SKILLS */}

          <ReportSection
            id="transferable"
            icon={Sparkles}
            title="Transferable skills"
            description="Skills from previous work, with the evidence behind each one."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {report.transferableSkills.map((s) => (
                <article
                  key={s.skill}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-background/50 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-sans text-base font-semibold">
                      {s.skill}
                    </h3>

                    <SourceBadge source={s.source} />
                  </div>

                  <blockquote className="border-l-2 border-teal pl-3 text-sm italic text-accent-foreground">
                    {s.evidence}
                  </blockquote>

                  <p className="text-xs text-muted-foreground">
                    From: {s.fromRole}
                  </p>

                  <p className="text-sm">
                    {s.relevance}
                  </p>
                </article>
              ))}
            </div>
          </ReportSection>

          {/* COMPETENCY MAPPING */}

          <ReportSection
            id="mapping"
            icon={Layers}
            title="Target-role competency mapping"
            description={`How the resume lines up with what a ${report.targetRole} typically needs. Skills not mentioned are marked "needs validation", never assumed missing.`}
          >
            <CompetencyMap
              competencies={report.competencies}
            />
          </ReportSection>

          {/* FREE COURSES */}

          <ReportSection
            id="courses"
            icon={BookOpen}
            title="Free courses"
            description="Free to take. Check each provider for current details."
          >
            <ul className="grid gap-3 md:grid-cols-2">
              {report.freeCourses.map((c) => (
                <li
                  key={c.title}
                  className="flex flex-col gap-2 rounded-xl border border-border bg-background/50 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">
                        {c.title}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {c.provider} · {c.duration}
                      </p>
                    </div>

                    <Badge variant="free">
                      Free
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {c.covers}
                  </p>

                  {c.note && (
                    <p className="text-xs font-medium text-validate">
                      {c.note}
                    </p>
                  )}

                  {c.url && (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                      Search on {c.provider}
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </ReportSection>

          {/* OPTIONAL CERTIFICATIONS */}

          <ReportSection
            id="certifications"
            icon={Award}
            title="Optional certifications"
            description="Not required to get started. Fees shown are approximate — confirm on the provider's site."
          >
            <ul className="space-y-3">
              {report.certifications.map((c) => (
                <li
                  key={c.title}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-background/50 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {c.title}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {c.provider}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {c.optionalBecause}
                    </p>

                    {c.url && (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        Official certification page
                        <ExternalLink className="size-3.5" />
                      </a>
                    )}
                  </div>

                  <Badge
                    variant="paid"
                    className="w-fit shrink-0 whitespace-normal text-left sm:max-w-56"
                  >
                    {c.fee}
                  </Badge>
                </li>
              ))}
            </ul>
          </ReportSection>

          {/* PRACTICAL PORTFOLIO PROJECTS */}

          <ReportSection
            id="projects"
            icon={FolderKanban}
            title="Practical portfolio projects"
            description="Small projects that turn 'needs validation' into proof. Build them, document your work and add the results to your portfolio."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {report.portfolioProjects.map((p) => {
                const resources = getProjectResources(
                  p.title,
                  p.description,
                  report.targetRole,
                );

                return (
                  <article
                    key={p.title}
                    className="flex flex-col gap-3 rounded-xl border border-border bg-background/50 p-4"
                  >
                    <h3 className="font-sans text-base font-semibold">
                      {p.title}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {p.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {p.proves.map((x) => (
                        <Badge
                          key={x}
                          variant="transferable"
                        >
                          {x}
                        </Badge>
                      ))}
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Effort: {p.effort}
                    </p>

                    <div className="mt-1 border-t border-border pt-3">
                      <p className="mb-2 text-sm font-semibold">
                        Practical resources
                      </p>

                      <ul className="space-y-2">
                        {resources.map((resource) => (
                          <li key={resource.url}>
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                            >
                              {resource.label}
                              <ExternalLink className="size-3.5" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </ReportSection>

          {/* RESUME IMPROVEMENTS */}

          <ReportSection
            id="improvements"
            icon={PenLine}
            title="Suggested resume improvements"
            description="Changes to wording and structure only — never adding things you haven't done."
          >
            <ol className="space-y-3">
              {report.resumeImprovements.map((r, i) => (
                <li
                  key={r.area}
                  className="flex gap-4 rounded-xl bg-secondary/60 p-4"
                >
                  <span className="font-display text-2xl text-primary">
                    {i + 1}
                  </span>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {r.area}
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {r.suggestion}
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {r.why}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </ReportSection>

          {/* 30/60/90-DAY ROADMAP */}

          <ReportSection
            id="roadmap"
            icon={CalendarRange}
            title="Your 30/60/90-day comeback roadmap"
          >
            <ol className="grid gap-4 md:grid-cols-3">
              {report.roadmap.map((phase, i) => (
                <li
                  key={phase.label}
                  className="relative rounded-xl border border-border bg-background/50 p-5"
                >
                  <span
                    className={
                      i === 0
                        ? "eyebrow text-teal"
                        : i === 1
                          ? "eyebrow text-primary"
                          : "eyebrow text-validate"
                    }
                  >
                    {phase.label}
                  </span>

                  <p className="mt-1 font-display text-xl">
                    {phase.focus}
                  </p>

                  <ul className="mt-3 space-y-2 text-sm">
                    {phase.actions.map((a) => (
                      <li
                        key={a}
                        className="flex gap-2"
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </ReportSection>

          {/* LINKEDIN OPTIMISATION */}

          <ReportSection
            id="linkedin"
            icon={Linkedin}
            title="LinkedIn profile optimisation"
            description="Build a professional LinkedIn presence aligned with your target role."
          >
            <div className="space-y-4">
              <div>
                <p className="eyebrow">
                  Suggested headline
                </p>

                <p className="mt-2 text-sm">
                  {report.linkedInOptimisation.headline}
                </p>
              </div>

              <div>
                <p className="eyebrow">
                  About section
                </p>

                <p className="mt-2 whitespace-pre-line text-sm">
                  {report.linkedInOptimisation.aboutSection}
                </p>
              </div>

              <div>
                <p className="eyebrow">
                  Skills to highlight
                </p>

                <ul className="mt-2 flex flex-wrap gap-2">
                  {report.linkedInOptimisation.skillsToHighlight.map(
                    (skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-border px-3 py-1 text-sm"
                      >
                        {skill}
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <div>
                <p className="eyebrow">
                  Profile improvement actions
                </p>

                <ul className="mt-2 space-y-2 text-sm">
                  {report.linkedInOptimisation.profileActions.map(
                    (action) => (
                      <li key={action}>
                        • {action}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </ReportSection>

          {/* INTERVIEW PREPARATION */}

          <ReportSection
            id="interview"
            icon={MessagesSquare}
            title="Interview preparation"
            description="Prepare confidently with role-specific questions and practical guidance."
          >
            <div className="space-y-5">
              <div>
                <p className="eyebrow">
                  Likely interview questions
                </p>

                <div className="mt-3 space-y-4">
                  {report.interviewPreparation.likelyQuestions.map(
                    (item, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-border p-4"
                      >
                        <p className="font-medium">
                          {item.question}
                        </p>

                        <p className="mt-2 text-sm text-muted-foreground">
                          <strong>Why they ask:</strong>{" "}
                          {item.whyAsked}
                        </p>

                        <p className="mt-2 text-sm">
                          <strong>Answer guidance:</strong>{" "}
                          {item.answerGuidance}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div>
                <p className="eyebrow">
                  Addressing a career break
                </p>

                <p className="mt-2 text-sm">
                  {report.interviewPreparation.careerBreakGuidance}
                </p>
              </div>

              <div>
                <p className="eyebrow">
                  Preparation checklist
                </p>

                <ul className="mt-2 space-y-2 text-sm">
                  {report.interviewPreparation.preparationActions.map(
                    (action) => (
                      <li key={action}>
                        • {action}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </ReportSection>

          {/* RETURN TO ANALYSIS FORM */}

          <div className="report-print-hide flex flex-col items-start gap-3 rounded-2xl bg-ink-gradient p-6 text-ink-foreground sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm">
              Your career comeback journey starts here. Explore your personalised recommendations and next steps.
            </p>

            <Button
              asChild
              variant="onInk"
              className="rounded-full"
            >
              <Link to="/analyze">
                Go to the form
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}