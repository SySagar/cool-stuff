import "server-only";

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

/**
 * Registry of every project in the "cool stuff" monorepo.
 *
 * The list is discovered from the repo on disk instead of being manually copied,
 * while still allowing a small set of project-specific overrides for things like
 * custom GitHub URLs, friendly names, and richer descriptions.
 */

export const repo = {
  owner: "SySagar",
  name: "cool-stuff",
  branch: "main",
} as const;

export function repoTreeUrl(folder: string) {
  return `https://github.com/${repo.owner}/${repo.name}/tree/${repo.branch}/${folder}`;
}

export function repoRawUrl(relPath: string) {
  return `https://raw.githubusercontent.com/${repo.owner}/${repo.name}/${repo.branch}/${relPath}`;
}

export type Project = {
  /** URL-safe identifier (matches the folder name in the repo). */
  slug: string;
  /** Human friendly display name. */
  name: string;
  /** One-line description shown on cards and page headers. */
  tagline: string;
  /** Technical / conceptual tags. */
  tags: string[];
  /** "Exact GitHub repo" — icon links here. */
  githubUrl: string;
  /** Candidate README paths, resolved relative to the repo root, tried in order. */
  readmeLocalPaths: string[];
  /** Direct remote README URL (used when the project lives in its own repo). */
  readmeRemoteUrl?: string;
  /** Reserved for future use; intentionally empty to avoid fallback reads. */
  readmeLocalFallbacks?: [];
  /** Unix timestamp (seconds) of the folder's most recent commit, used for ordering. */
  lastUpdated: number;
};

const repoRoot = path.resolve(process.cwd(), "..");

const projectOverrides: Partial<Record<string, Partial<Project>>> = {
  SDUI: {
    name: "Server-Driven UI",
    tagline:
      "An architecture exploration where the server decides what the UI renders and the client just draws it.",
    tags: ["architecture", "react", "typescript", "express"],
  },
  "debounce-selection": {
    name: "debounce-selection",
    tagline: "A React playground for debouncing text-selection events.",
    tags: ["react", "vite", "performance"],
  },
  dns: {
    name: "dns",
    tagline: "A minimal DNS server in Node.js, built directly on raw UDP datagrams.",
    tags: ["node", "udp", "networking"],
  },
  "http-pooling": {
    name: "http-pooling",
    tagline:
      "HTTP connection pooling experiments — a NestJS service paired with a React client.",
    tags: ["nestjs", "react", "networking"],
  },
  "postgres-concurrent-indexing": {
    name: "postgres-concurrent-indexing",
    tagline:
      "A Go simulation of PostgreSQL's CREATE INDEX CONCURRENTLY — building an index without ever blocking concurrent writes.",
    tags: ["go", "postgres", "databases"],
    githubUrl: "https://github.com/SySagar/Postgres-Concurrent-Index-Simulation",
    readmeRemoteUrl:
      "https://raw.githubusercontent.com/SySagar/Postgres-Concurrent-Index-Simulation/master/README.md",
    readmeLocalFallbacks: [],
  },
  "pwa-caching": {
    name: "pwa-caching",
    tagline: "A PWA app-shell caching playground built with React + Vite.",
    tags: ["pwa", "react", "caching"],
  },
  "server-sent-events": {
    name: "server-sent-events",
    tagline:
      "Server-Sent Events end to end — a Node service streaming to a React frontend.",
    tags: ["node", "sse", "realtime"],
  },
  "tcp-server-in-go": {
    name: "tcp-server-in-go",
    tagline:
      "A bare-bones TCP server in Go — accept a connection, spawn a goroutine, repeat.",
    tags: ["go", "tcp", "networking"],
  },
  webRTC: {
    name: "webRTC",
    tagline:
      "A WebRTC playground — a WebSocket signaling server and a browser client.",
    tags: ["webrtc", "websockets", "realtime"],
  },
  "zip-compressor-webWorker": {
    name: "zip-compressor-webWorker",
    tagline:
      "Zip compression off the main thread with a Web Worker, in React + TypeScript.",
    tags: ["react", "web-worker", "compression"],
  },
};

function humanizeFolderName(folder: string) {
  return folder
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
}

function discoverProjectFolders() {
  try {
    const entries = readdirSync(repoRoot, { withFileTypes: true });

    return entries
      .filter(
        (entry) =>
          entry.isDirectory() &&
          !entry.name.startsWith(".") &&
          entry.name !== "site" &&
          entry.name !== "node_modules",
      )
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

function discoverReadmeCandidates(folder: string): string[] {
  const folderRoot = path.resolve(repoRoot, folder);
  if (!existsSync(folderRoot)) return [];

  const candidates = new Set<string>();
  const safePaths = [
    `${folder}/README.md`,
    `${folder}/README.MD`,
    `${folder}/readme.md`,
  ];

  for (const rel of safePaths) {
    if (existsSync(path.resolve(repoRoot, rel))) {
      candidates.add(rel);
    }
  }

  try {
    const nested = readdirSync(folderRoot, { withFileTypes: true });
    for (const entry of nested) {
      if (!entry.isDirectory()) continue;
      const subDir = entry.name;
      const nestedReadme = `${folder}/${subDir}/README.md`;
      if (existsSync(path.resolve(repoRoot, nestedReadme))) {
        candidates.add(nestedReadme);
      }
    }
  } catch {
    // ignore unreadable folders
  }

  return Array.from(candidates);
}

function lastCommitTimestamp(folder: string): number {
  try {
    const output = execFileSync(
      "git",
      ["log", "-1", "--format=%ct", "--", "."],
      {
        cwd: path.resolve(repoRoot, folder),
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      },
    ).trim();

    const timestamp = Number.parseInt(output, 10);
    return Number.isFinite(timestamp) ? timestamp : 0;
  } catch {
    return 0;
  }
}

function buildProject(folder: string): Project {
  const override = projectOverrides[folder] ?? {};
  const fallbackName = humanizeFolderName(folder) || folder;
  const readmeLocalPaths = override.readmeLocalPaths ?? discoverReadmeCandidates(folder);
  const readmeLocalFallbacks = override.readmeLocalFallbacks ?? [];

  return {
    slug: folder,
    lastUpdated: lastCommitTimestamp(folder),
    name: override.name ?? fallbackName,
    tagline:
      override.tagline ??
      `A software experiment in the ${repo.name} monorepo: ${fallbackName}.`,
    tags: override.tags ?? ["experiment", "code"],
    githubUrl: override.githubUrl ?? repoTreeUrl(folder),
    readmeLocalPaths,
    readmeRemoteUrl: override.readmeRemoteUrl,
    readmeLocalFallbacks,
  };
}

export const projects: Project[] = discoverProjectFolders()
  .map(buildProject)
  // Newest project (most recent commit) first; name breaks ties.
  .sort(
    (a, b) => b.lastUpdated - a.lastUpdated || a.name.localeCompare(b.name),
  );

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}