import { useState, useEffect } from "react";
import { DrainDetailsDialog } from "./DrainDetailsDialog";
import { AddCulvertDialog } from "./AddCulvertDialog";
import { AddSideDrainDialog } from "./AddSideDrainDialog";
import { AddBridgeDialog } from "./AddBridgeDialog";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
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
  Droplet,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Calendar,
  MoreVertical,
  Eye,
  Pencil
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

interface DrainData {
  id: string;
  drainId: string;
  drainCode: string;
  road: string;
  link: string;
  section: string;
  drainType: string;
  drainShape: string;
  drainSide: string;
  material: string;
  length: number;
  condition: string;
  waterFlow: string;
  lastInspectionYear: number;
  gpsLocation: string;
  startChainage: number;
  endChainage: number;
  constructionYear: number;
}

interface DrainageInventoryProps {
  activeTab?: string;
}

export function DrainageInventory({ activeTab: initialTab = "overview" }: DrainageInventoryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState(initialTab);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [detailsDrain, setDetailsDrain] = useState<DrainData | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [addDrainOpen, setAddDrainOpen] = useState(false);
  const [addSideDrainOpen, setAddSideDrainOpen] = useState(false);
  const [addBridgeOpen, setAddBridgeOpen] = useState(false);

  // Update activeTab when initialTab prop changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Mock drainage data
  const drains: DrainData[] = [
    {
      id: "1",
      drainId: "DRN-001",
      drainCode: "N1-L1-S1-SD-001",
      road: "N1 - Accra-Kumasi Highway",
      link: "L1 - Accra Junction to Nsawam",
      section: "S1 - Achimota to Pokuase",
      drainType: "Side Drain",
      drainShape: "Trapezoidal",
      drainSide: "Both",
      material: "Concrete",
      length: 850,
      condition: "Good",
      waterFlow: "Free Flow",
      lastInspectionYear: 2024,
      gpsLocation: "5.6037, -0.1870",
      startChainage: 0,
      endChainage: 850,
      constructionYear: 2018
    },
    {
      id: "2",
      drainId: "DRN-002",
      drainCode: "N1-L1-S1-CUL-001",
      road: "N1 - Accra-Kumasi Highway",
      link: "L1 - Accra Junction to Nsawam",
      section: "S1 - Achimota to Pokuase",
      drainType: "Culvert",
      drainShape: "Box",
      drainSide: "Both",
      material: "Concrete",
      length: 12,
      condition: "Fair",
      waterFlow: "Slow Flow",
      lastInspectionYear: 2024,
      gpsLocation: "5.6100, -0.1850",
      startChainage: 450,
      endChainage: 450,
      constructionYear: 2018
    },
    {
      id: "3",
      drainId: "DRN-003",
      drainCode: "N1-L1-S2-SD-001",
      road: "N1 - Accra-Kumasi Highway",
      link: "L1 - Accra Junction to Nsawam",
      section: "S2 - Pokuase to Amasaman",
      drainType: "Side Drain",
      drainShape: "U-Drain",
      drainSide: "Left",
      material: "Stone Pitched",
      length: 1200,
      condition: "Poor",
      waterFlow: "Ponding",
      lastInspectionYear: 2023,
      gpsLocation: "5.6200, -0.1820",
      startChainage: 0,
      endChainage: 1200,
      constructionYear: 2015
    },
    {
      id: "4",
      drainId: "DRN-004",
      drainCode: "N1-L2-S3-CUL-002",
      road: "N1 - Accra-Kumasi Highway",
      link: "L2 - Nsawam to Apedwa",
      section: "S3 - Nsawam Town",
      drainType: "Culvert",
      drainShape: "Pipe",
      drainSide: "Both",
      material: "Corrugated steel",
      length: 8,
      condition: "Good",
      waterFlow: "Free Flow",
      lastInspectionYear: 2024,
      gpsLocation: "5.8000, -0.3500",
      startChainage: 320,
      endChainage: 320,
      constructionYear: 2020
    },
    {
      id: "5",
      drainId: "DRN-005",
      drainCode: "N6-L1-S1-SD-002",
      road: "N6 - Tema Motorway",
      link: "L1 - Tetteh Quarshie to Tema",
      section: "S1 - Airport Intersection",
      drainType: "Side Drain",
      drainShape: "V-Drain",
      drainSide: "Both",
      material: "Concrete",
      length: 650,
      condition: "Fair",
      waterFlow: "Free Flow",
      lastInspectionYear: 2024,
      gpsLocation: "5.6500, -0.1500",
      startChainage: 0,
      endChainage: 650,
      constructionYear: 2017
    },
    {
      id: "6",
      drainId: "DRN-006",
      drainCode: "N6-L1-S1-CUL-003",
      road: "N6 - Tema Motorway",
      link: "L1 - Tetteh Quarshie to Tema",
      section: "S1 - Airport Intersection",
      drainType: "Cross Drain",
      drainShape: "Box",
      drainSide: "Both",
      material: "Concrete",
      length: 15,
      condition: "Good",
      waterFlow: "Free Flow",
      lastInspectionYear: 2024,
      gpsLocation: "5.6520, -0.1480",
      startChainage: 580,
      endChainage: 580,
      constructionYear: 2017
    }
  ];

  const toggleRowExpansion = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  // Analytics data
  const conditionData = [
    { name: "Good", value: drains.filter(d => d.condition === "Good").length, color: "#22c55e" },
    { name: "Fair", value: drains.filter(d => d.condition === "Fair").length, color: "#eab308" },
    { name: "Poor", value: drains.filter(d => d.condition === "Poor").length, color: "#ef4444" },
    { name: "Failed", value: drains.filter(d => d.condition === "Failed").length, color: "#991b1b" }
  ];

  const drainTypeData = [
    { name: "Side Drain", count: drains.filter(d => d.drainType === "Side Drain").length },
    { name: "Culvert", count: drains.filter(d => d.drainType === "Culvert").length },
    { name: "Bridges", count: drains.filter(d => d.drainType === "Cross Drain").length }
  ];

  const materialData = [
    { name: "Concrete", value: drains.filter(d => d.material === "Concrete").length, color: "#6b7280" },
    { name: "Stone Pitched", value: drains.filter(d => d.material === "Stone Pitched").length, color: "#8b5cf6" },
    { name: "Corrugated steel", value: drains.filter(d => d.material === "Corrugated steel").length, color: "#3b82f6" },
    { name: "Earth", value: drains.filter(d => d.material === "Earth").length, color: "#84cc16" }
  ];

  const waterFlowData = [
    { name: "Free Flow", value: drains.filter(d => d.waterFlow === "Free Flow").length, color: "#22c55e" },
    { name: "Slow Flow", value: drains.filter(d => d.waterFlow === "Slow Flow").length, color: "#eab308" },
    { name: "Ponding", value: drains.filter(d => d.waterFlow === "Ponding").length, color: "#ef4444" }
  ];

  const totalLength = drains.reduce((sum, d) => sum + d.length, 0);
  const avgCondition = drains.filter(d => d.condition === "Good" || d.condition === "Fair").length / drains.length * 100;

  const filteredDrains = drains.filter(drain =>
    drain.drainCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drain.road.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drain.section.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Drainages Inventory
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage roadside drainage structures including culverts and side drains
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="size-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="culverts">Culvert List</TabsTrigger>
          <TabsTrigger value="sidedrains">Side Drain List</TabsTrigger>
          <TabsTrigger value="bridges">Bridge List</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-5 gap-4">
            <Card className="border-green-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Droplet className="size-4" />
                  Total Assets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-700">{drains.length}</div>
                <p className="text-xs text-muted-foreground mt-1">All drainage assets</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Droplet className="size-4" />
                  Culverts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-700">
                  {drains.filter(d => d.drainType === "Culvert").length}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Culvert structures</p>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="size-4" />
                  Side Drains
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-700">
                  {drains.filter(d => d.drainType === "Side Drain").length}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Side drain sections</p>
              </CardContent>
            </Card>

            <Card className="border-purple-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <CheckCircle className="size-4" />
                  Bridges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-700">
                  {drains.filter(d => d.drainType === "Cross Drain").length}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Bridge structures</p>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <AlertTriangle className="size-4" />
                  Needs Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-700">
                  {drains.filter(d => d.condition === "Poor" || d.condition === "Failed").length}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Poor or Failed assets</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-base">Condition Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={conditionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {conditionData.map((entry) => (
                        <Cell key={`cell-${entry.name}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-base">Drains by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={drainTypeData}>
                    <CartesianGrid key="grid-draintype" strokeDasharray="3 3" />
                    <XAxis key="xaxis-draintype" dataKey="name" />
                    <YAxis key="yaxis-draintype" />
                    <Tooltip key="tooltip-draintype" />
                    <Bar key="bar-drain-count" dataKey="count" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-base">Material Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={materialData.filter(m => m.value > 0)}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {materialData.filter(m => m.value > 0).map((entry) => (
                        <Cell key={`cell-${entry.name}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-base">Water Flow Condition</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={waterFlowData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {waterFlowData.map((entry) => (
                        <Cell key={`cell-${entry.name}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Culvert List Tab */}
        <TabsContent value="culverts" className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search culverts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="size-4 mr-2" />
              Filter
            </Button>
            <Button 
              onClick={() => setAddDrainOpen(true)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <Plus className="size-4 mr-2" />
              Add Culvert
            </Button>
          </div>

          <Card className="border-green-200">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-green-50 border-b">
                    <tr>
                      <th className="text-left p-3 text-xs font-semibold">Culvert Code</th>
                      <th className="text-left p-3 text-xs font-semibold">Location</th>
                      <th className="text-left p-3 text-xs font-semibold">Road</th>
                      <th className="text-left p-3 text-xs font-semibold">Section</th>
                      <th className="text-left p-3 text-xs font-semibold">Shape</th>
                      <th className="text-left p-3 text-xs font-semibold">Material</th>
                      <th className="text-left p-3 text-xs font-semibold">Length (m)</th>
                      <th className="text-left p-3 text-xs font-semibold">Condition</th>
                      <th className="text-left p-3 text-xs font-semibold">Water Flow</th>
                      <th className="text-left p-3 text-xs font-semibold">Last Inspection</th>
                      <th className="text-left p-3 text-xs font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDrains.filter(d => d.drainType === "Culvert").map((drain) => (
                      <tr key={drain.id} className="border-b hover:bg-green-50/50">
                        <td className="p-3 text-sm font-medium">{drain.drainCode}</td>
                        <td className="p-3 text-sm text-muted-foreground">{drain.startChainage}m</td>
                        <td className="p-3 text-sm text-muted-foreground">{drain.road}</td>
                        <td className="p-3 text-sm text-muted-foreground">{drain.section}</td>
                        <td className="p-3 text-sm">{drain.drainShape}</td>
                        <td className="p-3 text-sm">{drain.material}</td>
                        <td className="p-3 text-sm">{drain.length}m</td>
                        <td className="p-3">
                          <Badge
                            className={
                              drain.condition === "Good"
                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                : drain.condition === "Fair"
                                ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                                : "bg-red-100 text-red-700 hover:bg-red-200"
                            }
                          >
                            {drain.condition}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Badge
                            variant="outline"
                            className={
                              drain.waterFlow === "Free Flow"
                                ? "border-green-300 text-green-700"
                                : drain.waterFlow === "Slow Flow"
                                ? "border-yellow-300 text-yellow-700"
                                : "border-red-300 text-red-700"
                            }
                          >
                            {drain.waterFlow}
                          </Badge>
                        </td>
                        <td className="p-3 text-sm">{drain.lastInspectionYear}</td>
                        <td className="p-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreVertical className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => { setDetailsDrain(drain); setViewDetailsOpen(true); }}>
                                <Eye className="size-4 mr-2" />
                                View
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => { setDetailsDrain(drain); setViewDetailsOpen(true); }}>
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

        {/* Side Drain List Tab */}
        <TabsContent value="sidedrains" className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search side drains..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="size-4 mr-2" />
              Filter
            </Button>
            <Button 
              onClick={() => setAddSideDrainOpen(true)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <Plus className="size-4 mr-2" />
              Add Side Drain
            </Button>
          </div>

          <Card className="border-green-200">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-green-50 border-b">
                    <tr>
                      <th className="text-left p-3 text-xs font-semibold">Drain Code</th>
                      <th className="text-left p-3 text-xs font-semibold">Chainage</th>
                      <th className="text-left p-3 text-xs font-semibold">Road</th>
                      <th className="text-left p-3 text-xs font-semibold">Section</th>
                      <th className="text-left p-3 text-xs font-semibold">Shape</th>
                      <th className="text-left p-3 text-xs font-semibold">Side</th>
                      <th className="text-left p-3 text-xs font-semibold">Material</th>
                      <th className="text-left p-3 text-xs font-semibold">Length (m)</th>
                      <th className="text-left p-3 text-xs font-semibold">Condition</th>
                      <th className="text-left p-3 text-xs font-semibold">Water Flow</th>
                      <th className="text-left p-3 text-xs font-semibold">Last Inspection</th>
                      <th className="text-left p-3 text-xs font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDrains.filter(d => d.drainType === "Side Drain").map((drain) => (
                      <tr key={drain.id} className="border-b hover:bg-green-50/50">
                        <td className="p-3 text-sm font-medium">{drain.drainCode}</td>
                        <td className="p-3 text-sm text-muted-foreground">{`${drain.startChainage}m - ${drain.endChainage}m`}</td>
                        <td className="p-3 text-sm text-muted-foreground">{drain.road}</td>
                        <td className="p-3 text-sm text-muted-foreground">{drain.section}</td>
                        <td className="p-3 text-sm">{drain.drainShape}</td>
                        <td className="p-3 text-sm">{drain.drainSide}</td>
                        <td className="p-3 text-sm">{drain.material}</td>
                        <td className="p-3 text-sm">{drain.length}m</td>
                        <td className="p-3">
                          <Badge
                            className={
                              drain.condition === "Good"
                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                : drain.condition === "Fair"
                                ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                                : "bg-red-100 text-red-700 hover:bg-red-200"
                            }
                          >
                            {drain.condition}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Badge
                            variant="outline"
                            className={
                              drain.waterFlow === "Free Flow"
                                ? "border-green-300 text-green-700"
                                : drain.waterFlow === "Slow Flow"
                                ? "border-yellow-300 text-yellow-700"
                                : "border-red-300 text-red-700"
                            }
                          >
                            {drain.waterFlow}
                          </Badge>
                        </td>
                        <td className="p-3 text-sm">{drain.lastInspectionYear}</td>
                        <td className="p-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreVertical className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => { setDetailsDrain(drain); setViewDetailsOpen(true); }}>
                                <Eye className="size-4 mr-2" />
                                View
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => { setDetailsDrain(drain); setViewDetailsOpen(true); }}>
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

        {/* Bridge List Tab */}
        <TabsContent value="bridges" className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search bridges..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="size-4 mr-2" />
              Filter
            </Button>
            <Button 
              onClick={() => setAddBridgeOpen(true)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <Plus className="size-4 mr-2" />
              Add Bridge
            </Button>
          </div>

          <Card className="border-green-200">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-green-50 border-b">
                    <tr>
                      <th className="text-left p-3 text-xs font-semibold">Bridge Code</th>
                      <th className="text-left p-3 text-xs font-semibold">Location</th>
                      <th className="text-left p-3 text-xs font-semibold">Road</th>
                      <th className="text-left p-3 text-xs font-semibold">Section</th>
                      <th className="text-left p-3 text-xs font-semibold">Type</th>
                      <th className="text-left p-3 text-xs font-semibold">Material</th>
                      <th className="text-left p-3 text-xs font-semibold">Length (m)</th>
                      <th className="text-left p-3 text-xs font-semibold">Condition</th>
                      <th className="text-left p-3 text-xs font-semibold">Last Inspection</th>
                      <th className="text-left p-3 text-xs font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDrains.filter(d => d.drainType === "Cross Drain").map((drain) => (
                      <tr key={drain.id} className="border-b hover:bg-green-50/50">
                        <td className="p-3 text-sm font-medium">{drain.drainCode}</td>
                        <td className="p-3 text-sm text-muted-foreground">{drain.startChainage}m</td>
                        <td className="p-3 text-sm text-muted-foreground">{drain.road}</td>
                        <td className="p-3 text-sm text-muted-foreground">{drain.section}</td>
                        <td className="p-3 text-sm">{drain.drainShape}</td>
                        <td className="p-3 text-sm">{drain.material}</td>
                        <td className="p-3 text-sm">{drain.length}m</td>
                        <td className="p-3">
                          <Badge
                            className={
                              drain.condition === "Good"
                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                : drain.condition === "Fair"
                                ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                                : "bg-red-100 text-red-700 hover:bg-red-200"
                            }
                          >
                            {drain.condition}
                          </Badge>
                        </td>
                        <td className="p-3 text-sm">{drain.lastInspectionYear}</td>
                        <td className="p-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreVertical className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => { setDetailsDrain(drain); setViewDetailsOpen(true); }}>
                                <Eye className="size-4 mr-2" />
                                View
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => { setDetailsDrain(drain); setViewDetailsOpen(true); }}>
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
          <div className="grid grid-cols-2 gap-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-base">Condition by Drain Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Side Drain", "Culvert", "Cross Drain"].map((type) => {
                    const typeData = drains.filter(d => d.drainType === type);
                    const good = typeData.filter(d => d.condition === "Good").length;
                    const fair = typeData.filter(d => d.condition === "Fair").length;
                    const poor = typeData.filter(d => d.condition === "Poor").length;
                    const total = typeData.length;
                    
                    return (
                      <div key={type}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-medium">{type}</span>
                          <span className="text-muted-foreground">{total} drains</span>
                        </div>
                        <div className="flex h-6 rounded-full overflow-hidden">
                          <div
                            className="bg-green-500"
                            style={{ width: `${(good / total) * 100}%` }}
                            title={`Good: ${good}`}
                          />
                          <div
                            className="bg-yellow-500"
                            style={{ width: `${(fair / total) * 100}%` }}
                            title={`Fair: ${fair}`}
                          />
                          <div
                            className="bg-red-500"
                            style={{ width: `${(poor / total) * 100}%` }}
                            title={`Poor: ${poor}`}
                          />
                        </div>
                        <div className="flex justify-between text-xs mt-1 text-muted-foreground">
                          <span>Good: {good}</span>
                          <span>Fair: {fair}</span>
                          <span>Poor: {poor}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-base">Maintenance Priority</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {drains
                    .filter(d => d.condition === "Poor" || d.waterFlow === "Ponding")
                    .slice(0, 5)
                    .map((drain) => (
                      <div
                        key={drain.id}
                        className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200"
                      >
                        <div>
                          <p className="font-medium text-sm">{drain.drainCode}</p>
                          <p className="text-xs text-muted-foreground">{drain.section}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant="destructive" className="text-xs">
                            {drain.condition}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{drain.waterFlow}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Drain Details Dialog */}
      <DrainDetailsDialog
        open={viewDetailsOpen}
        onOpenChange={setViewDetailsOpen}
        drain={detailsDrain}
      />

      {/* Add Drain Dialog */}
      <AddCulvertDialog
        open={addDrainOpen}
        onOpenChange={setAddDrainOpen}
      />

      {/* Add Side Drain Dialog */}
      <AddSideDrainDialog
        open={addSideDrainOpen}
        onOpenChange={setAddSideDrainOpen}
      />

      {/* Add Bridge Dialog */}
      <AddBridgeDialog
        open={addBridgeOpen}
        onOpenChange={setAddBridgeOpen}
      />
    </div>
  );
}
