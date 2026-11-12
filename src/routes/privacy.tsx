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
      { title: "Privacy & your data — HerComeback AI" },
      { name: "description", content: "How HerComeback AI treats your resume: private, never shared, not stored unless you choose, and deletable any time." },
      { property: "og:title", content: "Privacy & your data — HerComeback AI" },
      { property: "og:description", content: "Your resume is a sensitive document. Here's exactly how we handle it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

const PRINCIPLES = [
  { icon: FileLock2, title: "Private by default", body: "Your resume is never made public. Files are never placed anywhere others can open them." },
  { icon: EyeOff, title: "Only you see your report", body: "One person's data is never shown to another." },
  { icon: ServerOff, title: "No original kept", body: "We don't store your original resume file unless you explicitly choose to save it." },
  { icon: UserCheck, title: "Used for one purpose", body: "Your resume is processed only to create your report — never sold or used for advertising." },
];

function PrivacyPage() {
  return (
    <div className="container-page max-w-4xl py-12 md:py-16">
      <p className="eyebrow text-teal">Privacy & your data</p>
      <h1 className="mt-3 text-3xl font-medium sm:text-4xl">Your resume is personal. We treat it that way.</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        A resume holds your name, history and contact details. Here's exactly how HerComeback AI handles it.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <Icon className="size-5 text-primary" />
            <h2 className="mt-3 font-sans text-base font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-validate/30 bg-validate-soft p-5 text-sm">
        <h2 className="font-sans text-base font-semibold">Right now (preview)</h2>
        <p className="mt-1 text-foreground">
          AI analysis isn't switched on yet. When you use the form, your resume stays on your device — it isn't uploaded or read.
          Only your target role, optional industry and file name are remembered in this browser tab until you close it.
        </p>
      </section>

      <section id="delete" className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h2 className="text-2xl font-medium">Delete my data</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Removes everything HerComeback AI has saved about you in this browser. When accounts are added, this will also delete any
          saved resumes and reports.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="mt-5 rounded-full">
              <Trash2 /> Delete my data
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete all your data?</AlertDialogTitle>
              <AlertDialogDescription>This removes your saved role, industry and resume details. It can't be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  deleteAllLocalData();
                  toast.success("Your data has been deleted.");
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
