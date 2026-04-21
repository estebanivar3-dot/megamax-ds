import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"

const meta: Meta<typeof NavigationMenu> = {
  title: "UI/NavigationMenu",
  component: NavigationMenu,
}

export default meta
type Story = StoryObj<typeof NavigationMenu>

const components = [
  { name: "StatCard", desc: "Dashboard metric display with progress bars" },
  { name: "HudFrame", desc: "Corner bracket panel for system readouts" },
  { name: "HudInput", desc: "Terminal-style input with block cursor" },
  { name: "DataTable", desc: "Paginated data grid with arrow navigation" },
  { name: "TagInput", desc: "Multi-tag input with color-coded pills" },
  { name: "InlineEdit", desc: "Notion-style click-to-edit text fields" },
]

export const Default: Story = {
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[500px] gap-1 p-3 grid-cols-2">
              {components.map((c) => (
                <li key={c.name}>
                  <NavigationMenuLink asChild>
                    <a href="#" className="block p-3 hover:bg-muted rounded-md transition-colors">
                      <div className="font-heading text-sm font-bold">{c.name}</div>
                      <p className="text-xs text-muted-foreground mt-0.5">{c.desc}</p>
                    </a>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Tokens</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-1 p-3">
              <li>
                <NavigationMenuLink asChild>
                  <a href="#" className="block p-3 hover:bg-muted rounded-md transition-colors">
                    <div className="font-heading text-sm font-bold">Colors</div>
                    <p className="text-xs text-muted-foreground mt-0.5">oklch palette with 5 accent families</p>
                  </a>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink asChild>
                  <a href="#" className="block p-3 hover:bg-muted rounded-md transition-colors">
                    <div className="font-heading text-sm font-bold">Typography</div>
                    <p className="text-xs text-muted-foreground mt-0.5">Geist Mono headings, Geist body</p>
                  </a>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink asChild>
                  <a href="#" className="block p-3 hover:bg-muted rounded-md transition-colors">
                    <div className="font-heading text-sm font-bold">Glass</div>
                    <p className="text-xs text-muted-foreground mt-0.5">3 backdrop-blur utility classes</p>
                  </a>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
}
