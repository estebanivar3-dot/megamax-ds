import * as React from "react"
import { cn } from "@/lib/utils"

function HudStatusBar({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hud-status-bar"
      className={cn(
        "relative flex items-center justify-between bg-card px-6 py-3",
        className
      )}
      {...props}
    >
      {/* Corner brackets - top-left and bottom-right */}
      <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-primary" />
      <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-primary" />
      {props.children}
    </div>
  )
}

function HudStatusBarTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="hud-status-bar-title"
      className={cn(
        "font-heading text-xs font-bold uppercase tracking-hud-wider",
        className
      )}
      {...props}
    />
  )
}

function HudStatusBarStat({
  className,
  color = "primary",
  ...props
}: React.ComponentProps<"span"> & {
  color?: "primary" | "amber" | "purple" | "green"
}) {
  return (
    <span
      data-slot="hud-status-bar-stat"
      className={cn(
        "font-heading text-mini uppercase tracking-hud-wider",
        color === "primary" && "text-primary",
        color === "amber" && "text-accent-amber",
        color === "purple" && "text-accent-purple",
        color === "green" && "text-accent-green",
        className
      )}
      {...props}
    />
  )
}

export { HudStatusBar, HudStatusBarTitle, HudStatusBarStat }
