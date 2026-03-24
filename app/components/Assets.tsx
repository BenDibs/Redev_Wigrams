import { useState } from "react";
import { Download, MapPin, TrendingUp, Activity, BarChart3, AlertTriangle, Construction, CheckCircle2, Upload, FileText, Map, Navigation, Link2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { toast } from "sonner";

interface AssetData {
  assetId: string;
  name: string;
  type: "road" | "bridge" | "culvert" | "causeway" | "guardrail" | "signboard" | "equipment" | "pavement";
  category: string;
  location: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  status: "good" | "fair" | "poor" | "critical";
  lastInspection: string;
  condition: number;
  maintenanceDue: string;
  specifications: {
    length?: string;
    width?: string;
    material?: string;
    loadCapacity?: string;
    yearInstalled?: string;
    manufacturer?: string;
    pavementType?: string;
    thickness?: string;
  };
  gpxLinked: boolean;
}

export function Assets() {
  const [selectedAssetType, setSelectedAssetType] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [gpxFile, setGpxFile] = useState<File | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Asset type categories with detailed subcategories
  const assetTypes = [
    { id: "all", name: "All Asset Types", icon: Construction },
    { 
      id: "infrastructure", 
      name: "Infrastructure",
      subcategories: [
        { id: "bridge", name: "Bridges" },
        { id: "culvert", name: "Culverts" },
        { id: "causeway", name: "Causeways" }
      ]
    },
    { 
      id: "safety", 
      name: "Safety Features",
      subcategories: [
        { id: "guardrail", name: "Guardrails" },
        { id: "signboard", name: "Signboards" }
      ]
    },
    { 
      id: "pavement", 
      name: "Pavement & Surface",
      subcategories: [
        { id: "asphalt", name: "Asphalt Pavement" },
        { id: "concrete", name: "Concrete Pavement" },
        { id: "gravel", name: "Gravel Surface" }
      ]
    },
    { 
      id: "equipment", 
      name: "Equipment & Machinery",
      subcategories: [
        { id: "maintenance", name: "Maintenance Equipment" },
        { id: "monitoring", name: "Monitoring Devices" }
      ]
    }
  ];

  const regions = [
    { id: "all", name: "All Regions" },
    { id: "north", name: "North District" },
    { id: "south", name: "South District" },
    { id: "east", name: "East District" },
    { id: "west", name: "West District" },
    { id: "central", name: "Central District" }
  ];

  const statuses = [
    { id: "all", name: "All Statuses" },
    { id: "good", name: "Good Condition" },
    { id: "fair", name: "Fair Condition" },
    { id: "poor", name: "Poor Condition" },
    { id: "critical", name: "Critical - Urgent" }
  ];

  // Comprehensive mock asset data
  const mockAssets: AssetData[] = [
    {
      assetId: "BR-001",
      name: "River Crossing Bridge",
      type: "bridge",
      category: "Infrastructure",
      location: "East District - River Road",
      coordinates: { lat: 40.7128, lng: -74.0060 },
      status: "fair",
      lastInspection: "2025-01-20",
      condition: 78,
      maintenanceDue: "2025-04-20",
      specifications: {
        length: "120m",
        width: "12m",
        material: "Reinforced Concrete",
        loadCapacity: "45 tons",
        yearInstalled: "1998"
      },
      gpxLinked: true
    },
    {
      assetId: "CU-023",
      name: "Drainage Culvert A",
      type: "culvert",
      category: "Infrastructure",
      location: "North District - Highway 101",
      coordinates: { lat: 40.7580, lng: -73.9855 },
      status: "good",
      lastInspection: "2025-02-15",
      condition: 88,
      maintenanceDue: "2025-08-15",
      specifications: {
        length: "8m",
        width: "2.5m",
        material: "Concrete",
        yearInstalled: "2015"
      },
      gpxLinked: true
    },
    {
      assetId: "CW-005",
      name: "Coastal Causeway",
      type: "causeway",
      category: "Infrastructure",
      location: "South District - Coastal Route",
      coordinates: { lat: 40.6782, lng: -73.9442 },
      status: "poor",
      lastInspection: "2025-02-10",
      condition: 55,
      maintenanceDue: "2025-03-10",
      specifications: {
        length: "250m",
        width: "15m",
        material: "Stone & Concrete",
        yearInstalled: "1985"
      },
      gpxLinked: false
    },
    {
      assetId: "GR-112",
      name: "Highway Guardrail Section B",
      type: "guardrail",
      category: "Safety Features",
      location: "West District - Highway Corridor",
      coordinates: { lat: 40.7489, lng: -73.9680 },
      status: "good",
      lastInspection: "2025-02-18",
      condition: 92,
      maintenanceDue: "2025-08-18",
      specifications: {
        length: "500m",
        material: "Galvanized Steel",
        yearInstalled: "2018",
        manufacturer: "SafetyRail Corp"
      },
      gpxLinked: true
    },
    {
      assetId: "SB-089",
      name: "Speed Limit Signs - Zone A",
      type: "signboard",
      category: "Safety Features",
      location: "North District - School Zone",
      coordinates: { lat: 40.7614, lng: -73.9776 },
      status: "fair",
      lastInspection: "2025-02-12",
      condition: 75,
      maintenanceDue: "2025-05-12",
      specifications: {
        material: "Reflective Aluminum",
        yearInstalled: "2019",
        manufacturer: "SignTech Industries"
      },
      gpxLinked: true
    },
    {
      assetId: "PV-045",
      name: "Main Street Asphalt Section",
      type: "pavement",
      category: "Pavement & Surface",
      location: "Central District - Main Street",
      coordinates: { lat: 40.7306, lng: -73.9352 },
      status: "good",
      lastInspection: "2025-02-20",
      condition: 85,
      maintenanceDue: "2025-08-20",
      specifications: {
        length: "2.5km",
        width: "12m",
        pavementType: "Hot Mix Asphalt",
        thickness: "150mm",
        yearInstalled: "2020"
      },
      gpxLinked: true
    },
    {
      assetId: "EQ-034",
      name: "Road Condition Scanner",
      type: "equipment",
      category: "Equipment & Machinery",
      location: "Central District - Depot",
      status: "good",
      lastInspection: "2025-02-22",
      condition: 90,
      maintenanceDue: "2025-06-22",
      specifications: {
        manufacturer: "RoadScan Pro",
        yearInstalled: "2021",
        material: "Electronic Equipment"
      },
      gpxLinked: false
    },
    {
      assetId: "BR-078",
      name: "Pedestrian Overpass",
      type: "bridge",
      category: "Infrastructure",
      location: "East District - School Area",
      coordinates: { lat: 40.7589, lng: -73.9851 },
      status: "critical",
      lastInspection: "2025-02-05",
      condition: 35,
      maintenanceDue: "Overdue",
      specifications: {
        length: "45m",
        width: "4m",
        material: "Steel Frame",
        loadCapacity: "Pedestrian Only",
        yearInstalled: "1992"
      },
      gpxLinked: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "fair":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "poor":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "critical":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good":
        return <CheckCircle2 className="w-4 h-4" />;
      case "fair":
        return <Activity className="w-4 h-4" />;
      case "poor":
        return <AlertTriangle className="w-4 h-4" />;
      case "critical":
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "bridge":
      case "causeway":
        return "🌉";
      case "culvert":
        return "🚰";
      case "guardrail":
        return "🛡️";
      case "signboard":
        return "🚦";
      case "pavement":
        return "🛣️";
      case "equipment":
        return "⚙️";
      default:
        return "📍";
    }
  };

  // Calculate summary stats
  const totalAssets = mockAssets.length;
  const goodCondition = mockAssets.filter(a => a.status === "good").length;
  const needsMaintenance = mockAssets.filter(a => a.status === "poor" || a.status === "critical").length;
  const gpxLinkedCount = mockAssets.filter(a => a.gpxLinked).length;
  const avgCondition = Math.round(mockAssets.reduce((sum, a) => sum + a.condition, 0) / totalAssets);

  // Asset type distribution
  const assetTypeDistribution = {
    bridges: mockAssets.filter(a => a.type === "bridge").length,
    culverts: mockAssets.filter(a => a.type === "culvert").length,
    causeways: mockAssets.filter(a => a.type === "causeway").length,
    guardrails: mockAssets.filter(a => a.type === "guardrail").length,
    signboards: mockAssets.filter(a => a.type === "signboard").length,
    pavement: mockAssets.filter(a => a.type === "pavement").length,
    equipment: mockAssets.filter(a => a.type === "equipment").length
  };

  const handleGpxUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.name.endsWith('.gpx')) {
        setGpxFile(file);
        toast.success(`GPX file "${file.name}" loaded successfully`);
      } else {
        toast.error("Please upload a valid GPX file");
      }
    }
  };

  const handleProcessGpx = () => {
    if (gpxFile) {
      toast.success("Processing GPX file and aligning with inventory records...");
      // Simulate processing
      setTimeout(() => {
        toast.success(`Successfully processed ${gpxFile.name}. 5 assets linked with spatial data.`);
        setUploadDialogOpen(false);
        setGpxFile(null);
      }, 2000);
    } else {
      toast.error("Please select a GPX file first");
    }
  };

  // Filter assets based on search and filters
  const filteredAssets = mockAssets.filter(asset => {
    const matchesSearch = searchQuery === "" || 
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.assetId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedAssetType === "all" || asset.type === selectedAssetType;
    const matchesStatus = selectedStatus === "all" || asset.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Asset Inventory</h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive road infrastructure asset management system
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                <Upload className="w-4 h-4" />
                Upload GPX
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] flex flex-col">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-primary" />
                  Upload & Process GPX File
                </DialogTitle>
                <DialogDescription>
                  Upload GPX files to align spatial data with your asset inventory records
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4 flex-1 overflow-y-auto">
                <div className="space-y-2">
                  <Label htmlFor="gpx-file">Select GPX File</Label>
                  <Input
                    id="gpx-file"
                    type="file"
                    accept=".gpx"
                    onChange={handleGpxUpload}
                    className="cursor-pointer"
                  />
                  {gpxFile && (
                    <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <FileText className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-700">{gpxFile.name}</span>
                      <Badge variant="secondary" className="ml-auto">Ready</Badge>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">GPX Processing Features:</h4>
                  <ul className="text-xs text-blue-700 space-y-1">
                    <li>• Extract waypoints and track coordinates</li>
                    <li>• Auto-match assets based on location proximity</li>
                    <li>• Update asset records with GPS coordinates</li>
                    <li>• Generate spatial visualization data</li>
                    <li>• Validate coordinate accuracy</li>
                  </ul>
                </div>

                <Button 
                  onClick={handleProcessGpx} 
                  className="w-full gap-2"
                  disabled={!gpxFile}
                >
                  <Link2 className="w-4 h-4" />
                  Process & Link to Assets
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{totalAssets}</div>
            <p className="text-xs text-muted-foreground mt-1">All infrastructure</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Good Condition</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-green-600">{goodCondition}</div>
            <p className="text-xs text-muted-foreground mt-1">{Math.round((goodCondition/totalAssets)*100)}% of total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Needs Attention</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-orange-600">{needsMaintenance}</div>
            <p className="text-xs text-muted-foreground mt-1">Poor/Critical</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Condition</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{avgCondition}%</div>
            <p className="text-xs text-muted-foreground mt-1">Health score</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-primary">GPX Linked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-primary">{gpxLinkedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((gpxLinkedCount/totalAssets)*100)}% with GPS data
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Asset Type Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Asset Type Distribution
          </CardTitle>
          <CardDescription>
            Breakdown of infrastructure assets by category
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
              <div className="text-2xl mb-1">🌉</div>
              <div className="text-2xl font-semibold text-blue-900">{assetTypeDistribution.bridges}</div>
              <p className="text-xs text-blue-700 mt-1">Bridges</p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
              <div className="text-2xl mb-1">🚰</div>
              <div className="text-2xl font-semibold text-green-900">{assetTypeDistribution.culverts}</div>
              <p className="text-xs text-green-700 mt-1">Culverts</p>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg text-center">
              <div className="text-2xl mb-1">🌉</div>
              <div className="text-2xl font-semibold text-purple-900">{assetTypeDistribution.causeways}</div>
              <p className="text-xs text-purple-700 mt-1">Causeways</p>
            </div>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-center">
              <div className="text-2xl mb-1">🛡️</div>
              <div className="text-2xl font-semibold text-orange-900">{assetTypeDistribution.guardrails}</div>
              <p className="text-xs text-orange-700 mt-1">Guardrails</p>
            </div>
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-center">
              <div className="text-2xl mb-1">🚦</div>
              <div className="text-2xl font-semibold text-red-900">{assetTypeDistribution.signboards}</div>
              <p className="text-xs text-red-700 mt-1">Signboards</p>
            </div>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
              <div className="text-2xl mb-1">🛣️</div>
              <div className="text-2xl font-semibold text-gray-900">{assetTypeDistribution.pavement}</div>
              <p className="text-xs text-gray-700 mt-1">Pavement</p>
            </div>
            <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg text-center">
              <div className="text-2xl mb-1">⚙️</div>
              <div className="text-2xl font-semibold text-indigo-900">{assetTypeDistribution.equipment}</div>
              <p className="text-xs text-indigo-700 mt-1">Equipment</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Search & Filter Assets
          </CardTitle>
          <CardDescription>
            Find and filter infrastructure assets across your network
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <Input
                placeholder="Search by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Asset Type</label>
              <Select value={selectedAssetType} onValueChange={setSelectedAssetType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="bridge">Bridges</SelectItem>
                  <SelectItem value="culvert">Culverts</SelectItem>
                  <SelectItem value="causeway">Causeways</SelectItem>
                  <SelectItem value="guardrail">Guardrails</SelectItem>
                  <SelectItem value="signboard">Signboards</SelectItem>
                  <SelectItem value="pavement">Pavement</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Region</label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map((region) => (
                    <SelectItem key={region.id} value={region.id}>
                      {region.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status.id} value={status.id}>
                      {status.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assets Display */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Construction className="w-5 h-5 text-primary" />
            Infrastructure Asset Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="detailed" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="detailed">Detailed View</TabsTrigger>
              <TabsTrigger value="table">Table View</TabsTrigger>
            </TabsList>
            
            <TabsContent value="detailed" className="mt-4">
              <div className="space-y-4">
                {filteredAssets.map((asset) => (
                  <Card key={asset.assetId} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Section - Basic Info */}
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-3xl">{getTypeIcon(asset.type)}</div>
                              <div>
                                <h3 className="font-semibold text-lg">{asset.name}</h3>
                                <p className="text-sm text-muted-foreground">{asset.assetId}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={getStatusColor(asset.status)}>
                              {getStatusIcon(asset.status)}
                              {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
                            </Badge>
                            {asset.gpxLinked && (
                              <Badge variant="outline" className="gap-1 bg-primary/10 text-primary border-primary/20">
                                <Navigation className="w-3 h-3" />
                                GPS Linked
                              </Badge>
                            )}
                          </div>

                          <div className="space-y-2 text-sm">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                              <div>
                                <p className="font-medium">Location</p>
                                <p className="text-muted-foreground">{asset.location}</p>
                                {asset.coordinates && (
                                  <p className="text-xs text-primary mt-1">
                                    {asset.coordinates.lat.toFixed(4)}, {asset.coordinates.lng.toFixed(4)}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Middle Section - Specifications */}
                        <div className="space-y-3">
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase">Specifications</h4>
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            {asset.specifications.length && (
                              <div>
                                <p className="text-muted-foreground">Length</p>
                                <p className="font-medium">{asset.specifications.length}</p>
                              </div>
                            )}
                            {asset.specifications.width && (
                              <div>
                                <p className="text-muted-foreground">Width</p>
                                <p className="font-medium">{asset.specifications.width}</p>
                              </div>
                            )}
                            {asset.specifications.material && (
                              <div>
                                <p className="text-muted-foreground">Material</p>
                                <p className="font-medium">{asset.specifications.material}</p>
                              </div>
                            )}
                            {asset.specifications.loadCapacity && (
                              <div>
                                <p className="text-muted-foreground">Load Capacity</p>
                                <p className="font-medium">{asset.specifications.loadCapacity}</p>
                              </div>
                            )}
                            {asset.specifications.pavementType && (
                              <div>
                                <p className="text-muted-foreground">Pavement Type</p>
                                <p className="font-medium">{asset.specifications.pavementType}</p>
                              </div>
                            )}
                            {asset.specifications.thickness && (
                              <div>
                                <p className="text-muted-foreground">Thickness</p>
                                <p className="font-medium">{asset.specifications.thickness}</p>
                              </div>
                            )}
                            {asset.specifications.yearInstalled && (
                              <div>
                                <p className="text-muted-foreground">Year Installed</p>
                                <p className="font-medium">{asset.specifications.yearInstalled}</p>
                              </div>
                            )}
                            {asset.specifications.manufacturer && (
                              <div>
                                <p className="text-muted-foreground">Manufacturer</p>
                                <p className="font-medium">{asset.specifications.manufacturer}</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Right Section - Condition & Maintenance */}
                        <div className="space-y-3">
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase">Condition & Maintenance</h4>
                          
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-muted-foreground">Condition Score</span>
                              <span className="text-sm font-semibold">{asset.condition}%</span>
                            </div>
                            <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${
                                  asset.condition >= 80 ? 'bg-green-500' :
                                  asset.condition >= 60 ? 'bg-blue-500' :
                                  asset.condition >= 40 ? 'bg-orange-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${asset.condition}%` }}
                              />
                            </div>
                          </div>

                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Last Inspection</span>
                              <span className="font-medium">{asset.lastInspection}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Maintenance Due</span>
                              <span className={`font-medium ${asset.maintenanceDue === 'Overdue' ? 'text-red-600' : ''}`}>
                                {asset.maintenanceDue}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Category</span>
                              <Badge variant="secondary" className="text-xs">{asset.category}</Badge>
                            </div>
                          </div>

                          <Button variant="outline" size="sm" className="w-full mt-2">
                            View Full Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="table" className="mt-4">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Asset ID</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">GPS</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Condition</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Last Inspection</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Maintenance Due</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAssets.map((asset) => (
                      <tr key={asset.assetId} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{asset.assetId}</td>
                        <td className="px-4 py-3 text-sm">{asset.name}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="inline-flex items-center gap-1">
                            <span>{getTypeIcon(asset.type)}</span>
                            <span className="capitalize">{asset.type}</span>
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{asset.location}</td>
                        <td className="px-4 py-3">
                          {asset.gpxLinked ? (
                            <Badge variant="outline" className="gap-1 bg-primary/10 text-primary border-primary/20">
                              <Navigation className="w-3 h-3" />
                              Yes
                            </Badge>
                          ) : (
                            <span className="text-xs text-muted-foreground">No</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={`gap-1 ${getStatusColor(asset.status)}`}>
                            {getStatusIcon(asset.status)}
                            {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${
                                  asset.condition >= 80 ? 'bg-green-500' :
                                  asset.condition >= 60 ? 'bg-blue-500' :
                                  asset.condition >= 40 ? 'bg-orange-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${asset.condition}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{asset.condition}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">{asset.lastInspection}</td>
                        <td className="px-4 py-3">
                          <span className={`text-sm ${asset.maintenanceDue === 'Overdue' ? 'text-red-600 font-medium' : ''}`}>
                            {asset.maintenanceDue}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
