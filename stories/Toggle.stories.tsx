import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from "lucide-react"

const meta: Meta<typeof Toggle> = {
  title: "UI/Toggle",
  component: Toggle,
}

export default meta
type Story = StoryObj<typeof Toggle>

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Bold"><Bold className="size-4" /></Toggle>
      <Toggle aria-label="Italic"><Italic className="size-4" /></Toggle>
      <Toggle aria-label="Underline"><Underline className="size-4" /></Toggle>
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <ToggleGroup type="multiple" defaultValue={["bold"]}>
        <ToggleGroupItem value="bold"><Bold className="size-4" /></ToggleGroupItem>
        <ToggleGroupItem value="italic"><Italic className="size-4" /></ToggleGroupItem>
        <ToggleGroupItem value="underline"><Underline className="size-4" /></ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" defaultValue="left">
        <ToggleGroupItem value="left"><AlignLeft className="size-4" /></ToggleGroupItem>
        <ToggleGroupItem value="center"><AlignCenter className="size-4" /></ToggleGroupItem>
        <ToggleGroupItem value="right"><AlignRight className="size-4" /></ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
}
