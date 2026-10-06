import "server-only";

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { repo, repoRawUrl, type Project } from "./projects";

/** The site lives in `site/`, one level below the repo root. */
const repoRoot = path.resolve(process.cwd(), "..");

export type ReadmeResult = {
  content: string;
  source: "local" | "remote";
  path: string;
};

function readLocal(relPath: string): string | null {
  try {
    const absolute = path.resolve(repoRoot, relPath);
    if (existsSync(absolute)) {
      return readFileSync(absolute, "utf8");
    }
  } catch {
    // fall through to the next source
  }
  return null;
}

async function readRemote(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "cool-stuff-site" },
      cache: "no-store",
    });
    if (res.ok) {
      return await res.text();
    }
  } catch {
    // fall through to the next source
  }
  return null;
}

/**
 * Resolve a project's README content at build time.
 *
 * We deliberately do not use fallback docs. A project only resolves from a
 * real README source: local filesystem, GitHub raw copy, or the project's
 * own remote README URL.
 */
export async function getReadme(project: Project): Promise<ReadmeResult | null> {
  // 1. local filesystem
  for (const rel of project.readmeLocalPaths) {
    const content = readLocal(rel);
    if (content) return { content, source: "local", path: rel };
  }

  // 2. same paths, fetched from the GitHub copy of the repo
  for (const rel of project.readmeLocalPaths) {
    const content = await readRemote(repoRawUrl(rel));
    if (content) return { content, source: "remote", path: rel };
  }

  // 3. the project's own repo README (only when it lives outside this repo)
  if (project.readmeRemoteUrl) {
    const content = await readRemote(project.readmeRemoteUrl);
    if (content) {
      return { content, source: "remote", path: project.readmeRemoteUrl };
    }
  }

  return null;
}

/** Direct GitHub page for the file that a README was sourced from. */
export function readmeSourceUrl(project: Project, readmePath: string): string {
  if (readmePath.startsWith("http")) return readmePath;
  return `https://github.com/${repo.owner}/${repo.name}/blob/${repo.branch}/${readmePath}`;
}