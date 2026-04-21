import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  TableFooter,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"

const meta: Meta<typeof Table> = {
  title: "UI/Table",
  component: Table,
}

export default meta
type Story = StoryObj<typeof Table>

const invoices = [
  { id: "INV001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { id: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  { id: "INV003", status: "Unpaid", method: "Bank Transfer", amount: "$350.00" },
  { id: "INV004", status: "Paid", method: "Credit Card", amount: "$450.00" },
  { id: "INV005", status: "Paid", method: "PayPal", amount: "$550.00" },
]

export const Default: Story = {
  render: () => (
    <div className="w-[600px]">
      <Table>
        <TableCaption>A list of recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((inv) => (
            <TableRow key={inv.id}>
              <TableCell className="font-medium font-heading">{inv.id}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    inv.status === "Paid"
                      ? "default"
                      : inv.status === "Pending"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {inv.status}
                </Badge>
              </TableCell>
              <TableCell>{inv.method}</TableCell>
              <TableCell className="text-right font-heading">{inv.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right font-heading">$1,750.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  ),
}

const processes = [
  { name: "node", pid: 1234, cpu: "2.4%", mem: "128MB", status: "Running" },
  { name: "postgres", pid: 5678, cpu: "0.8%", mem: "256MB", status: "Running" },
  { name: "redis", pid: 9012, cpu: "0.1%", mem: "64MB", status: "Idle" },
  { name: "nginx", pid: 3456, cpu: "0.3%", mem: "32MB", status: "Running" },
  { name: "cron", pid: 7890, cpu: "0.0%", mem: "16MB", status: "Sleeping" },
]

export const SystemMonitor: Story = {
  render: () => (
    <div className="w-[700px]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Process</TableHead>
            <TableHead>PID</TableHead>
            <TableHead>CPU</TableHead>
            <TableHead>Memory</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[50px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {processes.map((p) => (
            <TableRow key={p.pid}>
              <TableCell className="font-medium font-heading">{p.name}</TableCell>
              <TableCell className="font-heading text-muted-foreground">{p.pid}</TableCell>
              <TableCell className="font-heading">{p.cpu}</TableCell>
              <TableCell className="font-heading">{p.mem}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    p.status === "Running"
                      ? "default"
                      : p.status === "Idle"
                        ? "outline"
                        : "secondary"
                  }
                >
                  {p.status}
                </Badge>
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="icon-xs">
                  <MoreHorizontal />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}
