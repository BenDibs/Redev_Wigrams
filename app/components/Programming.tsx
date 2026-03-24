import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  Plus, 
  Download,
  Upload,
  CheckCircle2,
  XCircle,
  Settings,
  DollarSign,
  FileText,
  AlertTriangle,
  Database,
  BarChart3,
  RefreshCw,
  Send,
  TrendingUp,
  Calendar,
  ArrowLeft,
  Check,
  Loader2
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { GlobalBreadcrumb, type BreadcrumbItem } from "./GlobalBreadcrumb";

interface Segment {
  roadCode: string;
  roadName: string;
  linkSection: string;
  currentPCI: number;
  predictedPCI: number;
  trafficClass: string;
  length: number;
  selected: boolean;
}

interface Treatment {
  year: number;
  treatmentStandard: string;
  triggerReason: string;
  lifeExtension: number;
  priorityScore: number;
  status: "Candidate" | "Forced" | "Deferred";
  cost: number;
}

interface CostItem {
  treatmentCode: string;
  workItemCode: string;
  workDescription: string;
  unitOfMeasure: string;
  quantityFormula: string;
  quantity: number;
  unitCost: number;
  subtotal: number;
}

interface Trigger {
  parameter: string;
  conditionValue: number;
  threshold: number;
  severity: "Low" | "Medium" | "High" | "Critical";
  triggered: boolean;
}

export function Programming() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("segments");
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);
  const [selectedTreatment, setSelectedTreatment] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Dialog states
  const [showAddSegmentDialog, setShowAddSegmentDialog] = useState(false);
  const [showAssignTreatmentDialog, setShowAssignTreatmentDialog] = useState(false);
  const [showForceYearDialog, setShowForceYearDialog] = useState(false);
  const [showOverrideQuantityDialog, setShowOverrideQuantityDialog] = useState(false);
  const [showInflationDialog, setShowInflationDialog] = useState(false);
  const [showOverrideTriggerDialog, setShowOverrideTriggerDialog] = useState(false);
  const [showJustificationDialog, setShowJustificationDialog] = useState(false);
  const [showStrategyDialog, setShowStrategyDialog] = useState(false);

  // Form states
  const [newRoadCode, setNewRoadCode] = useState("");
  const [newRoadName, setNewRoadName] = useState("");
  const [selectedTreatmentYear, setSelectedTreatmentYear] = useState("2025");
  const [selectedStandard, setSelectedStandard] = useState("");
  const [forceYear, setForceYear] = useState("2025");
  const [inflationRate, setInflationRate] = useState("3.5");
  const [justificationNote, setJustificationNote] = useState("");
  const [selectedStrategy, setSelectedStrategy] = useState("");

  // Mock data for segments
  const segments: Segment[] = [
    {
      roadCode: "RD-001",
      roadName: "Main Highway A",
      linkSection: "L02/S03/SS05",
      currentPCI: 42,
      predictedPCI: 28,
      trafficClass: "High",
      length: 2.5,
      selected: true
    },
    {
      roadCode: "RD-002",
      roadName: "Central Avenue",
      linkSection: "L01/S02/SS01",
      currentPCI: 65,
      predictedPCI: 52,
      trafficClass: "Medium",
      length: 1.8,
      selected: true
    },
    {
      roadCode: "RD-003",
      roadName: "Northern Bypass",
      linkSection: "L05/S01/SS03",
      currentPCI: 38,
      predictedPCI: 22,
      trafficClass: "High",
      length: 3.2,
      selected: false
    },
    {
      roadCode: "RD-004",
      roadName: "Industrial Park Road",
      linkSection: "L03/S04/SS02",
      currentPCI: 55,
      predictedPCI: 45,
      trafficClass: "Low",
      length: 1.2,
      selected: true
    },
    {
      roadCode: "RD-005",
      roadName: "Coastal Highway",
      linkSection: "L04/S05/SS04",
      currentPCI: 48,
      predictedPCI: 35,
      trafficClass: "Medium",
      length: 4.5,
      selected: false
    }
  ];

  // Mock treatments
  const treatments: Treatment[] = [
    {
      year: 2025,
      treatmentStandard: "ST-001 - Asphalt Overlay - Thin",
      triggerReason: "PCI < 40",
      lifeExtension: 7,
      priorityScore: 85,
      status: "Candidate",
      cost: 125000
    },
    {
      year: 2027,
      treatmentStandard: "ST-002 - Crack Sealing",
      triggerReason: "Cracking > 25%",
      lifeExtension: 3,
      priorityScore: 65,
      status: "Candidate",
      cost: 35000
    },
    {
      year: 2029,
      treatmentStandard: "ST-004 - Pothole Patching",
      triggerReason: "Potholes > 10",
      lifeExtension: 2,
      priorityScore: 55,
      status: "Forced",
      cost: 18000
    }
  ];

  // Mock cost items
  const costItems: CostItem[] = [
    // Treatment TR-001 (ST-001 - Asphalt Overlay)
    {
      treatmentCode: "ST-001",
      workItemCode: "WI-101",
      workDescription: "Surface Preparation",
      unitOfMeasure: "m²",
      quantityFormula: "Length × Width",
      quantity: 2500,
      unitCost: 2.50,
      subtotal: 6250
    },
    {
      treatmentCode: "ST-001",
      workItemCode: "WI-102",
      workDescription: "Tack Coat Application",
      unitOfMeasure: "m²",
      quantityFormula: "Length × Width",
      quantity: 2500,
      unitCost: 1.25,
      subtotal: 3125
    },
    {
      treatmentCode: "ST-001",
      workItemCode: "WI-103",
      workDescription: "Asphalt Mix Supply & Lay",
      unitOfMeasure: "m²",
      quantityFormula: "Length × Width",
      quantity: 2500,
      unitCost: 7.50,
      subtotal: 18750
    },
    {
      treatmentCode: "ST-001",
      workItemCode: "WI-104",
      workDescription: "Compaction",
      unitOfMeasure: "m²",
      quantityFormula: "Length × Width",
      quantity: 2500,
      unitCost: 1.25,
      subtotal: 3125
    },
    // Treatment TR-002 (ST-002 - Crack Sealing)
    {
      treatmentCode: "ST-002",
      workItemCode: "WI-201",
      workDescription: "Crack Routing",
      unitOfMeasure: "m",
      quantityFormula: "Total Crack Length",
      quantity: 850,
      unitCost: 3.50,
      subtotal: 2975
    },
    {
      treatmentCode: "ST-002",
      workItemCode: "WI-202",
      workDescription: "Crack Cleaning",
      unitOfMeasure: "m",
      quantityFormula: "Total Crack Length",
      quantity: 850,
      unitCost: 1.75,
      subtotal: 1487.5
    },
    {
      treatmentCode: "ST-002",
      workItemCode: "WI-203",
      workDescription: "Sealant Application",
      unitOfMeasure: "m",
      quantityFormula: "Total Crack Length",
      quantity: 850,
      unitCost: 5.25,
      subtotal: 4462.5
    },
    // Treatment TR-003 (ST-004 - Pothole Patching)
    {
      treatmentCode: "ST-004",
      workItemCode: "WI-301",
      workDescription: "Pothole Cleaning",
      unitOfMeasure: "unit",
      quantityFormula: "Number of Potholes",
      quantity: 45,
      unitCost: 15.00,
      subtotal: 675
    },
    {
      treatmentCode: "ST-004",
      workItemCode: "WI-302",
      workDescription: "Asphalt Patching Mix",
      unitOfMeasure: "unit",
      quantityFormula: "Number of Potholes",
      quantity: 45,
      unitCost: 35.00,
      subtotal: 1575
    },
    {
      treatmentCode: "ST-004",
      workItemCode: "WI-303",
      workDescription: "Compaction & Finishing",
      unitOfMeasure: "unit",
      quantityFormula: "Number of Potholes",
      quantity: 45,
      unitCost: 12.00,
      subtotal: 540
    }
  ];

  // Mock triggers
  const triggers: Trigger[] = [
    {
      parameter: "PCI",
      conditionValue: 42,
      threshold: 50,
      severity: "High",
      triggered: true
    },
    {
      parameter: "IRI",
      conditionValue: 6.2,
      threshold: 5.0,
      severity: "Medium",
      triggered: true
    },
    {
      parameter: "Rutting",
      conditionValue: 8,
      threshold: 10,
      severity: "Low",
      triggered: false
    },
    {
      parameter: "Cracking",
      conditionValue: 32,
      threshold: 25,
      severity: "High",
      triggered: true
    }
  ];

  const filteredSegments = segments.filter(seg => 
    seg.roadCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    seg.roadName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalProgramCost = 485000;
  const totalNetworkLength = 125.5;
  const avgCurrentPCI = 52.4;
  const predictedEndPCI = 68.2;
  const backlogCost = 125000;
  const totalSegmentCost = costItems.reduce((sum, item) => sum + item.subtotal, 0);

  const getPCIColor = (pci: number) => {
    if (pci >= 70) return "text-green-700";
    if (pci >= 50) return "text-yellow-700";
    if (pci >= 30) return "text-orange-700";
    return "text-red-700";
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical": return "bg-red-500/10 text-red-700 border-red-500/20";
      case "High": return "bg-orange-500/10 text-orange-700 border-orange-500/20";
      case "Medium": return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Low": return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      default: return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Candidate": return "bg-blue-50 text-blue-700 border-blue-200";
      case "Forced": return "bg-purple-50 text-purple-700 border-purple-200";
      case "Deferred": return "bg-gray-50 text-gray-700 border-gray-200";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const handleSegmentClick = (roadCode: string) => {
    setSelectedSegment(roadCode);
    setActiveTab("treatments");
  };

  // Button handler functions
  const handleExportProgram = () => {
    toast.success("Program data exported successfully", {
      description: "File saved to downloads folder"
    });
  };

  const handleImportData = () => {
    toast.info("Import function", {
      description: "Select a file to import"
    });
  };

  const handleAddSegment = () => {
    setShowAddSegmentDialog(true);
  };

  const handleSaveSegment = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Segment added successfully", {
        description: `${newRoadCode} has been added to the program`
      });
      setShowAddSegmentDialog(false);
      setNewRoadCode("");
      setNewRoadName("");
      setIsLoading(false);
    }, 1000);
  };

  const handleImportFromSurvey = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Import completed", {
        description: "5 new segments imported from condition survey"
      });
      setIsLoading(false);
    }, 1500);
  };

  const handleAutoGenerate = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Candidates generated", {
        description: "12 candidate segments identified based on PCI < 50"
      });
      setIsLoading(false);
    }, 2000);
  };

  const handleAssignTreatment = () => {
    setShowAssignTreatmentDialog(true);
  };

  const handleSaveTreatment = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Treatment assigned", {
        description: `${selectedStandard} scheduled for ${selectedTreatmentYear}`
      });
      setShowAssignTreatmentDialog(false);
      setSelectedStandard("");
      setIsLoading(false);
    }, 1000);
  };

  const handleForceYear = () => {
    setShowForceYearDialog(true);
  };

  const handleSaveForceYear = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Treatment year forced", {
        description: `Treatment will be executed in ${forceYear}`
      });
      setShowForceYearDialog(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleRemoveTreatment = () => {
    toast.success("Treatment removed", {
      description: "Treatment has been removed from the schedule"
    });
  };

  const handleRecalculateQuantities = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Quantities recalculated", {
        description: "All quantities updated based on segment dimensions"
      });
      setIsLoading(false);
    }, 1500);
  };

  const handleOverrideQuantity = () => {
    setShowOverrideQuantityDialog(true);
  };

  const handleSaveOverride = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Quantity override saved", {
        description: "Manual quantity adjustment applied"
      });
      setShowOverrideQuantityDialog(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleApplyInflation = () => {
    setShowInflationDialog(true);
  };

  const handleSaveInflation = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Inflation applied", {
        description: `All costs adjusted by ${inflationRate}%`
      });
      setShowInflationDialog(false);
      setIsLoading(false);
    }, 1500);
  };

  const handleOverrideTrigger = () => {
    setShowOverrideTriggerDialog(true);
  };

  const handleSaveOverrideTrigger = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.warning("Trigger override applied", {
        description: "Manual override will affect prioritization score"
      });
      setShowOverrideTriggerDialog(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleAddJustification = () => {
    setShowJustificationDialog(true);
  };

  const handleSaveJustification = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Justification note saved", {
        description: "Note added to treatment record"
      });
      setShowJustificationDialog(false);
      setJustificationNote("");
      setIsLoading(false);
    }, 1000);
  };

  const handleAttachPhoto = () => {
    toast.info("Photo attachment", {
      description: "Please select an image file"
    });
  };

  const handleRecalculateProgram = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Program recalculated", {
        description: "All costs and priorities updated"
      });
      setIsLoading(false);
    }, 2000);
  };

  const handleApplyStrategy = () => {
    setShowStrategyDialog(true);
  };

  const handleSaveStrategy = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Strategy applied", {
        description: `${selectedStrategy} strategy applied to program`
      });
      setShowStrategyDialog(false);
      setSelectedStrategy("");
      setIsLoading(false);
    }, 2000);
  };

  const handleRunDeterioration = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Deterioration model executed", {
        description: "Predicted PCI values updated for all segments"
      });
      setIsLoading(false);
    }, 2500);
  };

  const handleSendToPrioritization = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Sent to prioritization", {
        description: "Program data transferred to prioritization module"
      });
      setIsLoading(false);
    }, 1500);
  };

  const handleClearAll = () => {
    setSelectedSegment(null);
    setSelectedTreatment(null);
    setActiveTab("segments");
    toast.info("Selection cleared", {
      description: "All selections have been reset"
    });
  };

  const handleTreatmentClick = (treatmentIdx: number) => {
    setSelectedTreatment(treatmentIdx);
    setActiveTab("costs");
  };

  // Build breadcrumb items
  const getBreadcrumbItems = (): BreadcrumbItem[] => {
    const items: BreadcrumbItem[] = [];
    
    if (selectedSegment) {
      items.push({
        id: selectedSegment,
        name: selectedSegment,
        type: "segment",
        icon: <Database className="w-4 h-4" />
      });
    }
    
    if (selectedTreatment !== null) {
      items.push({
        id: selectedTreatment.toString(),
        name: `Treatment ${selectedTreatment + 1}`,
        type: "treatment",
        icon: <FileText className="w-4 h-4" />
      });
    }
    
    return items;
  };

  const getBreadcrumbLabel = (type: string) => {
    switch (type) {
      case "segment":
        return "Segment";
      case "treatment":
        return "Treatment";
      default:
        return "";
    }
  };

  const handleBreadcrumbItemClick = (index: number, item: BreadcrumbItem) => {
    if (item.type === "segment") {
      // Clicking on segment breadcrumb
      if (activeTab === "costs" || activeTab === "triggers") {
        // From costs/triggers, go back to treatments
        setSelectedTreatment(null);
        setActiveTab("treatments");
      } else {
        // From treatments, go back to segments
        setSelectedSegment(null);
        setActiveTab("segments");
      }
    }
  };

  const handleBreadcrumbClear = () => {
    setSelectedSegment(null);
    setSelectedTreatment(null);
    setActiveTab("segments");
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Maintenance Programming</h1>
          <p className="text-muted-foreground mt-1">
            Manage candidate maintenance works and program scenarios
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={handleExportProgram}>
            <Download className="w-4 h-4" />
            Export Program
          </Button>
          <Button variant="outline" className="gap-2" onClick={handleImportData}>
            <Upload className="w-4 h-4" />
            Import Data
          </Button>
        </div>
      </div>

      {/* Program Summary Card */}
      <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
        <CardHeader>
          <CardTitle className="text-lg text-green-900">Program Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <div className="text-sm text-green-700">Scenario Name</div>
              <div className="text-base font-semibold text-green-900">2025-2029 Maintenance Plan</div>
            </div>
            <div>
              <div className="text-sm text-green-700">Analysis Period</div>
              <div className="text-base font-semibold text-green-900">2025 – 2029</div>
            </div>
            <div>
              <div className="text-sm text-green-700">Total Network Length</div>
              <div className="text-base font-semibold text-green-900">{totalNetworkLength} km</div>
            </div>
            <div>
              <div className="text-sm text-green-700">Avg Current PCI</div>
              <div className="text-base font-semibold text-green-900">{avgCurrentPCI}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <div className="text-sm text-green-700">Predicted End PCI</div>
              <div className="text-base font-semibold text-green-900">{predictedEndPCI}</div>
            </div>
            <div>
              <div className="text-sm text-green-700">Total Estimated Cost</div>
              <div className="text-base font-semibold text-green-900">${totalProgramCost.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm text-green-700">Backlog Cost</div>
              <div className="text-base font-semibold text-green-900">${backlogCost.toLocaleString()}</div>
            </div>
            <div className="flex items-end">
              <div className="w-full">
                <div className="text-sm text-green-700">Total Program Cost</div>
                <div className="text-3xl font-bold text-green-900">${totalProgramCost.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs Section */}
      <Card>
        <CardContent className="pt-6">
          {/* Navigation Bar */}
          {(selectedSegment || selectedTreatment !== null) && (
            <div className="mb-6 p-3 bg-muted/30 border border-muted rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Navigation:</span>
                {selectedSegment && (
                  <Badge className="bg-green-600 hover:bg-green-700 text-white">
                    Route: {selectedSegment}
                  </Badge>
                )}
                {selectedTreatment !== null && (
                  <>
                    <span className="text-muted-foreground">→</span>
                    <Badge className="bg-blue-600 hover:bg-blue-700 text-white">
                      Treatment: {treatments[selectedTreatment]?.treatmentStandard.split(' - ')[0]}
                    </Badge>
                  </>
                )}
              </div>
              <Button variant="ghost" size="sm" onClick={handleClearAll}>
                Clear All
              </Button>
            </div>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 max-w-4xl mx-auto">
              <TabsTrigger value="segments">Segments</TabsTrigger>
              <TabsTrigger value="treatments">Treatments</TabsTrigger>
              <TabsTrigger value="costs">Cost & Quantities</TabsTrigger>
              <TabsTrigger value="triggers">Intervention Triggers</TabsTrigger>
            </TabsList>

            {/* Breadcrumbs */}
            {activeTab !== "segments" && (
              <GlobalBreadcrumb
                items={getBreadcrumbItems()}
                onItemClick={handleBreadcrumbItemClick}
                onClear={handleBreadcrumbClear}
                getLabel={getBreadcrumbLabel}
                variant="blue"
                className="mt-6"
              />
            )}

            {/* Tab 1: Segments */}
            <TabsContent value="segments" className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search road, section, chainage..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="gap-2" onClick={handleAddSegment}>
                    <Plus className="w-4 h-4" />
                    Add Segment
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleImportFromSurvey}>
                    <Upload className="w-4 h-4" />
                    Import from Condition Survey
                  </Button>
                  <Button className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleAutoGenerate}>
                    <Settings className="w-4 h-4" />
                    Auto-Generate Candidates
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Selected</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Link/Section/Subsection</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Current PCI</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Predicted PCI</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Traffic Class</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Length (km)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSegments.map((segment) => (
                      <tr 
                        key={segment.roadCode} 
                        className="border-b hover:bg-muted/30 transition-colors cursor-pointer"
                        onClick={() => handleSegmentClick(segment.roadCode)}
                      >
                        <td className="px-4 py-3">
                          <input 
                            type="checkbox" 
                            checked={segment.selected}
                            onChange={(e) => e.stopPropagation()}
                            className="w-4 h-4 rounded border-gray-300"
                          />
                        </td>
                        <td className="px-4 py-3 text-sm font-medium">{segment.roadCode}</td>
                        <td className="px-4 py-3 text-sm">{segment.roadName}</td>
                        <td className="px-4 py-3 text-sm">{segment.linkSection}</td>
                        <td className="px-4 py-3">
                          <span className={`text-sm font-semibold ${getPCIColor(segment.currentPCI)}`}>
                            {segment.currentPCI}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-sm font-semibold ${getPCIColor(segment.predictedPCI)}`}>
                            {segment.predictedPCI}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className="text-xs">
                            {segment.trafficClass}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">{segment.length}</td>
                        <td className="px-4 py-3">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSegmentClick(segment.roadCode);
                            }}
                          >
                            View Treatments →
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {filteredSegments.length} segments • {filteredSegments.filter(s => s.selected).length} selected
              </div>
            </TabsContent>

            {/* Tab 2: Treatments */}
            <TabsContent value="treatments" className="space-y-4 mt-6">
              {selectedSegment && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <span className="text-sm text-blue-900">
                      Showing treatments for: <span className="font-semibold">{selectedSegment} / L02 / S03 / SS05</span>
                    </span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => {
                      setSelectedSegment(null);
                      setActiveTab("segments");
                    }}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Segments
                  </Button>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleAssignTreatment}>
                    <Plus className="w-4 h-4" />
                    Assign Treatment
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleForceYear}>
                    <Calendar className="w-4 h-4" />
                    Force Year
                  </Button>
                  <Button variant="outline" className="gap-2 text-red-600 border-red-200 hover:bg-red-50" onClick={handleRemoveTreatment}>
                    <XCircle className="w-4 h-4" />
                    Remove Treatment
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Year</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Treatment Standard</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Trigger Reason</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Life Extension (yrs)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Priority Score</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Cost</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {treatments.map((treatment, idx) => (
                      <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{treatment.year}</td>
                        <td className="px-4 py-3 text-sm">{treatment.treatmentStandard}</td>
                        <td className="px-4 py-3 text-sm">{treatment.triggerReason}</td>
                        <td className="px-4 py-3 text-sm text-center">{treatment.lifeExtension}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-green-600 to-green-700 h-2 rounded-full"
                                style={{ width: `${treatment.priorityScore}%` }}
                              />
                            </div>
                            <span className="text-sm font-semibold min-w-[2rem]">{treatment.priorityScore}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(treatment.status)}>
                            {treatment.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-green-700">
                          ${(treatment.cost / 1000).toFixed(0)}K
                        </td>
                        <td className="px-4 py-3">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="gap-1"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTreatmentClick(idx);
                            }}
                          >
                            <DollarSign className="w-4 h-4" />
                            View Cost
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {treatments.length} treatments
              </div>
            </TabsContent>

            {/* Tab 3: Cost & Quantities */}
            <TabsContent value="costs" className="space-y-4 mt-6">
              {selectedTreatment !== null && (
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-purple-600" />
                    <span className="text-sm text-purple-900">
                      Showing costs for treatment: <span className="font-semibold">{treatments[selectedTreatment]?.treatmentStandard}</span>
                    </span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => {
                      setSelectedTreatment(null);
                      setActiveTab("treatments");
                    }}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Treatments
                  </Button>
                </div>
              )}

              {selectedTreatment === null && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span className="text-sm text-amber-900">
                    Please select a treatment from the Treatments tab to view associated costs and quantities
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button variant="outline" className="gap-2" onClick={handleRecalculateQuantities}>
                    <RefreshCw className="w-4 h-4" />
                    Recalculate Quantities
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleOverrideQuantity}>
                    <Settings className="w-4 h-4" />
                    Override Quantity
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleApplyInflation}>
                    <TrendingUp className="w-4 h-4" />
                    Apply Inflation Factor
                  </Button>
                </div>
              </div>

              {selectedTreatment !== null && (() => {
                const treatmentCode = treatments[selectedTreatment]?.treatmentStandard.split(' - ')[0];
                const filteredCosts = costItems.filter(item => item.treatmentCode === treatmentCode);
                const filteredTotal = filteredCosts.reduce((sum, item) => sum + item.subtotal, 0);

                return (
                  <>
                    <div className="border rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-muted/50">
                          <tr className="border-b">
                            <th className="px-4 py-3 text-left text-sm font-medium">Treatment Code</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Work Item Code</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Work Description</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Unit of Measure</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Quantity Formula</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Quantity</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Unit Cost</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Subtotal</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCosts.map((item, idx) => (
                            <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                              <td className="px-4 py-3">
                                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 text-xs font-semibold">
                                  {item.treatmentCode}
                                </Badge>
                              </td>
                              <td className="px-4 py-3 text-sm font-medium">{item.workItemCode}</td>
                              <td className="px-4 py-3 text-sm">{item.workDescription}</td>
                              <td className="px-4 py-3">
                                <Badge variant="outline" className="text-xs">
                                  {item.unitOfMeasure}
                                </Badge>
                              </td>
                              <td className="px-4 py-3 text-sm text-muted-foreground">{item.quantityFormula}</td>
                              <td className="px-4 py-3 text-sm">{item.quantity.toLocaleString()}</td>
                              <td className="px-4 py-3 text-sm">${item.unitCost.toFixed(2)}</td>
                              <td className="px-4 py-3 text-sm font-semibold">${item.subtotal.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-green-50 border-t-2">
                          <tr>
                            <td colSpan={7} className="px-4 py-4 text-right font-bold text-green-900 text-lg">
                              TOTAL TREATMENT COST:
                            </td>
                            <td className="px-4 py-4 font-bold text-green-700 text-lg">
                              ${filteredTotal.toLocaleString()}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="text-sm font-semibold text-blue-900 mb-2">
                        Cost Breakdown for {treatmentCode}
                      </div>
                      <div className="text-sm text-blue-700">
                        This treatment has {filteredCosts.length} work items with a total estimated cost of ${filteredTotal.toLocaleString()}
                      </div>
                    </div>
                  </>
                );
              })()}
            </TabsContent>

            {/* Tab 4: Intervention Triggers */}
            <TabsContent value="triggers" className="space-y-4 mt-6">
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-orange-900">
                  <span className="font-semibold">Warning:</span> Manual override will affect prioritization score
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button variant="outline" className="gap-2" onClick={handleOverrideTrigger}>
                    <Settings className="w-4 h-4" />
                    Override Trigger
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleAddJustification}>
                    <FileText className="w-4 h-4" />
                    Add Justification Note
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleAttachPhoto}>
                    <Upload className="w-4 h-4" />
                    Attach Photo
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Parameter</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Condition Value</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Threshold</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Severity</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Triggered</th>
                    </tr>
                  </thead>
                  <tbody>
                    {triggers.map((trigger, idx) => (
                      <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{trigger.parameter}</td>
                        <td className="px-4 py-3 text-sm font-semibold">{trigger.conditionValue}</td>
                        <td className="px-4 py-3 text-sm">{trigger.threshold}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getSeverityColor(trigger.severity)}>
                            {trigger.severity}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          {trigger.triggered ? (
                            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              Yes
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              No
                            </Badge>
                          )}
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

      {/* Right Sidebar - Program Actions */}
      <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-purple-200">
        <CardHeader>
          <CardTitle className="text-lg text-purple-900">Program Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleRecalculateProgram}>
            <RefreshCw className="w-4 h-4" />
            Recalculate Program
          </Button>
          <Button variant="outline" className="w-full gap-2" onClick={handleApplyStrategy}>
            <Settings className="w-4 h-4" />
            Apply Strategy
          </Button>
          <div className="pl-4 space-y-1 text-xs text-purple-700">
            <div className="cursor-pointer hover:text-purple-900">• Worst-First</div>
            <div className="cursor-pointer hover:text-purple-900">• Preventive</div>
            <div className="cursor-pointer hover:text-purple-900">• Balanced</div>
          </div>
          <Button variant="outline" className="w-full gap-2" onClick={handleRunDeterioration}>
            <BarChart3 className="w-4 h-4" />
            Run Deterioration Model
          </Button>
          <Button variant="outline" className="w-full gap-2" onClick={handleSendToPrioritization}>
            <Send className="w-4 h-4" />
            Send to Prioritization
          </Button>
        </CardContent>
      </Card>

      {/* Bottom Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Program Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { year: 2025, kmTreated: 12.5, cost: 125000, avgPCI: 58 },
              { year: 2026, kmTreated: 18.2, cost: 156000, avgPCI: 62 },
              { year: 2027, kmTreated: 15.8, cost: 98000, avgPCI: 64 },
              { year: 2028, kmTreated: 9.5, cost: 76000, avgPCI: 66 },
              { year: 2029, kmTreated: 6.3, cost: 30000, avgPCI: 68 }
            ].map((item) => (
              <div key={item.year} className="flex items-center gap-4">
                <div className="w-16 text-sm font-semibold">{item.year}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div 
                      className="bg-gradient-to-r from-green-600 to-green-700 h-8 rounded flex items-center justify-center text-white text-xs font-semibold px-2"
                      style={{ width: `${(item.cost / totalProgramCost) * 100}%` }}
                    >
                      {item.kmTreated} km
                    </div>
                    <div className="text-sm">${item.cost.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">• PCI: {item.avgPCI}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dialogs */}
      {/* Add Segment Dialog */}
      <Dialog open={showAddSegmentDialog} onOpenChange={setShowAddSegmentDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Segment</DialogTitle>
            <DialogDescription>
              Add a new road segment to the maintenance program
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="roadCode">Road Code</Label>
              <Input
                id="roadCode"
                placeholder="e.g., RD-006"
                value={newRoadCode}
                onChange={(e) => setNewRoadCode(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="roadName">Road Name</Label>
              <Input
                id="roadName"
                placeholder="e.g., Western Boulevard"
                value={newRoadName}
                onChange={(e) => setNewRoadName(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddSegmentDialog(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveSegment} disabled={isLoading || !newRoadCode || !newRoadName}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Segment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Treatment Dialog */}
      <Dialog open={showAssignTreatmentDialog} onOpenChange={setShowAssignTreatmentDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Treatment</DialogTitle>
            <DialogDescription>
              Select treatment standard and year for this segment
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="year">Treatment Year</Label>
              <Select value={selectedTreatmentYear} onValueChange={setSelectedTreatmentYear}>
                <SelectTrigger>
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2025">2025</SelectItem>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2027">2027</SelectItem>
                  <SelectItem value="2028">2028</SelectItem>
                  <SelectItem value="2029">2029</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="standard">Treatment Standard</Label>
              <Select value={selectedStandard} onValueChange={setSelectedStandard}>
                <SelectTrigger>
                  <SelectValue placeholder="Select standard" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ST-001">ST-001 - Asphalt Overlay - Thin</SelectItem>
                  <SelectItem value="ST-002">ST-002 - Crack Sealing</SelectItem>
                  <SelectItem value="ST-003">ST-003 - Surface Dressing</SelectItem>
                  <SelectItem value="ST-004">ST-004 - Pothole Patching</SelectItem>
                  <SelectItem value="ST-005">ST-005 - Culvert Replacement</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignTreatmentDialog(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveTreatment} disabled={isLoading || !selectedStandard}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Assign Treatment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Force Year Dialog */}
      <Dialog open={showForceYearDialog} onOpenChange={setShowForceYearDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Force Treatment Year</DialogTitle>
            <DialogDescription>
              Manually set the execution year for this treatment
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="forceYear">Execution Year</Label>
              <Select value={forceYear} onValueChange={setForceYear}>
                <SelectTrigger>
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2025">2025</SelectItem>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2027">2027</SelectItem>
                  <SelectItem value="2028">2028</SelectItem>
                  <SelectItem value="2029">2029</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowForceYearDialog(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveForceYear} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Apply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Override Quantity Dialog */}
      <Dialog open={showOverrideQuantityDialog} onOpenChange={setShowOverrideQuantityDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Override Quantity</DialogTitle>
            <DialogDescription>
              Manually adjust quantity for selected work item
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="workItem">Work Item</Label>
              <Input id="workItem" value="WI-101 - Surface Preparation" disabled />
            </div>
            <div>
              <Label htmlFor="quantity">New Quantity</Label>
              <Input
                id="quantity"
                type="number"
                placeholder="e.g., 3000"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowOverrideQuantityDialog(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveOverride} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Apply Override
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Inflation Dialog */}
      <Dialog open={showInflationDialog} onOpenChange={setShowInflationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply Inflation Factor</DialogTitle>
            <DialogDescription>
              Adjust all costs by an inflation rate percentage
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="inflation">Inflation Rate (%)</Label>
              <Input
                id="inflation"
                type="number"
                step="0.1"
                placeholder="e.g., 3.5"
                value={inflationRate}
                onChange={(e) => setInflationRate(e.target.value)}
              />
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="text-sm text-blue-900">
                All unit costs will be increased by {inflationRate}%
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowInflationDialog(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveInflation} disabled={isLoading || !inflationRate}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Apply Inflation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Override Trigger Dialog */}
      <Dialog open={showOverrideTriggerDialog} onOpenChange={setShowOverrideTriggerDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Override Intervention Trigger</DialogTitle>
            <DialogDescription>
              Manually override trigger status
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="parameter">Parameter</Label>
              <Input id="parameter" value="PCI" disabled />
            </div>
            <div>
              <Label htmlFor="triggerStatus">Trigger Status</Label>
              <Select defaultValue="triggered">
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="triggered">Triggered</SelectItem>
                  <SelectItem value="nottriggered">Not Triggered</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              <div className="text-sm text-orange-900">
                This override will affect the prioritization score
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowOverrideTriggerDialog(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveOverrideTrigger} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Apply Override
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Justification Note Dialog */}
      <Dialog open={showJustificationDialog} onOpenChange={setShowJustificationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Justification Note</DialogTitle>
            <DialogDescription>
              Provide reasoning for treatment or override decisions
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="note">Justification</Label>
              <Textarea
                id="note"
                placeholder="Enter justification note..."
                rows={5}
                value={justificationNote}
                onChange={(e) => setJustificationNote(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowJustificationDialog(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveJustification} disabled={isLoading || !justificationNote}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Note
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Strategy Dialog */}
      <Dialog open={showStrategyDialog} onOpenChange={setShowStrategyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply Program Strategy</DialogTitle>
            <DialogDescription>
              Select a strategy to optimize the maintenance program
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="strategy">Strategy</Label>
              <Select value={selectedStrategy} onValueChange={setSelectedStrategy}>
                <SelectTrigger>
                  <SelectValue placeholder="Select strategy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Worst-First">Worst-First</SelectItem>
                  <SelectItem value="Preventive">Preventive</SelectItem>
                  <SelectItem value="Balanced">Balanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div><strong>Worst-First:</strong> Prioritize segments with lowest PCI</div>
              <div><strong>Preventive:</strong> Focus on preventing deterioration</div>
              <div><strong>Balanced:</strong> Mix of reactive and preventive approaches</div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowStrategyDialog(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveStrategy} disabled={isLoading || !selectedStrategy}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Apply Strategy
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
