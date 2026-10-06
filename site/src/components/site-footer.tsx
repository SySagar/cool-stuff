export function SiteFooter() {
  return (
    <footer className="border-t py-6">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-4 font-mono text-xs text-muted-foreground sm:px-6">
        <span>Sagar &copy;2026</span>
        <div className="flex items-center gap-3">
          <a
            href="https://x.com/SySagar2"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Twitter
          </a>
          <a
            href="https://cal.com/sy-sagar/quick-chat"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Hire me
          </a>
        </div>
      </div>
    </footer>
  );
}