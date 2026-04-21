import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { DataPair, DataPairLabel, DataPairValue, DataPairInline } from "@/components/megamax/data-pair"
import { Separator } from "@/components/ui/separator"

const meta: Meta<typeof DataPair> = {
  title: "Megamax/DataPair",
  component: DataPair,
}

export default meta
type Story = StoryObj<typeof DataPair>

export const Stacked: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 w-[400px]">
      <DataPair>
        <DataPairLabel>Tracks</DataPairLabel>
        <DataPairValue large>247</DataPairValue>
      </DataPair>
      <DataPair>
        <DataPairLabel>Discovery</DataPairLabel>
        <DataPairValue large accent>89%</DataPairValue>
      </DataPair>
      <DataPair>
        <DataPairLabel>Last Run</DataPairLabel>
        <DataPairValue large>06:00 AM</DataPairValue>
      </DataPair>
      <DataPair>
        <DataPairLabel>Artists</DataPairLabel>
        <DataPairValue large>42</DataPairValue>
      </DataPair>
    </div>
  ),
}

export const Inline: Story = {
  render: () => (
    <div className="w-[320px] rounded-xl bg-card p-4 ring-1 ring-foreground/10">
      <DataPairInline>
        <DataPairLabel>Title</DataPairLabel>
        <DataPairValue>Ephemeral Drift</DataPairValue>
      </DataPairInline>
      <DataPairInline>
        <DataPairLabel>Artist</DataPairLabel>
        <DataPairValue>Huerco S.</DataPairValue>
      </DataPairInline>
      <DataPairInline>
        <DataPairLabel>Score</DataPairLabel>
        <DataPairValue accent>94</DataPairValue>
      </DataPairInline>
      <DataPairInline>
        <DataPairLabel>Status</DataPairLabel>
        <DataPairValue accent>Active</DataPairValue>
      </DataPairInline>
    </div>
  ),
}

export const Mixed: Story = {
  name: "Side by Side (SS #26)",
  render: () => (
    <div className="grid grid-cols-2 gap-6 w-[640px]">
      {/* Inline layout */}
      <div className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
        <div className="font-heading text-xs font-bold uppercase tracking-hud-wider mb-3">Inline</div>
        <DataPairInline>
          <DataPairLabel>Title</DataPairLabel>
          <DataPairValue>Ephemeral Drift</DataPairValue>
        </DataPairInline>
        <DataPairInline>
          <DataPairLabel>Artist</DataPairLabel>
          <DataPairValue>Huerco S.</DataPairValue>
        </DataPairInline>
        <DataPairInline>
          <DataPairLabel>Score</DataPairLabel>
          <DataPairValue accent>94</DataPairValue>
        </DataPairInline>
        <DataPairInline>
          <DataPairLabel>Status</DataPairLabel>
          <DataPairValue accent>Active</DataPairValue>
        </DataPairInline>
      </div>

      {/* Stacked layout */}
      <div className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
        <div className="font-heading text-xs font-bold uppercase tracking-hud-wider mb-3">Stacked</div>
        <div className="grid grid-cols-2 gap-4">
          <DataPair>
            <DataPairLabel>Tracks</DataPairLabel>
            <DataPairValue large>247</DataPairValue>
          </DataPair>
          <DataPair>
            <DataPairLabel>Discovery</DataPairLabel>
            <DataPairValue large accent>89%</DataPairValue>
          </DataPair>
          <DataPair>
            <DataPairLabel>Last Run</DataPairLabel>
            <DataPairValue large>06:00 AM</DataPairValue>
          </DataPair>
          <DataPair>
            <DataPairLabel>Artists</DataPairLabel>
            <DataPairValue large>42</DataPairValue>
          </DataPair>
        </div>
      </div>
    </div>
  ),
}
