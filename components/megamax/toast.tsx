import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const toastVariants = cva(
  "glass rounded-xl px-4 py-3 flex justify-between items-center",
  {
    variants: {
      variant: {
        success: "border-accent-green/20 shadow-glow-md shadow-accent-green/5",
        warning: "border-accent-amber/20 shadow-glow-md shadow-accent-amber/5",
        error: "border-accent-pink/20 shadow-glow-md shadow-accent-pink/5",
        info: "border-accent-cyan/20 shadow-glow-md shadow-accent-cyan/5",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
)

const icons: Record<string, string> = {
  success: "\u2713",
  warning: "\u26A0",
  error: "\u2715",
  info: "\u2139",
}

function Toast({
  className,
  variant = "info",
  title,
  description,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof toastVariants> & {
    title: string
    description?: string
  }) {
  return (
    <div
      data-slot="toast"
      className={cn(toastVariants({ variant }), className)}
      {...props}
    >
      <div>
        <div
          className={cn(
            "font-heading text-label font-medium",
            variant === "success" && "text-accent-green",
            variant === "warning" && "text-accent-amber",
            variant === "error" && "text-accent-pink",
            variant === "info" && "text-accent-cyan"
          )}
        >
          {icons[variant ?? "info"]} {title}
        </div>
        {description && (
          <div className="text-mini text-muted-foreground mt-0.5">
            {description}
          </div>
        )}
      </div>
      <span className="text-muted-foreground/30 cursor-pointer">&times;</span>
    </div>
  )
}

export { Toast, toastVariants }
