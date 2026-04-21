import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Gauge } from "@/components/megamax/gauge"

const meta: Meta<typeof Gauge> = {
  title: "Megamax/Gauge",
  component: Gauge,
  argTypes: {
    variant: {
      control: "select",
      options: ["continuous", "segmented"],
    },
    color: {
      control: "select",
      options: ["green", "purple", "cyan", "amber"],
    },
  },
}

export default meta
type Story = StoryObj<typeof Gauge>

export const Continuous: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <Gauge label="Intensity" value={72} color="green" />
      <Gauge label="Blur" value={35} color="purple" />
      <Gauge label="Grain" value={0} color="cyan" />
    </div>
  ),
}

export const Segmented: Story = {
  name: "Segmented (SS #15)",
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <Gauge label="CPU Load" value={67} variant="segmented" color="green" />
      <Gauge label="Memory" value={51} variant="segmented" color="purple" />
      <Gauge label="Disk I/O" value={82} variant="segmented" color="amber" />
      <Gauge label="Network" value={12} variant="segmented" color="cyan" />
    </div>
  ),
}

export const InGlassCard: Story = {
  name: "Slider Group (SS #04)",
  render: () => (
    <div className="glass rounded-xl p-6 w-[360px]">
      <div className="font-heading text-xs font-bold uppercase tracking-hud-wider mb-4">
        Effect Controls
      </div>
      <div className="flex flex-col gap-5">
        <Gauge label="Intensity" value={72} color="green" />
        <Gauge label="Blur" value={35} color="purple" />
        <Gauge label="Grain" value={0} color="cyan" />
      </div>
    </div>
  ),
}
