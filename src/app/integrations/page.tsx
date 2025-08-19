import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Building2,
  Phone,
  MessageSquare,
  Database,
  Calendar,
  Mail,
  ShoppingCart,
  Users,
  Zap,
  ExternalLink
} from "lucide-react"

const integrations = [
  {
    id: 1,
    name: "Twilio",
    description: "Connect your Twilio phone numbers for inbound and outbound calling",
    icon: Phone,
    category: "Telephony",
    status: "available",
    color: "bg-red-100 text-red-600"
  },
  {
    id: 2,
    name: "WhatsApp Business",
    description: "Integrate WhatsApp Business API for messaging capabilities", 
    icon: MessageSquare,
    category: "Messaging",
    status: "available",
    color: "bg-green-100 text-green-600"
  },
  {
    id: 3,
    name: "Salesforce",
    description: "Sync customer data and call records with your Salesforce CRM",
    icon: Database,
    category: "CRM",
    status: "coming_soon",
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 4,
    name: "Google Calendar",
    description: "Schedule appointments and sync with Google Calendar",
    icon: Calendar,
    category: "Scheduling", 
    status: "available",
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    id: 5,
    name: "Gmail",
    description: "Send follow-up emails and sync communication history",
    icon: Mail,
    category: "Email",
    status: "available", 
    color: "bg-red-100 text-red-600"
  },
  {
    id: 6,
    name: "Shopify",
    description: "Integrate with your e-commerce store for order updates",
    icon: ShoppingCart,
    category: "E-commerce",
    status: "coming_soon",
    color: "bg-purple-100 text-purple-600"
  },
  {
    id: 7,
    name: "HubSpot",
    description: "Connect with HubSpot CRM for lead management",
    icon: Users,
    category: "CRM", 
    status: "available",
    color: "bg-orange-100 text-orange-600"
  },
  {
    id: 8,
    name: "Zapier",
    description: "Connect with 5000+ apps through Zapier automation",
    icon: Zap,
    category: "Automation",
    status: "available",
    color: "bg-indigo-100 text-indigo-600"
  }
]

const categories = ["All", "Telephony", "CRM", "Messaging", "Scheduling", "Email", "E-commerce", "Automation"]

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Integrations</h1>
          <p className="text-muted-foreground">Connect your favorite tools and services</p>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {categories.map((category) => (
          <Button 
            key={category}
            variant={category === "All" ? "default" : "outline"} 
            size="sm"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Integrations Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => (
          <Card key={integration.id} className="relative hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${integration.color}`}>
                    <integration.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{integration.name}</CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      {integration.category}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {integration.status === 'coming_soon' && (
                    <Badge variant="outline" className="text-xs">
                      Coming Soon
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                {integration.description}
              </p>
              
              <div className="flex items-center gap-2">
                <Button 
                  className="flex-1" 
                  disabled={integration.status === 'coming_soon'}
                >
                  {integration.status === 'coming_soon' ? 'Coming Soon' : 'Connect'}
                  {integration.status === 'available' && (
                    <ExternalLink className="h-4 w-4 ml-2" />
                  )}
                </Button>
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Custom Integration CTA */}
      <Card className="border-dashed border-2 border-muted-foreground/25">
        <CardContent className="flex flex-col items-center justify-center text-center space-y-4 py-12">
          <div className="rounded-full bg-muted p-4">
            <Building2 className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Need a Custom Integration?</h3>
            <p className="text-muted-foreground max-w-md">
              Don&apos;t see your tool listed? We can build custom integrations for your business needs.
            </p>
          </div>
          <Button>
            Contact Us
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
