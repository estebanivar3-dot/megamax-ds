import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-heading text-mini uppercase tracking-hud-wider",
  {
    variants: {
      status: {
        online: "text-accent-green bg-accent-green-tint border border-accent-green-muted shadow-glow-sm shadow-accent-green/10",
        processing: "text-accent-cyan bg-accent-cyan-tint border border-accent-cyan-muted shadow-glow-sm shadow-accent-cyan/10",
        syncing: "text-accent-purple bg-accent-purple-tint border border-accent-purple-muted shadow-glow-sm shadow-accent-purple/10",
        warning: "text-accent-amber bg-accent-amber-muted border border-accent-amber/20 shadow-glow-sm shadow-accent-amber/10",
        error: "text-accent-pink bg-accent-pink-muted border border-accent-pink/20 shadow-glow-sm shadow-accent-pink/10",
        offline: "text-muted-foreground bg-muted border border-border",
      },
    },
    defaultVariants: {
      status: "online",
    },
  }
)

function StatusBadge({
  className,
  status,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof statusBadgeVariants>) {
  return (
    <span
      data-slot="status-badge"
      className={cn(statusBadgeVariants({ status }), className)}
      {...props}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "online" && "bg-accent-green",
          status === "processing" && "bg-accent-cyan",
          status === "syncing" && "bg-accent-purple",
          status === "warning" && "bg-accent-amber",
          status === "error" && "bg-accent-pink",
          status === "offline" && "bg-muted-foreground/50"
        )}
      />
      {props.children}
    </span>
  )
}

export { StatusBadge, statusBadgeVariants }
