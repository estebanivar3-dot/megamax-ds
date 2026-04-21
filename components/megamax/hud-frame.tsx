import * as React from "react"
import { cn } from "@/lib/utils"

function HudFrame({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hud-frame"
      className={cn(
        "relative bg-card p-6",
        className
      )}
      {...props}
    >
      {/* Corner brackets */}
      <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-primary" />
      <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-primary" />
      <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-primary" />
      <span className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-primary" />
      {props.children}
    </div>
  )
}

function HudFrameHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hud-frame-header"
      className={cn("flex items-center justify-between mb-4", className)}
      {...props}
    />
  )
}

function HudFrameTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="hud-frame-title"
      className={cn(
        "font-heading text-sm font-bold uppercase tracking-hud-wider",
        className
      )}
      {...props}
    />
  )
}

function HudFrameBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hud-frame-body"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function HudFrameFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hud-frame-footer"
      className={cn("flex items-center gap-2 mt-4 pt-4 border-t border-border", className)}
      {...props}
    />
  )
}

export { HudFrame, HudFrameHeader, HudFrameTitle, HudFrameBody, HudFrameFooter }
