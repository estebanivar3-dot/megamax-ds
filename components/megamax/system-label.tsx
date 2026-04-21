import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const systemLabelVariants = cva(
  "font-heading uppercase tracking-hud-wider",
  {
    variants: {
      variant: {
        default: "text-muted-foreground",
        active: "text-primary",
        bracketed: "text-muted-foreground tracking-hud-wide",
        comment: "text-muted-foreground/60 normal-case tracking-hud",
      },
      size: {
        default: "text-label",
        sm: "text-micro tracking-hud-widest",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function SystemLabel({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof systemLabelVariants>) {
  return (
    <span
      data-slot="system-label"
      className={cn(systemLabelVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { SystemLabel, systemLabelVariants }
