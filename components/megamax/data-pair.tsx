import * as React from "react"
import { cn } from "@/lib/utils"

function DataPair({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-pair"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    />
  )
}

function DataPairLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="data-pair-label"
      className={cn(
        "font-heading text-micro uppercase tracking-hud-wider text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function DataPairValue({
  className,
  accent = false,
  large = false,
  ...props
}: React.ComponentProps<"span"> & { accent?: boolean; large?: boolean }) {
  return (
    <span
      data-slot="data-pair-value"
      className={cn(
        "font-heading font-semibold",
        large ? "text-xl" : "text-sm",
        accent ? "text-primary" : "text-foreground",
        className
      )}
      {...props}
    />
  )
}

function DataPairInline({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-pair-inline"
      className={cn("flex justify-between items-center py-2 border-b border-border last:border-0", className)}
      {...props}
    />
  )
}

export { DataPair, DataPairLabel, DataPairValue, DataPairInline }
