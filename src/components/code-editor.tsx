"use client";

import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { type EditorLanguage, highlightCode } from "@/lib/highlighter";

interface CodeEditorProps {
  value: string;
  onValueChange: (value: string) => void;
  lang?: EditorLanguage;
  placeholder?: string;
  className?: string;
}

/**
 * Editable code editor with live syntax highlighting: a transparent <textarea>
 * layered over a Shiki-highlighted view, kept in sync. Client Component.
 */
export function CodeEditor({
  value,
  onValueChange,
  lang = "javascript",
  placeholder,
  className,
}: CodeEditorProps) {
  const [html, setHtml] = useState("");
  const highlightRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let active = true;
    highlightCode(value, lang).then((next) => {
      if (active) setHtml(next);
    });
    return () => {
      active = false;
    };
  }, [value, lang]);

  function syncScroll() {
    if (!highlightRef.current || !textareaRef.current) return;
    highlightRef.current.scrollTop = textareaRef.current.scrollTop;
    highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
  }

  return (
    <div
      className={twMerge(
        "overflow-hidden rounded-md border border-border bg-input",
        className,
      )}
    >
      <div
        className="flex h-10 items-center gap-2 border-border border-b px-4"
        aria-hidden="true"
      >
        <span className="size-2.5 rounded-full bg-accent-red" />
        <span className="size-2.5 rounded-full bg-accent-amber" />
        <span className="size-2.5 rounded-full bg-accent-green" />
      </div>

      <div className="relative h-[360px]">
        <div
          ref={highlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-auto font-mono text-[13px] leading-relaxed [&_.shiki]:m-0 [&_.shiki]:whitespace-pre [&_.shiki]:bg-transparent [&_.shiki]:p-4"
          // Output is produced by Shiki from the editor's own value.
          // biome-ignore lint/security/noDangerouslySetInnerHtml: required to render Shiki output
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onScroll={syncScroll}
          spellCheck={false}
          wrap="off"
          placeholder={placeholder}
          className="absolute inset-0 size-full resize-none overflow-auto whitespace-pre bg-transparent p-4 font-mono text-[13px] text-transparent leading-relaxed caret-foreground outline-none placeholder:text-subtle-foreground"
        />
      </div>
    </div>
  );
}
