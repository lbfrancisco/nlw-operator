import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const buttonVariants = tv({
  base: [
    "inline-flex items-center justify-center gap-2",
    "cursor-pointer select-none whitespace-nowrap rounded-md font-mono",
    "transition-colors outline-none",
    "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  variants: {
    variant: {
      primary:
        "bg-accent-green font-medium text-background not-disabled:hover:bg-accent-green/90 focus-visible:ring-ring",
      secondary:
        "border border-border bg-transparent text-foreground not-disabled:hover:bg-elevated focus-visible:ring-ring",
      ghost:
        "bg-transparent text-muted-foreground not-disabled:hover:bg-surface not-disabled:hover:text-foreground focus-visible:ring-ring",
      destructive:
        "bg-accent-red font-medium text-foreground not-disabled:hover:bg-accent-red/90 focus-visible:ring-accent-red",
    },
    size: {
      sm: "px-3 py-1.5 text-xs",
      md: "px-6 py-2.5 text-[13px]",
      lg: "px-8 py-3 text-sm",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
