import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Calendar } from "@/components/ui/calendar"
import { useState } from "react"

const meta: Meta<typeof Calendar> = {
  title: "UI/Calendar",
  component: Calendar,
}

export default meta
type Story = StoryObj<typeof Calendar>

function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="border border-border"
    />
  )
}

export const Default: Story = {
  render: () => <CalendarDemo />,
}
