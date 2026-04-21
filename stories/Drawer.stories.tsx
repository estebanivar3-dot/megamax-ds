import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"

const meta: Meta<typeof Drawer> = {
  title: "UI/Drawer",
  component: Drawer,
}

export default meta
type Story = StoryObj<typeof Drawer>

export const Default: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle className="font-heading">Track Options</DrawerTitle>
          <DrawerDescription>Manage this track&apos;s settings.</DrawerDescription>
        </DrawerHeader>
        <div className="p-4 flex flex-col gap-3">
          <Button variant="outline" className="w-full">Add to Playlist</Button>
          <Button variant="outline" className="w-full">View Artist</Button>
          <Button variant="destructive" className="w-full">Remove Track</Button>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}
