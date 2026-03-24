import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  GitBranch,
  Download,
  CheckCircle,
  Clock,
  XCircle,
  Users,
  FileCheck,
  Calculator,
  Shield,
  Award,
  Edit,
  Send,
  ArrowRight,
  Info,
  AlertCircle,
  Camera,
  FileText
} from "lucide-react";
import { toast } from "sonner";

interface BudgetItem {
  id: string;
  roadId: string;
  roadName: string;
  treatment: string;
  length: number;
  cost: number;
  stage: number;
  status: string;
  regionalNotes: string;
  approver: string;
}

interface WorkflowStage {
  number: number;
  name: string;
  shortName: string;
  icon: any;
  color: string;
  role: string;
  description: string;
  actions: string[];
  output: string;
}

export function BudgetWorkflow() {
  const [selectedStage, setSelectedStage] = useState(1);
  const [budgetItems] = useState<BudgetItem[]>([
    {
      id: "BI-001",
      roadId: "NH-101",
      roadName: "NH-101 Section A",
      treatment: "Overlay",
      length: 12.5,
      cost: 1062500,
      stage: 3,
      status: "In Technical Review",
      regionalNotes: "High priority - increased traffic volume",
      approver: "Regional Manager - Central"
    },
    {
      id: "BI-002",
      roadId: "AR-205",
      roadName: "AR-205 Section B",
      treatment: "Reconstruction",
      length: 8.3,
      cost: 1037500,
      stage: 2,
      status: "Awaiting Regional Approval",
      regionalNotes: "Political commitment for Q3 completion",
      approver: "Pending"
    },
    {
      id: "BI-003",
      roadId: "CL-310",
      roadName: "CL-310 Section C",
      treatment: "Patching",
      length: 15.2,
      cost: 988000,
      stage: 4,
      status: "In Financial Review",
      regionalNotes: "Emergency work due to flooding",
      approver: "Head Office - Technical"
    },
    {
      id: "BI-004",
      roadId: "LR-450",
      roadName: "LR-450 Section E",
      treatment: "Gravel Resurfacing",
      length: 22.4,
      cost: 2128000,
      stage: 1,
      status: "Regional Preparation",
      regionalNotes: "",
      approver: "Regional Engineer - North"
    },
    {
      id: "BI-005",
      roadId: "NH-102",
      roadName: "NH-102 Section D",
      treatment: "Milling & Overlay",
      length: 10.8,
      cost: 918000,
      stage: 5,
      status: "Approved",
      regionalNotes: "Part of national highway upgrade program",
      approver: "Director General"
    }
  ]);

  const workflowStages: WorkflowStage[] = [
    {
      number: 1,
      name: "Regional Preparation",
      shortName: "Preparation",
      icon: Edit,
      color: "blue",
      role: "Regional Engineer",
      description: "Prepared automatically from Maintenance Programming. Regional engineer may add/remove candidate roads, adjust quantities, add justification notes, and attach photos/reports.",
      actions: [
        "Add/remove candidate roads",
        "Adjust quantities",
        "Add justification notes",
        "Attach photos / reports"
      ],
      output: "Regional Proposed Budget"
    },
    {
      number: 2,
      name: "Regional Approval",
      shortName: "Regional",
      icon: Users,
      color: "green",
      role: "Regional Manager",
      description: "Regional Manager reviews priority roads, political commitments, emergency works, and district fairness. Can approve, modify allocation ceiling, or return to engineer.",
      actions: [
        "Check priority roads",
        "Verify political commitments",
        "Review emergency works",
        "Ensure district fairness",
        "Approve / Modify / Return"
      ],
      output: "Regional Approved Budget"
    },
    {
      number: 3,
      name: "Agency Technical Review (Head Office)",
      shortName: "Technical",
      icon: FileCheck,
      color: "purple",
      role: "Engineering Unit",
      description: "Engineering unit validates treatment correctness, checks for overdesign, identifies wrong intervention triggers, and ensures standards compliance.",
      actions: [
        "Validate treatment correctness",
        "Check for overdesign",
        "Identify wrong intervention triggers",
        "Ensure standards compliance"
      ],
      output: "Technically Verified Budget"
    },
    {
      number: 4,
      name: "Financial Review",
      shortName: "Financial",
      icon: Calculator,
      color: "orange",
      role: "Finance Department",
      description: "Finance ensures budget fits national ceiling, is balanced across regions, and complies with Capex vs Opex requirements. May cut costs proportionally, remove lowest priority works, or reallocate funds.",
      actions: [
        "Check national ceiling fit",
        "Balance across regions",
        "Verify Capex vs Opex compliance",
        "Cut costs proportionally if needed",
        "Remove lowest priority works",
        "Reallocate funds"
      ],
      output: "Funded Budget Draft"
    },
    {
      number: 5,
      name: "National Approval",
      shortName: "National",
      icon: Award,
      color: "emerald",
      role: "Director General / Ministry",
      description: "Director General or Ministry provides final approval. This becomes the Official Annual Road Maintenance Programme.",
      actions: [
        "Final review and approval",
        "Sign off on budget",
        "Publish programme"
      ],
      output: "Official Annual Road Maintenance Programme"
    }
  ];

  const filteredItems = selectedStage === 0 
    ? budgetItems 
    : budgetItems.filter(item => item.stage === selectedStage);

  const getStageColor = (color: string) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600",
      purple: "from-purple-500 to-purple-600",
      orange: "from-orange-500 to-orange-600",
      emerald: "from-emerald-500 to-emerald-600"
    };
    return colors[color as keyof typeof colors];
  };

  const getStatusBadge = (stage: number) => {
    const colors = {
      1: "bg-blue-100 text-blue-700 border-blue-200",
      2: "bg-green-100 text-green-700 border-green-200",
      3: "bg-purple-100 text-purple-700 border-purple-200",
      4: "bg-orange-100 text-orange-700 border-orange-200",
      5: "bg-emerald-100 text-emerald-700 border-emerald-200"
    };
    return colors[stage as keyof typeof colors] || colors[1];
  };

  const handleExport = () => {
    toast.success("Budget workflow exported to Excel");
  };

  const handleMoveToNextStage = (itemId: string) => {
    toast.success("Budget item moved to next stage");
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
              <GitBranch className="size-8 text-white" />
            </div>
            <div>
              <div className="text-green-700">Budget Workflow</div>
              <p className="text-sm text-muted-foreground mt-1">
                5-stage approval process from regional preparation to national approval
              </p>
            </div>
          </h1>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleExport}
            className="border-green-200 hover:bg-green-50"
          >
            <Download className="size-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Info Banner */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Info className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">Budget Approval Workflow</p>
              <p className="text-blue-700">
                Budget items progress through a structured 5-stage approval process, moving from regional 
                preparation through technical and financial reviews to final national approval. Each stage 
                has specific roles, responsibilities, and outputs to ensure proper budget governance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Workflow Stages Timeline */}
      <Card className="border-green-200">
        <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
          <CardTitle>Workflow Stages</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-12 left-0 right-0 h-1 bg-gray-200 hidden md:block" />
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {workflowStages.map((stage, index) => {
                const Icon = stage.icon;
                const isSelected = selectedStage === stage.number;
                const itemCount = budgetItems.filter(item => item.stage === stage.number).length;
                
                return (
                  <div key={stage.number} className="relative">
                    <button
                      onClick={() => setSelectedStage(stage.number)}
                      className={`w-full transition-all duration-200 ${isSelected ? 'scale-105' : 'hover:scale-102'}`}
                    >
                      <Card className={`border-2 ${isSelected ? 'border-green-500 shadow-lg' : 'border-gray-200'}`}>
                        <CardContent className="pt-6 text-center">
                          <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${getStageColor(stage.color)} rounded-full flex items-center justify-center shadow-lg mb-3 relative z-10`}>
                            <Icon className="size-8 text-white" />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-center gap-2">
                              <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${getStageColor(stage.color)} text-white text-xs font-bold flex items-center justify-center`}>
                                {stage.number}
                              </div>
                              <h3 className="font-semibold text-sm">{stage.shortName}</h3>
                            </div>
                            
                            <p className="text-xs text-muted-foreground">{stage.role}</p>
                            
                            <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(stage.number)}`}>
                              {itemCount} {itemCount === 1 ? 'item' : 'items'}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </button>
                    
                    {/* Arrow between stages */}
                    {index < workflowStages.length - 1 && (
                      <div className="hidden md:flex absolute top-12 -right-8 z-20 items-center justify-center w-16">
                        <ArrowRight className="size-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stage Details */}
      {selectedStage > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-green-200">
            <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
              <CardTitle className="flex items-center gap-2">
                <Info className="size-5 text-green-700" />
                Stage {selectedStage} Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Stage Name</p>
                  <p className="font-semibold">{workflowStages[selectedStage - 1].name}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Responsible Role</p>
                  <p className="font-semibold text-green-700">{workflowStages[selectedStage - 1].role}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Description</p>
                  <p className="text-sm">{workflowStages[selectedStage - 1].description}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Stage Output</p>
                  <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <FileText className="size-5 text-green-600 flex-shrink-0" />
                    <span className="font-medium text-green-700">{workflowStages[selectedStage - 1].output}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="size-5 text-green-700" />
                Actions & Responsibilities
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-2">
                {workflowStages[selectedStage - 1].actions.map((action, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors">
                    <CheckCircle className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{action}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Budget Items Table */}
      <Card className="border-green-200">
        <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="size-5 text-green-700" />
              Budget Items {selectedStage > 0 ? `- Stage ${selectedStage}` : '(All Stages)'}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedStage(0)}
              className={selectedStage === 0 ? 'bg-green-50 border-green-500' : ''}
            >
              View All Stages
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Item ID
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Road Name
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Treatment
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Length (km)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Cost
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                    Current Stage
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Approver
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-green-50/50 transition-colors">
                    <td className="py-4 px-4 font-medium">{item.id}</td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium">{item.roadName}</p>
                        {item.regionalNotes && (
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                            Note: {item.regionalNotes}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">{item.treatment}</td>
                    <td className="py-4 px-4 text-right">{item.length.toFixed(1)}</td>
                    <td className="py-4 px-4 text-right font-medium text-green-700">
                      ${(item.cost / 1000000).toFixed(2)}M
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getStageColor(workflowStages[item.stage - 1].color)} text-white text-sm font-bold flex items-center justify-center`}>
                          {item.stage}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(item.stage)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm">{item.approver}</td>
                    <td className="py-4 px-4 text-center">
                      {item.stage < 5 && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMoveToNextStage(item.id)}
                          className="border-green-200 hover:bg-green-50"
                        >
                          <Send className="size-3 mr-1" />
                          Next
                        </Button>
                      )}
                      {item.stage === 5 && (
                        <div className="flex items-center justify-center gap-1 text-emerald-600">
                          <CheckCircle className="size-4" />
                          <span className="text-xs font-medium">Approved</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-green-50 font-medium">
                  <td className="py-4 px-4" colSpan={3}>
                    <span className="text-green-700">TOTAL ({filteredItems.length} items)</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    {filteredItems.reduce((sum, item) => sum + item.length, 0).toFixed(1)} km
                  </td>
                  <td className="py-4 px-4 text-right text-green-700 text-lg">
                    ${(filteredItems.reduce((sum, item) => sum + item.cost, 0) / 1000000).toFixed(2)}M
                  </td>
                  <td className="py-4 px-4" colSpan={4}></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Example Warning */}
      {selectedStage === 3 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="size-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-yellow-900">
                <p className="font-medium mb-1">Technical Review Example</p>
                <p className="text-yellow-700">
                  During technical review, items may be flagged for issues such as: "Overlay proposed on PCI 85 road" 
                  (suggesting overdesign), "Reconstruction on fair condition pavement" (wrong intervention trigger), 
                  or "Treatment exceeds standards specifications" (standards non-compliance).
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
