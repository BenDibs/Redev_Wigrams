import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  MapIcon, 
  Layers, 
  Route, 
  Circle, 
  Droplet, 
  Map,
  Eye,
  EyeOff,
  ZoomIn,
  ZoomOut,
  Locate,
  ChevronDown,
  ChevronUp,
  Download,
  FileImage,
  FileText,
  Ruler,
  X,
  Save,
  FileDown,
  Settings,
  Crosshair,
  Square,
  Trash2,
  Plus,
  AlertCircle,
  GitMerge,
  Maximize2,
  Minimize2,
  Navigation
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { MapView } from "./MapView";
import type L from "leaflet";

export function GIS() {
  const [activeLayers, setActiveLayers] = useState<string[]>(["roads"]);
  const [mapLoaded, setMapLoaded] = useState(true);
  const [isMapLayersOpen, setIsMapLayersOpen] = useState(true);
  const [isActiveLayersOpen, setIsActiveLayersOpen] = useState(true);
  const [isMapStatsOpen, setIsMapStatsOpen] = useState(true);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [measureModalOpen, setMeasureModalOpen] = useState(false);
  const [analysisModalOpen, setAnalysisModalOpen] = useState(false);
  const [isMapMaximized, setIsMapMaximized] = useState(false);
  const [mapInstance, setMapInstance] = useState<L.Map | null>(null);
  
  // Export modal state
  const [exportFormat, setExportFormat] = useState("png");
  const [exportResolution, setExportResolution] = useState("300");
  const [paperSize, setPaperSize] = useState("A4");
  const [orientation, setOrientation] = useState("landscape");
  const [includeLegend, setIncludeLegend] = useState(true);
  const [includeScale, setIncludeScale] = useState(true);
  const [includeTitle, setIncludeTitle] = useState(true);
  const [includeNorthArrow, setIncludeNorthArrow] = useState(true);
  const [includeCoordinates, setIncludeCoordinates] = useState(true);
  const [exportFileName, setExportFileName] = useState("ghana_road_network_map");
  
  // Measurement modal state
  const [measurementType, setMeasurementType] = useState("distance");
  const [measureUnit, setMeasureUnit] = useState("km");
  const [measurementMode, setMeasurementMode] = useState("single");
  const [measurements, setMeasurements] = useState<Array<{
    id: string;
    type: string;
    value: string;
    unit: string;
    timestamp: string;
  }>>([
    { id: "1", type: "distance", value: "12.5", unit: "km", timestamp: "2026-03-03 10:30" },
    { id: "2", type: "area", value: "450.2", unit: "km²", timestamp: "2026-03-03 11:15" }
  ]);
  const [currentMeasurement, setCurrentMeasurement] = useState("0.00");
  const [measurementLabel, setMeasurementLabel] = useState("");
  
  // Analysis modal state
  const [analysisType, setAnalysisType] = useState("buffer");
  const [analysisLayer, setAnalysisLayer] = useState("roads");
  const [bufferDistance, setBufferDistance] = useState("500");
  const [bufferUnit, setBufferUnit] = useState("m");
  const [analysisOutputName, setAnalysisOutputName] = useState("");
  const [clipLayer, setClipLayer] = useState("");
  const [intersectLayer, setIntersectLayer] = useState("");

  const layers = [
    {
      id: "roads",
      name: "Road Network",
      icon: Route,
      color: "bg-blue-500",
      description: "All road infrastructure from OSM"
    },
    {
      id: "functional",
      name: "Functional Classification",
      icon: Layers,
      color: "bg-purple-500",
      description: "Highway, primary, secondary roads"
    },
    {
      id: "condition",
      name: "Road Condition",
      icon: MapIcon,
      color: "bg-green-500",
      description: "Good, fair, poor condition ratings"
    },
    {
      id: "nodes",
      name: "Network Nodes",
      icon: Circle,
      color: "bg-orange-500",
      description: "Junctions and intersections"
    },
    {
      id: "drainage",
      name: "Drainage Systems",
      icon: Droplet,
      color: "bg-cyan-500",
      description: "Culverts and drainage infrastructure"
    },
    {
      id: "bridges",
      name: "Bridges",
      icon: Map,
      color: "bg-red-500",
      description: "Bridge structures and crossings"
    },
    {
      id: "collection-route",
      name: "Data Collection Route",
      icon: Navigation,
      color: "bg-violet-500",
      description: "Survey routes with waypoints and directions"
    }
  ];

  const toggleLayer = (layerId: string) => {
    setActiveLayers(prev => {
      if (prev.includes(layerId)) {
        toast.info(`${layers.find(l => l.id === layerId)?.name} layer hidden`);
        return prev.filter(id => id !== layerId);
      } else {
        toast.success(`${layers.find(l => l.id === layerId)?.name} layer shown`);
        return [...prev, layerId];
      }
    });
  };

  const isLayerActive = (layerId: string) => activeLayers.includes(layerId);

  const handleStartMeasurement = () => {
    const newValue = (Math.random() * 50).toFixed(2);
    setCurrentMeasurement(newValue);
    toast.info("Measurement tool activated", {
      description: "Click on the map to start measuring"
    });
  };

  const handleSaveMeasurement = () => {
    if (!currentMeasurement || parseFloat(currentMeasurement) === 0) {
      toast.error("No measurement to save");
      return;
    }

    const newMeasurement = {
      id: String(measurements.length + 1),
      type: measurementType,
      value: currentMeasurement,
      unit: measureUnit,
      timestamp: new Date().toLocaleString('en-GB', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setMeasurements([...measurements, newMeasurement]);
    toast.success("Measurement saved");
    setCurrentMeasurement("0.00");
    setMeasurementLabel("");
  };

  const handleDeleteMeasurement = (id: string) => {
    setMeasurements(measurements.filter(m => m.id !== id));
    toast.success("Measurement deleted");
  };

  const handleRunAnalysis = () => {
    if (!analysisOutputName) {
      toast.error("Please enter an output layer name");
      return;
    }

    toast.success("Spatial Analysis Started", {
      description: `Running ${analysisType} analysis on ${layers.find(l => l.id === analysisLayer)?.name}`
    });

    setTimeout(() => {
      toast.success("Analysis Complete", {
        description: `Output layer "${analysisOutputName}" has been created`
      });
      setAnalysisModalOpen(false);
    }, 2000);
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Geographic Information System (GIS)</h1>
          <p className="text-muted-foreground mt-1">
            Interactive mapping and spatial analysis of road infrastructure
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => toast.info("Zooming in...")}>
            <ZoomIn className="w-4 h-4" />
            Zoom In
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => toast.info("Zooming out...")}>
            <ZoomOut className="w-4 h-4" />
            Zoom Out
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => toast.info("View reset to default extent")}>
            <Locate className="w-4 h-4" />
            Reset View
          </Button>
        </div>
      </div>

      {/* Map and Controls Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Layer Controls */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader className="relative">
              <CardTitle className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" />
                Map Layers
              </CardTitle>
              <CardDescription>
                Toggle layers to customize map view
              </CardDescription>
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-2 h-8 w-8 p-0"
                onClick={() => setIsMapLayersOpen(!isMapLayersOpen)}
              >
                {isMapLayersOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </Button>
            </CardHeader>
            {isMapLayersOpen && (
              <CardContent className="space-y-2 max-h-96 overflow-y-auto">
                {layers.map((layer) => {
                  const Icon = layer.icon;
                  const isActive = isLayerActive(layer.id);
                  
                  return (
                    <button
                      key={layer.id}
                      onClick={() => toggleLayer(layer.id)}
                      className={`w-full p-3 rounded-lg border transition-all duration-200 ${
                        isActive 
                          ? 'bg-primary/10 border-primary shadow-sm' 
                          : 'bg-muted/30 border-border hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 ${layer.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">{layer.name}</span>
                            {isActive ? (
                              <Eye className="w-4 h-4 text-primary" />
                            ) : (
                              <EyeOff className="w-4 h-4 text-muted-foreground" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{layer.description}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            )}
          </Card>

          {/* Layer Legend */}
          <Card>
            <CardHeader className="relative">
              <CardTitle className="text-sm">Active Layers</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-2 h-8 w-8 p-0"
                onClick={() => setIsActiveLayersOpen(!isActiveLayersOpen)}
              >
                {isActiveLayersOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </Button>
            </CardHeader>
            {isActiveLayersOpen && (
              <CardContent className="space-y-2">
                {activeLayers.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No layers active</p>
                ) : (
                  activeLayers.map(layerId => {
                    const layer = layers.find(l => l.id === layerId);
                    if (!layer) return null;
                    return (
                      <div key={layerId} className="flex items-center gap-2">
                        <div className={`w-3 h-3 ${layer.color} rounded`} />
                        <span className="text-xs">{layer.name}</span>
                      </div>
                    );
                  })
                )}
              </CardContent>
            )}
          </Card>

          {/* Map Statistics */}
          <Card>
            <CardHeader className="relative">
              <CardTitle className="text-sm">Map Statistics</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-2 h-8 w-8 p-0"
                onClick={() => setIsMapStatsOpen(!isMapStatsOpen)}
              >
                {isMapStatsOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </Button>
            </CardHeader>
            {isMapStatsOpen && (
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Total Road Length</p>
                  <p className="text-lg font-semibold">67,854 km</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Network Nodes</p>
                  <p className="text-lg font-semibold">12,456</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Bridges</p>
                  <p className="text-lg font-semibold">847</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Drainage Systems</p>
                  <p className="text-lg font-semibold">3,241</p>
                </div>
              </CardContent>
            )}
          </Card>
        </div>

        {/* Map Display */}
        <div className="lg:col-span-3">
          <Card className="h-[800px]">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Ghana Road Network Map</CardTitle>
                  <CardDescription>OpenStreetMap data with road infrastructure overlay</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                    Map Active
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={() => setIsMapMaximized(true)}
                  >
                    <Maximize2 className="w-4 h-4" />
                    Maximize
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-[calc(100%-80px)] p-0 relative">
              {/* Leaflet Map */}
              <MapView activeLayers={activeLayers} onMapReady={(map) => setMapInstance(map)} />
              
              {/* Map Overlay Info */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 max-w-xs z-[1000]">
                <div className="flex items-center gap-2 mb-2">
                  <MapIcon className="w-4 h-4 text-primary" />
                  <span className="font-medium text-sm">Map Information</span>
                </div>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p>• Coverage: Ghana (West Africa)</p>
                  <p>• Zoom level: 7</p>
                  <p>• Coordinates: 7.95°N, 1.02°W</p>
                  <p>• Data source: OpenStreetMap</p>
                  <p>• Active layers: {activeLayers.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Map Maximize Dialog */}
      <Dialog open={isMapMaximized} onOpenChange={setIsMapMaximized}>
        <DialogContent className="max-w-[98vw] max-h-[98vh] h-[98vh] p-0" aria-describedby="maximized-map-description">
          <span id="maximized-map-description" className="sr-only">Maximized view of the Ghana Road Network Map</span>
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h2 className="text-xl font-semibold">Ghana Road Network Map - Maximized View</h2>
                <p className="text-sm text-muted-foreground">OpenStreetMap with infrastructure layers</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                  {activeLayers.length} Layers Active
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => setIsMapMaximized(false)}
                >
                  <Minimize2 className="w-4 h-4" />
                  Minimize
                </Button>
              </div>
            </div>
            
            <div className="flex-1 relative">
              <MapView activeLayers={activeLayers} onMapReady={(map) => setMapInstance(map)} />
              
              {/* Overlay Info in Maximized View */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 max-w-xs z-[1000]">
                <div className="flex items-center gap-2 mb-2">
                  <MapIcon className="w-4 h-4 text-primary" />
                  <span className="font-medium text-sm">Map Information</span>
                </div>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p>• Coverage: Ghana (West Africa)</p>
                  <p>• Zoom level: 7</p>
                  <p>• Coordinates: 7.95°N, 1.02°W</p>
                  <p>• Data source: OpenStreetMap</p>
                  <p>• Active layers: {activeLayers.length}</p>
                </div>
              </div>

              {/* Quick Layer Toggle in Maximized View */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 max-w-xs z-[1000]">
                <h3 className="text-sm font-semibold mb-2">Quick Layer Toggle</h3>
                <div className="space-y-2">
                  {layers.map((layer) => {
                    const Icon = layer.icon;
                    const isActive = isLayerActive(layer.id);
                    return (
                      <button
                        key={layer.id}
                        onClick={() => toggleLayer(layer.id)}
                        className={`w-full flex items-center gap-2 p-2 rounded text-sm transition-all ${
                          isActive
                            ? 'bg-primary/10 text-primary'
                            : 'bg-muted/30 hover:bg-muted/50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="flex-1 text-left">{layer.name}</span>
                        {isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setExportModalOpen(true)}>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <FileDown className="w-4 h-4 text-primary" />
              Export Map
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Download current map view as image or PDF</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setMeasureModalOpen(true)}>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Ruler className="w-4 h-4 text-primary" />
              Measure Distance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Measure distances and areas on the map</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setAnalysisModalOpen(true)}>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              Spatial Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Perform advanced spatial analysis operations</p>
          </CardContent>
        </Card>
      </div>

      {/* Export Map Modal */}
      <Dialog open={exportModalOpen} onOpenChange={setExportModalOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileDown className="w-5 h-5 text-primary" />
              Export Map
            </DialogTitle>
            <DialogDescription>
              Configure export settings and download the current map view
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="format" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="format">Format & Size</TabsTrigger>
              <TabsTrigger value="elements">Map Elements</TabsTrigger>
              <TabsTrigger value="output">Output Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="format" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="format">
                    Export Format <span className="text-red-500">*</span>
                  </Label>
                  <Select value={exportFormat} onValueChange={setExportFormat}>
                    <SelectTrigger id="format">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="png">PNG Image</SelectItem>
                      <SelectItem value="jpg">JPEG Image</SelectItem>
                      <SelectItem value="pdf">PDF Document</SelectItem>
                      <SelectItem value="svg">SVG Vector</SelectItem>
                      <SelectItem value="shp">Shapefile (SHP)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paperSize">Paper Size</Label>
                  <Select value={paperSize} onValueChange={setPaperSize}>
                    <SelectTrigger id="paperSize">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A4">A4 (210 x 297 mm)</SelectItem>
                      <SelectItem value="A3">A3 (297 x 420 mm)</SelectItem>
                      <SelectItem value="Letter">Letter (8.5 x 11 in)</SelectItem>
                      <SelectItem value="Legal">Legal (8.5 x 14 in)</SelectItem>
                      <SelectItem value="Tabloid">Tabloid (11 x 17 in)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="resolution">Resolution (DPI)</Label>
                  <Select value={exportResolution} onValueChange={setExportResolution}>
                    <SelectTrigger id="resolution">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="72">72 DPI (Screen)</SelectItem>
                      <SelectItem value="150">150 DPI (Draft Print)</SelectItem>
                      <SelectItem value="300">300 DPI (Print Quality)</SelectItem>
                      <SelectItem value="600">600 DPI (High Quality)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="orientation">Orientation</Label>
                  <Select value={orientation} onValueChange={setOrientation}>
                    <SelectTrigger id="orientation">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="landscape">Landscape</SelectItem>
                      <SelectItem value="portrait">Portrait</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <FileImage className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-blue-700">
                    <p className="font-medium">Format Recommendations</p>
                    <ul className="mt-1 space-y-0.5">
                      <li>• PNG: Best for web use and presentations</li>
                      <li>• PDF: Ideal for printing and archiving</li>
                      <li>• SVG: Vector format for scalable graphics</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="elements" className="space-y-4 mt-4">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Include Map Elements</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="includeLegend"
                        checked={includeLegend}
                        onCheckedChange={(checked) => setIncludeLegend(checked as boolean)}
                      />
                      <Label htmlFor="includeLegend" className="cursor-pointer">
                        Layer Legend
                      </Label>
                    </div>
                    <Badge variant="outline">Recommended</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="includeScale"
                        checked={includeScale}
                        onCheckedChange={(checked) => setIncludeScale(checked as boolean)}
                      />
                      <Label htmlFor="includeScale" className="cursor-pointer">
                        Scale Bar
                      </Label>
                    </div>
                    <Badge variant="outline">Recommended</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="includeTitle"
                        checked={includeTitle}
                        onCheckedChange={(checked) => setIncludeTitle(checked as boolean)}
                      />
                      <Label htmlFor="includeTitle" className="cursor-pointer">
                        Map Title
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="includeNorthArrow"
                        checked={includeNorthArrow}
                        onCheckedChange={(checked) => setIncludeNorthArrow(checked as boolean)}
                      />
                      <Label htmlFor="includeNorthArrow" className="cursor-pointer">
                        North Arrow
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="includeCoordinates"
                        checked={includeCoordinates}
                        onCheckedChange={(checked) => setIncludeCoordinates(checked as boolean)}
                      />
                      <Label htmlFor="includeCoordinates" className="cursor-pointer">
                        Coordinate Grid
                      </Label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <Map className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-green-700">
                    <p className="font-medium">Active Layers</p>
                    <p className="mt-1">{activeLayers.length} layer(s) will be included in the export</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="output" className="space-y-4 mt-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fileName">
                    File Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="fileName"
                    value={exportFileName}
                    onChange={(e) => setExportFileName(e.target.value)}
                    placeholder="e.g., ghana_road_network_map"
                  />
                  <p className="text-xs text-muted-foreground">
                    The file extension will be added automatically
                  </p>
                </div>

                <div className="bg-muted/50 border rounded-lg p-4 space-y-3">
                  <h4 className="text-sm font-semibold">Export Summary</h4>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-muted-foreground">Format</p>
                      <p className="font-medium">{exportFormat.toUpperCase()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Paper Size</p>
                      <p className="font-medium">{paperSize}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Orientation</p>
                      <p className="font-medium capitalize">{orientation}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Resolution</p>
                      <p className="font-medium">{exportResolution} DPI</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-muted-foreground">File Name</p>
                      <p className="font-medium font-mono">{exportFileName}.{exportFormat}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <Settings className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-xs text-amber-700">
                      <p className="font-medium">Export Tips</p>
                      <ul className="mt-1 space-y-0.5">
                        <li>• Higher DPI values create larger files</li>
                        <li>• PDF format preserves all layers and elements</li>
                        <li>• Current map extent will be used for export</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setExportModalOpen(false);
                setExportFileName("ghana_road_network_map");
              }}
            >
              Cancel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={() => {
                if (!exportFileName) {
                  toast.error("Please enter a file name");
                  return;
                }
                toast.success("Map Export Started", {
                  description: `Exporting ${exportFileName}.${exportFormat} in ${exportResolution} DPI`
                });
                setExportModalOpen(false);
              }}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Map
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Measure Distance Modal */}
      <Dialog open={measureModalOpen} onOpenChange={setMeasureModalOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Ruler className="w-5 h-5 text-primary" />
              Measure Distance & Area
            </DialogTitle>
            <DialogDescription>
              Interactive measurement tools for distances and areas on the map
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Measurement Tool Controls */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="measurementType">Measurement Type</Label>
                <Select value={measurementType} onValueChange={setMeasurementType}>
                  <SelectTrigger id="measurementType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="distance">Distance</SelectItem>
                    <SelectItem value="area">Area</SelectItem>
                    <SelectItem value="perimeter">Perimeter</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="measureUnit">Unit</Label>
                <Select value={measureUnit} onValueChange={setMeasureUnit}>
                  <SelectTrigger id="measureUnit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {measurementType === "area" ? (
                      <>
                        <SelectItem value="km²">Square Kilometers (km²)</SelectItem>
                        <SelectItem value="m²">Square Meters (m²)</SelectItem>
                        <SelectItem value="ha">Hectares (ha)</SelectItem>
                      </>
                    ) : (
                      <>
                        <SelectItem value="km">Kilometers (km)</SelectItem>
                        <SelectItem value="m">Meters (m)</SelectItem>
                        <SelectItem value="mi">Miles (mi)</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="measurementMode">Mode</Label>
                <Select value={measurementMode} onValueChange={setMeasurementMode}>
                  <SelectTrigger id="measurementMode">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single Measurement</SelectItem>
                    <SelectItem value="continuous">Continuous Mode</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Current Measurement Display */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Crosshair className="w-5 h-5 text-blue-600" />
                  <h3 className="text-sm font-semibold text-blue-900">Current Measurement</h3>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleStartMeasurement}
                  className="gap-1"
                >
                  <Plus className="w-3 h-3" />
                  Start
                </Button>
              </div>
              
              <div className="bg-white/70 rounded-md p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Value:</span>
                  <span className="text-2xl font-bold text-blue-900">{currentMeasurement} {measureUnit}</span>
                </div>
              </div>

              {parseFloat(currentMeasurement) > 0 && (
                <div className="mt-3 flex gap-2">
                  <Input
                    placeholder="Label (optional)"
                    value={measurementLabel}
                    onChange={(e) => setMeasurementLabel(e.target.value)}
                    className="text-xs"
                  />
                  <Button
                    size="sm"
                    onClick={handleSaveMeasurement}
                    className="bg-green-600 hover:bg-green-700 gap-1"
                  >
                    <Save className="w-3 h-3" />
                    Save
                  </Button>
                </div>
              )}
            </div>

            {/* Saved Measurements */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Saved Measurements</h3>
                <Badge variant="outline">{measurements.length} total</Badge>
              </div>

              {measurements.length > 0 ? (
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-3 py-2 text-left text-xs font-medium">Type</th>
                        <th className="px-3 py-2 text-left text-xs font-medium">Value</th>
                        <th className="px-3 py-2 text-left text-xs font-medium">Timestamp</th>
                        <th className="px-3 py-2 text-center text-xs font-medium w-16">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {measurements.map((measurement, index) => (
                        <tr key={measurement.id} className={`border-b last:border-0 ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}>
                          <td className="px-3 py-2 text-sm capitalize">{measurement.type}</td>
                          <td className="px-3 py-2 text-sm font-medium">{measurement.value} {measurement.unit}</td>
                          <td className="px-3 py-2 text-xs text-muted-foreground">{measurement.timestamp}</td>
                          <td className="px-3 py-2 text-center">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteMeasurement(measurement.id)}
                              className="h-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="border border-dashed rounded-lg p-8 text-center">
                  <Ruler className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No saved measurements</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Use the measurement tool and save your results
                  </p>
                </div>
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-blue-700">
                  <p className="font-medium">Measurement Tips</p>
                  <ul className="mt-1 space-y-0.5">
                    <li>• Click on the map to place measurement points</li>
                    <li>• Double-click to complete the measurement</li>
                    <li>• Measurements are calculated using geodesic distance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setMeasureModalOpen(false)}>
              Close
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setCurrentMeasurement("0.00");
                setMeasurementLabel("");
                toast.info("Measurement cleared");
              }}
            >
              <X className="w-4 h-4 mr-2" />
              Clear Current
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Spatial Analysis Modal */}
      <Dialog open={analysisModalOpen} onOpenChange={setAnalysisModalOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              Spatial Analysis
            </DialogTitle>
            <DialogDescription>
              Perform advanced spatial analysis operations on map layers
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Analysis Type Selection */}
            <div className="space-y-3">
              <Label>Analysis Type <span className="text-red-500">*</span></Label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setAnalysisType("buffer")}
                  className={`p-4 border rounded-lg transition-all ${
                    analysisType === "buffer"
                      ? 'bg-primary/10 border-primary'
                      : 'bg-muted/30 hover:bg-muted/50'
                  }`}
                >
                  <Circle className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Buffer</p>
                  <p className="text-xs text-muted-foreground mt-1">Create buffer zones</p>
                </button>

                <button
                  onClick={() => setAnalysisType("clip")}
                  className={`p-4 border rounded-lg transition-all ${
                    analysisType === "clip"
                      ? 'bg-primary/10 border-primary'
                      : 'bg-muted/30 hover:bg-muted/50'
                  }`}
                >
                  <Square className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Clip</p>
                  <p className="text-xs text-muted-foreground mt-1">Clip to boundary</p>
                </button>

                <button
                  onClick={() => setAnalysisType("intersect")}
                  className={`p-4 border rounded-lg transition-all ${
                    analysisType === "intersect"
                      ? 'bg-primary/10 border-primary'
                      : 'bg-muted/30 hover:bg-muted/50'
                  }`}
                >
                  <GitMerge className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Intersect</p>
                  <p className="text-xs text-muted-foreground mt-1">Find overlaps</p>
                </button>
              </div>
            </div>

            {/* Input Layer Selection */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="analysisLayer">
                  Input Layer <span className="text-red-500">*</span>
                </Label>
                <Select value={analysisLayer} onValueChange={setAnalysisLayer}>
                  <SelectTrigger id="analysisLayer">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {layers.map(layer => (
                      <SelectItem key={layer.id} value={layer.id}>
                        {layer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="analysisOutputName">
                  Output Layer Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="analysisOutputName"
                  value={analysisOutputName}
                  onChange={(e) => setAnalysisOutputName(e.target.value)}
                  placeholder="e.g., roads_buffer_500m"
                />
              </div>
            </div>

            {/* Analysis Parameters */}
            {analysisType === "buffer" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bufferDistance">
                    Buffer Distance <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="bufferDistance"
                    type="number"
                    value={bufferDistance}
                    onChange={(e) => setBufferDistance(e.target.value)}
                    placeholder="e.g., 500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bufferUnit">Unit</Label>
                  <Select value={bufferUnit} onValueChange={setBufferUnit}>
                    <SelectTrigger id="bufferUnit">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="m">Meters (m)</SelectItem>
                      <SelectItem value="km">Kilometers (km)</SelectItem>
                      <SelectItem value="ft">Feet (ft)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {analysisType === "clip" && (
              <div className="space-y-2">
                <Label htmlFor="clipLayer">
                  Clip Boundary Layer <span className="text-red-500">*</span>
                </Label>
                <Select value={clipLayer} onValueChange={setClipLayer}>
                  <SelectTrigger id="clipLayer">
                    <SelectValue placeholder="Select clip boundary layer" />
                  </SelectTrigger>
                  <SelectContent>
                    {layers.map(layer => (
                      <SelectItem key={layer.id} value={layer.id}>
                        {layer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {analysisType === "intersect" && (
              <div className="space-y-2">
                <Label htmlFor="intersectLayer">
                  Intersect Layer <span className="text-red-500">*</span>
                </Label>
                <Select value={intersectLayer} onValueChange={setIntersectLayer}>
                  <SelectTrigger id="intersectLayer">
                    <SelectValue placeholder="Select intersect layer" />
                  </SelectTrigger>
                  <SelectContent>
                    {layers.map(layer => (
                      <SelectItem key={layer.id} value={layer.id}>
                        {layer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Analysis Summary */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-start gap-2 mb-3">
                <Settings className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-purple-900">Analysis Configuration</h4>
                  <p className="text-xs text-purple-700 mt-0.5">Review your analysis settings</p>
                </div>
              </div>

              <div className="bg-white/70 rounded-md p-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium capitalize">{analysisType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Input Layer:</span>
                  <span className="font-medium">{layers.find(l => l.id === analysisLayer)?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Output Name:</span>
                  <span className="font-medium">{analysisOutputName || "Not specified"}</span>
                </div>
                {analysisType === "buffer" && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Buffer:</span>
                    <span className="font-medium">{bufferDistance} {bufferUnit}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-amber-700">
                  <p className="font-medium">Analysis Notes</p>
                  <ul className="mt-1 space-y-0.5">
                    <li>• Analysis may take several seconds for large datasets</li>
                    <li>• Output layer will be added to the map automatically</li>
                    <li>• Results can be exported after analysis completes</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setAnalysisModalOpen(false);
                setAnalysisOutputName("");
              }}
            >
              Cancel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={handleRunAnalysis}
              disabled={!analysisOutputName || !analysisLayer}
            >
              <Settings className="w-4 h-4 mr-2" />
              Run Analysis
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
