import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">
            Helping women returning from a career break see what they already bring — and plan the next step with free resources.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm" aria-label="Footer">
          <Link to="/analyze" className="text-muted-foreground hover:text-foreground">Start analysis</Link>
          <Link to="/dashboard" className="text-muted-foreground hover:text-foreground">Career report</Link>
          <Link to="/privacy" className="text-muted-foreground hover:text-foreground">Privacy & your data</Link>
          <Link to="/privacy" hash="delete" className="text-muted-foreground hover:text-foreground">Delete my data</Link>
        </nav>
      </div>
      <div className="container-page border-t border-border py-5 text-xs text-muted-foreground">
        © {new Date().getFullYear()} HerComeback AI · Guidance, not a guarantee of employment.
      </div>
    </footer>
  );
}
