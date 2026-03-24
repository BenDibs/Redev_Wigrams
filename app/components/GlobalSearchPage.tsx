import { useState, useMemo } from "react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  Search, 
  Route,
  MapPin,
  GitBranch,
  Navigation,
  Construction,
  Droplets,
  ChevronDown,
  Check
} from "lucide-react";
import { routes, links, sections, subsections } from "./networkData";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: "Routes" | "Links" | "Sections" | "Subsections" | "Bridges" | "Culverts";
  pageId: string;
  icon: any;
  details: string[];
  metadata: {
    code?: string;
    length?: string;
    chainage?: string;
    status?: string;
    surfaceType?: string;
    condition?: number;
    rating?: string;
    location?: string;
    bridgeType?: string;
    yearConstructed?: number;
  };
}

// Bridge data
interface BridgeData {
  id: string;
  name: string;
  roadName: string;
  routeNumber: string;
  region: string;
  district: string;
  startChainage: number;
  endChainage: number;
  bridgeType: string;
  yearConstructed: number;
  functionalClass: string;
}

const mockBridges: BridgeData[] = [
  {
    id: "BRG-001",
    name: "Tema Motorway Bridge",
    roadName: "Accra-Tema Motorway",
    routeNumber: "N1",
    region: "Greater Accra",
    district: "Tema Metropolitan",
    startChainage: 12.5,
    endChainage: 12.8,
    bridgeType: "Concrete Beam",
    yearConstructed: 1985,
    functionalClass: "Principal Arterial"
  },
  {
    id: "BRG-002",
    name: "Mallam Junction Overpass",
    roadName: "N1 Highway",
    routeNumber: "N1",
    region: "Greater Accra",
    district: "Weija-Gbawe",
    startChainage: 8.2,
    endChainage: 8.4,
    bridgeType: "Steel Composite",
    yearConstructed: 2012,
    functionalClass: "Principal Arterial"
  },
  {
    id: "BRG-003",
    name: "Achimota Flyover",
    roadName: "George Walker Bush Highway",
    routeNumber: "N4",
    region: "Greater Accra",
    district: "Accra Metropolitan",
    startChainage: 15.8,
    endChainage: 16.2,
    bridgeType: "Concrete Box Girder",
    yearConstructed: 2018,
    functionalClass: "Principal Arterial"
  },
  {
    id: "BRG-004",
    name: "Kasoa Toll Bridge",
    roadName: "Accra-Cape Coast Highway",
    routeNumber: "N1",
    region: "Central",
    district: "Awutu Senya East",
    startChainage: 32.1,
    endChainage: 32.4,
    bridgeType: "Concrete Beam",
    yearConstructed: 2005,
    functionalClass: "Principal Arterial"
  },
  {
    id: "BRG-005",
    name: "Pokuase Bridge",
    roadName: "Pokuase-Amasaman Road",
    routeNumber: "R12",
    region: "Greater Accra",
    district: "Ga West",
    startChainage: 5.4,
    endChainage: 5.6,
    bridgeType: "Steel Truss",
    yearConstructed: 1998,
    functionalClass: "Minor Arterial"
  },
  {
    id: "BRG-006",
    name: "River Crossing Bridge",
    roadName: "East District - River Road",
    routeNumber: "ER-45",
    region: "Eastern",
    district: "East District",
    startChainage: 0,
    endChainage: 0.12,
    bridgeType: "Reinforced Concrete",
    yearConstructed: 1998,
    functionalClass: "Local Road"
  },
  {
    id: "BRG-007",
    name: "Pedestrian Overpass",
    roadName: "East District - School Area",
    routeNumber: "ED-89",
    region: "Eastern",
    district: "East District",
    startChainage: 0,
    endChainage: 0.045,
    bridgeType: "Steel Frame",
    yearConstructed: 1992,
    functionalClass: "Pedestrian"
  }
];

// Culvert data
interface CulvertData {
  id: string;
  name: string;
  location: string;
  roadName: string;
  region: string;
  material: string;
  length: string;
  width: string;
  yearInstalled: number;
  condition: number;
  status: "good" | "fair" | "poor" | "critical";
}

const mockCulverts: CulvertData[] = [
  {
    id: "CU-023",
    name: "Drainage Culvert A",
    location: "North District - Highway 101",
    roadName: "NH-101",
    region: "Northern",
    material: "Concrete",
    length: "8m",
    width: "2.5m",
    yearInstalled: 2015,
    condition: 88,
    status: "good"
  },
  {
    id: "CU-024",
    name: "Main Highway Culvert",
    location: "Greater Accra - N1 Highway",
    roadName: "N1",
    region: "Greater Accra",
    material: "Reinforced Concrete",
    length: "12m",
    width: "3m",
    yearInstalled: 2010,
    condition: 75,
    status: "fair"
  },
  {
    id: "CU-025",
    name: "Drainage Culvert B",
    location: "Ashanti Region - Kumasi Road",
    roadName: "KMS-45",
    region: "Ashanti",
    material: "Concrete",
    length: "6m",
    width: "2m",
    yearInstalled: 2018,
    condition: 92,
    status: "good"
  },
  {
    id: "CU-026",
    name: "Bridge Approach Culvert",
    location: "Central Region - Cape Coast",
    roadName: "CC-12",
    region: "Central",
    material: "Stone & Concrete",
    length: "10m",
    width: "2.8m",
    yearInstalled: 2005,
    condition: 62,
    status: "poor"
  }
];

interface GlobalSearchPageProps {
  onNavigate?: (pageId: string) => void;
}

export function GlobalSearchPage({ onNavigate }: GlobalSearchPageProps = {}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "Routes" | "Links" | "Sections" | "Subsections" | "Bridges" | "Culverts">("all");

  // Build searchable results from network data
  const buildSearchResults = (): SearchResult[] => {
    const results: SearchResult[] = [];

    // Routes
    routes.forEach(route => {
      results.push({
        id: route.id,
        title: route.name,
        subtitle: route.routeCode,
        category: "Routes",
        pageId: "network",
        icon: Route,
        details: [
          `${route.startLocation} to ${route.endLocation}`,
          route.classification,
          `Length: ${route.totalLength}`
        ],
        metadata: {
          code: route.routeCode,
          length: route.totalLength,
          status: route.status
        }
      });
    });

    // Links
    links.forEach(link => {
      results.push({
        id: link.id,
        title: link.linkCode,
        subtitle: link.routeName,
        category: "Links",
        pageId: "network-links",
        icon: GitBranch,
        details: [
          `Chainage: ${link.startChainage} to ${link.endChainage}`,
          `Length: ${link.length}`,
          `${link.sectionCount} sections`
        ],
        metadata: {
          code: link.linkCode,
          length: link.length,
          chainage: `${link.startChainage} - ${link.endChainage}`,
          status: link.status
        }
      });
    });

    // Sections
    sections.forEach(section => {
      results.push({
        id: section.id,
        title: section.sectionCode,
        subtitle: section.routeName || "Road Section",
        category: "Sections",
        pageId: "network-sections",
        icon: MapPin,
        details: [
          `Link: ${section.linkCode}`,
          `Chainage: ${section.startChainage} to ${section.endChainage}`,
          `${section.surfaceType} - ${section.length}`
        ],
        metadata: {
          code: section.sectionCode,
          length: section.length,
          chainage: `${section.startChainage} - ${section.endChainage}`,
          surfaceType: section.surfaceType
        }
      });
    });

    // Subsections
    subsections.forEach(subsection => {
      results.push({
        id: subsection.id,
        title: subsection.subsectionCode,
        subtitle: subsection.routeName || "Road Subsection",
        category: "Subsections",
        pageId: "network-subsections",
        icon: Navigation,
        details: [
          `Section: ${subsection.sectionCode}`,
          `Chainage: ${subsection.startChainage} to ${subsection.endChainage}`,
          `Condition: ${subsection.condition}% (${subsection.rating})`
        ],
        metadata: {
          code: subsection.subsectionCode,
          length: subsection.length,
          chainage: `${subsection.startChainage} - ${subsection.endChainage}`,
          surfaceType: subsection.surfaceType,
          condition: subsection.condition,
          rating: subsection.rating
        }
      });
    });

    // Bridges
    mockBridges.forEach(bridge => {
      results.push({
        id: bridge.id,
        title: bridge.name,
        subtitle: bridge.roadName,
        category: "Bridges",
        pageId: "bridge-inventory",
        icon: Construction,
        details: [
          `${bridge.region} - ${bridge.district}`,
          `${bridge.bridgeType}`,
          `Built: ${bridge.yearConstructed}`
        ],
        metadata: {
          code: bridge.id,
          location: `${bridge.region} - ${bridge.district}`,
          bridgeType: bridge.bridgeType,
          yearConstructed: bridge.yearConstructed
        }
      });
    });

    // Culverts
    mockCulverts.forEach(culvert => {
      results.push({
        id: culvert.id,
        title: culvert.name,
        subtitle: culvert.roadName,
        category: "Culverts",
        pageId: "drainage",
        icon: Droplets,
        details: [
          culvert.location,
          `${culvert.material} - ${culvert.length} x ${culvert.width}`,
          `Condition: ${culvert.condition}% (${culvert.status})`
        ],
        metadata: {
          code: culvert.id,
          location: culvert.location,
          condition: culvert.condition,
          rating: culvert.status
        }
      });
    });

    return results;
  };

  const searchResults = useMemo(() => buildSearchResults(), []);

  // Memoize category counts to avoid recalculating on every render
  const categoryCounts = useMemo(() => {
    if (searchQuery === "") return {
      all: 0,
      Routes: 0,
      Links: 0,
      Sections: 0,
      Subsections: 0,
      Bridges: 0,
      Culverts: 0
    };

    const query = searchQuery.toLowerCase();
    const counts = {
      all: 0,
      Routes: 0,
      Links: 0,
      Sections: 0,
      Subsections: 0,
      Bridges: 0,
      Culverts: 0
    };

    searchResults.forEach(result => {
      const matches = 
        result.title.toLowerCase().includes(query) ||
        result.subtitle.toLowerCase().includes(query) ||
        result.details.some(detail => detail.toLowerCase().includes(query)) ||
        result.metadata.code?.toLowerCase().includes(query);
      
      if (matches) {
        counts.all++;
        counts[result.category]++;
      }
    });

    return counts;
  }, [searchQuery, searchResults]);

  // Memoize filtered results
  const filteredResults = useMemo(() => {
    if (searchQuery === "") return [];
    
    const query = searchQuery.toLowerCase();
    
    return searchResults.filter(result => {
      // Apply category filter
      const matchesFilter = selectedFilter === "all" || result.category === selectedFilter;
      
      const matchesSearch = 
        result.title.toLowerCase().includes(query) ||
        result.subtitle.toLowerCase().includes(query) ||
        result.details.some(detail => detail.toLowerCase().includes(query)) ||
        result.metadata.code?.toLowerCase().includes(query);
      
      return matchesFilter && matchesSearch;
    });
  }, [searchQuery, selectedFilter, searchResults]);

  const handleItemClick = (pageId: string) => {
    if (onNavigate) {
      onNavigate(pageId);
    }
  };

  const handleFilterChange = (filter: "all" | "Routes" | "Links" | "Sections" | "Subsections" | "Bridges" | "Culverts") => {
    setSelectedFilter(filter);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Routes": return "bg-blue-500/10 text-blue-700 border-blue-200";
      case "Links": return "bg-purple-500/10 text-purple-700 border-purple-200";
      case "Sections": return "bg-green-500/10 text-green-700 border-green-200";
      case "Subsections": return "bg-orange-500/10 text-orange-700 border-orange-200";
      case "Bridges": return "bg-indigo-500/10 text-indigo-700 border-indigo-200";
      case "Culverts": return "bg-cyan-500/10 text-cyan-700 border-cyan-200";
      default: return "bg-gray-500/10 text-gray-700 border-gray-200";
    }
  };

  const getConditionColor = (condition?: number) => {
    if (!condition) return "";
    if (condition >= 85) return "text-green-600";
    if (condition >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getStatusBadgeColor = (status?: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-700 border-green-200";
      case "merged": return "bg-blue-100 text-blue-700 border-blue-200";
      case "split": return "bg-purple-100 text-purple-700 border-purple-200";
      case "under-construction": return "bg-amber-100 text-amber-700 border-amber-200";
      case "good": return "bg-green-100 text-green-700 border-green-200";
      case "fair": return "bg-blue-100 text-blue-700 border-blue-200";
      case "poor": return "bg-orange-100 text-orange-700 border-orange-200";
      case "critical": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50">
      {/* Logo/Title - centered at top */}
      <div className="w-full max-w-2xl mt-32 mb-8 text-center">
        <h1 className="text-5xl font-normal mb-2">
          <span className="text-primary">Global</span> <span className="text-foreground">Search</span>
        </h1>
        <p className="text-sm text-muted-foreground">Search routes, links, sections, subsections, bridges, and culverts</p>
      </div>

      {/* Search Bar */}
      <div className="w-full max-w-2xl px-4 mb-8">
        <div className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 h-12 text-base border-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
              autoFocus
            />
          </div>
          
          {/* Filter Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline"
                className="h-12 px-4 rounded-full border-2 shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span className="text-sm font-medium">
                  {selectedFilter === "all" ? "All" : selectedFilter}
                </span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem 
                onClick={() => handleFilterChange("all")}
                className="flex items-center justify-between"
              >
                <span>All</span>
                {selectedFilter === "all" && <Check className="w-4 h-4" />}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={() => handleFilterChange("Routes")}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Route className="w-4 h-4 text-blue-600" />
                  <span>Routes ({categoryCounts.Routes})</span>
                </div>
                {selectedFilter === "Routes" && <Check className="w-4 h-4" />}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleFilterChange("Links")}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-purple-600" />
                  <span>Links ({categoryCounts.Links})</span>
                </div>
                {selectedFilter === "Links" && <Check className="w-4 h-4" />}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleFilterChange("Sections")}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-green-600" />
                  <span>Sections ({categoryCounts.Sections})</span>
                </div>
                {selectedFilter === "Sections" && <Check className="w-4 h-4" />}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleFilterChange("Subsections")}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-orange-600" />
                  <span>Subsections ({categoryCounts.Subsections})</span>
                </div>
                {selectedFilter === "Subsections" && <Check className="w-4 h-4" />}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleFilterChange("Bridges")}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Construction className="w-4 h-4 text-indigo-600" />
                  <span>Bridges ({categoryCounts.Bridges})</span>
                </div>
                {selectedFilter === "Bridges" && <Check className="w-4 h-4" />}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleFilterChange("Culverts")}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-cyan-600" />
                  <span>Culverts ({categoryCounts.Culverts})</span>
                </div>
                {selectedFilter === "Culverts" && <Check className="w-4 h-4" />}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Search Results */}
      {searchQuery && (
        <div className="w-full max-w-2xl px-4">
          {filteredResults.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredResults.map((result) => {
                const Icon = result.icon;
                return (
                  <button
                    key={result.id}
                    onClick={() => handleItemClick(result.pageId)}
                    className="w-full p-4 rounded-lg hover:bg-muted/50 transition-colors text-left group border border-transparent hover:border-border"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-primary group-hover:underline font-normal">
                            {result.title}
                          </h3>
                          <Badge variant="outline" className={`${getCategoryColor(result.category)} text-xs`}>
                            {result.category}
                          </Badge>
                          {result.metadata.status && (
                            <Badge variant="outline" className={`${getStatusBadgeColor(result.metadata.status)} text-xs`}>
                              {result.metadata.status}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{result.subtitle}</p>
                        <div className="text-sm text-muted-foreground">
                          {result.details.join(" • ")}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Empty state when no search */}
      {!searchQuery && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-sm">Start typing to search...</p>
        </div>
      )}
    </div>
  );
}
