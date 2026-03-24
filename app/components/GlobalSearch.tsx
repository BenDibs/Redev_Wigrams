import { useState, useEffect, useRef } from "react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { 
  Search, 
  Home,
  Route,
  MapPin,
  Layers,
  FileText,
  ClipboardList,
  BarChart3,
  Calendar,
  DollarSign,
  ListOrdered,
  FileBarChart,
  TrendingDown,
  Gauge,
  Users,
  Building,
  Droplet,
  PieChart,
  Activity,
  Eye,
  CheckCircle
} from "lucide-react";

interface SearchItem {
  id: string;
  title: string;
  category: string;
  pageId: string;
  icon: any;
  description: string;
  keywords: string[];
}

interface GlobalSearchProps {
  onNavigate: (pageId: string) => void;
}

export function GlobalSearch({ onNavigate }: GlobalSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchRef = useRef<HTMLDivElement>(null);

  // All searchable items in the application
  const searchableItems: SearchItem[] = [
    // Main Sections
    {
      id: "dashboard",
      title: "Dashboard",
      category: "Main",
      pageId: "dashboard",
      icon: Home,
      description: "Overview and key metrics",
      keywords: ["home", "overview", "metrics", "statistics", "summary"]
    },
    {
      id: "network",
      title: "Network Management",
      category: "Main",
      pageId: "network",
      icon: Route,
      description: "Manage road network",
      keywords: ["roads", "network", "infrastructure", "segments"]
    },
    {
      id: "gis",
      title: "GIS",
      category: "Main",
      pageId: "gis",
      icon: MapPin,
      description: "Geographic Information System",
      keywords: ["map", "spatial", "location", "geographic", "layers"]
    },
    
    // Asset Inventory Subsections
    {
      id: "pavement",
      title: "Pavement",
      category: "Asset Inventory",
      pageId: "pavement",
      icon: Layers,
      description: "Pavement asset management",
      keywords: ["asphalt", "concrete", "surface", "road surface"]
    },
    {
      id: "drainage",
      title: "Drainage",
      category: "Asset Inventory",
      pageId: "drainage",
      icon: Droplet,
      description: "Drainage systems",
      keywords: ["culvert", "drain", "water", "runoff"]
    },
    {
      id: "bridges",
      title: "Bridges",
      category: "Asset Inventory",
      pageId: "bridges",
      icon: Building,
      description: "Bridge structures",
      keywords: ["bridge", "structure", "crossing", "overpass"]
    },
    {
      id: "furniture",
      title: "Road Furniture",
      category: "Asset Inventory",
      pageId: "furniture",
      icon: Users,
      description: "Road furniture and signs",
      keywords: ["signs", "furniture", "guardrail", "barrier", "lighting"]
    },

    // Survey Management
    {
      id: "survey",
      title: "Survey Management",
      category: "Main",
      pageId: "survey",
      icon: ClipboardList,
      description: "Survey planning and execution",
      keywords: ["survey", "inspection", "data collection", "field work"]
    },
    {
      id: "roadgrouping",
      title: "Road Grouping",
      category: "Survey Management",
      pageId: "roadgrouping",
      icon: Layers,
      description: "Organize roads into groups",
      keywords: ["group", "categorize", "organize", "segment"]
    },
    {
      id: "verification",
      title: "Road Network Verification",
      category: "Survey Management",
      pageId: "roadnetworkverification",
      icon: CheckCircle,
      description: "Verify road network data",
      keywords: ["verify", "validate", "check", "confirm", "accuracy"]
    },

    // Condition Assessment
    {
      id: "conditiondata",
      title: "Condition Data",
      category: "Main",
      pageId: "conditiondata",
      icon: FileText,
      description: "Road condition data",
      keywords: ["condition", "data", "distress", "deterioration"]
    },
    {
      id: "conditionevaluation",
      title: "Condition Evaluation",
      category: "Condition Assessment",
      pageId: "conditionevaluation",
      icon: Gauge,
      description: "Evaluate road condition",
      keywords: ["evaluate", "assessment", "rating", "PCI", "condition index"]
    },
    {
      id: "conditionsummary",
      title: "Condition Summary",
      category: "Condition Assessment",
      pageId: "conditionsummary",
      icon: Route,
      description: "Summary of road conditions",
      keywords: ["summary", "overview", "report", "condition"]
    },
    {
      id: "deteriorationevaluation",
      title: "Deterioration Evaluation",
      category: "Condition Assessment",
      pageId: "deteriorationevaluation",
      icon: TrendingDown,
      description: "Analyze deterioration trends",
      keywords: ["deterioration", "degradation", "decline", "trend"]
    },

    // Maintenance & Planning
    {
      id: "maintenance",
      title: "Maintenance Programming",
      category: "Main",
      pageId: "maintenance",
      icon: Calendar,
      description: "Schedule maintenance activities",
      keywords: ["maintenance", "schedule", "planning", "work program"]
    },
    {
      id: "budgeting",
      title: "Budgeting",
      category: "Main",
      pageId: "budgeting",
      icon: DollarSign,
      description: "Budget allocation and tracking",
      keywords: ["budget", "finance", "cost", "funding", "allocation"]
    },
    {
      id: "prioritization",
      title: "Prioritization",
      category: "Main",
      pageId: "prioritization",
      icon: ListOrdered,
      description: "Prioritize maintenance work",
      keywords: ["priority", "ranking", "importance", "critical"]
    },
    {
      id: "reports",
      title: "Reports",
      category: "Main",
      pageId: "reports",
      icon: FileBarChart,
      description: "Generate and view reports",
      keywords: ["report", "analytics", "export", "document"]
    }
  ];

  // Filter items based on search query
  const filteredItems = searchQuery
    ? searchableItems.filter(item => {
        const query = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.keywords.some(keyword => keyword.toLowerCase().includes(query))
        );
      })
    : [];

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || filteredItems.length === 0) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < filteredItems.length - 1 ? prev + 1 : prev
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex(prev => (prev > 0 ? prev - 1 : 0));
          break;
        case "Enter":
          e.preventDefault();
          if (filteredItems[selectedIndex]) {
            handleNavigate(filteredItems[selectedIndex].pageId);
          }
          break;
        case "Escape":
          e.preventDefault();
          setIsOpen(false);
          setSearchQuery("");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  const handleNavigate = (pageId: string) => {
    onNavigate(pageId);
    setIsOpen(false);
    setSearchQuery("");
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Main":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Asset Inventory":
        return "bg-green-100 text-green-700 border-green-200";
      case "Survey Management":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "Condition Assessment":
        return "bg-orange-100 text-orange-700 border-orange-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search sections, routes, features... (Ctrl+K)"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-10 pr-20 h-11 bg-white border-gray-200 shadow-sm"
        />
        {searchQuery && (
          <Badge 
            variant="outline" 
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs bg-muted cursor-pointer hover:bg-muted/80"
            onClick={() => {
              setSearchQuery("");
              setIsOpen(false);
            }}
          >
            ESC
          </Badge>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && searchQuery && (
        <div className="absolute top-full mt-2 w-full bg-white border rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          {filteredItems.length > 0 ? (
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-semibold text-muted-foreground">
                {filteredItems.length} result{filteredItems.length !== 1 ? 's' : ''} found
              </div>
              {filteredItems.map((item, index) => {
                const Icon = item.icon;
                const isSelected = index === selectedIndex;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.pageId)}
                    className={cn(
                      "w-full flex items-start gap-3 p-3 rounded-lg transition-colors text-left",
                      isSelected 
                        ? "bg-green-50 border border-green-200" 
                        : "hover:bg-muted/50 border border-transparent"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                      isSelected ? "bg-green-100" : "bg-muted"
                    )}>
                      <Icon className={cn(
                        "w-5 h-5",
                        isSelected ? "text-green-600" : "text-muted-foreground"
                      )} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{item.title}</span>
                        <Badge 
                          variant="outline" 
                          className={cn("text-xs", getCategoryColor(item.category))}
                        >
                          {item.category}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                    {isSelected && (
                      <Badge 
                        variant="outline" 
                        className="ml-2 bg-green-100 text-green-700 border-green-200 flex-shrink-0"
                      >
                        ↵
                      </Badge>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium text-muted-foreground">No results found</p>
              <p className="text-xs text-muted-foreground mt-1">
                Try searching for a different section or feature
              </p>
            </div>
          )}
        </div>
      )}

      {/* Empty State with Quick Links */}
      {isOpen && !searchQuery && (
        <div className="absolute top-full mt-2 w-full bg-white border rounded-lg shadow-xl z-50">
          <div className="p-4">
            <div className="px-2 py-2 text-xs font-semibold text-muted-foreground mb-2">
              Quick Access
            </div>
            <div className="grid grid-cols-2 gap-2">
              {searchableItems.slice(0, 6).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.pageId)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors text-left border"
                  >
                    <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-medium text-sm block truncate">{item.title}</span>
                      <span className="text-xs text-muted-foreground block truncate">{item.category}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
