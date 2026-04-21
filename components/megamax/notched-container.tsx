import * as React from "react"
import { cn } from "@/lib/utils"

function NotchedContainer({
  className,
  notchSize = 24,
  ...props
}: React.ComponentProps<"div"> & { notchSize?: number }) {
  return (
    <div
      data-slot="notched-container"
      className={cn("relative bg-card p-7", className)}
      style={{
        clipPath: `polygon(0 0, calc(100% - ${notchSize}px) 0, 100% ${notchSize}px, 100% 100%, ${notchSize}px 100%, 0 calc(100% - ${notchSize}px))`,
      }}
      {...props}
    >
      {props.children}
    </div>
  )
}

export { NotchedContainer }
