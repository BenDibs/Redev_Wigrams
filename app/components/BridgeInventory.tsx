import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Map,
  Download,
  Plus,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Ruler,
  Activity,
  MapPin,
  Eye,
  Layers,
  Wrench,
  Clock,
  MoreVertical,
  Pencil
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { BridgeDetailsDialog } from "./BridgeDetailsDialog";
import { toast } from "sonner";

interface Bridge {
  id: string;
  bridgeId: string;
  name: string;
  roadId: string;
  location: string;
  chainage: string;
  bridgeType: string;
  structureType: string;
  span: number;
  width: number;
  length: number;
  constructionYear: number;
  lastInspection: string;
  condition: string;
  bci: number;
  deckCondition: string;
  superstructureCondition: string;
  substructureCondition: string;
  clearance: number;
  trafficVolume: number;
  loadCapacity: number;
  maintenanceStatus: string;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export function BridgeInventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBridge, setSelectedBridge] = useState<Bridge | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filterCondition, setFilterCondition] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [activeTab, setActiveTab] = useState("overview");
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);

  const [bridges] = useState<Bridge[]>([
    {
      id: "1",
      bridgeId: "BR-001",
      name: "River Crossing Bridge",
      roadId: "NH-101",
      location: "East District - River Road",
      chainage: "KM 45+230",
      bridgeType: "Concrete Beam",
      structureType: "Multi-span",
      span: 45.5,
      width: 12.0,
      length: 120.0,
      constructionYear: 1998,
      lastInspection: "2025-11-15",
      condition: "Good",
      bci: 82,
      deckCondition: "Good",
      superstructureCondition: "Good",
      substructureCondition: "Fair",
      clearance: 8.5,
      trafficVolume: 15000,
      loadCapacity: 40,
      maintenanceStatus: "Routine"
    },
    {
      id: "2",
      bridgeId: "BR-002",
      name: "Valley Bridge",
      roadId: "AR-205",
      location: "North District - Valley Road",
      chainage: "KM 12+550",
      bridgeType: "Steel Truss",
      structureType: "Single-span",
      span: 68.0,
      width: 10.5,
      length: 68.0,
      constructionYear: 1985,
      lastInspection: "2025-09-22",
      condition: "Fair",
      bci: 68,
      deckCondition: "Fair",
      superstructureCondition: "Poor",
      substructureCondition: "Fair",
      clearance: 12.0,
      trafficVolume: 8500,
      loadCapacity: 32,
      maintenanceStatus: "Scheduled"
    },
    {
      id: "3",
      bridgeId: "BR-003",
      name: "Creek Crossing",
      roadId: "CL-310",
      location: "South District - Creek Lane",
      chainage: "KM 8+100",
      bridgeType: "Concrete Slab",
      structureType: "Single-span",
      span: 18.5,
      width: 8.0,
      length: 18.5,
      constructionYear: 2010,
      lastInspection: "2026-01-08",
      condition: "Excellent",
      bci: 95,
      deckCondition: "Excellent",
      superstructureCondition: "Excellent",
      substructureCondition: "Good",
      clearance: 5.5,
      trafficVolume: 4200,
      loadCapacity: 25,
      maintenanceStatus: "Routine"
    },
    {
      id: "4",
      bridgeId: "BR-004",
      name: "Highway Overpass",
      roadId: "NH-102",
      location: "Central District - Highway 102",
      chainage: "KM 67+800",
      bridgeType: "Prestressed Concrete",
      structureType: "Multi-span",
      span: 92.0,
      width: 14.0,
      length: 184.0,
      constructionYear: 2005,
      lastInspection: "2025-12-10",
      condition: "Good",
      bci: 85,
      deckCondition: "Good",
      superstructureCondition: "Good",
      substructureCondition: "Good",
      clearance: 6.2,
      trafficVolume: 22000,
      loadCapacity: 45,
      maintenanceStatus: "Routine"
    },
    {
      id: "5",
      bridgeId: "BR-005",
      name: "Old Stone Bridge",
      roadId: "LR-450",
      location: "West District - Old Road",
      chainage: "KM 22+400",
      bridgeType: "Masonry Arch",
      structureType: "Multi-arch",
      span: 15.0,
      width: 6.5,
      length: 45.0,
      constructionYear: 1952,
      lastInspection: "2025-10-05",
      condition: "Poor",
      bci: 45,
      deckCondition: "Poor",
      superstructureCondition: "Fair",
      substructureCondition: "Poor",
      clearance: 4.0,
      trafficVolume: 1500,
      loadCapacity: 15,
      maintenanceStatus: "Critical"
    },
    {
      id: "6",
      bridgeId: "BR-006",
      name: "Railway Overpass",
      roadId: "AR-210",
      location: "East District - Railway Crossing",
      chainage: "KM 34+670",
      bridgeType: "Steel Girder",
      structureType: "Single-span",
      span: 52.0,
      width: 11.0,
      length: 52.0,
      constructionYear: 1995,
      lastInspection: "2025-11-28",
      condition: "Fair",
      bci: 72,
      deckCondition: "Good",
      superstructureCondition: "Fair",
      substructureCondition: "Fair",
      clearance: 7.8,
      trafficVolume: 12000,
      loadCapacity: 38,
      maintenanceStatus: "Scheduled"
    },
    {
      id: "7",
      bridgeId: "BR-007",
      name: "Canal Bridge",
      roadId: "CL-315",
      location: "South District - Canal Road",
      chainage: "KM 15+300",
      bridgeType: "Concrete Box Girder",
      structureType: "Multi-span",
      span: 35.0,
      width: 9.5,
      length: 105.0,
      constructionYear: 2012,
      lastInspection: "2026-01-20",
      condition: "Excellent",
      bci: 92,
      deckCondition: "Excellent",
      superstructureCondition: "Excellent",
      substructureCondition: "Excellent",
      clearance: 6.0,
      trafficVolume: 6500,
      loadCapacity: 35,
      maintenanceStatus: "Routine"
    },
    {
      id: "8",
      bridgeId: "BR-008",
      name: "Mountain Pass Bridge",
      roadId: "NH-103",
      location: "North District - Mountain Pass",
      chainage: "KM 88+920",
      bridgeType: "Cable-stayed",
      structureType: "Single-span",
      span: 185.0,
      width: 15.0,
      length: 185.0,
      constructionYear: 2015,
      lastInspection: "2025-12-18",
      condition: "Excellent",
      bci: 96,
      deckCondition: "Excellent",
      superstructureCondition: "Excellent",
      substructureCondition: "Excellent",
      clearance: 45.0,
      trafficVolume: 18000,
      loadCapacity: 50,
      maintenanceStatus: "Routine"
    },
    {
      id: "9",
      bridgeId: "BR-009",
      name: "Flood Plain Bridge",
      roadId: "AR-220",
      location: "Central District - Flood Zone",
      chainage: "KM 28+150",
      bridgeType: "Concrete Beam",
      structureType: "Multi-span",
      span: 25.0,
      width: 10.0,
      length: 150.0,
      constructionYear: 2000,
      lastInspection: "2025-08-12",
      condition: "Fair",
      bci: 65,
      deckCondition: "Fair",
      superstructureCondition: "Fair",
      substructureCondition: "Poor",
      clearance: 6.5,
      trafficVolume: 9200,
      loadCapacity: 30,
      maintenanceStatus: "Scheduled"
    },
    {
      id: "10",
      bridgeId: "BR-010",
      name: "Pedestrian Overpass",
      roadId: "LR-455",
      location: "West District - School Area",
      chainage: "KM 5+800",
      bridgeType: "Steel Frame",
      structureType: "Single-span",
      span: 22.0,
      width: 3.0,
      length: 22.0,
      constructionYear: 2018,
      lastInspection: "2026-01-15",
      condition: "Excellent",
      bci: 98,
      deckCondition: "Excellent",
      superstructureCondition: "Excellent",
      substructureCondition: "Excellent",
      clearance: 5.5,
      trafficVolume: 0,
      loadCapacity: 5,
      maintenanceStatus: "Routine"
    }
  ]);

  const filteredBridges = bridges.filter(bridge => {
    const matchesSearch = 
      bridge.bridgeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bridge.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bridge.roadId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bridge.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCondition = filterCondition === "all" || bridge.condition === filterCondition;
    const matchesType = filterType === "all" || bridge.bridgeType === filterType;

    return matchesSearch && matchesCondition && matchesType;
  });

  // Analytics calculations
  const totalBridges = bridges.length;
  const totalLength = bridges.reduce((sum, b) => sum + b.length, 0) / 1000; // Convert to km
  const avgBCI = Math.round(bridges.reduce((sum, b) => sum + b.bci, 0) / bridges.length);
  const criticalBridges = bridges.filter(b => b.condition === "Poor").length;

  const conditionCounts = {
    excellent: bridges.filter(b => b.condition === "Excellent").length,
    good: bridges.filter(b => b.condition === "Good").length,
    fair: bridges.filter(b => b.condition === "Fair").length,
    poor: bridges.filter(b => b.condition === "Poor").length
  };

  const conditionData = [
    { name: "Excellent", value: conditionCounts.excellent, color: "#10b981" },
    { name: "Good", value: conditionCounts.good, color: "#3b82f6" },
    { name: "Fair", value: conditionCounts.fair, color: "#f59e0b" },
    { name: "Poor", value: conditionCounts.poor, color: "#ef4444" }
  ];

  const bridgeTypeData = [
    { name: "Concrete Beam", value: bridges.filter(b => b.bridgeType === "Concrete Beam").length },
    { name: "Steel Truss", value: bridges.filter(b => b.bridgeType === "Steel Truss").length },
    { name: "Prestressed Concrete", value: bridges.filter(b => b.bridgeType === "Prestressed Concrete").length },
    { name: "Concrete Slab", value: bridges.filter(b => b.bridgeType === "Concrete Slab").length },
    { name: "Steel Girder", value: bridges.filter(b => b.bridgeType === "Steel Girder").length },
    { name: "Other", value: bridges.filter(b => !["Concrete Beam", "Steel Truss", "Prestressed Concrete", "Concrete Slab", "Steel Girder"].includes(b.bridgeType)).length }
  ].filter(d => d.value > 0);

  const ageDistributionData = [
    { ageGroup: "0-10 years", count: bridges.filter(b => new Date().getFullYear() - b.constructionYear <= 10).length },
    { ageGroup: "11-20 years", count: bridges.filter(b => new Date().getFullYear() - b.constructionYear > 10 && new Date().getFullYear() - b.constructionYear <= 20).length },
    { ageGroup: "21-30 years", count: bridges.filter(b => new Date().getFullYear() - b.constructionYear > 20 && new Date().getFullYear() - b.constructionYear <= 30).length },
    { ageGroup: "31-40 years", count: bridges.filter(b => new Date().getFullYear() - b.constructionYear > 30 && new Date().getFullYear() - b.constructionYear <= 40).length },
    { ageGroup: "40+ years", count: bridges.filter(b => new Date().getFullYear() - b.constructionYear > 40).length }
  ];

  const bciTrendData = [
    { year: "2021", avgBCI: 76 },
    { year: "2022", avgBCI: 78 },
    { year: "2023", avgBCI: 79 },
    { year: "2024", avgBCI: 81 },
    { year: "2025", avgBCI: 82 },
    { year: "2026", avgBCI: 82 }
  ];

  const maintenanceScheduleData = [
    { month: "Jan", routine: 2, scheduled: 1, critical: 0 },
    { month: "Feb", routine: 2, scheduled: 1, critical: 1 },
    { month: "Mar", routine: 3, scheduled: 2, critical: 0 },
    { month: "Apr", routine: 2, scheduled: 1, critical: 0 },
    { month: "May", routine: 3, scheduled: 2, critical: 1 },
    { month: "Jun", routine: 2, scheduled: 1, critical: 0 }
  ];

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "Excellent": return "text-green-700 bg-green-100 border-green-200";
      case "Good": return "text-blue-700 bg-blue-100 border-blue-200";
      case "Fair": return "text-yellow-700 bg-yellow-100 border-yellow-200";
      case "Poor": return "text-red-700 bg-red-100 border-red-200";
      default: return "text-gray-700 bg-gray-100 border-gray-200";
    }
  };

  const getBCIColor = (bci: number) => {
    if (bci >= 85) return "text-green-700";
    if (bci >= 70) return "text-blue-700";
    if (bci >= 55) return "text-yellow-700";
    return "text-red-700";
  };

  const handleViewDetails = (bridge: Bridge) => {
    setSelectedBridge(bridge);
    setIsDialogOpen(true);
  };

  const handleExport = () => {
    toast.success("Bridge inventory exported to Excel");
  };

  const handleAddBridge = () => {
    toast.success("Add new bridge dialog would open here");
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
              <Map className="size-8 text-white" />
            </div>
            <div>
              <div className="text-green-700">Bridge Inventory</div>
              <p className="text-sm text-muted-foreground mt-1">
                Comprehensive bridge asset management and analytics
              </p>
            </div>
          </h1>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Filter className="size-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="size-4 mr-2" />
            Export
          </Button>
          <Button
            size="sm"
            onClick={handleAddBridge}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            <Plus className="size-4 mr-2" />
            Add Bridge
          </Button>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-4xl grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="bridges">Bridge List</TabsTrigger>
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
                <p className="text-xs text-muted-foreground mt-1">{totalBridges} bridges</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg BCI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-semibold ${getBCIColor(avgBCI)}`}>
                  {avgBCI}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Overall bridge health</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Age</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">
                  {Math.round(bridges.reduce((sum, b) => sum + (new Date().getFullYear() - b.constructionYear), 0) / bridges.length)} years
                </div>
                <p className="text-xs text-muted-foreground mt-1">Mean structure age</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Critical Bridges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-red-600">{criticalBridges}</div>
                <p className="text-xs text-muted-foreground mt-1">Require immediate attention</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bridge Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="size-5 text-green-600" />
                  Bridge Type Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={bridgeTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {bridgeTypeData.map((entry) => (
                        <Cell key={`bridge-type-${entry.name}`} fill={COLORS[bridgeTypeData.indexOf(entry) % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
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
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={conditionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#10b981">
                      {conditionData.map((entry) => (
                        <Cell key={`condition-${entry.name}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Age Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="size-5 text-green-600" />
                  Bridge Age Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ageDistributionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="ageGroup" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#8b5cf6" name="Number of Bridges" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* BCI Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="size-5 text-green-600" />
                  BCI Trend Over Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={bciTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="avgBCI" 
                      stroke="#10b981" 
                      strokeWidth={3} 
                      name="Average BCI" 
                      dot={{ fill: '#10b981', r: 5 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Bridge List Tab */}
        <TabsContent value="bridges" className="space-y-6">
          {/* Search and Filters */}
          <Card className="border-green-200 rounded-3xl">
            <CardContent className="pt-6">
              <div className="flex gap-3">
                {/* Search Bar */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    placeholder="Search bridges by ID, name, road, location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Filter Toggle Button */}
                <Button
                  variant="outline"
                  onClick={() => setIsFilterExpanded(!isFilterExpanded)}
                  className="border-green-200"
                >
                  <Filter className="size-4 mr-2" />
                  Filters
                  {isFilterExpanded ? <ChevronUp className="size-4 ml-2" /> : <ChevronDown className="size-4 ml-2" />}
                </Button>
              </div>

              {/* Collapsible Filter Section */}
              {isFilterExpanded && (
                <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs mb-1.5 block">Condition</Label>
                    <Select value={filterCondition} onValueChange={setFilterCondition}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Conditions</SelectItem>
                        <SelectItem value="Excellent">Excellent</SelectItem>
                        <SelectItem value="Good">Good</SelectItem>
                        <SelectItem value="Fair">Fair</SelectItem>
                        <SelectItem value="Poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-xs mb-1.5 block">Bridge Type</Label>
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="Concrete Beam">Concrete Beam</SelectItem>
                        <SelectItem value="Steel Truss">Steel Truss</SelectItem>
                        <SelectItem value="Prestressed Concrete">Prestressed Concrete</SelectItem>
                        <SelectItem value="Concrete Slab">Concrete Slab</SelectItem>
                        <SelectItem value="Steel Girder">Steel Girder</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-2 flex justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setFilterCondition("all");
                        setFilterType("all");
                        setSearchTerm("");
                      }}
                      className="border-green-200"
                    >
                      Clear All Filters
                    </Button>
                  </div>
                </div>
              )}

              {/* Results Count & Active Filters */}
              <div className="mt-4 flex items-center justify-between">
                {(filterCondition !== "all" || filterType !== "all") && (
                  <div className="flex gap-2 items-center">
                    <span className="text-xs text-muted-foreground">Active:</span>
                    {filterCondition !== "all" && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                        {filterCondition}
                      </span>
                    )}
                    {filterType !== "all" && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                        {filterType}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Bridge List Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Map className="size-5 text-green-600" />
                  Bridge List ({filteredBridges.length})
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                        Bridge ID
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                        Name
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                        Road ID
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                        Location
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                        Bridge Type
                      </th>
                      <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                        Span (m)
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                        BCI
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                        Condition
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                        Last Inspection
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBridges.map((bridge) => (
                      <tr key={bridge.id} className="border-b hover:bg-green-50/50 transition-colors">
                        <td className="py-4 px-4 font-medium">{bridge.bridgeId}</td>
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium">{bridge.name}</p>
                            <p className="text-xs text-muted-foreground">{bridge.chainage}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">{bridge.roadId}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="size-3 text-muted-foreground" />
                            <span className="text-sm">{bridge.location}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">{bridge.bridgeType}</td>
                        <td className="py-4 px-4 text-right">{bridge.span.toFixed(1)}</td>
                        <td className="py-4 px-4 text-center">
                          <span className={`font-bold text-lg ${getBCIColor(bridge.bci)}`}>
                            {bridge.bci}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getConditionColor(bridge.condition)}`}>
                            {bridge.condition}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-sm">{bridge.lastInspection}</td>
                        <td className="py-4 px-4 text-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0"
                              >
                                <MoreVertical className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => handleViewDetails(bridge)}
                              >
                                <Eye className="size-4 mr-2" />
                                View
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleViewDetails(bridge)}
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
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Component Condition Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="size-5 text-green-600" />
                  Component Condition Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Deck Condition</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(bridges.filter(b => b.deckCondition === "Excellent" || b.deckCondition === "Good").length / bridges.length * 100)}% Good+
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500" 
                        style={{ width: `${bridges.filter(b => b.deckCondition === "Excellent" || b.deckCondition === "Good").length / bridges.length * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Superstructure Condition</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(bridges.filter(b => b.superstructureCondition === "Excellent" || b.superstructureCondition === "Good").length / bridges.length * 100)}% Good+
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500" 
                        style={{ width: `${bridges.filter(b => b.superstructureCondition === "Excellent" || b.superstructureCondition === "Good").length / bridges.length * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Substructure Condition</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(bridges.filter(b => b.substructureCondition === "Excellent" || b.substructureCondition === "Good").length / bridges.length * 100)}% Good+
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-purple-500" 
                        style={{ width: `${bridges.filter(b => b.substructureCondition === "Excellent" || b.substructureCondition === "Good").length / bridges.length * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Traffic Volume Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="size-5 text-green-600" />
                  Traffic Volume by Bridge Type
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart 
                    data={[
                      { type: "Concrete Beam", avgTraffic: Math.round(bridges.filter(b => b.bridgeType === "Concrete Beam").reduce((sum, b) => sum + b.trafficVolume, 0) / bridges.filter(b => b.bridgeType === "Concrete Beam").length) },
                      { type: "Steel Truss", avgTraffic: Math.round(bridges.filter(b => b.bridgeType === "Steel Truss").reduce((sum, b) => sum + b.trafficVolume, 0) / bridges.filter(b => b.bridgeType === "Steel Truss").length) },
                      { type: "Prestressed", avgTraffic: Math.round(bridges.filter(b => b.bridgeType === "Prestressed Concrete").reduce((sum, b) => sum + b.trafficVolume, 0) / bridges.filter(b => b.bridgeType === "Prestressed Concrete").length) },
                      { type: "Other", avgTraffic: Math.round(bridges.filter(b => !["Concrete Beam", "Steel Truss", "Prestressed Concrete"].includes(b.bridgeType)).reduce((sum, b) => sum + b.trafficVolume, 0) / bridges.filter(b => !["Concrete Beam", "Steel Truss", "Prestressed Concrete"].includes(b.bridgeType)).length) }
                    ].filter(d => !isNaN(d.avgTraffic))}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="type" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="avgTraffic" fill="#3b82f6" name="Avg Daily Traffic" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Critical Bridges List */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="size-5 text-red-600" />
                  Critical Bridges Requiring Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {bridges.filter(b => b.condition === "Poor" || b.bci < 60).map((bridge) => (
                    <div key={bridge.id} className="p-4 border border-red-200 bg-red-50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <p className="font-medium">{bridge.name}</p>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getConditionColor(bridge.condition)}`}>
                              {bridge.condition}
                            </span>
                            <span className={`font-bold ${getBCIColor(bridge.bci)}`}>
                              BCI: {bridge.bci}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{bridge.roadId} • {bridge.chainage}</p>
                          <p className="text-sm text-red-700 mt-1">Status: {bridge.maintenanceStatus}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewDetails(bridge)}
                          className="border-red-300 hover:bg-red-100"
                        >
                          View Details
                        </Button>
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
            {/* Maintenance Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="size-5 text-green-600" />
                  Maintenance Schedule (Next 6 Months)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={maintenanceScheduleData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="routine" fill="#10b981" name="Routine" stackId="a" />
                    <Bar dataKey="scheduled" fill="#f59e0b" name="Scheduled" stackId="a" />
                    <Bar dataKey="critical" fill="#ef4444" name="Critical" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Maintenance Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="size-5 text-green-600" />
                  Maintenance Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="size-8 text-green-600" />
                      <div>
                        <p className="font-medium">Routine Maintenance</p>
                        <p className="text-sm text-muted-foreground">On schedule</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-700">
                      {bridges.filter(b => b.maintenanceStatus === "Routine").length}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Clock className="size-8 text-yellow-600" />
                      <div>
                        <p className="font-medium">Scheduled Work</p>
                        <p className="text-sm text-muted-foreground">Upcoming maintenance</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-yellow-700">
                      {bridges.filter(b => b.maintenanceStatus === "Scheduled").length}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="size-8 text-red-600" />
                      <div>
                        <p className="font-medium">Critical Maintenance</p>
                        <p className="text-sm text-muted-foreground">Urgent attention required</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-red-700">
                      {bridges.filter(b => b.maintenanceStatus === "Critical").length}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Maintenance Activities */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="size-5 text-green-600" />
                  Upcoming Maintenance Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {bridges.filter(b => b.maintenanceStatus === "Scheduled" || b.maintenanceStatus === "Critical").map((bridge) => (
                    <div key={bridge.id} className="p-4 border rounded-lg hover:bg-green-50/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${bridge.maintenanceStatus === "Critical" ? "bg-red-100" : "bg-yellow-100"}`}>
                            <Wrench className={`size-5 ${bridge.maintenanceStatus === "Critical" ? "text-red-600" : "text-yellow-600"}`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <p className="font-medium">{bridge.name}</p>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${bridge.maintenanceStatus === "Critical" ? "bg-red-100 text-red-700 border border-red-200" : "bg-yellow-100 text-yellow-700 border border-yellow-200"}`}>
                                {bridge.maintenanceStatus}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{bridge.roadId} • {bridge.chainage}</p>
                            <p className="text-sm mt-1">
                              {bridge.maintenanceStatus === "Critical" 
                                ? "Critical repairs needed - structural integrity concerns" 
                                : "Scheduled inspection and routine maintenance"}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">BCI</p>
                          <p className={`text-lg font-bold ${getBCIColor(bridge.bci)}`}>{bridge.bci}</p>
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

      {/* Bridge Details Dialog */}
      {selectedBridge && (
        <BridgeDetailsDialog
          bridge={selectedBridge}
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        />
      )}
    </div>
  );
}
