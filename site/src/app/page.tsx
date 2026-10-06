import { ArrowDownRight } from "lucide-react";
import Link from "next/link";
import { cn } from "cn";

import { GithubIcon } from "@/components/github-icon";
import { ProjectCard } from "@/components/project-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { projects, repo } from "@/lib/projects";

const stats = [
  { value: String(projects.length), label: "projects" },
  { value: "go,node,ts,js", label: "languages" },
  { value: "readmes", label: "rendered at build" },
  { value: "0 colors", label: "pure black & white" },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* ---------------- Hero ---------------- */}
        <section className="bg-grid  pb-28">
         
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                ~/cool-stuff — a live index of software experiments
              </p>

              <h1 className="max-w-[11.5ch] font-mono text-[clamp(3.4rem,10vw,10rem)] font-bold uppercase leading-[0.72] tracking-[-0.08em]">
                cool
                <span className="text-muted-foreground">:</span>
                stuff
                <span
                  aria-hidden="true"
                  className="inline-block h-[0.82em] w-[0.32em] translate-y-[0.08em] animate-blink bg-foreground"
                />
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Networking, realtime, databases, and frontend playgrounds —
                every idea crammed into a folder and documented straight from
                its <span className="font-mono text-foreground">README</span>.
                Each page here is generated from the project&apos;s own readme
                file, so what you read is what the repo says.
              </p>

             
            </div>
          
        </section>

        {/* ---------------- Project grid ---------------- */}
        <section id="projects" className="scroll-mt-20">
          <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
            <div className="mb-8 flex items-end justify-between gap-6">
              <div>
                <h2 className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
                  projects
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Pick one — every card is a folder in the monorepo, and every
                  page renders that folder&apos;s README.
                </p>
              </div>
              <span className="hidden shrink-0 font-mono text-xs text-muted-foreground sm:block">
                ({projects.length}) total
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}