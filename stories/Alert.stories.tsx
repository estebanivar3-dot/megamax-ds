import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Terminal, AlertTriangle, Info } from "lucide-react"

const meta: Meta<typeof Alert> = {
  title: "UI/Alert",
  component: Alert,
}

export default meta
type Story = StoryObj<typeof Alert>

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[450px]">
      <Alert>
        <Terminal className="size-4" />
        <AlertTitle>Discovery Complete</AlertTitle>
        <AlertDescription>
          18 new tracks added to your ambient playlist.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTriangle className="size-4" />
        <AlertTitle>Connection Lost</AlertTitle>
        <AlertDescription>
          Last.fm API is not responding. Retrying in 30s.
        </AlertDescription>
      </Alert>
    </div>
  ),
}
