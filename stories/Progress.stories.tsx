import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"

const meta: Meta<typeof Progress> = {
  title: "UI/Progress",
  component: Progress,
}

export default meta
type Story = StoryObj<typeof Progress>

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[320px]">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <Label>Discovery</Label>
          <span className="font-heading text-xs text-muted-foreground">89%</span>
        </div>
        <Progress value={89} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <Label>Upload</Label>
          <span className="font-heading text-xs text-muted-foreground">45%</span>
        </div>
        <Progress value={45} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <Label>Idle</Label>
          <span className="font-heading text-xs text-muted-foreground">0%</span>
        </div>
        <Progress value={0} />
      </div>
    </div>
  ),
}
