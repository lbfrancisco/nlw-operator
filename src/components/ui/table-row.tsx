import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const rowVariants = tv({
  base: "flex w-full items-center gap-6 border-border border-b px-5 py-4 font-mono",
});

const cellVariants = tv({
  base: "text-muted-foreground text-xs",
  variants: {
    grow: {
      true: "min-w-0 flex-1",
      false: "shrink-0",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
  },
  defaultVariants: {
    grow: false,
    align: "left",
  },
});

export type TableRowRootProps = ComponentProps<"div">;

function Root({ className, ...props }: TableRowRootProps) {
  return <div className={rowVariants({ className })} {...props} />;
}
Root.displayName = "TableRow.Root";

export type TableRowCellProps = ComponentProps<"div"> &
  VariantProps<typeof cellVariants>;

/**
 * A row cell. Set a fixed width with a utility (e.g. `className="w-10"`) or use
 * `grow` to let the cell fill the remaining space.
 */
function Cell({ className, grow, align, ...props }: TableRowCellProps) {
  return (
    <div className={cellVariants({ grow, align, className })} {...props} />
  );
}
Cell.displayName = "TableRow.Cell";

export { Root as TableRowRoot, Cell as TableRowCell };
