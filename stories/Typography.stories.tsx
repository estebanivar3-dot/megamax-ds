import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta: Meta = {
  title: "Foundation/Typography",
}

export default meta
type Story = StoryObj

export const FontScale: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-heading">Headings — font-heading (Geist Mono)</p>
        <h1 className="text-4xl font-bold font-heading tracking-tight">Display Heading</h1>
        <h2 className="text-3xl font-bold font-heading tracking-tight">Page Heading</h2>
        <h3 className="text-2xl font-semibold font-heading">Section Heading</h3>
        <h4 className="text-xl font-semibold font-heading">Subsection</h4>
        <h5 className="text-lg font-medium font-heading">Card Title</h5>
        <h6 className="text-base font-medium font-heading">Label</h6>
      </div>

      <div className="h-px bg-border" />

      <div className="flex flex-col gap-4">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-heading">Body — font-mono (Geist Mono)</p>
        <p className="text-base">
          Default body text. The Megamax Superplus design system uses monospace for
          everything — a brutalist choice that prioritizes technical clarity over
          typographic convention.
        </p>
        <p className="text-sm text-muted-foreground">
          Secondary text in muted foreground. Used for descriptions, captions, and
          supporting content throughout the interface.
        </p>
        <p className="text-xs text-muted-foreground">
          Small text for metadata, timestamps, and fine print.
        </p>
      </div>

      <div className="h-px bg-border" />

      <div className="flex flex-col gap-4">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-heading">Utility Styles</p>
        <p className="text-sm uppercase tracking-widest font-heading">Uppercase tracked label</p>
        <p className="text-sm font-heading font-bold">Bold monospace for emphasis</p>
        <p className="text-sm">
          Inline <code className="bg-muted px-1.5 py-0.5 text-xs font-heading">code snippets</code> in body text
        </p>
        <p className="text-sm text-primary font-heading">Primary colored accent text</p>
      </div>
    </div>
  ),
}

export const ColorTokens: Story = {
  render: () => {
    const tokens = [
      { name: "--background", className: "bg-background", text: "bg" },
      { name: "--foreground", className: "bg-foreground", text: "fg" },
      { name: "--primary", className: "bg-primary", text: "primary" },
      { name: "--secondary", className: "bg-secondary", text: "secondary" },
      { name: "--muted", className: "bg-muted", text: "muted" },
      { name: "--accent", className: "bg-accent", text: "accent" },
      { name: "--destructive", className: "bg-destructive", text: "destructive" },
      { name: "--card", className: "bg-card", text: "card" },
      { name: "--popover", className: "bg-popover", text: "popover" },
      { name: "--border", className: "bg-border", text: "border" },
      { name: "--input", className: "bg-input", text: "input" },
      { name: "--ring", className: "bg-ring", text: "ring" },
    ]

    const chartTokens = [
      { name: "--chart-1", className: "bg-chart-1" },
      { name: "--chart-2", className: "bg-chart-2" },
      { name: "--chart-3", className: "bg-chart-3" },
      { name: "--chart-4", className: "bg-chart-4" },
      { name: "--chart-5", className: "bg-chart-5" },
    ]

    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-heading">Core Tokens</p>
          <div className="grid grid-cols-4 gap-3">
            {tokens.map((t) => (
              <div key={t.name} className="flex flex-col gap-1.5">
                <div className={`${t.className} h-12 rounded-lg ring-1 ring-foreground/10`} />
                <span className="text-xs font-heading text-muted-foreground">{t.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="flex flex-col gap-4">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-heading">Chart Palette (Cyan Ramp)</p>
          <div className="flex gap-0">
            {chartTokens.map((t) => (
              <div key={t.name} className="flex flex-col items-center gap-1.5 flex-1">
                <div className={`${t.className} h-16 w-full first:rounded-l-lg last:rounded-r-lg`} />
                <span className="text-xs font-heading text-muted-foreground">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },
}
