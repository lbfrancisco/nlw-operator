"use client";

import { type ComponentProps, createContext, useContext, useId } from "react";
import { tv } from "tailwind-variants";

const VIEWBOX = 180;
const STROKE = 4;
const RADIUS = (VIEWBOX - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const scoreRing = tv({
  slots: {
    root: "relative inline-flex items-center justify-center",
    value: "font-bold text-5xl text-foreground leading-none",
    max: "text-base text-subtle-foreground leading-none",
  },
});

type ScoreRingContextValue = { value: number; max: number };

const ScoreRingContext = createContext<ScoreRingContextValue>({
  value: 0,
  max: 10,
});

export type ScoreRingRootProps = Omit<ComponentProps<"div">, "children"> & {
  value: number;
  max?: number;
  /** Rendered diameter in pixels. Defaults to 180. */
  size?: number;
  children?: React.ReactNode;
};

function Root({
  value,
  max = 10,
  size = 180,
  className,
  children,
  ...props
}: ScoreRingRootProps) {
  const { root } = scoreRing();
  const gradientId = useId();
  const progress = Math.min(Math.max(value / max, 0), 1);
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <ScoreRingContext.Provider value={{ value, max }}>
      <div
        className={root({ className })}
        style={{ width: size, height: size }}
        {...props}
      >
        <svg
          className="-rotate-90 absolute inset-0"
          width={size}
          height={size}
          viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
          role="img"
          aria-label={`Score ${value} out of ${max}`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-accent-green)" />
              <stop offset="100%" stopColor="var(--color-accent-amber)" />
            </linearGradient>
          </defs>
          <circle
            cx={VIEWBOX / 2}
            cy={VIEWBOX / 2}
            r={RADIUS}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth={STROKE}
          />
          <circle
            cx={VIEWBOX / 2}
            cy={VIEWBOX / 2}
            r={RADIUS}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="relative flex flex-col items-center justify-center gap-0.5">
          {children}
        </div>
      </div>
    </ScoreRingContext.Provider>
  );
}
Root.displayName = "ScoreRing.Root";

/** The score number. Defaults to the `value` passed to Root. */
function Value({ className, children, ...props }: ComponentProps<"span">) {
  const { value } = useContext(ScoreRingContext);
  const { value: valueSlot } = scoreRing();
  return (
    <span className={valueSlot({ className })} {...props}>
      {children ?? value}
    </span>
  );
}
Value.displayName = "ScoreRing.Value";

/** The denominator, e.g. "/10". Defaults to `/{max}`. */
function Max({ className, children, ...props }: ComponentProps<"span">) {
  const { max } = useContext(ScoreRingContext);
  const { max: maxSlot } = scoreRing();
  return (
    <span className={maxSlot({ className })} {...props}>
      {children ?? `/${max}`}
    </span>
  );
}
Max.displayName = "ScoreRing.Max";

export { Root as ScoreRingRoot, Value as ScoreRingValue, Max as ScoreRingMax };
