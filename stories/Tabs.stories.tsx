import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const meta: Meta<typeof Tabs> = {
  title: "UI/Tabs",
  component: Tabs,
}

export default meta
type Story = StoryObj<typeof Tabs>

export const PillTabs: Story = {
  name: "Pill Tabs (SS #32)",
  render: () => (
    <Tabs defaultValue="all" className="w-[500px]">
      <TabsList>
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="archived">Archived</TabsTrigger>
        <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
      </TabsList>
      <TabsContent value="all">
        <p className="text-muted-foreground mt-2">All playlists shown.</p>
      </TabsContent>
      <TabsContent value="active">
        <p className="text-muted-foreground mt-2">Active playlists only.</p>
      </TabsContent>
    </Tabs>
  ),
}

export const UnderlineTabs: Story = {
  name: "Underline Tabs (SS #32)",
  render: () => (
    <Tabs defaultValue="overview" className="w-[500px]">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tracks">Tracks</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
        <TabsTrigger value="config">Config</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-muted-foreground mt-2">Dashboard overview with stats and recent activity.</p>
      </TabsContent>
      <TabsContent value="tracks">
        <p className="text-muted-foreground mt-2">Track listing with scores and metadata.</p>
      </TabsContent>
    </Tabs>
  ),
}

export const WithContent: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-[500px]">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tracks">Tracks</TabsTrigger>
        <TabsTrigger value="config">Config</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-3">
        <Card>
          <CardContent className="pt-4">
            <p className="text-muted-foreground">Overview content goes here.</p>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="tracks" className="mt-3">
        <Card>
          <CardContent className="pt-4">
            <p className="text-muted-foreground">Tracks content goes here.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="general" orientation="vertical" className="w-[500px]">
      <TabsList variant="line">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="integrations">Integrations</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Configure general project preferences.</p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
}
