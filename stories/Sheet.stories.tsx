import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const meta: Meta<typeof Sheet> = {
  title: "UI/Sheet",
  component: Sheet,
}

export default meta
type Story = StoryObj<typeof Sheet>

const details = [
  { label: "Title", value: "Dragging a Dead Deer" },
  { label: "Artist", value: "Grouper" },
  { label: "Score", value: "94", accent: true },
  { label: "Seed", value: "Huerco S. → Grouper" },
  { label: "Date", value: "2026-03-29" },
]

export const TrackDetails: Story = {
  name: "Track Details (SS #24)",
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">View Track</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="font-heading uppercase tracking-hud-wider text-sm">
            Track Details
          </SheetTitle>
          <SheetDescription>Selected track metadata.</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col px-4">
          {details.map((d) => (
            <div key={d.label} className="flex justify-between items-center py-3 border-b border-border">
              <span className="font-heading text-mini uppercase tracking-hud-wider text-muted-foreground shrink-0">
                {d.label}
              </span>
              <span className={`font-heading text-sm text-right ${d.accent ? "text-primary" : "text-foreground"}`}>
                {d.value}
              </span>
            </div>
          ))}
        </div>
        <SheetFooter className="mt-6 flex-row gap-2">
          <SheetClose asChild>
            <Button variant="outline" className="flex-1">Close</Button>
          </SheetClose>
          <Button className="flex-1">Export</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}
