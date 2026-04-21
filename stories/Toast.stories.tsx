import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Toast } from "@/components/megamax/toast"

const meta: Meta<typeof Toast> = {
  title: "Megamax/Toast",
  component: Toast,
  argTypes: {
    variant: {
      control: "select",
      options: ["success", "warning", "error", "info"],
    },
  },
}

export default meta
type Story = StoryObj<typeof Toast>

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-[400px]">
      <Toast variant="success" title="Changes applied" description="Your settings have been saved" />
      <Toast variant="warning" title="GPU memory low" description="Consider reducing batch size" />
      <Toast variant="error" title="Model failed to load" description="Check file path and try again" />
      <Toast variant="info" title="Discovery running" description="Cycle #47 in progress" />
    </div>
  ),
}
