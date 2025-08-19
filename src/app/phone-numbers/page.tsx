import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Plus } from "lucide-react"

export default function PhoneNumbersPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Phone numbers</h1>
          <p className="text-muted-foreground">Import and manage your phone numbers</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Import number
        </Button>
      </div>

      {/* Empty State */}
      <Card className="min-h-[400px]">
        <CardContent className="flex flex-col items-center justify-center text-center space-y-4 py-16">
          <div className="rounded-full bg-muted p-6">
            <Phone className="h-12 w-12 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">No phone numbers</h3>
            <p className="text-muted-foreground max-w-md">
              You don&apos;t have any phone numbers yet.
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Import number
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
