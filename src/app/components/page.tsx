import {
  AnalysisGrid,
  AnalysisIssue,
  AnalysisIssueDescription,
  AnalysisIssueSeverity,
  AnalysisIssueTitle,
  AnalysisRoot,
  AnalysisTitle,
} from "@/components/ui/analysis";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import {
  DiffLineContent,
  DiffLineMarker,
  DiffLineRoot,
} from "@/components/ui/diff-line";
import {
  ScoreRingMax,
  ScoreRingRoot,
  ScoreRingValue,
} from "@/components/ui/score-ring";
import { Switch } from "@/components/ui/switch";
import { TableRowCell, TableRowRoot } from "@/components/ui/table-row";

const buttonVariants = [
  "primary",
  "secondary",
  "ghost",
  "destructive",
] as const;
const buttonSizes = ["sm", "md", "lg"] as const;
const badgeVariants = ["critical", "warning", "good", "neutral"] as const;

const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`;

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-2 text-sm font-bold">
      <span className="text-accent-green">{"//"}</span>
      {children}
    </h2>
  );
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-background px-10 py-16 text-foreground">
      <div className="mx-auto flex max-w-4xl flex-col gap-16">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold">
            <span className="text-accent-green">{"//"}</span> component_library
          </h1>
          <p className="font-sans text-sm text-muted-foreground">
            Visual reference for every UI component and its variants.
          </p>
        </header>

        <section className="flex flex-col gap-6">
          <SectionTitle>buttons</SectionTitle>

          <Row label="variants">
            {buttonVariants.map((variant) => (
              <Button key={variant} variant={variant}>
                $ {variant}
              </Button>
            ))}
          </Row>

          <Row label="sizes">
            {buttonSizes.map((size) => (
              <Button key={size} size={size}>
                $ size_{size}
              </Button>
            ))}
          </Row>

          <Row label="states">
            <Button>$ default</Button>
            <Button disabled>$ disabled</Button>
          </Row>
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>badges</SectionTitle>

          <Row label="variants">
            {badgeVariants.map((variant) => (
              <Badge key={variant} variant={variant}>
                {variant}
              </Badge>
            ))}
          </Row>
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>switch</SectionTitle>

          <Row label="states">
            <label
              htmlFor="switch-roast"
              className="flex items-center gap-3 text-xs text-muted-foreground"
            >
              <Switch id="switch-roast" defaultChecked />
              roast mode
            </label>
            <label
              htmlFor="switch-off"
              className="flex items-center gap-3 text-xs text-muted-foreground"
            >
              <Switch id="switch-off" />
              off
            </label>
            <label
              htmlFor="switch-disabled"
              className="flex items-center gap-3 text-xs text-muted-foreground"
            >
              <Switch id="switch-disabled" disabled />
              disabled
            </label>
          </Row>
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>card</SectionTitle>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="flex max-w-md flex-col gap-3">
              <Badge variant="critical">critical</Badge>
              <p className="text-[13px]">using var instead of const/let</p>
              <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                The var keyword is function-scoped rather than block-scoped,
                which can lead to unexpected behavior and bugs.
              </p>
            </Card>
            <Card surface className="flex max-w-md flex-col gap-3">
              <Badge variant="good">good</Badge>
              <p className="text-[13px]">surface variant</p>
              <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                Same container with an elevated background fill.
              </p>
            </Card>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>code_block</SectionTitle>

          <CodeBlock
            className="max-w-xl"
            code={sampleCode}
            lang="javascript"
            fileName="calculate.js"
          />
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>diff_line</SectionTitle>

          <div className="max-w-xl overflow-hidden rounded-md border border-border">
            <DiffLineRoot variant="removed">
              <DiffLineMarker />
              <DiffLineContent>var total = 0;</DiffLineContent>
            </DiffLineRoot>
            <DiffLineRoot variant="added">
              <DiffLineMarker />
              <DiffLineContent>const total = 0;</DiffLineContent>
            </DiffLineRoot>
            <DiffLineRoot variant="context">
              <DiffLineMarker />
              <DiffLineContent>
                for (let i = 0; i &lt; items.length; i++) {"{"}
              </DiffLineContent>
            </DiffLineRoot>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>table_row</SectionTitle>

          <div className="max-w-2xl overflow-hidden rounded-md border border-border">
            <TableRowRoot>
              <TableRowCell className="w-10 text-subtle-foreground">
                #1
              </TableRowCell>
              <TableRowCell className="w-14 font-bold text-[13px] text-accent-red">
                2.1
              </TableRowCell>
              <TableRowCell grow className="truncate">
                function calculateTotal(items) {"{"} var total = 0; ...
              </TableRowCell>
              <TableRowCell className="w-24 text-subtle-foreground">
                javascript
              </TableRowCell>
            </TableRowRoot>
            <TableRowRoot>
              <TableRowCell className="w-10 text-subtle-foreground">
                #2
              </TableRowCell>
              <TableRowCell className="w-14 font-bold text-[13px] text-accent-amber">
                5.4
              </TableRowCell>
              <TableRowCell grow className="truncate">
                const sum = items.reduce(...)
              </TableRowCell>
              <TableRowCell className="w-24 text-subtle-foreground">
                typescript
              </TableRowCell>
            </TableRowRoot>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <SectionTitle>score_ring</SectionTitle>

          <div className="flex flex-wrap items-center gap-8">
            <ScoreRingRoot value={3.5}>
              <ScoreRingValue />
              <ScoreRingMax />
            </ScoreRingRoot>
          </div>
        </section>

        <AnalysisRoot>
          <AnalysisTitle>detailed_analysis</AnalysisTitle>
          <AnalysisGrid>
            <AnalysisIssue>
              <AnalysisIssueSeverity severity="critical" />
              <AnalysisIssueTitle>
                using var instead of const/let
              </AnalysisIssueTitle>
              <AnalysisIssueDescription>
                var is function-scoped and leads to hoisting bugs. use const by
                default, let when reassignment is needed.
              </AnalysisIssueDescription>
            </AnalysisIssue>
            <AnalysisIssue>
              <AnalysisIssueSeverity severity="warning" />
              <AnalysisIssueTitle>imperative loop pattern</AnalysisIssueTitle>
              <AnalysisIssueDescription>
                for loops are verbose and error-prone. use .reduce() or .map()
                for cleaner, functional transformations.
              </AnalysisIssueDescription>
            </AnalysisIssue>
            <AnalysisIssue>
              <AnalysisIssueSeverity severity="good" />
              <AnalysisIssueTitle>clear naming conventions</AnalysisIssueTitle>
              <AnalysisIssueDescription>
                calculateTotal and items are descriptive, self-documenting names
                that communicate intent without comments.
              </AnalysisIssueDescription>
            </AnalysisIssue>
            <AnalysisIssue>
              <AnalysisIssueSeverity severity="good" />
              <AnalysisIssueTitle>single responsibility</AnalysisIssueTitle>
              <AnalysisIssueDescription>
                the function does one thing well — calculates a total. no side
                effects, no mixed concerns, no hidden complexity.
              </AnalysisIssueDescription>
            </AnalysisIssue>
          </AnalysisGrid>
        </AnalysisRoot>
      </div>
    </main>
  );
}
