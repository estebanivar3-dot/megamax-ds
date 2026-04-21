import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  SplitButton,
  SplitButtonAction,
  SplitButtonExtra,
  SplitButtonOutlineAction,
  SplitButtonOutlineExtra,
} from "@/components/megamax/split-button"

const meta: Meta<typeof SplitButton> = {
  title: "Megamax/SplitButton",
  component: SplitButton,
}

export default meta
type Story = StoryObj<typeof SplitButton>

export const Default: Story = {
  name: "Split Button (SS #17)",
  render: () => (
    <div className="flex flex-col gap-4">
      <SplitButton>
        <SplitButtonAction>Apply</SplitButtonAction>
        <SplitButtonExtra>&#8984;&#9166;</SplitButtonExtra>
      </SplitButton>

      <SplitButton variant="outline">
        <SplitButtonOutlineAction>Export</SplitButtonOutlineAction>
        <SplitButtonOutlineExtra>&#9662;</SplitButtonOutlineExtra>
      </SplitButton>

      <SplitButton>
        <SplitButtonAction>Run Discovery</SplitButtonAction>
        <SplitButtonExtra>&#8984;R</SplitButtonExtra>
      </SplitButton>

      <SplitButton variant="outline">
        <SplitButtonOutlineAction>View Details</SplitButtonOutlineAction>
        <SplitButtonOutlineExtra>&#8594;</SplitButtonOutlineExtra>
      </SplitButton>
    </div>
  ),
}
