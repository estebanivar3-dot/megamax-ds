import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { GlassPanel } from "@/components/megamax/glass-panel"
import { Badge } from "@/components/ui/badge"

const meta: Meta<typeof GlassPanel> = {
  title: "Megamax/GlassPanel",
  component: GlassPanel,
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "accent", "solid", "frosted"],
    },
    padding: {
      control: "select",
      options: ["none", "sm", "default", "lg"],
    },
  },
}

export default meta
type Story = StoryObj<typeof GlassPanel>

export const AllVariants: Story = {
  render: () => (
    <div
      className="flex flex-col gap-6 p-8"
      style={{
        background: "linear-gradient(135deg, oklch(0.2 0.05 224) 0%, oklch(0.12 0.02 224) 100%)",
      }}
    >
      {(["default", "accent", "frosted", "solid"] as const).map((v) => (
        <GlassPanel key={v} variant={v}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-heading uppercase tracking-widest text-muted-foreground">{v}</p>
              <p className="text-lg font-heading font-bold mt-1">Glass variant</p>
            </div>
            <Badge variant="outline">{v}</Badge>
          </div>
        </GlassPanel>
      ))}
    </div>
  ),
}
