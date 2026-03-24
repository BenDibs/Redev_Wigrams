import { SectionDetailsDialog } from "./SectionDetailsDialog";
import { AddSection } from "./AddSection";
import { toast } from "sonner";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { 
  Search, 
  Filter, 
  Download, 
  Plus,
  MapPin,
  Calendar,
  Ruler,
  Layers,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MoreVertical,
  Eye,
  Pencil
} from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

interface PavementSection {
  id: string;
  sectionCode: string;
  routeName: string;
  roadClass: string;
  startChainage: string;
  endChainage: string;
  length: number;
  surfaceType: string;
  constructionYear: number;
  lastRehab: string;
  width: number;
  lanes: number;
  condition: number;
  iri: number;
  ruttingDepth: number;
  cracking: number;
  potholes: number;
  distressLevel: "Good" | "Fair" | "Poor" | "Critical";
  aal: number; // Average Annual Loading
  functionalClass: string;
  district: string;
  municipality: string;
  nextInspection: string;
}

interface SurfaceDistressData {
  type: string;
  severity: string;
  extent: number;
  location: string;
  chainage: string;
}

export function PavementInventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSection, setSelectedSection] = useState<PavementSection | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [addSectionOpen, setAddSectionOpen] = useState(false);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [detailsSection, setDetailsSection] = useState<PavementSection | null>(null);

  // Mock pavement data
  const pavementSections: PavementSection[] = [
    {
      id: "PV-001",
      sectionCode: "NH-101-L01-S01",
      routeName: "National Highway 101",
      roadClass: "National Highway",
      startChainage: "0+000",
      endChainage: "4+200",
      length: 4.2,
      surfaceType: "Asphalt Concrete",
      constructionYear: 2018,
      lastRehab: "2023-03-15",
      width: 7.3,
      lanes: 2,
      condition: 85,
      iri: 2.3,
      ruttingDepth: 4.5,
      cracking: 8,
      potholes: 0,
      distressLevel: "Good",
      aal: 2500,
      functionalClass: "Primary Arterial",
      district: "Greater Accra",
      municipality: "Accra Metropolitan",
      nextInspection: "2026-03-15"
    },
    {
      id: "PV-002",
      sectionCode: "NH-101-L01-S02",
      routeName: "National Highway 101",
      roadClass: "National Highway",
      startChainage: "4+200",
      endChainage: "8+800",
      length: 4.6,
      surfaceType: "Asphalt Concrete",
      constructionYear: 2017,
      lastRehab: "2022-11-20",
      width: 7.3,
      lanes: 2,
      condition: 72,
      iri: 3.8,
      ruttingDepth: 7.2,
      cracking: 15,
      potholes: 2,
      distressLevel: "Fair",
      aal: 2800,
      functionalClass: "Primary Arterial",
      district: "Greater Accra",
      municipality: "Accra Metropolitan",
      nextInspection: "2025-11-20"
    },
    {
      id: "PV-003",
      sectionCode: "NH-101-L01-S03",
      routeName: "National Highway 101",
      roadClass: "National Highway",
      startChainage: "8+800",
      endChainage: "12+500",
      length: 3.7,
      surfaceType: "Concrete Pavement",
      constructionYear: 2020,
      lastRehab: "N/A",
      width: 7.5,
      lanes: 2,
      condition: 92,
      iri: 1.8,
      ruttingDepth: 0,
      cracking: 3,
      potholes: 0,
      distressLevel: "Good",
      aal: 2300,
      functionalClass: "Primary Arterial",
      district: "Greater Accra",
      municipality: "Ga East",
      nextInspection: "2027-06-01"
    },
    {
      id: "PV-004",
      sectionCode: "SH-205-L01-A-S01",
      routeName: "State Highway 205",
      roadClass: "State Highway",
      startChainage: "0+000",
      endChainage: "5+800",
      length: 5.8,
      surfaceType: "Asphalt Concrete",
      constructionYear: 2015,
      lastRehab: "2021-08-10",
      width: 6.5,
      lanes: 2,
      condition: 58,
      iri: 5.2,
      ruttingDepth: 12.5,
      cracking: 28,
      potholes: 8,
      distressLevel: "Poor",
      aal: 1800,
      functionalClass: "Secondary Arterial",
      district: "Eastern Region",
      municipality: "Koforidua",
      nextInspection: "2025-08-10"
    },
    {
      id: "PV-005",
      sectionCode: "SH-205-L01-B-S01",
      routeName: "State Highway 205",
      roadClass: "State Highway",
      startChainage: "5+800",
      endChainage: "10+200",
      length: 4.4,
      surfaceType: "Surface Dressing",
      constructionYear: 2012,
      lastRehab: "2019-05-22",
      width: 6.0,
      lanes: 2,
      condition: 45,
      iri: 6.8,
      ruttingDepth: 15.2,
      cracking: 42,
      potholes: 15,
      distressLevel: "Critical",
      aal: 1500,
      functionalClass: "Secondary Arterial",
      district: "Eastern Region",
      municipality: "New Juaben",
      nextInspection: "2025-05-22"
    },
    {
      id: "PV-006",
      sectionCode: "RR-412-L01-S01",
      routeName: "Regional Road 412",
      roadClass: "Regional Road",
      startChainage: "0+000",
      endChainage: "6+500",
      length: 6.5,
      surfaceType: "Double Surface Dressing",
      constructionYear: 2016,
      lastRehab: "2023-01-12",
      width: 5.5,
      lanes: 1,
      condition: 68,
      iri: 4.5,
      ruttingDepth: 9.0,
      cracking: 18,
      potholes: 4,
      distressLevel: "Fair",
      aal: 800,
      functionalClass: "Collector",
      district: "Ashanti Region",
      municipality: "Kumasi Metropolitan",
      nextInspection: "2026-01-12"
    },
    {
      id: "PV-007",
      sectionCode: "UR-305-L01-S01",
      routeName: "Urban Road 305",
      roadClass: "Urban Road",
      startChainage: "0+000",
      endChainage: "3+200",
      length: 3.2,
      surfaceType: "Asphalt Concrete",
      constructionYear: 2021,
      lastRehab: "N/A",
      width: 9.0,
      lanes: 4,
      condition: 88,
      iri: 2.1,
      ruttingDepth: 3.8,
      cracking: 5,
      potholes: 0,
      distressLevel: "Good",
      aal: 3500,
      functionalClass: "Urban Arterial",
      district: "Greater Accra",
      municipality: "Tema Metropolitan",
      nextInspection: "2027-08-20"
    },
    {
      id: "PV-008",
      sectionCode: "UR-305-L01-S02",
      routeName: "Urban Road 305",
      roadClass: "Urban Road",
      startChainage: "3+200",
      endChainage: "5+900",
      length: 2.7,
      surfaceType: "Asphalt Concrete",
      constructionYear: 2019,
      lastRehab: "2024-02-05",
      width: 9.0,
      lanes: 4,
      condition: 80,
      iri: 2.9,
      ruttingDepth: 5.5,
      cracking: 10,
      potholes: 1,
      distressLevel: "Good",
      aal: 3200,
      functionalClass: "Urban Arterial",
      district: "Greater Accra",
      municipality: "Tema Metropolitan",
      nextInspection: "2027-02-05"
    }
  ];

  // Surface type distribution
  const surfaceTypeData = [
    { name: "Asphalt Concrete", value: 19.0, count: 5 },
    { name: "Concrete Pavement", value: 3.7, count: 1 },
    { name: "Surface Dressing", value: 4.4, count: 1 },
    { name: "Double Surface Dressing", value: 6.5, count: 1 }
  ];

  // Condition distribution
  const conditionData = [
    { name: "Good (>80)", value: 5, color: "#10b981" },
    { name: "Fair (60-80)", value: 2, color: "#f59e0b" },
    { name: "Poor (40-60)", value: 1, color: "#ef4444" },
    { name: "Critical (<40)", value: 1, color: "#7f1d1d" }
  ];

  // Age distribution
  const ageDistributionData = [
    { ageGroup: "0-5 years", count: 3, totalKm: 9.6 },
    { ageGroup: "6-10 years", count: 3, totalKm: 14.2 },
    { ageGroup: "11-15 years", count: 2, totalKm: 10.2 }
  ];

  // IRI trend data
  const iriTrendData = [
    { year: "2020", avgIRI: 3.2 },
    { year: "2021", avgIRI: 3.5 },
    { year: "2022", avgIRI: 3.8 },
    { year: "2023", avgIRI: 3.6 },
    { year: "2024", avgIRI: 3.4 },
    { year: "2025", avgIRI: 3.7 }
  ];

  // Distress data for selected section
  const distressData: SurfaceDistressData[] = [
    {
      type: "Alligator Cracking",
      severity: "Medium",
      extent: 15,
      location: "Left Wheel Path",
      chainage: "1+200 to 1+450"
    },
    {
      type: "Rutting",
      severity: "Low",
      extent: 8,
      location: "Both Wheel Paths",
      chainage: "2+800 to 3+100"
    },
    {
      type: "Potholes",
      severity: "High",
      extent: 2,
      location: "Outer Lane",
      chainage: "3+850"
    },
    {
      type: "Edge Deterioration",
      severity: "Medium",
      extent: 12,
      location: "Right Edge",
      chainage: "0+500 to 1+700"
    }
  ];

  const totalLength = pavementSections.reduce((sum, section) => sum + section.length, 0);
  const avgCondition = (pavementSections.reduce((sum, section) => sum + section.condition, 0) / pavementSections.length).toFixed(1);
  const avgIRI = (pavementSections.reduce((sum, section) => sum + section.iri, 0) / pavementSections.length).toFixed(2);
  const criticalSections = pavementSections.filter(s => s.distressLevel === "Critical" || s.distressLevel === "Poor").length;

  const getConditionColor = (condition: number) => {
    if (condition >= 80) return "text-green-600";
    if (condition >= 60) return "text-yellow-600";
    if (condition >= 40) return "text-orange-600";
    return "text-red-600";
  };

  const getDistressBadgeColor = (level: string) => {
    switch (level) {
      case "Good": return "bg-green-100 text-green-800";
      case "Fair": return "bg-yellow-100 text-yellow-800";
      case "Poor": return "bg-orange-100 text-orange-800";
      case "Critical": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredSections = pavementSections.filter(section =>
    section.sectionCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.routeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.surfaceType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const COLORS = ["#10b981", "#f59e0b", "#ef4444", "#7f1d1d"];

  const handleAddSection = () => {
    toast.success("New section added successfully");
    setAddSectionOpen(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Pavement Inventory</h1>
          <p className="text-muted-foreground">
            Comprehensive pavement asset management and condition monitoring
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="size-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="size-4 mr-2" />
            Export
          </Button>
          <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700" onClick={() => setAddSectionOpen(true)}>
            <Plus className="size-4 mr-2" />
            Add Section
          </Button>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-4xl grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sections">Sections</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Network</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{totalLength.toFixed(1)} km</div>
                <p className="text-xs text-muted-foreground mt-1">{pavementSections.length} sections</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Condition</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-semibold ${getConditionColor(Number(avgCondition))}`}>
                  {avgCondition}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Overall network health</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg IRI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{avgIRI} m/km</div>
                <p className="text-xs text-muted-foreground mt-1">Roughness index</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Critical Sections</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-red-600">{criticalSections}</div>
                <p className="text-xs text-muted-foreground mt-1">Require immediate attention</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts and Overview Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Surface Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="size-5 text-green-600" />
                  Surface Type Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-[300px] min-h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={surfaceTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}: ${entry.value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {surfaceTypeData.map((entry) => (
                          <Cell key={`surface-${entry.name}`} fill={COLORS[surfaceTypeData.indexOf(entry) % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Condition Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="size-5 text-green-600" />
                  Condition Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={conditionData}>
                      <CartesianGrid key="grid-condition" strokeDasharray="3 3" />
                      <XAxis key="xaxis-condition" dataKey="name" />
                      <YAxis key="yaxis-condition" />
                      <Tooltip key="tooltip-condition" />
                      <Bar dataKey="value" fill="#10b981">
                        {conditionData.map((entry) => (
                          <Cell key={`condition-${entry.name}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Age Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="size-5 text-green-600" />
                  Pavement Age Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ageDistributionData}>
                      <CartesianGrid key="grid-age" strokeDasharray="3 3" />
                      <XAxis key="xaxis-age" dataKey="ageGroup" />
                      <YAxis key="yaxis-left" yAxisId="left" orientation="left" stroke="#10b981" />
                      <YAxis key="yaxis-right" yAxisId="right" orientation="right" stroke="#3b82f6" />
                      <Tooltip key="tooltip-age" />
                      <Legend key="legend-age" />
                      <Bar key="bar-count" yAxisId="left" dataKey="count" fill="#10b981" name="Sections" />
                      <Bar key="bar-totalKm" yAxisId="right" dataKey="totalKm" fill="#3b82f6" name="Total km" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* IRI Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="size-5 text-green-600" />
                  IRI Trend Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={iriTrendData}>
                      <CartesianGrid key="grid-iri" strokeDasharray="3 3" />
                      <XAxis key="xaxis-iri" dataKey="year" />
                      <YAxis key="yaxis-iri" />
                      <Tooltip key="tooltip-iri" />
                      <Legend key="legend-iri" />
                      <Line key="line-avgIRI" type="monotone" dataKey="avgIRI" stroke="#ef4444" strokeWidth={2} name="Avg IRI (m/km)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Sections Tab */}
        <TabsContent value="sections" className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by section code, route name, or surface type..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Sections Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b">
                    <tr>
                      <th className="text-left p-4 text-sm font-medium">Section Code</th>
                      <th className="text-left p-4 text-sm font-medium">Route Name</th>
                      <th className="text-left p-4 text-sm font-medium">Length (km)</th>
                      <th className="text-left p-4 text-sm font-medium">Surface Type</th>
                      <th className="text-left p-4 text-sm font-medium">Condition</th>
                      <th className="text-left p-4 text-sm font-medium">IRI</th>
                      <th className="text-left p-4 text-sm font-medium">Status</th>
                      <th className="text-left p-4 text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSections.map((section) => (
                      <tr 
                        key={section.id} 
                        className="border-b hover:bg-muted/30 cursor-pointer transition-colors"
                        onClick={() => setSelectedSection(section)}
                      >
                        <td className="p-4">
                          <div className="font-medium">{section.sectionCode}</div>
                          <div className="text-xs text-muted-foreground">{section.roadClass}</div>
                        </td>
                        <td className="p-4">
                          <div className="font-medium">{section.routeName}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="size-3" />
                            {section.municipality}
                          </div>
                        </td>
                        <td className="p-4">{section.length.toFixed(1)}</td>
                        <td className="p-4">
                          <div>{section.surfaceType}</div>
                          <div className="text-xs text-muted-foreground">{section.lanes} lanes</div>
                        </td>
                        <td className="p-4">
                          <div className={`font-semibold ${getConditionColor(section.condition)}`}>
                            {section.condition}
                          </div>
                        </td>
                        <td className="p-4">{section.iri.toFixed(1)}</td>
                        <td className="p-4">
                          <Badge className={getDistressBadgeColor(section.distressLevel)}>
                            {section.distressLevel}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={(e) => e.stopPropagation()}
                                className="h-8 w-8 p-0"
                              >
                                <MoreVertical className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDetailsSection(section);
                                  setViewDetailsOpen(true);
                                }}
                              >
                                <Eye className="size-4 mr-2" />
                                View
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDetailsSection(section);
                                  setViewDetailsOpen(true);
                                }}
                              >
                                <Pencil className="size-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Selected Section Details */}
          {selectedSection && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Section Details: {selectedSection.sectionCode}</span>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedSection(null)}>
                    Close
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">General Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Route:</span>
                        <span className="font-medium">{selectedSection.routeName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Chainage:</span>
                        <span className="font-medium">{selectedSection.startChainage} - {selectedSection.endChainage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Length:</span>
                        <span className="font-medium">{selectedSection.length} km</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Width:</span>
                        <span className="font-medium">{selectedSection.width} m</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Lanes:</span>
                        <span className="font-medium">{selectedSection.lanes}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Construction & Maintenance</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Surface Type:</span>
                        <span className="font-medium">{selectedSection.surfaceType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Construction Year:</span>
                        <span className="font-medium">{selectedSection.constructionYear}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Rehab:</span>
                        <span className="font-medium">{selectedSection.lastRehab}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Next Inspection:</span>
                        <span className="font-medium">{selectedSection.nextInspection}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">AAL:</span>
                        <span className="font-medium">{selectedSection.aal.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Condition Metrics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Overall Condition:</span>
                        <span className={`font-semibold ${getConditionColor(selectedSection.condition)}`}>
                          {selectedSection.condition}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">IRI:</span>
                        <span className="font-medium">{selectedSection.iri} m/km</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Rutting Depth:</span>
                        <span className="font-medium">{selectedSection.ruttingDepth} mm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Cracking:</span>
                        <span className="font-medium">{selectedSection.cracking}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Potholes:</span>
                        <span className="font-medium">{selectedSection.potholes}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance by Road Class */}
            <Card>
              <CardHeader>
                <CardTitle>Performance by Road Class</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["National Highway", "State Highway", "Regional Road", "Urban Road"].map((roadClass) => {
                    const sections = pavementSections.filter(s => s.roadClass === roadClass);
                    const avgCond = sections.length > 0 
                      ? (sections.reduce((sum, s) => sum + s.condition, 0) / sections.length).toFixed(0)
                      : 0;
                    const totalKm = sections.reduce((sum, s) => sum + s.length, 0).toFixed(1);
                    
                    return (
                      <div key={roadClass} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{roadClass}</span>
                          <span className="text-muted-foreground">{totalKm} km • Avg: {avgCond}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              Number(avgCond) >= 80 ? "bg-green-600" :
                              Number(avgCond) >= 60 ? "bg-yellow-600" :
                              Number(avgCond) >= 40 ? "bg-orange-600" : "bg-red-600"
                            }`}
                            style={{ width: `${avgCond}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Maintenance Priority */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="size-5 text-red-600" />
                  Maintenance Priority Sections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pavementSections
                    .filter(s => s.distressLevel === "Critical" || s.distressLevel === "Poor")
                    .sort((a, b) => a.condition - b.condition)
                    .map((section) => (
                      <div key={section.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{section.sectionCode}</div>
                          <div className="text-xs text-muted-foreground">{section.routeName}</div>
                        </div>
                        <div className="text-right">
                          <Badge className={getDistressBadgeColor(section.distressLevel)}>
                            {section.distressLevel}
                          </Badge>
                          <div className="text-xs text-muted-foreground mt-1">
                            Condition: {section.condition}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Maintenance Tab */}
        <TabsContent value="maintenance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Inspections */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="size-5 text-green-600" />
                  Upcoming Inspections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pavementSections
                    .sort((a, b) => new Date(a.nextInspection).getTime() - new Date(b.nextInspection).getTime())
                    .slice(0, 5)
                    .map((section) => (
                      <div key={section.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{section.sectionCode}</div>
                          <div className="text-xs text-muted-foreground">{section.routeName}</div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm">
                            <Calendar className="size-3" />
                            {section.nextInspection}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {Math.ceil((new Date(section.nextInspection).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Maintenance Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="size-5 text-green-600" />
                  Recent Maintenance Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pavementSections
                    .filter(s => s.lastRehab !== "N/A")
                    .sort((a, b) => new Date(b.lastRehab).getTime() - new Date(a.lastRehab).getTime())
                    .slice(0, 5)
                    .map((section) => (
                      <div key={section.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{section.sectionCode}</div>
                          <div className="text-xs text-muted-foreground">{section.routeName}</div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm text-green-600">
                            <CheckCircle2 className="size-3" />
                            Rehabilitated
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {section.lastRehab}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add Section Dialog */}
      <AddSection 
        open={addSectionOpen}
        onOpenChange={setAddSectionOpen}
      />

      {/* Section Details Dialog */}
      <SectionDetailsDialog 
        open={viewDetailsOpen}
        onOpenChange={setViewDetailsOpen}
        section={detailsSection}
        mode="view"
      />
    </div>
  );
}
