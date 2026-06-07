import { type EditorLanguage, highlightCode } from "@/lib/highlighter";

interface LeaderboardCodeProps {
  lines: string[];
  lang: EditorLanguage;
}

/**
 * Inline, chrome-less syntax-highlighted snippet for the leaderboard rows.
 * Server Component — highlighting runs at render time.
 */
export async function LeaderboardCode({ lines, lang }: LeaderboardCodeProps) {
  const html = await highlightCode(lines.join("\n"), lang);

  return (
    <div
      className="overflow-hidden font-mono text-xs [&_.shiki]:m-0 [&_.shiki]:whitespace-pre [&_.shiki]:bg-transparent"
      // Output is produced by Shiki on the server from trusted props.
      // biome-ignore lint/security/noDangerouslySetInnerHtml: required to render Shiki output
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
