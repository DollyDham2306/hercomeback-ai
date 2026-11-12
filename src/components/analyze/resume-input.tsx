import { FileText, UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ACCEPTED_RESUME_EXTENSIONS, type ResumeInputMode } from "@/lib/analysis-input";

interface ResumeInputProps {
  mode: ResumeInputMode;
  onModeChange: (m: ResumeInputMode) => void;
  file: File | null;
  onFileChange: (f: File | null) => void;
  pastedText: string;
  onPastedTextChange: (t: string) => void;
  error?: string | undefined;
}

export function ResumeInput({ mode, onModeChange, file, onFileChange, pastedText, onPastedTextChange, error }: ResumeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <Tabs value={mode} onValueChange={(v) => onModeChange(v as ResumeInputMode)}>
      <TabsList className="grid w-full grid-cols-2 sm:w-80">
        <TabsTrigger value="upload">Upload file</TabsTrigger>
        <TabsTrigger value="paste">Paste text</TabsTrigger>
      </TabsList>

      <TabsContent value="upload" className="mt-4">
        {file ? (
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-secondary/60 p-4">
            <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
              <FileText className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{file.name}</p>
              <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(0)} KB · stays on your device</p>
            </div>
            <Button type="button" variant="ghost" size="icon" onClick={() => onFileChange(null)} aria-label="Remove file">
              <X />
            </Button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              const f = e.dataTransfer.files?.[0];
              if (f) onFileChange(f);
            }}
            aria-invalid={!!error}
            className={cn(
              "flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-input bg-card px-6 py-10 text-center transition-colors hover:border-primary/50 hover:bg-primary-soft/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              dragging && "border-primary bg-primary-soft/40",
              error && "border-destructive/60",
            )}
          >
            <span className="grid size-12 place-items-center rounded-full bg-teal-soft text-teal">
              <UploadCloud className="size-6" />
            </span>
            <span className="font-medium">Drop your resume here, or click to browse</span>
            <span className="text-xs text-muted-foreground">PDF or DOCX · up to 5 MB</span>
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={[...ACCEPTED_RESUME_EXTENSIONS, "application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].join(",")}
          className="sr-only"
          aria-label="Resume file"
          onChange={(e) => {
            onFileChange(e.target.files?.[0] ?? null);
            e.target.value = "";
          }}
        />
      </TabsContent>

      <TabsContent value="paste" className="mt-4">
        <Textarea
          value={pastedText}
          onChange={(e) => onPastedTextChange(e.target.value)}
          placeholder="Paste your resume text here — work history, volunteering, education, skills…"
          aria-label="Resume text"
          aria-invalid={!!error}
          className="min-h-56 rounded-2xl bg-card p-4 text-sm leading-relaxed"
        />
        <p className="mt-2 text-right text-xs text-muted-foreground">{pastedText.trim().length.toLocaleString()} characters</p>
      </TabsContent>

      {error && <p className="mt-2 text-sm font-medium text-destructive">{error}</p>}
    </Tabs>
  );
}
