import * as React from "react"
import { cn } from "@/lib/utils"

function InlineEditGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="inline-edit-group"
      className={cn("flex flex-col gap-6", className)}
      {...props}
    />
  )
}

function InlineEditField({
  className,
  label,
  ...props
}: React.ComponentProps<"div"> & { label: string }) {
  return (
    <div
      data-slot="inline-edit-field"
      className={cn("group/inline-edit flex flex-col gap-1", className)}
    >
      <span
        className={cn(
          "font-heading text-micro uppercase tracking-hud-wider transition-colors",
          "text-muted-foreground/60 group-has-[input:focus]/inline-edit:text-chart-2"
        )}
      >
        {label}
      </span>
      {props.children}
    </div>
  )
}

function InlineEditInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="inline-edit-input"
      className={cn(
        "w-full bg-transparent font-heading text-lg font-semibold text-foreground outline-none transition-colors",
        "pb-1 border-b border-dashed border-muted-foreground/20",
        "focus:border-solid focus:border-chart-2",
        "placeholder:text-muted-foreground/30",
        className
      )}
      {...props}
    />
  )
}

export { InlineEditGroup, InlineEditField, InlineEditInput }
