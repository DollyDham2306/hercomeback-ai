
import { createFileRoute } from "@tanstack/react-router";
import { EyeOff, FileLock2, ServerOff, Trash2, UserCheck } from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { deleteAllLocalData } from "@/lib/session-store";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy & your data - HerComeback AI" },
      {
        name: "description",
        content:
          "How HerComeback AI processes resumes, uses AI providers and handles your information.",
      },
    ],
  }),
  component: PrivacyPage,
});

const PRINCIPLES = [
  {
    icon: FileLock2,
    title: "Private resume processing",
    body:
      "Uploaded resumes are temporarily stored in private Vercel Blob storage for processing. They are not made publicly accessible.",
  },
  {
    icon: EyeOff,
    title: "AI-powered analysis",
    body:
      "Resume text, whether uploaded or pasted, is sent to Google's Gemini API to generate your personalised career report.",
  },
  {
    icon: ServerOff,
    title: "Temporary file handling",
    body:
      "Uploaded resume files are intended to be deleted after processing. If deletion fails, additional cleanup may be required.",
  },
  {
    icon: UserCheck,
    title: "Your report and information",
    body:
      "Your generated report is stored in your browser session. Information is not intended to be permanently stored in a HerComeback AI account or database.",
  },
];

function PrivacyPage() {
  return (
    <div className="container-page max-w-4xl py-12 md:py-16">
      <p className="eyebrow text-teal">Privacy & your data</p>

      <h1 className="mt-3 text-3xl font-medium sm:text-4xl">
        Your resume is personal. We treat it that way.
      </h1>

      <p className="mt-4 max-w-2xl text-muted-foreground">
        Your resume may contain personal and professional information.
        Here is how HerComeback AI is designed to process and handle it.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <Icon className="size-5 text-primary" />
            <h2 className="mt-3 font-sans text-base font-semibold">
              {title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-border bg-card p-5 text-sm">
        <h2 className="font-sans text-base font-semibold">
          Third-party services
        </h2>
        <p className="mt-2 text-muted-foreground">
          HerComeback AI uses Vercel Blob for temporary private file storage
          and Google's Gemini API for AI analysis. These providers process
          information under their applicable terms and privacy policies.
          Their retention and data-use practices may differ from ours.
        </p>
        <p className="mt-3 text-muted-foreground">
          Do not submit confidential or sensitive information unless you
          have reviewed the applicable provider terms and are comfortable
          with this processing.
        </p>
      </section>

      <section className="mt-10 rounded-2xl border border-border bg-card p-5 text-sm">
        <h2 className="font-sans text-base font-semibold">
          What happens to your report?
        </h2>
        <p className="mt-2 text-muted-foreground">
          The generated report is kept in your current browser session.
          Closing the session or clearing browser data may remove it.
          HerComeback AI does not currently provide permanent report
          storage through a user account.
        </p>
      </section>

      <section id="delete" className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h2 className="text-2xl font-medium">Delete my browser data</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This removes HerComeback AI information stored in this browser.
          It does not automatically delete information already processed
          by Vercel or Google.
        </p>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="mt-5 rounded-full">
              <Trash2 /> Delete my browser data
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Delete all browser data?
              </AlertDialogTitle>
              <AlertDialogDescription>
                This clears HerComeback AI information stored in this
                browser session and local storage. It cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  deleteAllLocalData();
                  toast.success("Your browser data has been deleted.");
                }}
              >
                Yes, delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </div>
  );
}
