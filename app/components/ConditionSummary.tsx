import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Route, 
  AlertTriangle, 
  CheckCircle2, 
  MapPin, 
  TrendingDown,
  Activity,
  Download,
  Gauge,
  Construction,
  Eye
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

interface RoadConditionData {
  roadId: string;
  roadName: string;
  segment: string;
  location: string;
  pci: number;
  iri: number;
  rutDepth: number;
  cracking: number;
  potholes: number;
  potholesPercent: number;
  speed: number;
  status: "excellent" | "good" | "fair" | "poor" | "critical";
  lastInspection: string;
  nextInspection: string;
  trafficVolume: string;
}

export function ConditionSummary() {
  const [selectedRoad, setSelectedRoad] = useState("all");
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [selectedCondition, setSelectedCondition] = useState("all");

  // Mock road condition data
  const roadConditions: RoadConditionData[] = [
    {
      roadId: "RD-001",
      roadName: "Main Street",
      segment: "Section A (0-2 km)",
      location: "North District",
      pci: 92,
      iri: 1.8,
      rutDepth: 3,
      cracking: 2,
      potholes: 0,
      potholesPercent: 0,
      speed: 60,
      status: "excellent",
      lastInspection: "2025-02-20",
      nextInspection: "2025-08-20",
      trafficVolume: "High"
    },
    {
      roadId: "RD-002",
      roadName: "Highway 101",
      segment: "Section B (5-10 km)",
      location: "West District",
      pci: 78,
      iri: 3.2,
      rutDepth: 8,
      cracking: 12,
      potholes: 3,
      potholesPercent: 3,
      speed: 80,
      status: "good",
      lastInspection: "2025-02-15",
      nextInspection: "2025-05-15",
      trafficVolume: "Very High"
    },
    {
      roadId: "RD-003",
      roadName: "Park Avenue",
      segment: "Section C (0-3 km)",
      location: "South District",
      pci: 65,
      iri: 4.5,
      rutDepth: 12,
      cracking: 22,
      potholes: 8,
      potholesPercent: 8,
      speed: 50,
      status: "fair",
      lastInspection: "2025-02-10",
      nextInspection: "2025-04-10",
      trafficVolume: "Medium"
    },
    {
      roadId: "RD-004",
      roadName: "Industrial Road",
      segment: "Section D (2-5 km)",
      location: "East District",
      pci: 48,
      iri: 6.8,
      rutDepth: 18,
      cracking: 38,
      potholes: 15,
      potholesPercent: 15,
      speed: 40,
      status: "poor",
      lastInspection: "2025-02-05",
      nextInspection: "2025-03-05",
      trafficVolume: "High"
    },
    {
      roadId: "RD-005",
      roadName: "Old Market Road",
      segment: "Section E (0-1.5 km)",
      location: "Central District",
      pci: 32,
      iri: 9.2,
      rutDepth: 25,
      cracking: 55,
      potholes: 28,
      potholesPercent: 28,
      speed: 30,
      status: "critical",
      lastInspection: "2025-02-01",
      nextInspection: "Overdue",
      trafficVolume: "Medium"
    }
  ];

  // Trend data for PCI over time
  const pciTrendData = [
    { month: "Aug", avgPci: 72 },
    { month: "Sep", avgPci: 70 },
    { month: "Oct", avgPci: 68 },
    { month: "Nov", avgPci: 67 },
    { month: "Dec", avgPci: 65 },
    { month: "Jan", avgPci: 64 },
    { month: "Feb", avgPci: 63 }
  ];

  // Defect distribution data
  const defectData = [
    { type: "Potholes", count: 54, severity: "High" },
    { type: "Cracking", count: 129, severity: "Medium" },
    { type: "Rutting", count: 66, severity: "Medium" },
    { type: "Edge Break", count: 42, severity: "Low" },
    { type: "Patches", count: 88, severity: "Low" }
  ];

  // Radar chart data for road condition parameters
  const getRadarData = (road: RoadConditionData) => [
    { parameter: "Surface", value: road.pci, fullMark: 100 },
    { parameter: "Smoothness", value: Math.max(0, 100 - (road.iri * 10)), fullMark: 100 },
    { parameter: "Structure", value: Math.max(0, 100 - (road.rutDepth * 3)), fullMark: 100 },
    { parameter: "Safety", value: Math.max(0, 100 - (road.cracking * 2)), fullMark: 100 },
    { parameter: "Integrity", value: Math.max(0, 100 - (road.potholes * 5)), fullMark: 100 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "good":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      case "fair":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "poor":
        return "bg-orange-500/10 text-orange-700 border-orange-500/20";
      case "critical":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const getStatusIcon = (status: string) => {
    if (status === "excellent" || status === "good") {
      return <CheckCircle2 className="w-4 h-4" />;
    }
    return <AlertTriangle className="w-4 h-4" />;
  };

  const getPCICategory = (pci: number) => {
    if (pci >= 85) return { label: "Excellent", color: "text-green-600" };
    if (pci >= 70) return { label: "Good", color: "text-blue-600" };
    if (pci >= 55) return { label: "Fair", color: "text-yellow-600" };
    if (pci >= 40) return { label: "Poor", color: "text-orange-600" };
    return { label: "Critical", color: "text-red-600" };
  };

  // Calculate summary statistics
  const avgPCI = Math.round(roadConditions.reduce((sum, r) => sum + r.pci, 0) / roadConditions.length);
  const excellentRoads = roadConditions.filter(r => r.pci >= 85).length;
  const criticalRoads = roadConditions.filter(r => r.status === "critical" || r.status === "poor").length;
  const totalPotholes = roadConditions.reduce((sum, r) => sum + r.potholes, 0);

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Condition Summary</h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive pavement condition analysis and tracking
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export Condition Report
        </Button>
      </div>

      {/* Detailed Road Condition Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="w-5 h-5 text-primary" />
            Detailed Road Condition Assessment
          </CardTitle>
          <CardDescription>
            Comprehensive condition data for all road segments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="table" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="table">Table View</TabsTrigger>
              <TabsTrigger value="analysis">Analysis View</TabsTrigger>
            </TabsList>
            
            <TabsContent value="table" className="mt-4">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Road ID</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Segment</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">PCI</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">IRI (m/km)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Rut Depth</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Cracking %</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Potholes %</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Speed</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Next Inspection</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roadConditions.map((road) => {
                      const pciCategory = getPCICategory(road.pci);
                      return (
                        <tr key={road.roadId} className="border-b hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium">{road.roadId}</td>
                          <td className="px-4 py-3 text-sm">{road.roadName}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">{road.segment}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-semibold ${pciCategory.color}`}>
                                {road.pci}
                              </span>
                              <span className="text-xs text-muted-foreground">({pciCategory.label})</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm">{road.iri.toFixed(1)}</td>
                          <td className="px-4 py-3 text-sm">{road.rutDepth} mm</td>
                          <td className="px-4 py-3 text-sm">{road.cracking}%</td>
                          <td className="px-4 py-3 text-sm">{road.potholesPercent}%</td>
                          <td className="px-4 py-3 text-sm">{road.speed} km/h</td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className={`gap-1 ${getStatusColor(road.status)}`}>
                              {getStatusIcon(road.status)}
                              {road.status.charAt(0).toUpperCase() + road.status.slice(1)}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`text-sm ${road.nextInspection === 'Overdue' ? 'text-red-600 font-medium' : ''}`}>
                              {road.nextInspection}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="analysis" className="mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {roadConditions.map((road) => (
                  <Card key={road.roadId} className="overflow-hidden">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">{road.roadName}</CardTitle>
                          <CardDescription className="text-xs mt-1">{road.segment}</CardDescription>
                        </div>
                        <Badge variant="outline" className={getStatusColor(road.status)}>
                          {road.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart data={getRadarData(road)}>
                            <PolarGrid stroke="#e5e7eb" />
                            <PolarAngleAxis dataKey="parameter" tick={{ fontSize: 11 }} />
                            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
                            <Radar 
                              key={`radar-${road.roadId}`}
                              name="Condition" 
                              dataKey="value" 
                              stroke="#22c55e" 
                              fill="#22c55e" 
                              fillOpacity={0.6} 
                            />
                            <Tooltip />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="mt-4 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">PCI Score:</span>
                          <span className="font-semibold">{road.pci}/100</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Traffic:</span>
                          <Badge variant="secondary" className="text-xs">{road.trafficVolume}</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Inspection:</span>
                          <span className="text-xs">{road.lastInspection}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Condition Index Guide */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-primary" />
            Pavement Condition Index (PCI) Guide
          </CardTitle>
          <CardDescription>
            Understanding PCI ratings and what they mean
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <h4 className="font-semibold text-green-900">Excellent</h4>
              </div>
              <p className="text-sm text-green-700 mb-2">PCI: 85-100</p>
              <p className="text-xs text-green-600">No maintenance required. Regular monitoring only.</p>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-blue-900">Good</h4>
              </div>
              <p className="text-sm text-blue-700 mb-2">PCI: 70-84</p>
              <p className="text-xs text-blue-600">Minor maintenance. Preventive measures recommended.</p>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-yellow-600" />
                <h4 className="font-semibold text-yellow-900">Fair</h4>
              </div>
              <p className="text-sm text-yellow-700 mb-2">PCI: 55-69</p>
              <p className="text-xs text-yellow-600">Moderate maintenance needed. Plan repairs.</p>
            </div>

            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <h4 className="font-semibold text-orange-900">Poor</h4>
              </div>
              <p className="text-sm text-orange-700 mb-2">PCI: 40-54</p>
              <p className="text-xs text-orange-600">Major repairs required. Schedule soon.</p>
            </div>

            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h4 className="font-semibold text-red-900">Critical</h4>
              </div>
              <p className="text-sm text-red-700 mb-2">PCI: 0-39</p>
              <p className="text-xs text-red-600">Immediate action required. Safety hazard.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
