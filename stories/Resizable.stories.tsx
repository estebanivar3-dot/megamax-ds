import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable"

const meta: Meta<typeof ResizablePanelGroup> = {
  title: "UI/Resizable",
  component: ResizablePanelGroup,
}

export default meta
type Story = StoryObj<typeof ResizablePanelGroup>

export const Default: Story = {
  render: () => (
    <ResizablePanelGroup orientation="horizontal" className="w-[600px] border border-border">
      <ResizablePanel defaultSize={30}>
        <div className="flex h-48 items-center justify-center p-4">
          <span className="font-heading text-sm text-muted-foreground">Sidebar</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={70}>
        <div className="flex h-48 items-center justify-center p-4">
          <span className="font-heading text-sm text-muted-foreground">Content</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}
