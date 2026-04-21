"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

function Checkbox({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  variant?: "default" | "hud"
}) {
  if (variant === "hud") {
    return (
      <CheckboxPrimitive.Root
        data-slot="checkbox"
        className={cn(
          "peer relative flex size-4 shrink-0 items-center justify-center transition-colors outline-none",
          "after:absolute after:-inset-x-3 after:-inset-y-2",
          "focus-visible:ring-3 focus-visible:ring-chart-2/30",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "data-unchecked:text-muted-foreground/30",
          "data-checked:text-chart-2",
          className
        )}
        {...props}
      >
        {/* Corner brackets */}
        <span className="absolute top-0 left-0 h-1.5 w-1.5 border-t border-l border-current" />
        <span className="absolute top-0 right-0 h-1.5 w-1.5 border-t border-r border-current" />
        <span className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b border-l border-current" />
        <span className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-current" />
        <CheckboxPrimitive.Indicator
          data-slot="checkbox-indicator"
          className="grid place-content-center text-current [&>svg]:size-3"
        >
          <CheckIcon strokeWidth={3} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    )
  }

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center border border-border bg-transparent transition-colors outline-none",
        "after:absolute after:-inset-x-3 after:-inset-y-2",
        "focus-visible:border-chart-2 focus-visible:ring-3 focus-visible:ring-chart-2/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-checked:border-primary data-checked:text-chart-2",
        "data-unchecked:text-muted-foreground/20",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current [&>svg]:size-3"
      >
        <CheckIcon strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
