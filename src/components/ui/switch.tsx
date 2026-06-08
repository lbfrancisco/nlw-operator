"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";
import { tv } from "tailwind-variants";

const switchRoot = tv({
  base: [
    "relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center rounded-full p-0.75",
    "bg-border transition-colors outline-none",
    "data-checked:bg-accent-green",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ],
});

const switchThumb = tv({
  base: [
    "size-4 rounded-full bg-muted-foreground",
    "transition-[transform,background-color]",
    "data-checked:translate-x-4.5 data-checked:bg-background",
  ],
});

export type SwitchProps = Omit<
  ComponentProps<typeof BaseSwitch.Root>,
  "className"
> & {
  className?: string;
};

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root className={switchRoot({ className })} {...props}>
      <BaseSwitch.Thumb className={switchThumb()} />
    </BaseSwitch.Root>
  );
}
