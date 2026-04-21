import * as React from "react"
import { cn } from "@/lib/utils"

function LogCard({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="log-card"
      className={cn(
        "glass overflow-hidden rounded-xl border-l-[3px] border-l-accent-green",
        className
      )}
      {...props}
    />
  )
}

function LogCardHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="log-card-header"
      className={cn(
        "flex items-center justify-between px-5 py-4 border-b border-foreground/4",
        className
      )}
      {...props}
    />
  )
}

function LogCardEvent({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="log-card-event"
      className={cn(
        "font-heading text-label text-accent-green flex items-center gap-2",
        className
      )}
      {...props}
    >
      <span className="size-1.5 rounded-full bg-accent-green" />
      {props.children}
    </span>
  )
}

function LogCardTimestamp({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="log-card-timestamp"
      className={cn(
        "font-heading text-micro text-muted-foreground/50",
        className
      )}
      {...props}
    />
  )
}

function LogCardBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="log-card-body"
      className={cn(
        "px-5 py-4 font-heading text-label text-muted-foreground leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

function LogCardLine({
  className,
  label,
  value,
  accent = false,
  ...props
}: React.ComponentProps<"div"> & {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div
      data-slot="log-card-line"
      className={cn("flex gap-2", className)}
      {...props}
    >
      <span className="text-muted-foreground/40">{label}:</span>
      <span className={accent ? "text-accent-green" : "text-muted-foreground"}>
        {value}
      </span>
    </div>
  )
}

export {
  LogCard,
  LogCardHeader,
  LogCardEvent,
  LogCardTimestamp,
  LogCardBody,
  LogCardLine,
}
