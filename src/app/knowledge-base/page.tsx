import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Globe,
  FileText,
  Plus,
  Search,
  MoreHorizontal,
  Calendar,
  User
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function KnowledgeBasePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
          <p className="text-muted-foreground">Upload and manage your business data</p>
        </div>
        <div className="flex items-center gap-2">
          <Button>
            <Globe className="h-4 w-4 mr-2" />
            Add URL
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Add Files
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Text
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search Knowledge Base..."
          className="pl-10"
        />
      </div>

      {/* Type Filter */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Type
        </Button>
      </div>

      {/* Knowledge Base Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Created by</TableHead>
              <TableHead>Last updated</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100">
                    <Globe className="h-4 w-4 text-orange-600" />
                  </div>
                  <div>
                    <div className="font-medium">Technovita Solution-Ecommerce Solution Provider(Delhi)</div>
                    <div className="text-sm text-muted-foreground">https://technovitasolution.com</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>paramveer.kumar@callailabs.com</TableCell>
              <TableCell>May 31, 2025, 12:35 AM</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuItem>Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100">
                    <Globe className="h-4 w-4 text-orange-600" />
                  </div>
                  <div>
                    <div className="font-medium">Teachnovita Solutions | Expert E-Commerce Services for Sellers</div>
                    <div className="text-sm text-muted-foreground">https://technovitasolution.in</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>paramveer.kumar@callailabs.com</TableCell>
              <TableCell>May 31, 2025, 12:34 AM</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuItem>Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>

      {/* RAG Storage Info */}
      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium">RAG Storage:</span>
          <span className="text-sm">0 B / 1.0 MB</span>
        </div>
      </div>
    </div>
  )
}
