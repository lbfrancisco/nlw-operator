import Link from "next/link";
import { LeaderboardCode } from "@/components/leaderboard-code";
import { RoastForm } from "@/components/roast-form";
import { buttonVariants } from "@/components/ui/button";
import { TableRowCell, TableRowRoot } from "@/components/ui/table-row";
import homeData from "@/data/home.json";
import type { EditorLanguage } from "@/lib/highlighter";

const { sampleCode, stats, leaderboard } = homeData;

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-6 py-20">
      {/* Hero */}
      <section className="flex w-full max-w-3xl flex-col gap-3">
        <h1 className="flex flex-wrap items-center gap-3 font-bold font-mono text-3xl text-foreground sm:text-4xl">
          <span className="text-accent-green">$</span>
          paste your code. get roasted.
        </h1>
        <p className="font-mono text-muted-foreground text-sm">
          {"// "}drop your code below and we'll rate it — brutally honest or
          full roast mode
        </p>
      </section>

      {/* Editor + actions */}
      <RoastForm initialCode={sampleCode} />

      {/* Footer hint */}
      <div className="flex items-center gap-6 font-mono text-subtle-foreground text-xs">
        <span>{stats.codesRoasted} codes roasted</span>
        <span aria-hidden="true">·</span>
        <span>avg score: {stats.avgScore}</span>
      </div>

      {/* Leaderboard preview */}
      <section className="mt-16 flex w-full flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-bold font-mono text-foreground text-sm">
            <span className="text-accent-green">{"//"}</span>
            shame_leaderboard
          </h2>
          <Link
            href="/components"
            className={buttonVariants({
              variant: "secondary",
              size: "sm",
              className: "text-muted-foreground",
            })}
          >
            $ view_all {">>"}
          </Link>
        </div>
        <p className="font-mono text-subtle-foreground text-[13px]">
          {"// "}the worst code on the internet, ranked by shame
        </p>

        <div className="overflow-hidden rounded-md border border-border">
          {/* Table header */}
          <TableRowRoot className="h-10 bg-surface py-0 font-medium text-subtle-foreground">
            <TableRowCell className="w-12">#</TableRowCell>
            <TableRowCell className="w-16">score</TableRowCell>
            <TableRowCell grow>code</TableRowCell>
            <TableRowCell className="w-24">lang</TableRowCell>
          </TableRowRoot>

          {/* Rows */}
          {leaderboard.map((entry) => (
            <TableRowRoot
              key={entry.rank}
              className="items-start last:border-b-0"
            >
              <TableRowCell
                className={
                  entry.rank === 1
                    ? "w-12 text-accent-amber"
                    : "w-12 text-muted-foreground"
                }
              >
                {entry.rank}
              </TableRowCell>
              <TableRowCell className="w-16 font-bold text-accent-red">
                {entry.score}
              </TableRowCell>
              <TableRowCell grow>
                <LeaderboardCode
                  lines={entry.lines}
                  lang={entry.lang as EditorLanguage}
                />
              </TableRowCell>
              <TableRowCell className="w-24 text-muted-foreground">
                {entry.lang}
              </TableRowCell>
            </TableRowRoot>
          ))}
        </div>

        <p className="text-center font-mono text-subtle-foreground text-xs">
          showing top {leaderboard.length} of {stats.codesRoasted} ·{" "}
          <Link
            href="/components"
            className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            view full leaderboard {">>"}
          </Link>
        </p>
      </section>
    </main>
  );
}
