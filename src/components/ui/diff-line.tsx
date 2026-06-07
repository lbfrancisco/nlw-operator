"use client";

import { type ComponentProps, createContext, useContext } from "react";
import { tv } from "tailwind-variants";

type DiffVariant = "added" | "removed" | "context";

const diffLine = tv({
  slots: {
    root: "flex w-full items-start gap-2 px-4 py-2 font-mono text-[13px]",
    marker: "shrink-0 select-none",
    content: "whitespace-pre-wrap wrap-break-word",
  },
  variants: {
    variant: {
      added: {
        root: "bg-[#0a1a0f]",
        marker: "text-accent-green",
        content: "text-foreground",
      },
      removed: {
        root: "bg-[#1a0a0a]",
        marker: "text-accent-red",
        content: "text-muted-foreground",
      },
      context: {
        root: "bg-transparent",
        marker: "text-subtle-foreground",
        content: "text-muted-foreground",
      },
    },
  },
  defaultVariants: {
    variant: "context",
  },
});

const MARKER_SYMBOL: Record<DiffVariant, string> = {
  added: "+",
  removed: "-",
  context: " ",
};

const DiffLineContext = createContext<DiffVariant>("context");

export type DiffLineRootProps = ComponentProps<"div"> & {
  variant?: DiffVariant;
};

function Root({ variant = "context", className, ...props }: DiffLineRootProps) {
  const { root } = diffLine({ variant });
  return (
    <DiffLineContext.Provider value={variant}>
      <div className={root({ className })} {...props} />
    </DiffLineContext.Provider>
  );
}
Root.displayName = "DiffLine.Root";

/** The +/- gutter symbol. Defaults to the symbol for the current variant. */
function Marker({ className, children, ...props }: ComponentProps<"span">) {
  const variant = useContext(DiffLineContext);
  const { marker } = diffLine({ variant });
  return (
    <span aria-hidden="true" className={marker({ className })} {...props}>
      {children ?? MARKER_SYMBOL[variant]}
    </span>
  );
}
Marker.displayName = "DiffLine.Marker";

function Content({ className, ...props }: ComponentProps<"span">) {
  const variant = useContext(DiffLineContext);
  const { content } = diffLine({ variant });
  return <span className={content({ className })} {...props} />;
}
Content.displayName = "DiffLine.Content";

export {
  Root as DiffLineRoot,
  Marker as DiffLineMarker,
  Content as DiffLineContent,
};
