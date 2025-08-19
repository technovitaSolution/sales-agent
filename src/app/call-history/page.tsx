import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar,
  Plus,
  Filter,
  User,
  Clock,
  MessageSquare,
  CheckCircle
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const callHistory = [
  {
    id: 1,
    date: "May 31, 2025, 5:05 PM",
    agent: "Sales agent",
    duration: "0:15",
    messages: 3,
    result: "Successful",
    status: "success"
  },
  {
    id: 2,
    date: "May 31, 2025, 4:59 PM", 
    agent: "Unknown Agent",
    duration: "0:07",
    messages: 1,
    result: "Successful",
    status: "success"
  },
  {
    id: 3,
    date: "May 31, 2025, 12:36 AM",
    agent: "Unknown Agent", 
    duration: "0:41",
    messages: 5,
    result: "Successful",
    status: "success"
  },
  {
    id: 4,
    date: "May 31, 2025, 12:35 AM",
    agent: "Unknown Agent",
    duration: "0:37", 
    messages: 7,
    result: "Successful",
    status: "success"
  }
]

export default function CallHistoryPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Call history</h1>
          <p className="text-muted-foreground">View and analyze your call records</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Date After
        </Button>
        <Button variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Date Before
        </Button>
        <Button variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Evaluation
        </Button>
        <Button variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Agent
        </Button>
        <Button variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          User
        </Button>
      </div>

      {/* Call History Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                Date
                <Button variant="ghost" size="sm" className="ml-1 h-4 w-4 p-0">
                  ↓
                </Button>
              </TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Messages</TableHead>
              <TableHead>Evaluation result</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {callHistory.map((call) => (
              <TableRow key={call.id} className="hover:bg-muted/50 cursor-pointer">
                <TableCell className="font-medium">
                  {call.date}
                </TableCell>
                <TableCell>{call.agent}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    {call.duration}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    {call.messages}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant="secondary" 
                    className="bg-green-100 text-green-800 hover:bg-green-100"
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {call.result}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
