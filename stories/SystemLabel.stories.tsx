import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { SystemLabel } from "@/components/megamax/system-label"

const meta: Meta<typeof SystemLabel> = {
  title: "Megamax/SystemLabel",
  component: SystemLabel,
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "active", "bracketed", "comment"],
    },
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
}

export default meta
type Story = StoryObj<typeof SystemLabel>

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <SystemLabel>MODULE_STATUS</SystemLabel>
        <SystemLabel variant="active">DISCOVERY_RUN</SystemLabel>
        <SystemLabel variant="bracketed">[SYSTEM_PANEL]</SystemLabel>
        <SystemLabel variant="comment">// last updated 2 minutes ago</SystemLabel>
      </div>
      <div className="flex flex-col gap-2">
        <SystemLabel size="sm">TOTAL_TRACKS</SystemLabel>
        <SystemLabel size="sm" variant="active">PLAYLIST_STATS</SystemLabel>
        <SystemLabel size="sm" variant="bracketed">[VARIANT_C]</SystemLabel>
      </div>
    </div>
  ),
}
