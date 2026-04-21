import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { TagInput, Tag } from "@/components/megamax/tag-input"

const meta: Meta<typeof TagInput> = {
  title: "Megamax/TagInput",
  component: TagInput,
}

export default meta
type Story = StoryObj<typeof TagInput>

export const WithTags: Story = {
  name: "Tag Input (SS #23)",
  render: () => (
    <TagInput
      className="w-[400px]"
      defaultTags={["ambient", "drone", "experimental"]}
    />
  ),
}

export const Empty: Story = {
  render: () => (
    <TagInput
      className="w-[400px]"
      placeholder="type a tag and press enter..."
    />
  ),
}

export const ManyTags: Story = {
  render: () => (
    <TagInput
      className="w-[420px]"
      defaultTags={["downtempo", "uk garage", "idm", "glitch", "ambient", "drone", "experimental"]}
    />
  ),
}
