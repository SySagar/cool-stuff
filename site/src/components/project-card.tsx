import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { GithubIcon } from "@/components/github-icon";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group flex flex-col gap-0 border-2 p-0 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-foreground">
      <CardHeader className="border-b p-4">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="font-mono text-sm leading-snug tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              className="underline-offset-4 group-hover:underline"
            >
              {project.name}
            </Link>
          </CardTitle>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} on GitHub`}
            title={`${project.name} on GitHub`}
            className="mt-0.5 shrink-0 text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 p-4">
        <CardDescription className="text-sm leading-relaxed">
          {project.tagline}
        </CardDescription>
        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="font-mono text-[10px] uppercase tracking-wider"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Read the README for ${project.name}`}
            className="shrink-0 rounded border border-border p-1.5 text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}