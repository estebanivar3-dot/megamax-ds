import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { InlineEditGroup, InlineEditField, InlineEditInput } from "@/components/megamax/inline-edit"

const meta: Meta<typeof InlineEditInput> = {
  title: "Megamax/InlineEdit",
  component: InlineEditInput,
}

export default meta
type Story = StoryObj<typeof InlineEditInput>

export const Default: Story = {
  name: "Inline Edit (SS #31)",
  render: () => (
    <InlineEditGroup className="w-[500px]">
      <InlineEditField label="PROJECT_NAME">
        <InlineEditInput defaultValue="Megamax Superplus" />
      </InlineEditField>
      <InlineEditField label="DESCRIPTION">
        <InlineEditInput defaultValue="A brutalist design system for personal projects" />
      </InlineEditField>
      <InlineEditField label="VERSION">
        <InlineEditInput defaultValue="0.4.2" />
      </InlineEditField>
    </InlineEditGroup>
  ),
}

export const Empty: Story = {
  render: () => (
    <InlineEditGroup className="w-[500px]">
      <InlineEditField label="TITLE">
        <InlineEditInput placeholder="Click to edit..." />
      </InlineEditField>
      <InlineEditField label="SUBTITLE">
        <InlineEditInput placeholder="Click to edit..." />
      </InlineEditField>
    </InlineEditGroup>
  ),
}
