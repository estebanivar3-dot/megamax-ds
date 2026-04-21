import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Tag } from "@/components/megamax/tag-input"

const meta: Meta<typeof Tag> = {
  title: "Megamax/Tag",
  component: Tag,
  argTypes: {
    color: {
      control: "select",
      options: ["green", "cyan", "purple", "amber", "pink", "muted"],
    },
  },
}

export default meta
type Story = StoryObj<typeof Tag>

export const AllColors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Tag color="green">ambient</Tag>
      <Tag color="cyan">drone</Tag>
      <Tag color="purple">experimental</Tag>
      <Tag color="amber">downtempo</Tag>
      <Tag color="pink">glitch</Tag>
      <Tag color="muted">untagged</Tag>
    </div>
  ),
}

export const Removable: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Tag color="green" onRemove={() => {}}>ambient</Tag>
      <Tag color="cyan" onRemove={() => {}}>drone</Tag>
      <Tag color="purple" onRemove={() => {}}>experimental</Tag>
      <Tag color="amber" onRemove={() => {}}>downtempo</Tag>
      <Tag color="pink" onRemove={() => {}}>glitch</Tag>
    </div>
  ),
}

export const GenreCloud: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2 max-w-md">
      <Tag color="green">ambient</Tag>
      <Tag color="green">drone</Tag>
      <Tag color="cyan">uk garage</Tag>
      <Tag color="cyan">2-step</Tag>
      <Tag color="purple">idm</Tag>
      <Tag color="purple">glitch</Tag>
      <Tag color="amber">downtempo</Tag>
      <Tag color="amber">trip-hop</Tag>
      <Tag color="pink">noise</Tag>
      <Tag color="pink">industrial</Tag>
      <Tag color="muted">other</Tag>
    </div>
  ),
}
