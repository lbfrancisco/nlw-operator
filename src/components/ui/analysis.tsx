import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

function Root({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={tv({ base: "flex flex-col gap-6" })({ className })}
      {...props}
    />
  );
}
Root.displayName = "Analysis.Root";

/** Section heading rendered as `// {children}`. */
function Title({ className, children, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={tv({
        base: "flex items-center gap-2 font-mono font-bold text-foreground text-sm",
      })({ className })}
      {...props}
    >
      <span className="text-accent-green">{"//"}</span>
      {children}
    </h2>
  );
}
Title.displayName = "Analysis.Title";

function Grid({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={tv({ base: "grid gap-5 sm:grid-cols-2" })({ className })}
      {...props}
    />
  );
}
Grid.displayName = "Analysis.Grid";

function Issue({ className, ...props }: ComponentProps<"article">) {
  return (
    <article
      className={tv({
        base: "flex flex-col gap-3 rounded-md border border-border p-5",
      })({ className })}
      {...props}
    />
  );
}
Issue.displayName = "Analysis.Issue";

const severityVariants = tv({
  base: "inline-flex items-center gap-2 font-mono font-medium text-xs",
  variants: {
    severity: {
      critical: "text-accent-red",
      warning: "text-accent-amber",
      good: "text-accent-green",
    },
  },
  defaultVariants: {
    severity: "critical",
  },
});

export type AnalysisIssueSeverityProps = ComponentProps<"span"> &
  VariantProps<typeof severityVariants>;

/** Severity tag (dot + label). Defaults the label text to the severity name. */
function IssueSeverity({
  className,
  severity = "critical",
  children,
  ...props
}: AnalysisIssueSeverityProps) {
  return (
    <span className={severityVariants({ severity, className })} {...props}>
      <span className="size-2 rounded-full bg-current" aria-hidden="true" />
      {children ?? severity}
    </span>
  );
}
IssueSeverity.displayName = "Analysis.IssueSeverity";

function IssueTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={tv({
        base: "font-medium font-mono text-[13px] text-foreground",
      })({ className })}
      {...props}
    />
  );
}
IssueTitle.displayName = "Analysis.IssueTitle";

function IssueDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={tv({
        base: "font-sans text-muted-foreground text-xs leading-relaxed",
      })({ className })}
      {...props}
    />
  );
}
IssueDescription.displayName = "Analysis.IssueDescription";

export {
  Root as AnalysisRoot,
  Title as AnalysisTitle,
  Grid as AnalysisGrid,
  Issue as AnalysisIssue,
  IssueSeverity as AnalysisIssueSeverity,
  IssueTitle as AnalysisIssueTitle,
  IssueDescription as AnalysisIssueDescription,
};
