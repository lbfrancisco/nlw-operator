import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-10 w-full border-border border-b bg-background/80 backdrop-blur">
      <nav className="flex h-14 w-full items-center justify-between px-10">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono"
          aria-label="devroast home"
        >
          <span className="font-bold text-accent-green text-xl">{">"}</span>
          <span className="font-medium text-foreground text-lg">devroast</span>
        </Link>

        <Link
          href="/components"
          className="font-mono text-muted-foreground text-[13px] transition-colors hover:text-foreground"
        >
          leaderboard
        </Link>
      </nav>
    </header>
  );
}
