import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const dotIndicatorVariants = cva(
  "inline-flex items-center gap-2.5 rounded-md bg-card border border-border px-4 py-2.5 font-heading text-xs tracking-hud-tight",
  {
    variants: {
      state: {
        connected: "text-foreground",
        syncing: "text-muted-foreground",
        offline: "text-muted-foreground/50 opacity-50",
      },
    },
    defaultVariants: {
      state: "connected",
    },
  }
)

function DotIndicator({
  className,
  state,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof dotIndicatorVariants>) {
  return (
    <div
      data-slot="dot-indicator"
      className={cn(dotIndicatorVariants({ state }), className)}
      {...props}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          state === "connected" && "bg-accent-green shadow-glow-xs shadow-accent-green/50",
          state === "syncing" && "bg-accent-amber shadow-glow-xs shadow-accent-amber/40",
          state === "offline" && "bg-muted-foreground/50"
        )}
      />
      {props.children}
    </div>
  )
}

export { DotIndicator, dotIndicatorVariants }
