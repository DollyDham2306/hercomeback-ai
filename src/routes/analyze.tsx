
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Lock } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { ResumeInput } from "@/components/analyze/resume-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  EXAMPLE_ROLES,
  validateAnalysisInput,
  type ResumeInputMode,
} from "@/lib/analysis-input";
import { generateCareerAnalysis } from "@/lib/report/analysis.functions";
import { processUploadedResume } from "@/lib/report/resume-processing.functions";
import { uploadResume } from "@/lib/report/resume-upload";
import { saveReport } from "@/lib/report/report-store";
import { saveSubmission } from "@/lib/session-store";

export const Route = createFileRoute("/analyze")({
  head: () => ({
    meta: [
      {
        title: "Start your career comeback - HerComeback AI",
      },
      {
        name: "description",
        content:
          "Add your resume and the role you're aiming for to get a career re-entry report.",
      },
      {
        property: "og:title",
        content: "Start your career comeback - HerComeback AI",
      },
      {
        property: "og:description",
        content: "Two simple inputs: your resume and the role you want next.",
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
  component: AnalyzePage,
});

type Errors = ReturnType<typeof validateAnalysisInput>;

function AnalyzePage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState<ResumeInputMode>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [industry, setIndustry] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isSubmitting) return;

    const found = validateAnalysisInput({
      mode,
      file: file
        ? {
            name: file.name,
            size: file.size,
            type: file.type,
          }
        : null,
      pastedText,
      targetRole,
      industry,
      consent,
    });

    setErrors(found);

    if (Object.keys(found).length > 0) return;

    setIsSubmitting(true);

    try {
      const commonData = {
        targetRole: targetRole.trim(),
        ...(industry.trim()
          ? { industry: industry.trim() }
          : {}),
      };

      let report;

      if (mode === "upload" && file) {
        toast.info("Uploading your resume...");

        const { uploadRef } = await uploadResume(file);

        toast.info("Analysing your resume with AI...");

        report = await processUploadedResume({
          data: {
            uploadRef,
            ...commonData,
          },
        });
      } else {
        toast.info("Analysing your resume with AI...");

        report = await generateCareerAnalysis({
          data: {
            resumeText: pastedText.trim(),
            ...commonData,
          },
        });
      }

      saveReport(report);

      saveSubmission({
        targetRole: targetRole.trim(),
        ...(industry.trim()
          ? { industry: industry.trim() }
          : {}),
        resumeSource: mode,
        ...(mode === "upload" && file
          ? { fileName: file.name }
          : {}),
        submittedAt: new Date().toISOString(),
      });

      toast.success("Your career comeback report is ready!");

      await navigate({ to: "/dashboard" });
    } catch (error) {
      console.error("Career analysis failed:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "We couldn't analyse your resume. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-hero">
      <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_20rem]">
        <form onSubmit={onSubmit} noValidate className="space-y-8">
          <div className="space-y-3">
            <p className="eyebrow text-teal">Your comeback analysis</p>

            <h1 className="text-3xl font-medium sm:text-4xl">
              Tell us where you've been - and where you're heading
            </h1>

            <p className="max-w-2xl text-muted-foreground">
              Just two things are needed. Everything else is optional.
            </p>
          </div>

          <fieldset className="space-y-4 rounded-[1.5rem] border border-border bg-card p-5 shadow-soft sm:p-7">
            <legend className="sr-only">Resume</legend>

            <div className="flex items-baseline gap-3">
              <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                1
              </span>

              <h2 className="text-xl font-medium">
                Your resume{" "}
                <span className="text-destructive" aria-hidden>
                  *
                </span>
              </h2>
            </div>

            <ResumeInput
              mode={mode}
              onModeChange={setMode}
              file={file}
              onFileChange={setFile}
              pastedText={pastedText}
              onPastedTextChange={setPastedText}
              error={errors.resume}
            />
          </fieldset>

          <fieldset className="space-y-5 rounded-[1.5rem] border border-border bg-card p-5 shadow-soft sm:p-7">
            <legend className="sr-only">Target role</legend>

            <div className="flex items-baseline gap-3">
              <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                2
              </span>

              <h2 className="text-xl font-medium">
                The role you're aiming for{" "}
                <span className="text-destructive" aria-hidden>
                  *
                </span>
              </h2>
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetRole">Aspiring role</Label>

              <Input
                id="targetRole"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Project Coordinator"
                maxLength={100}
                aria-invalid={!!errors.targetRole}
                className="h-11 rounded-xl bg-background"
              />

              {errors.targetRole && (
                <p className="text-sm font-medium text-destructive">
                  {errors.targetRole}
                </p>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                {EXAMPLE_ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setTargetRole(r)}
                    className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">
                Industry{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>

              <Input
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Healthcare, Tech, Non-profit"
                maxLength={80}
                className="h-11 rounded-xl bg-background"
              />

              {errors.industry && (
                <p className="text-sm font-medium text-destructive">
                  {errors.industry}
                </p>
              )}
            </div>
          </fieldset>

          <div className="space-y-4 rounded-[1.5rem] border border-border bg-secondary/60 p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <Checkbox
                id="consent"
                checked={consent}
                onCheckedChange={(v) => setConsent(v === true)}
                aria-invalid={!!errors.consent}
                className="mt-0.5"
              />

              <Label
                htmlFor="consent"
                className="text-sm font-normal leading-relaxed"
              >
                I understand that my uploaded resume will be temporarily
                stored in private Vercel Blob storage for processing, and
                its extracted text will be sent to Google's Gemini API for
                analysis. If I paste my resume, that text will be sent
                directly to Gemini. Uploaded files are intended to be
                deleted after processing. Third-party provider terms and
                privacy policies apply.{" "}
                <Link
                  to="/privacy"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Read the privacy notice
                </Link>
                .
              </Label>
            </div>

            {errors.consent && (
              <p className="text-sm font-medium text-destructive">
                {errors.consent}
              </p>
            )}

            <Button
              type="submit"
              variant="hero"
              size="xl"
              className="w-full sm:w-auto"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Analysing your resume..."
                : "Analyse my comeback"}

              {!isSubmitting && <ArrowRight />}
            </Button>
          </div>
        </form>

        <aside className="space-y-4 lg:pt-28">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <Lock className="size-5 text-teal" />

            <h3 className="mt-3 text-lg font-medium">
              Your resume, your control
            </h3>

            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Uploaded files use private storage</li>
              <li>Files are intended to be deleted after processing</li>
              <li>Generated reports stay in your browser session</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h3 className="text-lg font-medium">What you'll get</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Transferable skills with evidence, an honest gap analysis,
              free courses, optional certifications with fees, portfolio
              ideas and a 30/60/90-day plan.
            </p>

            <Link
              to="/dashboard"
              className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-4"
            >
              Preview a sample report
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
