import {
  createBundledHighlighter,
  createSingletonShorthands,
} from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

/**
 * Fine-grained Shiki bundle: only the languages/theme we use, and the
 * JavaScript regex engine (no Oniguruma WASM) so it runs in the browser too.
 * Shared by server code blocks and the client code editor.
 */
const langs = {
  javascript: () => import("@shikijs/langs/javascript"),
  typescript: () => import("@shikijs/langs/typescript"),
  sql: () => import("@shikijs/langs/sql"),
};

const themes = {
  vesper: () => import("@shikijs/themes/vesper"),
};

export type EditorLanguage = keyof typeof langs;

const createHighlighter = createBundledHighlighter<
  EditorLanguage,
  keyof typeof themes
>({
  langs,
  themes,
  engine: () => createJavaScriptRegexEngine(),
});

const { codeToHtml } = createSingletonShorthands(createHighlighter);

/** Highlight code to HTML with the `vesper` theme, minus Shiki's own background. */
export function highlightCode(code: string, lang: EditorLanguage) {
  return codeToHtml(code, {
    lang,
    theme: "vesper",
    transformers: [
      {
        // Drop the inline background so our container's token color shows through.
        pre(node) {
          const style = String(node.properties.style ?? "");
          node.properties.style = style.replace(/background-color:[^;]+;?/, "");
        },
      },
    ],
  });
}
