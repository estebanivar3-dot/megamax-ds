import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const meta: Meta<typeof HoverCard> = {
  title: "UI/HoverCard",
  component: HoverCard,
}

export default meta
type Story = StoryObj<typeof HoverCard>

export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <span className="text-primary underline cursor-pointer font-heading text-sm">Grouper</span>
      </HoverCardTrigger>
      <HoverCardContent className="w-64">
        <div className="flex gap-3">
          <Avatar>
            <AvatarFallback className="font-heading text-xs">GR</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <span className="font-heading text-sm font-bold">Grouper</span>
            <span className="text-xs text-muted-foreground">Liz Harris — ambient, drone, experimental</span>
            <div className="flex gap-1 mt-1">
              <Badge variant="active" className="text-micro">12 tracks</Badge>
              <Badge variant="data" className="text-micro">Score: 94</Badge>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
}
