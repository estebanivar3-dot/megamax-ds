"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer relative inline-flex h-3.5 w-7 shrink-0 items-center rounded-full border border-border transition-colors outline-none",
        "focus-visible:border-chart-2 focus-visible:ring-3 focus-visible:ring-chart-2/30",
        "data-checked:bg-primary/30 data-checked:border-primary",
        "data-unchecked:bg-input/50",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none absolute block size-[18px] rounded-full border-2 transition-transform",
          "data-checked:left-[calc(100%-16px)] data-checked:bg-primary data-checked:border-primary data-checked:shadow-[0_0_8px] data-checked:shadow-primary/40",
          "data-unchecked:left-[-2px] data-unchecked:bg-card data-unchecked:border-border",
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
