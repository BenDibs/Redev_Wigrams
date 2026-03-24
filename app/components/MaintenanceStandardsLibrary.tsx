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
  Loader2,
  Home,
  ChevronRight,
  X,
  Trash2,
  Pencil
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { GlobalBreadcrumb, type BreadcrumbItem } from "./GlobalBreadcrumb";

interface MaintenanceStandard {
  code: string;
  name: string;
  category: "Routine" | "Periodic" | "Rehabilitation" | "Emergency";
  pavementType: "Paved" | "Unpaved";
  surfaceType: string;
  totalCost: number;
  status: "Active" | "Inactive";
  workItemCount?: number;
  triggerCount?: number;
}

interface WorkItem {
  code: string;
  workDescription: string;
  featureType: string;
  unitOfMeasure: string;
  quantityFormula: string;
  unitCost: number;
  hasTrigger?: boolean;
}

interface TreatmentTrigger {
  parameter: string;
  minValue: string;
  operator: string;
  maxValue: string;
  severity: "Low" | "Medium" | "High" | "Critical";
}

export function MaintenanceStandardsLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("standards");
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedWorkItem, setSelectedWorkItem] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Dialog states
  const [showAddStandardDialog, setShowAddStandardDialog] = useState(false);
  const [showAddWorkItemDialog, setShowAddWorkItemDialog] = useState(false);
  const [showAddTriggerDialog, setShowAddTriggerDialog] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showEditStandardDialog, setShowEditStandardDialog] = useState(false);
  const [showEditWorkItemDialog, setShowEditWorkItemDialog] = useState(false);
  const [editingStandard, setEditingStandard] = useState<MaintenanceStandard | null>(null);
  const [editingWorkItem, setEditingWorkItem] = useState<WorkItem | null>(null);

  // Form states
  const [newStandardCode, setNewStandardCode] = useState("");
  const [newStandardName, setNewStandardName] = useState("");
  const [newStandardCategory, setNewStandardCategory] = useState("");
  const [newStandardSurfaceClass, setNewStandardSurfaceClass] = useState("");
  const [newWorkItemCode, setNewWorkItemCode] = useState("");
  const [newWorkItemDescription, setNewWorkItemDescription] = useState("");
  const [newTriggerParameter, setNewTriggerParameter] = useState("");
  const [newTriggerMinValue, setNewTriggerMinValue] = useState("");
  const [newTriggerMaxValue, setNewTriggerMaxValue] = useState("");
  const [newTriggerMinOperator, setNewTriggerMinOperator] = useState("<=");
  const [newTriggerMaxOperator, setNewTriggerMaxOperator] = useState("<=");
  const [newTriggerUnit, setNewTriggerUnit] = useState("");

  // Helper function to get unit based on parameter
  const getUnitForParameter = (parameter: string): string => {
    const unitMap: Record<string, string> = {
      "Potholing": "no./km",
      "Roughness": "IRI",
      "AADT": "Veh/Day",
      "Visual Inspection": "%",
      "Raveling": "%",
      "Overall Condition": "%"
    };
    return unitMap[parameter] || "";
  };

  // Handle parameter change and auto-populate unit
  const handleParameterChange = (parameter: string) => {
    setNewTriggerParameter(parameter);
    setNewTriggerUnit(getUnitForParameter(parameter));
  };

  // Mock data for standards
  const standards: MaintenanceStandard[] = [
    {
      code: "ST-001",
      name: "Asphalt Overlay - Thin",
      category: "Routine",
      pavementType: "Paved",
      surfaceType: "Asphalt",
      totalCost: 12.50,
      status: "Active",
      workItemCount: 4,
      triggerCount: 3
    },
    {
      code: "ST-002",
      name: "Crack Sealing",
      category: "Routine",
      pavementType: "Paved",
      surfaceType: "Asphalt",
      totalCost: 3.25,
      status: "Active",
      workItemCount: 2,
      triggerCount: 2
    },
    {
      code: "ST-003",
      name: "Gravel Resurfacing",
      category: "Routine",
      pavementType: "Unpaved",
      surfaceType: "Gravel",
      totalCost: 8.75,
      status: "Active",
      workItemCount: 3,
      triggerCount: 2
    },
    {
      code: "ST-004",
      name: "Pothole Patching - Hot Mix",
      category: "Routine",
      pavementType: "Paved",
      surfaceType: "Asphalt",
      totalCost: 45.00,
      status: "Active",
      workItemCount: 3,
      triggerCount: 4
    },
    {
      code: "ST-005",
      name: "Drainage Culvert Replacement",
      category: "Rehabilitation",
      pavementType: "Paved",
      surfaceType: "Concrete",
      totalCost: 850.00,
      status: "Active",
      workItemCount: 6,
      triggerCount: 3
    },
    {
      code: "ST-006",
      name: "Microsurfacing",
      category: "Routine",
      pavementType: "Paved",
      surfaceType: "Asphalt",
      totalCost: 5.80,
      status: "Inactive",
      workItemCount: 2,
      triggerCount: 2
    }
  ];

  // Mock work items
  const workItems: WorkItem[] = [
    {
      code: "WI-101",
      workDescription: "Surface Preparation",
      featureType: "Pavement",
      unitOfMeasure: "m²",
      quantityFormula: "per m²",
      unitCost: 2.50,
      hasTrigger: true
    },
    {
      code: "WI-102",
      workDescription: "Tack Coat Application",
      featureType: "Pavement",
      unitOfMeasure: "m²",
      quantityFormula: "per m²",
      unitCost: 1.25,
      hasTrigger: false
    },
    {
      code: "WI-103",
      workDescription: "Asphalt Mix Supply & Lay",
      featureType: "Pavement",
      unitOfMeasure: "m²",
      quantityFormula: "per m²",
      unitCost: 7.50,
      hasTrigger: true
    },
    {
      code: "WI-104",
      workDescription: "Compaction",
      featureType: "Pavement",
      unitOfMeasure: "m²",
      quantityFormula: "per m²",
      unitCost: 1.25,
      hasTrigger: false
    }
  ];

  // Mock treatment triggers
  const treatmentTriggers: TreatmentTrigger[] = [
    {
      parameter: "PCI",
      minValue: "0",
      operator: "<",
      maxValue: "40",
      severity: "Critical"
    },
    {
      parameter: "IRI",
      minValue: "5",
      operator: ">",
      maxValue: "10",
      severity: "High"
    },
    {
      parameter: "Cracking",
      minValue: "25",
      operator: ">=",
      maxValue: "50",
      severity: "Medium"
    },
    {
      parameter: "Potholes",
      minValue: "10",
      operator: ">",
      maxValue: "20",
      severity: "High"
    }
  ];

  const filteredStandards = standards.filter(std => 
    std.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    std.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredWorkItems = workItems.filter(item => 
    item.workDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTriggers = treatmentTriggers.filter(trigger => 
    trigger.parameter.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalStandards = standards.length;
  const activeStandards = standards.filter(s => s.status === "Active").length;
  const standardsWithoutWorkItems = standards.filter(s => !s.workItemCount || s.workItemCount === 0).length;
  const totalWorkItems = workItems.length;
  const workItemsWithoutTriggers = workItems.filter(item => !item.hasTrigger).length;
  const avgCostPerStandard = standards.reduce((sum, s) => sum + s.totalCost, 0) / standards.length;
  const totalTreatmentCost = workItems.reduce((sum, item) => sum + item.unitCost, 0);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical": return "bg-red-500/10 text-red-700 border-red-500/20";
      case "High": return "bg-orange-500/10 text-orange-700 border-orange-500/20";
      case "Medium": return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Low": return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      default: return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const handleStandardClick = (code: string) => {
    setSelectedStandard(code);
    setActiveTab("workitems");
  };

  const handleWorkItemClick = (code: string) => {
    setSelectedWorkItem(code);
    setActiveTab("triggers");
  };

  // Button handler functions
  const handleExportStandards = () => {
    toast.success("Standards exported successfully", {
      description: "File saved to downloads folder"
    });
  };

  const handleImportData = () => {
    setShowImportDialog(true);
  };

  const handleAddStandard = () => {
    setShowAddStandardDialog(true);
  };

  const handleSaveStandard = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Standard added successfully", {
        description: `${newStandardCode} has been added to the library`
      });
      setShowAddStandardDialog(false);
      setNewStandardCode("");
      setNewStandardName("");
      setNewStandardCategory("");
      setNewStandardSurfaceClass("");
      setIsLoading(false);
    }, 1000);
  };

  const handleAddWorkItem = () => {
    setShowAddWorkItemDialog(true);
  };

  const handleSaveWorkItem = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Work item added successfully", {
        description: `${newWorkItemCode} has been added`
      });
      setShowAddWorkItemDialog(false);
      setNewWorkItemCode("");
      setNewWorkItemDescription("");
      setIsLoading(false);
    }, 1000);
  };

  const handleImportFromLibrary = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Import completed", {
        description: "3 work items imported from library"
      });
      setIsLoading(false);
    }, 1500);
  };

  const handleAddTrigger = () => {
    setShowAddTriggerDialog(true);
  };

  const handleSaveTrigger = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Trigger rule added successfully", {
        description: `${newTriggerParameter} trigger has been configured`
      });
      setShowAddTriggerDialog(false);
      setNewTriggerParameter("");
      setNewTriggerMinValue("");
      setNewTriggerMaxValue("");
      setNewTriggerMinOperator("<=");
      setNewTriggerMaxOperator("<=");
      setNewTriggerUnit("");
      setIsLoading(false);
    }, 1000);
  };

  const handleImportFile = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Data imported successfully", {
        description: "File processed and standards updated"
      });
      setShowImportDialog(false);
      setIsLoading(false);
    }, 1500);
  };

  const handleRemoveTrigger = (parameter: string) => {
    toast.success("Trigger removed successfully", {
      description: `${parameter} trigger has been deleted`
    });
  };

  const handleEditStandard = (standard: MaintenanceStandard) => {
    setEditingStandard(standard);
    setNewStandardCode(standard.code);
    setNewStandardName(standard.name);
    setNewStandardCategory(standard.category);
    setNewStandardSurfaceClass(standard.surfaceType);
    setShowEditStandardDialog(true);
  };

  const handleUpdateStandard = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Standard updated successfully", {
        description: `${newStandardCode} has been updated`
      });
      setShowEditStandardDialog(false);
      setEditingStandard(null);
      setNewStandardCode("");
      setNewStandardName("");
      setNewStandardCategory("");
      setNewStandardSurfaceClass("");
      setIsLoading(false);
    }, 1000);
  };

  const handleEditWorkItem = (workItem: WorkItem) => {
    setEditingWorkItem(workItem);
    setNewWorkItemCode(workItem.code);
    setNewWorkItemDescription(workItem.workDescription);
    setShowEditWorkItemDialog(true);
  };

  const handleUpdateWorkItem = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Work item updated successfully", {
        description: `${newWorkItemCode} has been updated`
      });
      setShowEditWorkItemDialog(false);
      setEditingWorkItem(null);
      setNewWorkItemCode("");
      setNewWorkItemDescription("");
      setIsLoading(false);
    }, 1000);
  };

  // Build breadcrumb items
  const getBreadcrumbItems = (): BreadcrumbItem[] => {
    const items: BreadcrumbItem[] = [];
    
    if (selectedStandard) {
      items.push({
        id: selectedStandard,
        name: selectedStandard,
        type: "standard",
        icon: <Database className="w-4 h-4" />
      });
    }
    
    if (selectedWorkItem) {
      items.push({
        id: selectedWorkItem,
        name: selectedWorkItem,
        type: "workitem",
        icon: <FileText className="w-4 h-4" />
      });
    }
    
    return items;
  };

  const getBreadcrumbLabel = (type: string) => {
    switch (type) {
      case "standard":
        return "Standard";
      case "workitem":
        return "Work Item";
      default:
        return "";
    }
  };

  const handleBreadcrumbItemClick = (index: number, item: BreadcrumbItem) => {
    if (item.type === "standard") {
      // Clicking on standard breadcrumb
      if (activeTab === "triggers") {
        // From triggers, go back to work items
        setSelectedWorkItem(null);
        setActiveTab("workitems");
      } else {
        // From work items, go back to standards
        setSelectedStandard(null);
        setActiveTab("standards");
      }
    }
  };

  const handleBreadcrumbClear = () => {
    setSelectedStandard(null);
    setSelectedWorkItem(null);
    setActiveTab("standards");
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Standards Library</h1>
          <p className="text-muted-foreground mt-1">
            Manage treatment standards, work items, and intervention triggers
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={handleExportStandards}>
            <Download className="w-4 h-4" />
            Export Standards
          </Button>
          <Button variant="outline" className="gap-2" onClick={handleImportData}>
            <Upload className="w-4 h-4" />
            Import Data
          </Button>
        </div>
      </div>

      {/* Tabs Section */}
      <Card>
        <CardContent className="pt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 max-w-2xl">
              <TabsTrigger value="standards">Standards List</TabsTrigger>
              <TabsTrigger value="workitems">Work Items</TabsTrigger>
              <TabsTrigger value="triggers">Treatment Triggers</TabsTrigger>
            </TabsList>

            {/* Breadcrumbs */}
            {activeTab !== "standards" && (
              <GlobalBreadcrumb
                items={getBreadcrumbItems()}
                onItemClick={handleBreadcrumbItemClick}
                onClear={handleBreadcrumbClear}
                getLabel={getBreadcrumbLabel}
                variant="green"
                className="mt-6"
              />
            )}

            {/* Tab 1: Standards List */}
            <TabsContent value="standards" className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search standards..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Button className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleAddStandard}>
                  <Plus className="w-4 h-4" />
                  Add Standard
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Category</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Pavement Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Surface Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Total Cost (per m²)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStandards.map((standard) => (
                      <tr 
                        key={standard.code} 
                        className="border-b hover:bg-muted/30 transition-colors cursor-pointer"
                        onClick={() => handleStandardClick(standard.code)}
                      >
                        <td className="px-4 py-3 text-sm font-medium">{standard.code}</td>
                        <td className="px-4 py-3 text-sm">{standard.name}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className="text-xs">
                            {standard.category}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className="text-xs">
                            {standard.pavementType}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">{standard.surfaceType}</td>
                        <td className="px-4 py-3 text-sm font-semibold">${standard.totalCost.toFixed(2)}</td>
                        <td className="px-4 py-3">
                          {standard.status === "Active" ? (
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Active
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200 gap-1">
                              <XCircle className="w-3 h-3" />
                              Inactive
                            </Badge>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditStandard(standard);
                              }}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStandardClick(standard.code);
                              }}
                            >
                              View Items →
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {filteredStandards.length} of {totalStandards} standards
              </div>
            </TabsContent>

            {/* Tab 2: Work Items */}
            <TabsContent value="workitems" className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search work items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="gap-2" onClick={handleAddWorkItem}>
                    <Plus className="w-4 h-4" />
                    Add Work Item
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleImportFromLibrary}>
                    <Settings className="w-4 h-4" />
                    Import from Work Item Library
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Work Description</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Feature Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Unit of Measure</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Quantity Formula</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Unit Cost</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredWorkItems.map((item, idx) => (
                      <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{item.code}</td>
                        <td className="px-4 py-3 text-sm">{item.workDescription}</td>
                        <td className="px-4 py-3 text-sm">{item.featureType}</td>
                        <td className="px-4 py-3 text-sm">
                          <Badge variant="outline" className="text-xs">
                            {item.unitOfMeasure}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{item.quantityFormula}</td>
                        <td className="px-4 py-3 text-sm font-semibold">${item.unitCost.toFixed(2)}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                              onClick={() => handleEditWorkItem(item)}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleWorkItemClick(item.code)}
                            >
                              View Triggers →
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-green-50 border-t-2">
                    <tr>
                      <td colSpan={6} className="px-4 py-3 text-right font-semibold text-green-900">
                        Total Treatment Cost:
                      </td>
                      <td className="px-4 py-3 font-bold text-green-700">
                        ${totalTreatmentCost.toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {filteredWorkItems.length} work items
              </div>
            </TabsContent>

            {/* Tab 3: Treatment Triggers */}
            <TabsContent value="triggers" className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search triggers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Button className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleAddTrigger}>
                  <Plus className="w-4 h-4" />
                  Add Trigger Rule
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Parameter</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Min Value</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Operator</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Max Value</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Severity Level</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTriggers.map((trigger, idx) => (
                      <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{trigger.parameter}</td>
                        <td className="px-4 py-3 text-sm">{trigger.minValue}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className="text-xs">
                            {trigger.operator}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">{trigger.maxValue}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getSeverityColor(trigger.severity)}>
                            {trigger.severity}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleRemoveTrigger(trigger.parameter)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {filteredTriggers.length} treatment triggers
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Add Standard Dialog */}
      <Dialog open={showAddStandardDialog} onOpenChange={setShowAddStandardDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Standard</DialogTitle>
            <DialogDescription>
              Enter the details for the new maintenance standard.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="code">Code</Label>
              <Input
                id="code"
                value={newStandardCode}
                onChange={(e) => setNewStandardCode(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={newStandardName}
                onChange={(e) => setNewStandardName(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category">Category</Label>
              <Select
                value={newStandardCategory}
                onValueChange={setNewStandardCategory}
                className="col-span-3"
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Routine">Routine</SelectItem>
                  <SelectItem value="Periodic">Periodic</SelectItem>
                  <SelectItem value="Rehabilitation">Rehabilitation</SelectItem>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="surfaceClass">Surface Class</Label>
              <Select
                value={newStandardSurfaceClass}
                onValueChange={setNewStandardSurfaceClass}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select surface class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Asphalt">Asphalt</SelectItem>
                  <SelectItem value="Concrete">Concrete</SelectItem>
                  <SelectItem value="Gravel">Gravel</SelectItem>
                  <SelectItem value="Seal Coat">Seal Coat</SelectItem>
                  <SelectItem value="Surface Treatment">Surface Treatment</SelectItem>
                  <SelectItem value="Unpaved">Unpaved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAddStandardDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSaveStandard}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Add Standard"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Work Item Dialog */}
      <Dialog open={showAddWorkItemDialog} onOpenChange={setShowAddWorkItemDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Work Item</DialogTitle>
            <DialogDescription>
              Enter the details for the new work item.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="code">Code</Label>
              <Input
                id="code"
                value={newWorkItemCode}
                onChange={(e) => setNewWorkItemCode(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description">Work Description</Label>
              <Input
                id="description"
                value={newWorkItemDescription}
                onChange={(e) => setNewWorkItemDescription(e.target.value)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAddWorkItemDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSaveWorkItem}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Add Work Item"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Trigger Dialog */}
      <Dialog open={showAddTriggerDialog} onOpenChange={setShowAddTriggerDialog}>
        <DialogContent className="sm:max-w-[650px]">
          <DialogHeader>
            <DialogTitle>Add New Trigger Rule</DialogTitle>
            <DialogDescription>
              Define the condition that triggers this maintenance intervention.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-4">
              <Label>Intervene When</Label>
              <div className="flex items-center gap-2 p-4 border rounded-lg bg-muted/30">
                <Input
                  placeholder="3"
                  value={newTriggerMinValue}
                  onChange={(e) => setNewTriggerMinValue(e.target.value)}
                  className="w-20"
                />
                <Select
                  value={newTriggerMinOperator}
                  onValueChange={setNewTriggerMinOperator}
                >
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<=">≤</SelectItem>
                    <SelectItem value="<">&lt;</SelectItem>
                    <SelectItem value=">=">&ge;</SelectItem>
                    <SelectItem value=">">&gt;</SelectItem>
                    <SelectItem value="=">=</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={newTriggerParameter}
                  onValueChange={handleParameterChange}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select parameter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AADT">AADT</SelectItem>
                    <SelectItem value="Roughness">Roughness</SelectItem>
                    <SelectItem value="Visual Inspection">Visual Inspection</SelectItem>
                    <SelectItem value="Overall Condition">Overall Condition</SelectItem>
                    <SelectItem value="Potholing">Potholing</SelectItem>
                    <SelectItem value="Raveling">Raveling</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={newTriggerMaxOperator}
                  onValueChange={setNewTriggerMaxOperator}
                >
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<=">≤</SelectItem>
                    <SelectItem value="<">&lt;</SelectItem>
                    <SelectItem value=">=">&ge;</SelectItem>
                    <SelectItem value=">">&gt;</SelectItem>
                    <SelectItem value="=">=</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="5"
                  value={newTriggerMaxValue}
                  onChange={(e) => setNewTriggerMaxValue(e.target.value)}
                  className="w-20"
                />
                <Input
                  placeholder="IRI"
                  value={newTriggerUnit}
                  onChange={(e) => setNewTriggerUnit(e.target.value)}
                  className="w-24"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAddTriggerDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSaveTrigger}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Add Trigger Rule"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Import Data Dialog */}
      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Import Data</DialogTitle>
            <DialogDescription>
              Upload a file to import maintenance standards.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="file">File</Label>
              <Input
                id="file"
                type="file"
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowImportDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleImportFile}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Import Data"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Standard Dialog */}
      <Dialog open={showEditStandardDialog} onOpenChange={setShowEditStandardDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Standard</DialogTitle>
            <DialogDescription>
              Update the details for the selected maintenance standard.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="code">Code</Label>
              <Input
                id="code"
                value={newStandardCode}
                onChange={(e) => setNewStandardCode(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={newStandardName}
                onChange={(e) => setNewStandardName(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category">Category</Label>
              <Select
                value={newStandardCategory}
                onValueChange={setNewStandardCategory}
                className="col-span-3"
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Routine">Routine</SelectItem>
                  <SelectItem value="Periodic">Periodic</SelectItem>
                  <SelectItem value="Rehabilitation">Rehabilitation</SelectItem>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="surfaceClass">Surface Class</Label>
              <Select
                value={newStandardSurfaceClass}
                onValueChange={setNewStandardSurfaceClass}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select surface class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Asphalt">Asphalt</SelectItem>
                  <SelectItem value="Concrete">Concrete</SelectItem>
                  <SelectItem value="Gravel">Gravel</SelectItem>
                  <SelectItem value="Seal Coat">Seal Coat</SelectItem>
                  <SelectItem value="Surface Treatment">Surface Treatment</SelectItem>
                  <SelectItem value="Unpaved">Unpaved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowEditStandardDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleUpdateStandard}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Update Standard"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Work Item Dialog */}
      <Dialog open={showEditWorkItemDialog} onOpenChange={setShowEditWorkItemDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Work Item</DialogTitle>
            <DialogDescription>
              Update the details for the selected work item.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="code">Code</Label>
              <Input
                id="code"
                value={newWorkItemCode}
                onChange={(e) => setNewWorkItemCode(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description">Work Description</Label>
              <Input
                id="description"
                value={newWorkItemDescription}
                onChange={(e) => setNewWorkItemDescription(e.target.value)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowEditWorkItemDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleUpdateWorkItem}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Update Work Item"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
