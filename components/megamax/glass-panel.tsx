import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const glassPanelVariants = cva(
  "relative overflow-hidden rounded-xl text-foreground ring-1 ring-foreground/10",
  {
    variants: {
      variant: {
        default:
          "bg-card/50 backdrop-blur-xl backdrop-saturate-150",
        accent:
          "bg-accent-cyan-tint backdrop-blur-xl border-accent-cyan-muted",
        solid:
          "bg-card",
        frosted:
          "bg-background/30 backdrop-blur-2xl backdrop-saturate-200",
      },
      padding: {
        none: "",
        sm: "p-3",
        default: "p-4",
        lg: "p-6",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "default",
    },
  }
)

function GlassPanel({
  className,
  variant,
  padding,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof glassPanelVariants>) {
  return (
    <div
      data-slot="glass-panel"
      className={cn(glassPanelVariants({ variant, padding }), className)}
      {...props}
    />
  )
}

export { GlassPanel, glassPanelVariants }
