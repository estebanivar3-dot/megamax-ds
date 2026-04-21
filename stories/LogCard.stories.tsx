import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  LogCard,
  LogCardHeader,
  LogCardEvent,
  LogCardTimestamp,
  LogCardBody,
  LogCardLine,
} from "@/components/megamax/log-card"

const meta: Meta<typeof LogCard> = {
  title: "Megamax/LogCard",
  component: LogCard,
}

export default meta
type Story = StoryObj<typeof LogCard>

export const DiscoveryRun: Story = {
  name: "Discovery Run (SS #20)",
  render: () => (
    <LogCard className="w-[400px]">
      <LogCardHeader>
        <LogCardEvent>DISCOVERY_RUN</LogCardEvent>
        <LogCardTimestamp>2026-03-29 06:00:12 UTC</LogCardTimestamp>
      </LogCardHeader>
      <LogCardBody>
        <LogCardLine label="seed" value="Huerco S. → similar_artists" />
        <LogCardLine label="new" value="18 tracks" accent />
        <LogCardLine label="rejected" value="3 (below threshold)" />
        <LogCardLine label="duration" value="47.2s" />
      </LogCardBody>
      <div className="px-5 py-3 border-t border-foreground/4 font-heading text-micro text-muted-foreground/40 flex gap-4">
        <span>cycle #47</span>
        <span>duration 47.2s</span>
        <span>next run 06:00 UTC</span>
      </div>
    </LogCard>
  ),
}

export const MultipleEntries: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-[400px]">
      <LogCard>
        <LogCardHeader>
          <LogCardEvent>DISCOVERY_RUN</LogCardEvent>
          <LogCardTimestamp>06:00:12 UTC</LogCardTimestamp>
        </LogCardHeader>
        <LogCardBody>
          <LogCardLine label="new" value="18 tracks" accent />
          <LogCardLine label="seed" value="Huerco S." />
        </LogCardBody>
      </LogCard>
      <LogCard>
        <LogCardHeader>
          <LogCardEvent>PLAYLIST_SYNC</LogCardEvent>
          <LogCardTimestamp>06:01:04 UTC</LogCardTimestamp>
        </LogCardHeader>
        <LogCardBody>
          <LogCardLine label="updated" value="3 playlists" accent />
          <LogCardLine label="tracks added" value="18" />
        </LogCardBody>
      </LogCard>
      <LogCard>
        <LogCardHeader>
          <LogCardEvent>EXPORT</LogCardEvent>
          <LogCardTimestamp>06:02:30 UTC</LogCardTimestamp>
        </LogCardHeader>
        <LogCardBody>
          <LogCardLine label="format" value="spotify:playlist" />
          <LogCardLine label="status" value="complete" accent />
        </LogCardBody>
      </LogCard>
    </div>
  ),
}
