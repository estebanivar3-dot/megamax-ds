import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Search, Mail, Lock } from "lucide-react"

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: {
    placeholder: "Enter text...",
  },
  decorators: [
    (Story) => (
      <div className="w-[320px]">
        <Story />
      </div>
    ),
  ],
}

export const WithLabels: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[320px]">
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" placeholder="Enter password" />
      </div>
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[320px]">
      <div className="flex flex-col gap-2">
        <Label>Default</Label>
        <Input placeholder="Default input" />
      </div>
      <div className="flex flex-col gap-2">
        <Label>Disabled</Label>
        <Input placeholder="Disabled input" disabled />
      </div>
      <div className="flex flex-col gap-2">
        <Label>Invalid</Label>
        <Input placeholder="Invalid input" aria-invalid="true" />
      </div>
      <div className="flex flex-col gap-2">
        <Label>File</Label>
        <Input type="file" />
      </div>
    </div>
  ),
}

export const TextareaVariant: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-[400px]">
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" placeholder="Type your message here..." />
      </div>
      <div className="flex flex-col gap-2">
        <Label>Disabled</Label>
        <Textarea placeholder="Disabled textarea" disabled />
      </div>
    </div>
  ),
}
