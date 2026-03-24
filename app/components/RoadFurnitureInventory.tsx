import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Plus,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Activity,
  Wrench,
  Clock,
  MapPin,
  BarChart3,
  MoreVertical,
  Pencil
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { RoadFurnitureDetailsDialog } from "./RoadFurnitureDetailsDialog";
import { AddRoadFurnitureDialog } from "./AddRoadFurnitureDialog";
import { toast } from "sonner";

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

interface RoadFurnitureAsset {
  id: string;
  furnitureId: string;
  furnitureCode: string;
  furnitureType: string;
  furnitureSubtype: string;
  road: string;
  section: string;
  link: string;
  conditionStatus: string;
  assetStatus: string;
  ownerAgency: string;
  responsibleUnit: string;
  chainage?: string;
  latitude?: string;
  longitude?: string;
  installationDate?: string;
  lastInspectionDate?: string;
}

export function RoadFurnitureInventory() {
  const [selectedAsset, setSelectedAsset] = useState<RoadFurnitureAsset | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCondition, setFilterCondition] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const itemsPerPage = 10;

  // Sample data
  const [assets] = useState<RoadFurnitureAsset[]>([
    {
      id: "1",
      furnitureId: "RF-001",
      furnitureCode: "SGN-A12-0045",
      furnitureType: "Road Sign",
      furnitureSubtype: "Regulatory Sign",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      link: "LNK-001-005",
      conditionStatus: "Good",
      assetStatus: "Active",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 3",
      chainage: "45.250",
      latitude: "5.6037",
      longitude: "-0.1870",
      installationDate: "2020-03-15",
      lastInspectionDate: "2024-01-10"
    },
    {
      id: "2",
      furnitureId: "RF-002",
      furnitureCode: "GRD-B15-0032",
      furnitureType: "Guardrail",
      furnitureSubtype: "W-Beam Guardrail",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      link: "LNK-001-008",
      conditionStatus: "Fair",
      assetStatus: "Active",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 3",
      chainage: "48.500",
      latitude: "5.6150",
      longitude: "-0.1920",
      installationDate: "2019-11-20",
      lastInspectionDate: "2024-01-15"
    },
    {
      id: "3",
      furnitureId: "RF-003",
      furnitureCode: "BOL-C08-0019",
      furnitureType: "Bollard",
      furnitureSubtype: "Flexible Bollard",
      road: "N6 Highway",
      section: "Tema-Akosombo",
      link: "LNK-006-012",
      conditionStatus: "Poor",
      assetStatus: "Damaged",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 7",
      chainage: "12.750",
      latitude: "6.0125",
      longitude: "-0.0245",
      installationDate: "2018-07-08",
      lastInspectionDate: "2024-02-01"
    },
    {
      id: "4",
      furnitureId: "RF-004",
      furnitureCode: "SGN-D22-0087",
      furnitureType: "Road Sign",
      furnitureSubtype: "Warning Sign",
      road: "N4 Highway",
      section: "Cape Coast-Takoradi",
      link: "LNK-004-003",
      conditionStatus: "Good",
      assetStatus: "Active",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 5",
      chainage: "22.100",
      latitude: "5.1037",
      longitude: "-1.2460",
      installationDate: "2021-05-12",
      lastInspectionDate: "2024-01-20"
    },
    {
      id: "5",
      furnitureId: "RF-005",
      furnitureCode: "BAR-E10-0056",
      furnitureType: "Barrier",
      furnitureSubtype: "Concrete Barrier",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      link: "LNK-001-015",
      conditionStatus: "Good",
      assetStatus: "Active",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 3",
      chainage: "78.900",
      latitude: "5.8250",
      longitude: "-0.3100",
      installationDate: "2022-01-18",
      lastInspectionDate: "2024-02-05"
    },
    {
      id: "6",
      furnitureId: "RF-006",
      furnitureCode: "SGN-F05-0023",
      furnitureType: "Road Sign",
      furnitureSubtype: "Directional Sign",
      road: "N2 Highway",
      section: "Tema-Aflao",
      link: "LNK-002-007",
      conditionStatus: "Fair",
      assetStatus: "Active",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 4",
      chainage: "34.600",
      latitude: "6.1250",
      longitude: "0.2340",
      installationDate: "2020-09-25",
      lastInspectionDate: "2024-01-25"
    },
    {
      id: "7",
      furnitureId: "RF-007",
      furnitureCode: "DEL-G12-0041",
      furnitureType: "Delineator",
      furnitureSubtype: "Chevron Marker",
      road: "N8 Highway",
      section: "Kumasi-Tamale",
      link: "LNK-008-020",
      conditionStatus: "Poor",
      assetStatus: "Damaged",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 6",
      chainage: "156.400",
      latitude: "7.3450",
      longitude: "-1.5670",
      installationDate: "2017-04-14",
      lastInspectionDate: "2024-01-30"
    },
    {
      id: "8",
      furnitureId: "RF-008",
      furnitureCode: "TRF-H18-0015",
      furnitureType: "Traffic Signal Support",
      furnitureSubtype: "Signal Pole",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      link: "LNK-001-002",
      conditionStatus: "Good",
      assetStatus: "Active",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Traffic Management Unit",
      chainage: "12.300",
      latitude: "5.5850",
      longitude: "-0.1750",
      installationDate: "2023-02-10",
      lastInspectionDate: "2024-02-10"
    },
    {
      id: "9",
      furnitureId: "RF-009",
      furnitureCode: "GRD-J25-0072",
      furnitureType: "Guardrail",
      furnitureSubtype: "Cable Barrier",
      road: "N6 Highway",
      section: "Tema-Akosombo",
      link: "LNK-006-025",
      conditionStatus: "Failed",
      assetStatus: "Removed",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 7",
      chainage: "45.800",
      latitude: "6.2150",
      longitude: "0.1250",
      installationDate: "2016-08-30",
      lastInspectionDate: "2023-12-15"
    },
    {
      id: "10",
      furnitureId: "RF-010",
      furnitureCode: "SGN-K09-0033",
      furnitureType: "Road Sign",
      furnitureSubtype: "Regulatory Sign",
      road: "N4 Highway",
      section: "Cape Coast-Takoradi",
      link: "LNK-004-009",
      conditionStatus: "Good",
      assetStatus: "Active",
      ownerAgency: "Ghana Highway Authority",
      responsibleUnit: "Routine Maintenance Unit 5",
      chainage: "67.200",
      latitude: "5.0325",
      longitude: "-1.7890",
      installationDate: "2021-11-03",
      lastInspectionDate: "2024-02-08"
    }
  ]);

  // Filter and search logic
  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.furnitureCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.furnitureType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.road.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.section.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = filterType === "all" || asset.furnitureType === filterType;
    const matchesStatus = filterStatus === "all" || asset.assetStatus === filterStatus;
    const matchesCondition = filterCondition === "all" || asset.conditionStatus === filterCondition;

    return matchesSearch && matchesType && matchesStatus && matchesCondition;
  });

  // Pagination
  const totalPages = Math.ceil(filteredAssets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAssets = filteredAssets.slice(startIndex, startIndex + itemsPerPage);

  const handleViewDetails = (asset: RoadFurnitureAsset) => {
    setSelectedAsset(asset);
    setIsDetailsOpen(true);
  };

  const handleAddNew = () => {
    setSelectedAsset(null);
    setIsAddDialogOpen(true);
  };

  const getConditionBadgeColor = (condition: string) => {
    switch (condition) {
      case "Good":
        return "bg-green-100 text-green-800 border-green-200";
      case "Fair":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Poor":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "Failed":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Damaged":
        return "bg-red-100 text-red-800 border-red-200";
      case "Removed":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "Planned":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleExport = () => {
    toast.success("Furniture inventory exported to Excel");
  };

  // Summary statistics
  const totalAssets = assets.length;
  const activeAssets = assets.filter(a => a.assetStatus === "Active").length;
  const damagedAssets = assets.filter(a => a.assetStatus === "Damaged").length;
  const poorCondition = assets.filter(a => a.conditionStatus === "Poor" || a.conditionStatus === "Failed").length;

  // Analytics data
  const furnitureTypeData = [
    { name: "Road Sign", value: assets.filter(a => a.furnitureType === "Road Sign").length },
    { name: "Guardrail", value: assets.filter(a => a.furnitureType === "Guardrail").length },
    { name: "Bollard", value: assets.filter(a => a.furnitureType === "Bollard").length },
    { name: "Barrier", value: assets.filter(a => a.furnitureType === "Barrier").length },
    { name: "Delineator", value: assets.filter(a => a.furnitureType === "Delineator").length },
    { name: "Traffic Signal", value: assets.filter(a => a.furnitureType === "Traffic Signal Support").length }
  ].filter(d => d.value > 0);

  const conditionData = [
    { name: "Good", value: assets.filter(a => a.conditionStatus === "Good").length, color: "#10b981" },
    { name: "Fair", value: assets.filter(a => a.conditionStatus === "Fair").length, color: "#f59e0b" },
    { name: "Poor", value: assets.filter(a => a.conditionStatus === "Poor").length, color: "#f97316" },
    { name: "Failed", value: assets.filter(a => a.conditionStatus === "Failed").length, color: "#ef4444" }
  ].filter(d => d.value > 0);

  const statusData = [
    { name: "Active", value: activeAssets },
    { name: "Damaged", value: damagedAssets },
    { name: "Removed", value: assets.filter(a => a.assetStatus === "Removed").length },
    { name: "Planned", value: assets.filter(a => a.assetStatus === "Planned").length }
  ].filter(d => d.value > 0);

  return (
    <div className="p-8 space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            Road Furniture Asset Details
          </h1>
          <p className="text-muted-foreground">
            Register and manage roadside furniture such as signs, guardrails and bollards
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-green-200">
            <Filter className="size-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" className="border-green-200" onClick={handleExport}>
            <Download className="size-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-4xl grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="furniture">Furniture List</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-6">
            <Card className="border-green-200 rounded-3xl overflow-hidden">
              <CardHeader className="pb-3 bg-gradient-to-br from-green-50 to-emerald-50">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Assets
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-3">
                <div className="text-3xl font-bold text-green-600">{totalAssets}</div>
                <p className="text-xs text-muted-foreground mt-1">All furniture types</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200 rounded-3xl overflow-hidden">
              <CardHeader className="pb-3 bg-gradient-to-br from-blue-50 to-cyan-50">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Assets
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-3">
                <div className="text-3xl font-bold text-blue-600">{activeAssets}</div>
                <p className="text-xs text-muted-foreground mt-1">Currently in service</p>
              </CardContent>
            </Card>

            <Card className="border-red-200 rounded-3xl overflow-hidden">
              <CardHeader className="pb-3 bg-gradient-to-br from-red-50 to-orange-50">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Damaged Assets
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-3">
                <div className="text-3xl font-bold text-red-600">{damagedAssets}</div>
                <p className="text-xs text-muted-foreground mt-1">Requiring attention</p>
              </CardContent>
            </Card>

            <Card className="border-orange-200 rounded-3xl overflow-hidden">
              <CardHeader className="pb-3 bg-gradient-to-br from-orange-50 to-yellow-50">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Poor Condition
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-3">
                <div className="text-3xl font-bold text-orange-600">{poorCondition}</div>
                <p className="text-xs text-muted-foreground mt-1">Poor or failed</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Furniture Type Distribution */}
            <Card className="border-green-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="size-5 text-green-600" />
                  Furniture Type Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      key="pie-furniture-type"
                      data={furnitureTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {furnitureTypeData.map((entry) => (
                        <Cell key={`furniture-${entry.name}`} fill={COLORS[furnitureTypeData.indexOf(entry) % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip key="tooltip-furniture-type" />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Condition Distribution */}
            <Card className="border-green-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="size-5 text-green-600" />
                  Condition Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={conditionData}>
                    <CartesianGrid key="grid-condition" strokeDasharray="3 3" />
                    <XAxis key="xaxis-condition" dataKey="name" />
                    <YAxis key="yaxis-condition" />
                    <Tooltip key="tooltip-condition" />
                    <Bar key="bar-condition" dataKey="value" fill="#10b981">
                      {conditionData.map((entry) => (
                        <Cell key={`furniture-condition-${entry.name}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Furniture List Tab */}
        <TabsContent value="furniture" className="space-y-6">
          {/* Search and Filters */}
          <div className="space-y-4">
            <div className="flex gap-3">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Search by asset code, type, road, or section..."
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

              {/* Add Road Furniture Button */}
              <Button
                onClick={handleAddNew}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Plus className="size-4 mr-2" />
                Add Road Furniture
              </Button>
            </div>

            {/* Collapsible Filter Section */}
            {isFilterExpanded && (
              <div className="pt-4 border-t grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-xs mb-1.5 block">Furniture Type</Label>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Road Sign">Road Sign</SelectItem>
                      <SelectItem value="Guardrail">Guardrail</SelectItem>
                      <SelectItem value="Bollard">Bollard</SelectItem>
                      <SelectItem value="Barrier">Barrier</SelectItem>
                      <SelectItem value="Delineator">Delineator</SelectItem>
                      <SelectItem value="Traffic Signal Support">Traffic Signal Support</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-xs mb-1.5 block">Asset Status</Label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Damaged">Damaged</SelectItem>
                      <SelectItem value="Removed">Removed</SelectItem>
                      <SelectItem value="Planned">Planned</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-xs mb-1.5 block">Condition Status</Label>
                  <Select value={filterCondition} onValueChange={setFilterCondition}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Conditions</SelectItem>
                      <SelectItem value="Good">Good</SelectItem>
                      <SelectItem value="Fair">Fair</SelectItem>
                      <SelectItem value="Poor">Poor</SelectItem>
                      <SelectItem value="Failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="md:col-span-3 flex justify-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setFilterType("all");
                      setFilterStatus("all");
                      setFilterCondition("all");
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
            {(filterType !== "all" || filterStatus !== "all" || filterCondition !== "all") && (
              <div className="flex gap-2 items-center">
                <span className="text-xs text-muted-foreground">Active:</span>
                {filterType !== "all" && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                    {filterType}
                  </span>
                )}
                {filterStatus !== "all" && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                    {filterStatus}
                  </span>
                )}
                {filterCondition !== "all" && (
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">
                    {filterCondition}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Assets Table */}
          <Card className="border-green-200 rounded-3xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Road Furniture Assets</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                    <tr>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Asset Code</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Type</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Subtype</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Road</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Section</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Condition</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Status</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Responsible Unit</th>
                      <th className="text-center py-4 px-6 text-sm font-semibold text-green-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {paginatedAssets.map((asset) => (
                      <tr key={asset.id} className="hover:bg-green-50/50 transition-colors">
                        <td className="py-4 px-6">
                          <span className="font-medium text-sm">{asset.furnitureCode}</span>
                        </td>
                        <td className="py-4 px-6 text-sm">{asset.furnitureType}</td>
                        <td className="py-4 px-6 text-sm text-muted-foreground">{asset.furnitureSubtype}</td>
                        <td className="py-4 px-6 text-sm">{asset.road}</td>
                        <td className="py-4 px-6 text-sm text-muted-foreground">{asset.section}</td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getConditionBadgeColor(
                              asset.conditionStatus
                            )}`}
                          >
                            {asset.conditionStatus}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeColor(
                              asset.assetStatus
                            )}`}
                          >
                            {asset.assetStatus}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-sm text-muted-foreground">{asset.responsibleUnit}</td>
                        <td className="py-4 px-6">
                          <div className="flex justify-center">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                >
                                  <MoreVertical className="size-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => handleViewDetails(asset)}
                                >
                                  <Eye className="size-4 mr-2" />
                                  View
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => handleViewDetails(asset)}
                                >
                                  <Pencil className="size-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50">
                  <div className="text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="size-4 mr-1" />
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="size-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Status Distribution */}
            <Card className="border-green-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="size-5 text-green-600" />
                  Asset Status Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={statusData}>
                    <CartesianGrid key="grid-status" strokeDasharray="3 3" />
                    <XAxis key="xaxis-status" dataKey="name" />
                    <YAxis key="yaxis-status" />
                    <Tooltip key="tooltip-status" />
                    <Legend key="legend-status" />
                    <Bar key="bar-status" dataKey="value" fill="#3b82f6" name="Assets" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Condition by Type */}
            <Card className="border-green-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="size-5 text-green-600" />
                  Condition Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Road Sign", "Guardrail", "Bollard", "Barrier"].map((type) => {
                    const typeAssets = assets.filter(a => a.furnitureType === type);
                    const good = typeAssets.filter(a => a.conditionStatus === "Good").length;
                    const total = typeAssets.length;
                    return total > 0 ? (
                      <div key={type}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-medium">{type}</span>
                          <span className="text-muted-foreground">{total} assets</span>
                        </div>
                        <div className="flex h-6 rounded-full overflow-hidden bg-gray-200">
                          <div
                            className="bg-green-500"
                            style={{ width: `${(good / total) * 100}%` }}
                            title={`Good: ${good}`}
                          />
                          <div
                            className="bg-yellow-500"
                            style={{ width: `${(typeAssets.filter(a => a.conditionStatus === "Fair").length / total) * 100}%` }}
                          />
                          <div
                            className="bg-red-500"
                            style={{ width: `${(typeAssets.filter(a => a.conditionStatus === "Poor" || a.conditionStatus === "Failed").length / total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Critical Assets */}
            <Card className="border-red-200 rounded-3xl lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="size-5 text-red-600" />
                  Assets Requiring Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assets.filter(a => a.conditionStatus === "Poor" || a.conditionStatus === "Failed" || a.assetStatus === "Damaged").slice(0, 5).map((asset) => (
                    <div key={asset.id} className="p-4 border border-red-200 bg-red-50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <p className="font-medium">{asset.furnitureCode}</p>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getConditionBadgeColor(asset.conditionStatus)}`}>
                              {asset.conditionStatus}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadgeColor(asset.assetStatus)}`}>
                              {asset.assetStatus}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{asset.furnitureType} • {asset.road} • {asset.section}</p>
                          <p className="text-sm text-red-700 mt-1">Last Inspection: {asset.lastInspectionDate}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewDetails(asset)}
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
            {/* Maintenance Status */}
            <Card className="border-green-200 rounded-3xl">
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
                        <p className="font-medium">Good Condition</p>
                        <p className="text-sm text-muted-foreground">No immediate action required</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-700">
                      {assets.filter(a => a.conditionStatus === "Good").length}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Clock className="size-8 text-yellow-600" />
                      <div>
                        <p className="font-medium">Scheduled Maintenance</p>
                        <p className="text-sm text-muted-foreground">Fair condition assets</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-yellow-700">
                      {assets.filter(a => a.conditionStatus === "Fair").length}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="size-8 text-red-600" />
                      <div>
                        <p className="font-medium">Urgent Maintenance</p>
                        <p className="text-sm text-muted-foreground">Poor or failed condition</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-red-700">
                      {poorCondition}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Inspections */}
            <Card className="border-green-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="size-5 text-green-600" />
                  Recent Inspections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assets
                    .sort((a, b) => new Date(b.lastInspectionDate || "").getTime() - new Date(a.lastInspectionDate || "").getTime())
                    .slice(0, 5)
                    .map((asset) => (
                      <div key={asset.id} className="p-3 border rounded-lg hover:bg-green-50/50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-sm">{asset.furnitureCode}</p>
                            <p className="text-xs text-muted-foreground mt-1">{asset.furnitureType} • {asset.section}</p>
                            <p className="text-xs text-green-700 mt-1">Inspected: {asset.lastInspectionDate}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getConditionBadgeColor(asset.conditionStatus)}`}>
                            {asset.conditionStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Maintenance Activities */}
            <Card className="border-green-200 rounded-3xl lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="size-5 text-green-600" />
                  Required Maintenance Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assets.filter(a => a.conditionStatus === "Poor" || a.conditionStatus === "Failed" || a.assetStatus === "Damaged").map((asset) => (
                    <div key={asset.id} className="p-4 border rounded-lg hover:bg-green-50/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${asset.conditionStatus === "Failed" ? "bg-red-100" : "bg-orange-100"}`}>
                            <Wrench className={`size-5 ${asset.conditionStatus === "Failed" ? "text-red-600" : "text-orange-600"}`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <p className="font-medium">{asset.furnitureCode}</p>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${asset.conditionStatus === "Failed" ? "bg-red-100 text-red-700 border border-red-200" : "bg-orange-100 text-orange-700 border border-orange-200"}`}>
                                {asset.conditionStatus}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{asset.furnitureType} • {asset.road} • {asset.section}</p>
                            <p className="text-sm mt-1">
                              {asset.conditionStatus === "Failed"
                                ? "Critical repairs needed - immediate replacement required"
                                : "Scheduled maintenance and inspection needed"}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Responsible Unit</p>
                          <p className="text-sm font-medium">{asset.responsibleUnit}</p>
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

      {/* Details Dialog */}
      <RoadFurnitureDetailsDialog
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        asset={selectedAsset}
      />

      {/* Add New Dialog */}
      <AddRoadFurnitureDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      />
    </div>
  );
}
