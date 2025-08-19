import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Search,
  Filter,
  Play,
  Star,
  MoreHorizontal,
  Sparkles,
  Volume2,
  Users
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const voices = [
  {
    id: 1,
    name: "Yash M - Warm & Friendly Hindi Voice",
    description: "This voice, brimming with energy, makes it...",
    language: "Hindi",
    accent: "Standard",
    category: "Conversational",
    duration: "2y",
    usage: "12.8K",
    avatar: "/avatars/yash.jpg",
    rating: 4,
    isNew: false
  },
  {
    id: 2,
    name: "Raju - Relatable Indian Voice",
    description: "This voice has the familiar warmth and...",
    language: "English",
    accent: "Indian",
    category: "Conversational", 
    duration: "2y",
    usage: "19.6K",
    avatar: "/avatars/raju.jpg",
    rating: 5,
    isNew: false
  },
  {
    id: 3,
    name: "Aakash Aryan - Conversational English Voice",
    description: "Aakash is the pen name of the voice over...",
    language: "English",
    accent: "Indian",
    category: "Conversational",
    duration: "2y", 
    usage: "3.1K",
    avatar: "/avatars/aakash.jpg",
    rating: 4,
    isNew: false
  },
  {
    id: 4,
    name: "Ivanna - Cute Candid Girl",
    description: "A charming and playful voice with a casual,...",
    language: "English",
    accent: "American",
    category: "Conversational",
    duration: "2y",
    usage: "15.2K", 
    avatar: "/avatars/ivanna.jpg",
    rating: 4,
    isNew: false
  },
  {
    id: 5,
    name: "Marc Weber - Non-fiction books",
    description: "A highly pleasant middle-aged male German...",
    language: "German",
    accent: "Standard",
    category: "Conversational",
    duration: "2y",
    usage: "8.3K",
    avatar: "/avatars/marc.jpg", 
    rating: 4,
    isNew: false
  },
  {
    id: 6,
    name: "Anika - Soothing Customer Care Agent",
    description: "Anika is a calm, empathetic, and listener-first...",
    language: "Hindi",
    accent: "Standard", 
    category: "Conversational",
    duration: "2y",
    usage: "4.2K",
    avatar: "/avatars/anika.jpg",
    rating: 4,
    isNew: false
  },
  {
    id: 7,
    name: "Norah - Warm Latina Voice", 
    description: "Excels at delivering warm, professional, and...",
    language: "Spanish",
    accent: "Latin American",
    category: "Conversational",
    duration: "2y",
    usage: "7.2K",
    avatar: "/avatars/norah.jpg",
    rating: 1,
    isNew: false
  },
  {
    id: 8,
    name: "Leo - Energetic Hindi Voice",
    description: "An energetic Hindi lively voice with standard...",
    language: "Hindi", 
    accent: "Standard",
    category: "Conversational",
    duration: "2y",
    usage: "149.6K",
    avatar: "/avatars/leo.jpg",
    rating: 8,
    isNew: false
  },
  {
    id: 9,
    name: "Maya J - Friendly and Cheerful Voice",
    description: "Maya is the pen name of a cheerful and...",
    language: "English",
    accent: "Indian", 
    category: "Conversational",
    duration: "2y",
    usage: "4K",
    avatar: "/avatars/maya.jpg",
    rating: 2,
    isNew: false
  },
  {
    id: 10,
    name: "Aisyah - Expressive Conversational Malay Voice",
    description: "Aisyah brings a warm and engaging presence...",
    language: "Malay",
    accent: "Standard",
    category: "Conversational", 
    duration: "2y",
    usage: "1.2K",
    avatar: "/avatars/aisyah.jpg",
    rating: 4,
    isNew: false
  }
]

export default function VoicesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Voices</h1>
          <p className="text-muted-foreground">Choose from our library of AI voices</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-sm text-muted-foreground">1 / 3 slots used</div>
          <Button>
            <Sparkles className="h-4 w-4 mr-2" />
            Create or Clone a Voice
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="explore" className="w-full">
        <TabsList>
          <TabsTrigger value="explore">
            <Volume2 className="h-4 w-4 mr-2" />
            Explore
          </TabsTrigger>
          <TabsTrigger value="my-voices">My Voices</TabsTrigger>
          <TabsTrigger value="default-voices">Default Voices</TabsTrigger>
          <TabsTrigger value="collections">
            Collections
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="ml-1 h-4 w-4 p-0">
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Create Collection</DropdownMenuItem>
                <DropdownMenuItem>Manage Collections</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="explore" className="space-y-4">
          {/* Search and Filters */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search library voices..."
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="sm">
              <Users className="h-4 w-4 mr-2" />
              Trending
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
              <Badge variant="secondary" className="ml-2">1</Badge>
            </Button>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Category</span>
            <Badge variant="secondary" className="gap-1">
              Conversational
              <button className="ml-1 hover:bg-muted-foreground/20 rounded-sm">×</button>
            </Badge>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              Reset filters
            </Button>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Results</h2>
          </div>

          {/* Voice Cards Grid */}
          <div className="grid gap-4">
            {voices.map((voice) => (
              <Card key={voice.id} className="p-4">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={voice.avatar} alt={voice.name} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-600 text-white">
                        {voice.name.split(' ')[0][0]}{voice.name.split(' ')[1]?.[0] || ''}
                      </AvatarFallback>
                    </Avatar>
                    {voice.isNew && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></div>
                    )}
                  </div>

                  {/* Voice Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{voice.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {voice.description}
                        </p>
                      </div>
                      
                      {/* Language and Accent */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="flex items-center gap-1">
                          <span className="text-xl">
                            {voice.language === 'Hindi' ? '🇮🇳' : 
                             voice.language === 'English' && voice.accent === 'Indian' ? '🇮🇳' :
                             voice.language === 'English' && voice.accent === 'American' ? '🇺🇸' :
                             voice.language === 'German' ? '🇩🇪' :
                             voice.language === 'Spanish' ? '🇪🇸' :
                             voice.language === 'Malay' ? '🇲🇾' : '🌍'}
                          </span>
                          <div className="text-sm">
                            <div className="font-medium">{voice.language}</div>
                            {voice.rating > 0 && (
                              <div className="text-muted-foreground">+{voice.rating}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-4">
                        <Badge variant="secondary">{voice.category}</Badge>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{voice.duration}</span>
                          <span>{voice.usage}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Star className="h-4 w-4" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Add to Collection</DropdownMenuItem>
                            <DropdownMenuItem>Clone Voice</DropdownMenuItem>
                            <DropdownMenuItem>Report</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my-voices">
          <div className="text-center py-12">
            <p className="text-muted-foreground">You haven&apos;t created any voices yet.</p>
          </div>
        </TabsContent>

        <TabsContent value="default-voices">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Default voices will appear here.</p>
          </div>
        </TabsContent>

        <TabsContent value="collections">
          <div className="text-center py-12">
            <p className="text-muted-foreground">You haven&apos;t created any collections yet.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
