import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

const meta: Meta = {
  title: "UI/Form Controls",
}

export default meta
type Story = StoryObj

export const Switches: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[300px]">
      <div className="flex items-center justify-between">
        <Label htmlFor="notifications">Notifications</Label>
        <Switch id="notifications" defaultChecked />
      </div>
      <Separator />
      <div className="flex items-center justify-between">
        <Label htmlFor="marketing">Marketing emails</Label>
        <Switch id="marketing" />
      </div>
      <Separator />
      <div className="flex items-center justify-between">
        <Label htmlFor="dark">Dark mode</Label>
        <Switch id="dark" defaultChecked />
      </div>
      <Separator />
      <div className="flex items-center justify-between opacity-50">
        <Label>Disabled</Label>
        <Switch disabled />
      </div>
    </div>
  ),
}

export const Checkboxes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[300px]">
      <div className="font-heading text-xs font-bold uppercase tracking-hud-wider text-muted-foreground">Default</div>
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <Checkbox id="terms" defaultChecked />
          <div className="flex flex-col gap-1">
            <Label htmlFor="terms">Accept terms</Label>
            <span className="text-xs text-muted-foreground">
              You agree to our Terms of Service and Privacy Policy.
            </span>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Checkbox id="newsletter" />
          <Label htmlFor="newsletter">Subscribe to newsletter</Label>
        </div>
        <div className="flex items-start gap-3">
          <Checkbox id="disabled" disabled />
          <Label htmlFor="disabled" className="opacity-50">Disabled option</Label>
        </div>
      </div>

      <Separator />

      <div className="font-heading text-xs font-bold uppercase tracking-hud-wider text-muted-foreground">HUD Variant</div>
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <Checkbox id="hud-enabled" variant="hud" defaultChecked />
          <Label htmlFor="hud-enabled">Auto-discovery</Label>
        </div>
        <div className="flex items-start gap-3">
          <Checkbox id="hud-sync" variant="hud" />
          <Label htmlFor="hud-sync">Sync on startup</Label>
        </div>
        <div className="flex items-start gap-3">
          <Checkbox id="hud-export" variant="hud" defaultChecked />
          <Label htmlFor="hud-export">Export playlists</Label>
        </div>
      </div>
    </div>
  ),
}

export const Separators: Story = {
  render: () => (
    <div className="w-[400px]">
      <div className="space-y-1">
        <h4 className="text-sm font-heading font-medium leading-none">Megamax Superplus</h4>
        <p className="text-sm text-muted-foreground">A brutalist design system.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
        <Separator orientation="vertical" />
        <span>Changelog</span>
      </div>
    </div>
  ),
}
