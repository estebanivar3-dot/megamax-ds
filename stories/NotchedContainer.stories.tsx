import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { NotchedContainer } from "@/components/megamax/notched-container"
import { SystemLabel } from "@/components/megamax/system-label"
import { Button } from "@/components/ui/button"

const meta: Meta<typeof NotchedContainer> = {
  title: "Megamax/NotchedContainer",
  component: NotchedContainer,
}

export default meta
type Story = StoryObj<typeof NotchedContainer>

export const SystemPanel: Story = {
  name: "Notched Panel (SS #29)",
  render: () => (
    <NotchedContainer className="w-[400px]">
      <SystemLabel variant="active" className="mb-3 block">[SYSTEM_PANEL]</SystemLabel>
      <h3 className="text-[15px] font-heading font-medium text-foreground mb-2">
        Subsystem Configuration
      </h3>
      <p className="text-[13px] text-muted-foreground mb-5">
        The chamfered corners give this container a sci-fi / HUD aesthetic.
        The diagonal clip-path cuts at configurable notch size.
      </p>
      <div className="flex gap-2">
        <Button size="sm">Confirm</Button>
        <Button variant="outline" size="sm">Dismiss</Button>
      </div>
    </NotchedContainer>
  ),
}
