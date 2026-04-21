import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { GlassPanel } from "@/components/megamax/glass-panel"

const meta: Meta<typeof Slider> = {
  title: "UI/Slider",
  component: Slider,
}

export default meta
type Story = StoryObj<typeof Slider>

function LabeledSlider({
  label,
  defaultValue,
  unit = "%",
}: {
  label: string
  defaultValue: number
  unit?: string
}) {
  const [value, setValue] = useState(defaultValue)
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between">
        <Label>{label}</Label>
        <span className="font-heading text-xs text-muted-foreground tabular-nums">
          {value}{unit}
        </span>
      </div>
      <Slider
        defaultValue={[defaultValue]}
        max={100}
        step={1}
        onValueChange={([v]) => setValue(v)}
      />
    </div>
  )
}

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[320px]">
      <LabeledSlider label="Intensity" defaultValue={72} />
      <LabeledSlider label="Blur" defaultValue={35} />
      <LabeledSlider label="Grain" defaultValue={0} />
    </div>
  ),
}

export const InGlassPanel: Story = {
  name: "Slider Group (SS #04)",
  render: () => (
    <div
      className="p-8"
      style={{
        background: "linear-gradient(135deg, oklch(0.15 0.02 240) 0%, oklch(0.1 0.01 240) 100%)",
      }}
    >
      <GlassPanel padding="lg" className="max-w-sm">
        <div className="flex flex-col gap-6">
          <LabeledSlider label="Intensity" defaultValue={72} />
          <LabeledSlider label="Blur" defaultValue={35} />
          <LabeledSlider label="Grain" defaultValue={0} />
        </div>
      </GlassPanel>
    </div>
  ),
}

export const Range: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-[320px]">
      <Label>Score Range</Label>
      <Slider defaultValue={[60, 95]} max={100} step={1} />
    </div>
  ),
}
