import { ArrowLeft, FileText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "cn";

import { GithubIcon } from "@/components/github-icon";
import { Markdown } from "@/components/markdown";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getProject, projects } from "@/lib/projects";
import { getReadme, readmeSourceUrl } from "@/lib/readme";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const readme = await getReadme(project);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            all projects
          </Link>

          {/* ---------------- Project header ---------------- */}
          <header className="mt-8 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-mono text-3xl font-bold break-words tracking-tight sm:text-4xl">
                {project.name}
              </h1>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open on GitHub"
                title={project.githubUrl}
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "mt-1 shrink-0 rounded-sm",
                )}
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="text-base leading-relaxed text-muted-foreground">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-1.5">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="font-mono text-[10px] uppercase tracking-wider"
                >
                  {tag}
                </Badge>
              ))}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {readme?.source === "remote"
                  ? "readme fetched from github"
                  : readme
                    ? "readme from the monorepo"
                    : "no readme found"}
              </a>
            </div>

            <Separator />
          </header>

          {/* ---------------- README ---------------- */}
          {readme ? (
            <section className="mt-10">
              <Markdown content={readme.content} />
              <Separator className="mt-12" />
              <footer className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-muted-foreground">
                  source: {readme.path}
                </p>
                <a
                  href={readmeSourceUrl(project, readme.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs underline-offset-4 hover:text-foreground hover:underline"
                >
                  <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  view on github
                </a>
              </footer>
            </section>
          ) : (
            <section className="mt-10 border-2 border-dashed p-10 text-center">
              <FileText
                className="mx-auto mb-4 h-8 w-8 text-muted-foreground"
                aria-hidden="true"
              />
              <h2 className="font-mono text-lg font-bold">
                no readme here. yet.
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                This project doesn&apos;t have a README file yet — the story is
                still being written in code. Head over to the repository to see
                what it&apos;s about.
              </p>
              <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants(),
                    "mt-6 rounded-sm font-medium",
                  )}
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  open the repo
                </a>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}