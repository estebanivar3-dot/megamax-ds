import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { ChevronsUpDown } from "lucide-react"

const meta: Meta<typeof Collapsible> = {
  title: "UI/Collapsible",
  component: Collapsible,
}

export default meta
type Story = StoryObj<typeof Collapsible>

export const Default: Story = {
  render: () => (
    <Collapsible className="w-[320px]">
      <div className="flex items-center justify-between">
        <span className="font-heading text-sm font-bold">Discovery Config</span>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-xs">
            <ChevronsUpDown className="size-4" />
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="mt-2 border border-border px-3 py-2 font-heading text-sm">
        seed: Huerco S.
      </div>
      <CollapsibleContent className="mt-1 flex flex-col gap-1">
        <div className="border border-border px-3 py-2 font-heading text-sm">
          depth: 3
        </div>
        <div className="border border-border px-3 py-2 font-heading text-sm">
          threshold: 60
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}
