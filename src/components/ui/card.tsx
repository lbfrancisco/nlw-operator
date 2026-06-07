import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const cardVariants = tv({
  base: "rounded-md border border-border p-5",
  variants: {
    surface: {
      true: "bg-surface",
      false: "bg-transparent",
    },
  },
  defaultVariants: {
    surface: false,
  },
});

export type CardProps = ComponentProps<"div"> &
  VariantProps<typeof cardVariants>;

export function Card({ className, surface, ...props }: CardProps) {
  return <div className={cardVariants({ surface, className })} {...props} />;
}
