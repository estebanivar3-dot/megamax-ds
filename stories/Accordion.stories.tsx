import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

const meta: Meta<typeof Accordion> = {
  title: "UI/Accordion",
  component: Accordion,
}

export default meta
type Story = StoryObj<typeof Accordion>

export const Default: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-[400px]">
      <AccordionItem value="appearance">
        <AccordionTrigger>Appearance</AccordionTrigger>
        <AccordionContent>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <div className="flex justify-between"><span>Theme</span><span className="font-heading">Dark</span></div>
            <div className="flex justify-between"><span>Radius</span><span className="font-heading">0px</span></div>
            <div className="flex justify-between"><span>Font</span><span className="font-heading">Geist Mono</span></div>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="privacy">
        <AccordionTrigger>Data &amp; Privacy</AccordionTrigger>
        <AccordionContent>
          <p className="text-sm text-muted-foreground">
            All data is stored locally. No telemetry is collected.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="notifications">
        <AccordionTrigger>Notifications</AccordionTrigger>
        <AccordionContent>
          <p className="text-sm text-muted-foreground">
            Discovery run alerts, playlist sync status, and error reports.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}
