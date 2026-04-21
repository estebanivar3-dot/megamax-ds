import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { HudFrame, HudFrameHeader, HudFrameTitle, HudFrameBody, HudFrameFooter } from "@/components/megamax/hud-frame"
import { StatusBadge } from "@/components/megamax/status-badge"
import { Button } from "@/components/ui/button"

const meta: Meta<typeof HudFrame> = {
  title: "Megamax/HudFrame",
  component: HudFrame,
}

export default meta
type Story = StoryObj<typeof HudFrame>

export const SystemPanel: Story = {
  name: "System Panel (SS #08)",
  render: () => (
    <HudFrame className="w-[400px]">
      <HudFrameHeader>
        <HudFrameTitle>MODULE_STATUS</HudFrameTitle>
        <StatusBadge status="online">Online</StatusBadge>
      </HudFrameHeader>
      <HudFrameBody>
        Every panel feels like a subsystem readout. The corner brackets frame
        the content in a way that suggests precision instrumentation.
      </HudFrameBody>
      <HudFrameFooter>
        <Button size="sm">Confirm</Button>
        <Button variant="ghost" size="sm">Dismiss</Button>
      </HudFrameFooter>
    </HudFrame>
  ),
}

export const DestructivePanel: Story = {
  render: () => (
    <HudFrame className="w-[400px]">
      <HudFrameHeader>
        <HudFrameTitle className="text-destructive">[DESTRUCTIVE_ACTION]</HudFrameTitle>
      </HudFrameHeader>
      <HudFrameBody>
        <p className="text-foreground font-heading font-bold mb-2">
          Are you sure you want to reset all presets?
        </p>
        <p>This action cannot be undone. All custom configurations will be lost.</p>
      </HudFrameBody>
      <HudFrameFooter>
        <Button variant="outline" size="sm">Cancel</Button>
        <Button variant="destructive" size="sm">Reset</Button>
      </HudFrameFooter>
    </HudFrame>
  ),
}
