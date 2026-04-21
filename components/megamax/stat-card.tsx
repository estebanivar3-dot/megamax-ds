import * as React from "react"
import { cn } from "@/lib/utils"

function StatCard({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-card"
      className={cn(
        "flex flex-col gap-2 rounded-xl bg-card p-4 ring-1 ring-foreground/10",
        className
      )}
      {...props}
    />
  )
}

function StatCardLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="stat-card-label"
      className={cn(
        "text-xs font-heading uppercase tracking-widest text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function StatCardValue({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="stat-card-value"
      className={cn(
        "text-3xl font-bold font-heading tracking-tight",
        className
      )}
      {...props}
    />
  )
}

function StatCardDelta({
  className,
  trend = "up",
  ...props
}: React.ComponentProps<"span"> & { trend?: "up" | "down" | "neutral" }) {
  return (
    <span
      data-slot="stat-card-delta"
      data-trend={trend}
      className={cn(
        "text-xs font-heading",
        trend === "up" && "text-chart-1",
        trend === "down" && "text-destructive",
        trend === "neutral" && "text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function StatCardProgress({
  className,
  value = 0,
  ...props
}: React.ComponentProps<"div"> & { value?: number }) {
  return (
    <div
      data-slot="stat-card-progress"
      className={cn("h-(--height-track) bg-muted rounded-full overflow-hidden", className)}
      {...props}
    >
      <div
        className="h-full bg-gradient-to-r from-primary to-chart-1 rounded-full transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}

export { StatCard, StatCardLabel, StatCardValue, StatCardDelta, StatCardProgress }
