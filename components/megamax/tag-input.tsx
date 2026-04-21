"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const tagColorMap = {
  green: "bg-accent-green/20 text-accent-green border-accent-green/30",
  cyan: "bg-accent-cyan/20 text-accent-cyan border-accent-cyan/30",
  purple: "bg-accent-purple/20 text-accent-purple border-accent-purple/30",
  amber: "bg-accent-amber/20 text-accent-amber border-accent-amber/30",
  pink: "bg-accent-pink/20 text-accent-pink border-accent-pink/30",
  muted: "bg-muted text-muted-foreground border-border",
}

type TagColor = keyof typeof tagColorMap
const tagColorCycle: TagColor[] = ["green", "cyan", "purple", "amber", "pink"]

function Tag({
  className,
  color,
  colorIndex,
  onRemove,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  color?: TagColor
  colorIndex?: number
  onRemove?: () => void
}) {
  const resolved = color ?? tagColorCycle[(colorIndex ?? 0) % tagColorCycle.length]
  return (
    <span
      data-slot="tag"
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-heading text-label tracking-hud-tight",
        tagColorMap[resolved],
        className
      )}
      {...props}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 text-current opacity-60 hover:opacity-100 cursor-pointer"
        >
          &times;
        </button>
      )}
    </span>
  )
}

function TagInput({
  className,
  defaultTags = [],
  placeholder = "add tag...",
  onChange,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  defaultTags?: string[]
  placeholder?: string
  onChange?: (tags: string[]) => void
}) {
  const [tags, setTags] = React.useState<string[]>(defaultTags)
  const [inputValue, setInputValue] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)

  function addTag(value: string) {
    const trimmed = value.trim().toLowerCase()
    if (trimmed && !tags.includes(trimmed)) {
      const next = [...tags, trimmed]
      setTags(next)
      onChange?.(next)
    }
    setInputValue("")
  }

  function removeTag(index: number) {
    const next = tags.filter((_, i) => i !== index)
    setTags(next)
    onChange?.(next)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault()
      addTag(inputValue)
    } else if (e.key === "Backspace" && inputValue === "" && tags.length > 0) {
      removeTag(tags.length - 1)
    }
  }

  return (
    <div
      data-slot="tag-input"
      className={cn(
        "flex flex-wrap items-center gap-1.5 border border-input bg-transparent px-3 py-2 min-h-10 cursor-text transition-colors",
        "focus-within:border-chart-2 focus-within:ring-3 focus-within:ring-chart-2/30",
        className
      )}
      onClick={() => inputRef.current?.focus()}
      {...props}
    >
      {tags.map((tag, i) => (
        <Tag key={tag} colorIndex={i} onRemove={() => removeTag(i)}>
          {tag}
        </Tag>
      ))}
      <input
        ref={inputRef}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => { if (inputValue) addTag(inputValue) }}
        placeholder={tags.length === 0 ? placeholder : ""}
        className="flex-1 min-w-[80px] bg-transparent font-heading text-xs text-foreground outline-none placeholder:text-muted-foreground/40"
      />
    </div>
  )
}

export { TagInput, Tag, type TagColor }
