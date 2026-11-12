import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="HerComeback AI home">
      <span className="grid size-8 place-items-center rounded-full bg-ink-gradient text-ink-foreground shadow-soft">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M4 17c3-1 5-4 6-8 1 4 3 7 6 8" strokeLinecap="round" />
          <path d="M14 7l3-3 3 3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-foreground">
        HerComeback <span className="text-teal">AI</span>
      </span>
    </Link>
  );
}
