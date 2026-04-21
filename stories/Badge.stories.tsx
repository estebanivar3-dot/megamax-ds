import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Badge } from "@/components/ui/badge"
import { Check, Clock, AlertTriangle, X } from "lucide-react"

const meta: Meta<typeof Badge> = {
  title: "UI/Badge",
  component: Badge,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default", "secondary", "outline", "destructive",
        "ghost", "link", "active", "ai", "data", "warning", "error",
      ],
    },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Default: Story = {
  args: {
    children: "Badge",
  },
}

export const AllVariants: Story = {
  name: "All Variants (SS #18)",
  render: () => (
    <div className="flex flex-col gap-6">
      {/* Base variants */}
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="default">Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </div>

      {/* Semantic variants */}
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="active">Active</Badge>
        <Badge variant="ai">AI</Badge>
        <Badge variant="data">Data</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
      </div>

    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="active">
        <Check data-icon="inline-start" />
        Success
      </Badge>
      <Badge variant="secondary">
        <Clock data-icon="inline-start" />
        Pending
      </Badge>
      <Badge variant="error">
        <AlertTriangle data-icon="inline-start" />
        Error
      </Badge>
      <Badge variant="outline">
        <X data-icon="inline-start" />
        Closed
      </Badge>
    </div>
  ),
}

export const StatusIndicators: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground w-20">Status:</span>
        <Badge variant="active">Active</Badge>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground w-20">Type:</span>
        <Badge variant="ai">AI Model</Badge>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground w-20">Health:</span>
        <Badge variant="error">Degraded</Badge>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground w-20">Alert:</span>
        <Badge variant="warning">GPU Memory</Badge>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground w-20">Source:</span>
        <Badge variant="data">Pipeline</Badge>
      </div>
    </div>
  ),
}
