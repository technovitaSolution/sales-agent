import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PhoneCall, Search, Plus } from "lucide-react"

export default function BatchCallingPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Batch Calling</h1>
          <p className="text-muted-foreground">Create and manage outbound call campaigns</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create a batch call
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search Batch Calls..."
          className="pl-10"
        />
      </div>

      {/* Empty State */}
      <Card className="min-h-[400px]">
        <CardContent className="flex flex-col items-center justify-center text-center space-y-4 py-16">
          <div className="rounded-full bg-muted p-6">
            <PhoneCall className="h-12 w-12 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">No batch calls found</h3>
            <p className="text-muted-foreground max-w-md">
              You have not created any batch calls yet.
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create a batch call
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
