import { twMerge } from "tailwind-merge";
import { type EditorLanguage, highlightCode } from "@/lib/highlighter";
import styles from "./code-block.module.css";

export interface CodeBlockProps {
  /** Source code to highlight. */
  code: string;
  /** Language grammar to use. */
  lang: EditorLanguage;
  /** Optional file name shown in the title bar. */
  fileName?: string;
  /** Show the line-number gutter. Defaults to `true`. */
  showLineNumbers?: boolean;
  className?: string;
}

/**
 * Server-only syntax-highlighted code block.
 *
 * Highlighting runs with Shiki (`vesper` theme) at render time on the server,
 * so no highlighter ships to the client. This is an async Server Component —
 * do not add "use client".
 */
export async function CodeBlock({
  code,
  lang,
  fileName,
  showLineNumbers = true,
  className,
}: CodeBlockProps) {
  const html = await highlightCode(code, lang);

  return (
    <div
      className={twMerge(
        "overflow-hidden rounded-md border border-border bg-input",
        className,
      )}
    >
      {fileName ? (
        <div className="flex h-10 items-center gap-3 border-border border-b px-4">
          <span className="flex gap-2" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-accent-red" />
            <span className="size-2.5 rounded-full bg-accent-amber" />
            <span className="size-2.5 rounded-full bg-accent-green" />
          </span>
          <span className="ml-auto font-mono text-subtle-foreground text-xs">
            {fileName}
          </span>
        </div>
      ) : null}

      <div
        className={twMerge(
          styles.code,
          showLineNumbers && styles.lineNumbers,
          "overflow-x-auto p-3 text-[13px] leading-relaxed",
        )}
        // Output is produced by Shiki on the server from trusted props.
        // biome-ignore lint/security/noDangerouslySetInnerHtml: required to render Shiki output
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
