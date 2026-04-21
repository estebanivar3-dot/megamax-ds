import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const gaugeVariants = cva("w-full", {
  variants: {
    variant: {
      continuous: "",
      segmented: "",
    },
    color: {
      green: "",
      purple: "",
      cyan: "",
      amber: "",
    },
  },
  defaultVariants: {
    variant: "continuous",
    color: "green",
  },
})

const colorMap = {
  green: "bg-accent-green",
  purple: "bg-accent-purple",
  cyan: "bg-primary",
  amber: "bg-accent-amber",
}

const segmentColorMap = {
  green: "bg-accent-green",
  purple: "bg-accent-purple",
  cyan: "bg-primary",
  amber: "bg-accent-amber",
}

function Gauge({
  className,
  value = 0,
  label,
  variant = "continuous",
  color = "green",
  segments = 10,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof gaugeVariants> & {
    value?: number
    label?: string
    segments?: number
  }) {
  const clampedValue = Math.min(100, Math.max(0, value))
  const filledSegments = Math.round((clampedValue / 100) * segments)

  return (
    <div
      data-slot="gauge"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      {label && (
        <div className="flex justify-between items-center">
          <span className="font-heading text-micro uppercase tracking-hud-wider text-muted-foreground">
            {label}
          </span>
          <span className="font-heading text-micro text-muted-foreground">
            {clampedValue}%
          </span>
        </div>
      )}
      {variant === "segmented" ? (
        <div className="flex gap-0.5">
          {Array.from({ length: segments }, (_, i) => (
            <div
              key={i}
              className={cn(
                "h-2 flex-1",
                i < filledSegments
                  ? segmentColorMap[color ?? "green"]
                  : "bg-muted"
              )}
            />
          ))}
        </div>
      ) : (
        <div className="h-(--height-track) bg-muted rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              colorMap[color ?? "green"]
            )}
            style={{ width: `${clampedValue}%` }}
          />
        </div>
      )}
    </div>
  )
}

export { Gauge, gaugeVariants }
