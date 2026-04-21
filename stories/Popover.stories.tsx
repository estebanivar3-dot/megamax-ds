import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

const meta: Meta<typeof Popover> = {
  title: "UI/Popover",
  component: Popover,
}

export default meta
type Story = StoryObj<typeof Popover>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Edit Settings</Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="flex flex-col gap-3">
          <div className="font-heading text-sm font-bold">Discovery Settings</div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="depth">Depth</Label>
            <Input id="depth" defaultValue="3" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="threshold">Threshold</Label>
            <Input id="threshold" defaultValue="60" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
}
