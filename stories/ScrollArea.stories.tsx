import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const meta: Meta<typeof ScrollArea> = {
  title: "UI/ScrollArea",
  component: ScrollArea,
}

export default meta
type Story = StoryObj<typeof ScrollArea>

const tracks = Array.from({ length: 30 }, (_, i) => `Track ${i + 1}`)

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-48 w-[250px] border border-border p-3">
      <div className="font-heading text-xs font-bold uppercase tracking-wider mb-2">Playlist</div>
      {tracks.map((t) => (
        <div key={t}>
          <div className="py-1.5 font-heading text-sm">{t}</div>
          <Separator />
        </div>
      ))}
    </ScrollArea>
  ),
}
