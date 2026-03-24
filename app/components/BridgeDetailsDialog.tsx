import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Map,
  MapPin,
  Calendar,
  Ruler,
  Activity,
  FileText,
  Settings,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Eye,
  Edit,
  Save,
  X,
  Camera,
  Users,
  Wrench,
  DollarSign
} from "lucide-react";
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

interface BridgeDetailsDialogProps {
  bridge: Bridge;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BridgeDetailsDialog({ bridge, open, onOpenChange }: BridgeDetailsDialogProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const handleSave = () => {
    toast.success("Bridge details updated successfully");
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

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

  const inspectionHistory = [
    { date: "2025-11-15", type: "Routine", bci: 82, inspector: "John Smith", findings: "Minor surface cracks observed" },
    { date: "2024-11-20", type: "Routine", bci: 84, inspector: "Mary Johnson", findings: "Good overall condition" },
    { date: "2023-11-18", type: "Detailed", bci: 86, inspector: "Robert Brown", findings: "All structural elements in good condition" }
  ];

  const maintenanceHistory = [
    { date: "2025-08-10", type: "Routine Maintenance", description: "Deck waterproofing", cost: 45000, status: "Completed" },
    { date: "2024-05-22", type: "Repair", description: "Joint replacement", cost: 125000, status: "Completed" },
    { date: "2023-03-15", type: "Cleaning", description: "Deck cleaning and painting", cost: 18000, status: "Completed" }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <Map className="size-6 text-white" />
              </div>
              <div>
                <div>{bridge.name}</div>
                <p className="text-sm font-normal text-muted-foreground mt-1">
                  {bridge.bridgeId} • {bridge.roadId}
                </p>
              </div>
            </DialogTitle>
            <div className="flex gap-2">
              {!isEditing ? (
                <Button
                  size="sm"
                  onClick={() => setIsEditing(true)}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <Edit className="size-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <>
                  <Button
                    size="sm"
                    onClick={handleSave}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <Save className="size-4 mr-2" />
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCancel}
                  >
                    <X className="size-4 mr-2" />
                    Cancel
                  </Button>
                </>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          <TabsList className="grid grid-cols-6 w-full">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="structure">Structure</TabsTrigger>
            <TabsTrigger value="condition">Condition</TabsTrigger>
            <TabsTrigger value="inspections">Inspections</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                      <Activity className="size-6 text-green-700" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">BCI Score</p>
                      <p className={`text-2xl font-bold ${getBCIColor(bridge.bci)}`}>{bridge.bci}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl">
                      <CheckCircle className="size-6 text-blue-700" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Condition</p>
                      <p className="text-lg font-bold text-blue-700">{bridge.condition}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl">
                      <Ruler className="size-6 text-purple-700" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Span</p>
                      <p className="text-lg font-bold text-purple-700">{bridge.span}m</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl">
                      <Calendar className="size-6 text-orange-700" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Age</p>
                      <p className="text-lg font-bold text-orange-700">{new Date().getFullYear() - bridge.constructionYear} yrs</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <CardTitle>General Information</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Bridge ID</Label>
                    <Input value={bridge.bridgeId} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Bridge Name</Label>
                    <Input value={bridge.name} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Road ID</Label>
                    <Input value={bridge.roadId} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input value={bridge.location} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Chainage</Label>
                    <Input value={bridge.chainage} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Construction Year</Label>
                    <Input value={bridge.constructionYear} disabled={!isEditing} className="mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <CardTitle>Traffic & Operations</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label>Traffic Volume (AADT)</Label>
                    <Input value={bridge.trafficVolume} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Load Capacity (tons)</Label>
                    <Input value={bridge.loadCapacity} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Vertical Clearance (m)</Label>
                    <Input value={bridge.clearance} disabled={!isEditing} className="mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Structure Tab */}
          <TabsContent value="structure" className="space-y-6 mt-6">
            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <CardTitle>Structural Details</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Bridge Type</Label>
                    {isEditing ? (
                      <Select defaultValue={bridge.bridgeType}>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Concrete Beam">Concrete Beam</SelectItem>
                          <SelectItem value="Steel Truss">Steel Truss</SelectItem>
                          <SelectItem value="Prestressed Concrete">Prestressed Concrete</SelectItem>
                          <SelectItem value="Concrete Slab">Concrete Slab</SelectItem>
                          <SelectItem value="Steel Girder">Steel Girder</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input value={bridge.bridgeType} disabled className="mt-2" />
                    )}
                  </div>
                  <div>
                    <Label>Structure Type</Label>
                    {isEditing ? (
                      <Select defaultValue={bridge.structureType}>
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Single-span">Single-span</SelectItem>
                          <SelectItem value="Multi-span">Multi-span</SelectItem>
                          <SelectItem value="Multi-arch">Multi-arch</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input value={bridge.structureType} disabled className="mt-2" />
                    )}
                  </div>
                  <div>
                    <Label>Total Length (m)</Label>
                    <Input value={bridge.length} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Width (m)</Label>
                    <Input value={bridge.width} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Main Span (m)</Label>
                    <Input value={bridge.span} disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Number of Spans</Label>
                    <Input value={Math.ceil(bridge.length / bridge.span)} disabled className="mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <CardTitle>Foundation & Substructure</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Foundation Type</Label>
                    <Input value="Pile Foundation" disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Number of Piers</Label>
                    <Input value="4" disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Abutment Type</Label>
                    <Input value="Concrete Gravity" disabled={!isEditing} className="mt-2" />
                  </div>
                  <div>
                    <Label>Pier Type</Label>
                    <Input value="Reinforced Concrete Column" disabled={!isEditing} className="mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Condition Tab */}
          <TabsContent value="condition" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Deck Condition</p>
                    <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium border ${getConditionColor(bridge.deckCondition)}`}>
                      {bridge.deckCondition}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Superstructure Condition</p>
                    <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium border ${getConditionColor(bridge.superstructureCondition)}`}>
                      {bridge.superstructureCondition}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Substructure Condition</p>
                    <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium border ${getConditionColor(bridge.substructureCondition)}`}>
                      {bridge.substructureCondition}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <CardTitle>Condition Assessment</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Activity className="size-5 text-green-700" />
                      <div>
                        <p className="font-medium">Bridge Condition Index (BCI)</p>
                        <p className="text-sm text-muted-foreground">Overall structural health rating</p>
                      </div>
                    </div>
                    <div className={`text-3xl font-bold ${getBCIColor(bridge.bci)}`}>
                      {bridge.bci}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="size-5 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-900">Strengths</p>
                          <ul className="text-sm text-blue-700 mt-2 space-y-1 list-disc list-inside">
                            <li>Good overall structural integrity</li>
                            <li>Recent deck waterproofing completed</li>
                            <li>Regular maintenance schedule</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="size-5 text-yellow-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-yellow-900">Areas of Concern</p>
                          <ul className="text-sm text-yellow-700 mt-2 space-y-1 list-disc list-inside">
                            <li>Minor surface cracks on deck</li>
                            <li>Expansion joint wear</li>
                            <li>Pier bearing plate monitoring needed</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inspections Tab */}
          <TabsContent value="inspections" className="space-y-6 mt-6">
            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <div className="flex items-center justify-between">
                  <CardTitle>Inspection History</CardTitle>
                  <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600">
                    <Plus className="size-4 mr-2" />
                    New Inspection
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {inspectionHistory.map((inspection, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:bg-green-50/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg">
                            <Eye className="size-5 text-green-700" />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <p className="font-medium">{inspection.type} Inspection</p>
                              <span className="text-sm text-muted-foreground">{inspection.date}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              Inspector: {inspection.inspector}
                            </p>
                            <p className="text-sm">{inspection.findings}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">BCI Score</p>
                          <p className={`text-2xl font-bold ${getBCIColor(inspection.bci)}`}>{inspection.bci}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Maintenance Tab */}
          <TabsContent value="maintenance" className="space-y-6 mt-6">
            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <div className="flex items-center justify-between">
                  <CardTitle>Maintenance History</CardTitle>
                  <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600">
                    <Plus className="size-4 mr-2" />
                    New Maintenance
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {maintenanceHistory.map((maintenance, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:bg-green-50/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg">
                            <Wrench className="size-5 text-blue-700" />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <p className="font-medium">{maintenance.type}</p>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConditionColor("Excellent")}`}>
                                {maintenance.status}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">{maintenance.date}</p>
                            <p className="text-sm">{maintenance.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Cost</p>
                          <p className="text-lg font-bold text-green-700">${(maintenance.cost / 1000).toFixed(0)}K</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <CardTitle>Upcoming Maintenance</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Calendar className="size-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-900">Scheduled: Q3 2026</p>
                      <p className="text-sm text-yellow-700 mt-1">Expansion joint replacement and deck inspection</p>
                      <p className="text-sm text-yellow-700 mt-1">Estimated cost: $85,000</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6 mt-6">
            <Card className="border-green-200">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
                <div className="flex items-center justify-between">
                  <CardTitle>Bridge Documents</CardTitle>
                  <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600">
                    <Plus className="size-4 mr-2" />
                    Upload Document
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  {[
                    { name: "Design Drawings", date: "1998-03-15", type: "PDF", size: "24.5 MB" },
                    { name: "As-Built Drawings", date: "1998-12-20", type: "PDF", size: "18.2 MB" },
                    { name: "Latest Inspection Report", date: "2025-11-15", type: "PDF", size: "3.8 MB" },
                    { name: "Load Test Results", date: "2020-06-10", type: "PDF", size: "5.1 MB" },
                    { name: "Maintenance Records", date: "2025-08-10", type: "Excel", size: "1.2 MB" },
                    { name: "Structural Analysis", date: "2020-05-15", type: "PDF", size: "12.4 MB" }
                  ].map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-green-50/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg">
                          <FileText className="size-5 text-purple-700" />
                        </div>
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {doc.type} • {doc.size} • {doc.date}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-green-200 hover:bg-green-50">
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
