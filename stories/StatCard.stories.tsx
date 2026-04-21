import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  StatCard,
  StatCardLabel,
  StatCardValue,
  StatCardDelta,
  StatCardProgress,
} from "@/components/megamax/stat-card"
import { StatusBadge } from "@/components/megamax/status-badge"
import { DataPair, DataPairLabel, DataPairValue } from "@/components/megamax/data-pair"
import { Separator } from "@/components/ui/separator"

const meta: Meta<typeof StatCard> = {
  title: "Megamax/StatCard",
  component: StatCard,
}

export default meta
type Story = StoryObj<typeof StatCard>

export const WithProgress: Story = {
  name: "With Progress Bar (SS #01)",
  render: () => (
    <StatCard className="w-[280px]">
      <StatCardLabel>Total Tracks</StatCardLabel>
      <StatCardValue>247</StatCardValue>
      <StatCardProgress value={70} />
      <div className="flex justify-between">
        <span className="text-mini text-muted-foreground font-heading">0</span>
        <StatCardDelta trend="up">+18 today</StatCardDelta>
      </div>
    </StatCard>
  ),
}

export const DashboardRow: Story = {
  name: "Dashboard Row (SS #36)",
  render: () => (
    <div className="grid grid-cols-4 gap-4 w-[900px]">
      <StatCard>
        <StatCardLabel>Total Tracks</StatCardLabel>
        <StatCardValue>247</StatCardValue>
        <StatCardDelta trend="up">+18 new</StatCardDelta>
      </StatCard>
      <StatCard>
        <StatCardLabel>Playlists</StatCardLabel>
        <StatCardValue>12</StatCardValue>
        <StatCardDelta trend="neutral">stable</StatCardDelta>
      </StatCard>
      <StatCard>
        <StatCardLabel>Discovery</StatCardLabel>
        <StatCardValue className="text-primary">89%</StatCardValue>
        <StatCardDelta trend="up">+3.2% vs prev</StatCardDelta>
      </StatCard>
      <StatCard>
        <StatCardLabel>Next Run</StatCardLabel>
        <StatCardValue>6am</StatCardValue>
        <StatCardDelta trend="neutral">
          <StatusBadge status="online" className="text-micro">scheduled</StatusBadge>
        </StatCardDelta>
      </StatCard>
    </div>
  ),
}

export const PlaylistStats: Story = {
  name: "Playlist Stats Card (SS #10, #21, #38)",
  render: () => (
    <StatCard className="w-[400px]">
      <div className="flex items-center justify-between">
        <span className="font-heading text-sm font-bold uppercase tracking-hud-wider">
          PLAYLIST_STATS
        </span>
        <StatusBadge status="online">Active</StatusBadge>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-2">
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
      <Separator className="my-2" />
      <div className="font-heading text-micro text-muted-foreground tracking-hud-wider">
        UPDATED: 2026-03-29T06:00:00Z &middot; CYCLE: 47
      </div>
    </StatCard>
  ),
}
