import type { Preview } from "@storybook/nextjs-vite"
import { useEffect } from "react"
import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import "../app/globals.css"
import "./storybook.css"
import { TooltipProvider } from "@/components/ui/tooltip"

const preview: Preview = {
  parameters: {
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
  decorators: [
    (Story) => {
      useEffect(() => {
        import("cssstudio").then(({ startStudio }) => startStudio())
      }, [])
      return (
        <div className="bg-background text-foreground min-h-screen p-8 font-mono">
          <TooltipProvider>
            <Story />
          </TooltipProvider>
        </div>
      )
    },
  ],
}

export default preview
