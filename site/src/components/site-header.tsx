import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { repo } from "@/lib/projects";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-mono text-sm font-medium tracking-tight underline-offset-4 hover:underline"
        >
          ~/cool-stuff
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href={`https://github.com/${repo.owner}/${repo.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline sm:inline"
          >
            github.com/{repo.owner}/{repo.name}
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}