import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { HudStatusBar, HudStatusBarTitle, HudStatusBarStat } from "@/components/megamax/hud-status-bar"
import { StatusBadge } from "@/components/megamax/status-badge"

const meta: Meta<typeof HudStatusBar> = {
  title: "Megamax/HudStatusBar",
  component: HudStatusBar,
}

export default meta
type Story = StoryObj<typeof HudStatusBar>

export const Default: Story = {
  name: "Status Bar (SS #07)",
  render: () => (
    <HudStatusBar className="w-[600px]">
      <HudStatusBarTitle>MODULE_STATUS</HudStatusBarTitle>
      <div className="flex items-center gap-6">
        <HudStatusBarStat color="primary">LOAD 47%</HudStatusBarStat>
        <HudStatusBarStat color="amber">TEMP 38C</HudStatusBarStat>
        <HudStatusBarStat color="purple">COORD 51.5°N</HudStatusBarStat>
        <StatusBadge status="online">Online</StatusBadge>
      </div>
    </HudStatusBar>
  ),
}
