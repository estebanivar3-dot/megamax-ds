import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const splitButtonVariants = cva(
  "inline-flex items-stretch overflow-hidden font-heading text-xs font-semibold tracking-hud-tight",
  {
    variants: {
      variant: {
        default: "",
        outline: "border border-border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function SplitButton({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof splitButtonVariants>) {
  return (
    <div
      data-slot="split-button"
      className={cn(splitButtonVariants({ variant }), className)}
      {...props}
    />
  )
}

function SplitButtonAction({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      data-slot="split-button-action"
      className={cn(
        "px-4 py-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer",
        className
      )}
      {...props}
    />
  )
}

function SplitButtonExtra({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      data-slot="split-button-extra"
      className={cn(
        "px-3 py-2.5 bg-primary/80 text-primary-foreground/60 hover:bg-primary/70 transition-colors text-mini tracking-hud-snug cursor-pointer",
        className
      )}
      {...props}
    />
  )
}

function SplitButtonOutlineAction({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      data-slot="split-button-outline-action"
      className={cn(
        "px-4 py-2.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer",
        className
      )}
      {...props}
    />
  )
}

function SplitButtonOutlineExtra({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      data-slot="split-button-outline-extra"
      className={cn(
        "px-3 py-2.5 border-l border-border text-muted-foreground/60 hover:text-muted-foreground transition-colors text-mini cursor-pointer",
        className
      )}
      {...props}
    />
  )
}

export {
  SplitButton,
  SplitButtonAction,
  SplitButtonExtra,
  SplitButtonOutlineAction,
  SplitButtonOutlineExtra,
  splitButtonVariants,
}
