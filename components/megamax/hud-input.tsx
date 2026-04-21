import * as React from "react"
import { cn } from "@/lib/utils"

function HudInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="hud-input"
      className={cn(
        "w-full px-4 py-3 font-heading text-sm bg-input/10 border-2 border-input text-foreground outline-none transition-colors",
        "placeholder:text-muted-foreground/30 placeholder:uppercase",
        "focus:border-chart-2 focus:shadow-glow-sm focus:shadow-chart-2/15",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function HudInputGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hud-input-group"
      className={cn(
        "group/hud-input flex flex-col gap-2",
        // When the input inside is focused, the group gets this attribute via CSS
        "[&:has(input:focus)]:is([data-focused])",
        className
      )}
      {...props}
    />
  )
}

function HudInputHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hud-input-header"
      className={cn("flex items-center justify-between", className)}
      {...props}
    />
  )
}

function HudInputLabel({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="hud-input-label"
      className={cn(
        "font-heading text-mini uppercase tracking-hud-wider transition-colors",
        "text-muted-foreground/60 group-has-[input:focus]/hud-input:text-chart-2",
        className
      )}
      {...props}
    />
  )
}

function HudInputStatus({
  className,
  children,
  activeChildren,
  ...props
}: React.ComponentProps<"span"> & { activeChildren?: React.ReactNode }) {
  return (
    <span
      data-slot="hud-input-status"
      className={cn(
        "font-heading text-mini uppercase tracking-hud-wider transition-colors",
        "text-muted-foreground/40 group-has-[input:focus]/hud-input:text-primary",
        className
      )}
      {...props}
    >
      <span className="group-has-[input:focus]/hud-input:hidden">{children}</span>
      {activeChildren && (
        <span className="hidden group-has-[input:focus]/hud-input:inline">{activeChildren}</span>
      )}
    </span>
  )
}

export {
  HudInput,
  HudInputGroup,
  HudInputHeader,
  HudInputLabel,
  HudInputStatus,
}
