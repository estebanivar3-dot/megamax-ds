import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Kbd } from "@/components/megamax/kbd"

const meta: Meta<typeof Kbd> = {
  title: "Megamax/Kbd",
  component: Kbd,
}

export default meta
type Story = StoryObj<typeof Kbd>

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-1">
        <Kbd>⌘</Kbd><Kbd>K</Kbd>
      </div>
      <div className="flex items-center gap-1">
        <Kbd>⌘</Kbd><Kbd>S</Kbd>
      </div>
      <div className="flex items-center gap-1">
        <Kbd>ESC</Kbd>
      </div>
      <div className="flex items-center gap-1">
        <Kbd>TAB</Kbd>
      </div>
    </div>
  ),
}

export const InContext: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-[280px]">
      <div className="flex items-center justify-between">
        <span className="text-sm">Command palette</span>
        <div className="flex items-center gap-1"><Kbd>⌘</Kbd><Kbd>K</Kbd></div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm">Search</span>
        <div className="flex items-center gap-1"><Kbd>⌘</Kbd><Kbd>F</Kbd></div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm">Save</span>
        <div className="flex items-center gap-1"><Kbd>⌘</Kbd><Kbd>S</Kbd></div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm">Close</span>
        <Kbd>ESC</Kbd>
      </div>
    </div>
  ),
}
