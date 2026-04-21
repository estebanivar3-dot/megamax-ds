import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { StatusBadge } from "@/components/megamax/status-badge"

const meta: Meta<typeof StatusBadge> = {
  title: "Megamax/StatusBadge",
  component: StatusBadge,
  argTypes: {
    status: {
      control: "select",
      options: ["online", "processing", "syncing", "warning", "error", "offline"],
    },
  },
}

export default meta
type Story = StoryObj<typeof StatusBadge>

export const AllStatuses: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <StatusBadge status="online">Online</StatusBadge>
        <StatusBadge status="processing">Processing</StatusBadge>
        <StatusBadge status="syncing">Syncing</StatusBadge>
      </div>
      <div className="flex items-center gap-3">
        <StatusBadge status="warning">Warning</StatusBadge>
        <StatusBadge status="error">Error</StatusBadge>
        <StatusBadge status="offline">Offline</StatusBadge>
      </div>
    </div>
  ),
}
