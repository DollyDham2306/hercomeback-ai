import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, GraduationCap, Map, ScanSearch, ShieldCheck, Sparkles } from "lucide-react";

import heroImage from "@/assets/hero-comeback.jpg";
import { Button } from "@/components/ui/button";
import { FeatureSection } from "@/components/landing/feature-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HerComeback AI — Your next chapter starts here" },
      {
        name: "description",
        content:
          "An AI-powered career re-entry platform for women returning to work: transferable skills, honest skill gap analysis, free courses and a personalised roadmap.",
      },
      { property: "og:title", content: "HerComeback AI — Your next chapter starts here" },
      {
        property: "og:description",
        content: "Your experience still matters. Map your skills, close real gaps with free training, and plan your comeback.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const BENEFITS = [
  { icon: Sparkles, title: "See what you already bring", body: "Years of work, volunteering and running a household leave real skills. We surface them — with the evidence." },
  { icon: ShieldCheck, title: "Honest, never invented", body: "Every insight is labelled as resume evidence or AI suggestion. Nothing is made up about you." },
  { icon: GraduationCap, title: "Free-first learning", body: "Free courses come first. Any paid certification is optional and its fee is shown up front." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="container-page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-rise space-y-7">
            <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-teal">
              <span className="size-1.5 rounded-full bg-teal" /> Career re-entry, made clear
            </p>
            <h1 className="text-4xl font-medium leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Your experience still matters.{" "}
              <em className="font-normal text-primary">Your next chapter starts here.</em>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              HerComeback AI reads your resume alongside the role you want, then shows your transferable skills, the gaps
              that genuinely matter, free ways to close them, and a realistic 90-day plan back to work.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <Link to="/analyze">
                  Start My Career Comeback <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="bg-card/60">
                <Link to="/dashboard">See a sample report</Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">Free to use · Two simple inputs · You can delete your data any time</p>
          </div>
          <div className="relative animate-rise [animation-delay:150ms]">
            <div className="overflow-hidden rounded-[2rem] border border-border shadow-lift">
              <img
                src={heroImage}
                alt="A woman smiling at her desk, planning her return to work"
                width={1280}
                height={1408}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-64 rounded-2xl border border-border bg-card p-4 shadow-soft sm:block">
              <p className="eyebrow text-teal">Transferable skill</p>
              <p className="mt-1 font-display text-lg">Stakeholder communication</p>
              <p className="mt-1 text-xs text-muted-foreground">Evidence: “Main contact between staff and client accounts.”</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-page py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-primary">Why HerComeback</p>
          <h2 className="mt-3 text-3xl font-medium sm:text-4xl">A career break isn't a blank page</h2>
          <p className="mt-4 text-muted-foreground">
            Most tools treat time away as a gap. We start from what you've done and help you translate it for the job you want next.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature sections */}
      <div className="space-y-6">
        <FeatureSection
          id="transferable-skills"
          icon={Sparkles}
          eyebrow="Transferable skills"
          title="Your past work, translated for your next role"
          body="We pull skills from your previous jobs, volunteering and side projects — and quote the line from your resume that proves each one."
          points={["Evidence quoted from your resume", "Skills from paid and unpaid work", "Why each one matters for your target role"]}
        />
        <FeatureSection
          id="skill-gaps"
          icon={ScanSearch}
          eyebrow="Skill gap analysis"
          title="Real gaps, not assumed ones"
          body="If your resume doesn't mention a skill, we don't assume you lack it. We ask you to confirm it — and only flag genuine gaps and skills that need a refresh."
          points={["Demonstrated vs transferable", "Needs validation — not missing", "Genuine gaps and outdated tools"]}
          reverse
        />
        <FeatureSection
          id="free-learning"
          icon={GraduationCap}
          eyebrow="Free learning"
          title="Close gaps without spending a fortune"
          body="Hand-picked free courses from trusted providers, plus optional certifications with fees clearly shown so you can decide what's worth it."
          points={["Free courses first", "Paid certifications always optional", "Fees shown up front"]}
        />
        <FeatureSection
          id="roadmap"
          icon={Map}
          eyebrow="Personalised roadmap"
          title="A 30/60/90-day plan you can actually follow"
          body="Small, realistic steps: refresh, build proof with portfolio projects, then apply with confidence."
          points={["Week-by-week focus", "Portfolio project ideas", "Resume improvements"]}
          reverse
        />
      </div>

      {/* CTA */}
      <section className="container-page mt-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink-gradient px-6 py-14 text-center text-ink-foreground sm:px-12">
          <Compass className="mx-auto size-8 opacity-80" />
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium sm:text-4xl">Ready to see what you already bring?</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-foreground/80">
            Add your resume and the role you're aiming for. It takes about two minutes.
          </p>
          <Button asChild variant="onInk" size="xl" className="mt-8">
            <Link to="/analyze">
              Start My Career Comeback <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
