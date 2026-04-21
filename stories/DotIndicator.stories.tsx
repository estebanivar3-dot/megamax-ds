import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { DotIndicator } from "@/components/megamax/dot-indicator"

const meta: Meta<typeof DotIndicator> = {
  title: "Megamax/DotIndicator",
  component: DotIndicator,
  argTypes: {
    state: {
      control: "select",
      options: ["connected", "syncing", "offline"],
    },
  },
}

export default meta
type Story = StoryObj<typeof DotIndicator>

export const AllStates: Story = {
  name: "Dot Indicator (SS #28)",
  render: () => (
    <div className="flex flex-col gap-3 w-[200px]">
      <DotIndicator state="connected">Connected</DotIndicator>
      <DotIndicator state="syncing">Syncing</DotIndicator>
      <DotIndicator state="offline">Offline</DotIndicator>
    </div>
  ),
}
