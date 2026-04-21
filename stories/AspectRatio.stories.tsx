import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { AspectRatio } from "@/components/ui/aspect-ratio"

const meta: Meta<typeof AspectRatio> = {
  title: "UI/AspectRatio",
  component: AspectRatio,
}

export default meta
type Story = StoryObj<typeof AspectRatio>

export const Default: Story = {
  render: () => (
    <div className="w-[400px]">
      <AspectRatio ratio={16 / 9} className="bg-card border border-border flex items-center justify-center">
        <span className="font-heading text-sm text-muted-foreground">16:9</span>
      </AspectRatio>
    </div>
  ),
}
