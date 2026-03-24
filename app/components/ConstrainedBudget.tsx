import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Lock,
  Play,
  Download,
  Settings,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Zap
} from "lucide-react";
import { toast } from "sonner";

interface OptimizedProject {
  id: string;
  section: string;
  roadClass: string;
  length: number;
  currentCondition: string;
  treatment: string;
  cost: number;
  benefit: number;
  bcRatio: number;
  rank: number;
  selected: boolean;
}

export function ConstrainedBudget() {
  const [availableBudget, setAvailableBudget] = useState("25000000");
  const [optimizationMethod, setOptimizationMethod] = useState("bcr");
  const [projects, setProjects] = useState<OptimizedProject[]>([
    {
      id: "P001",
      section: "NH-101 Section A",
      roadClass: "Highway",
      length: 12.5,
      currentCondition: "Poor",
      treatment: "Overlay",
      cost: 1062500,
      benefit: 2125000,
      bcRatio: 2.0,
      rank: 1,
      selected: true
    },
    {
      id: "P002",
      section: "AR-205 Section B",
      roadClass: "Arterial",
      length: 8.3,
      currentCondition: "Very Poor",
      treatment: "Reconstruction",
      cost: 1037500,
      benefit: 1868750,
      bcRatio: 1.8,
      rank: 2,
      selected: true
    },
    {
      id: "P003",
      section: "CL-310 Section C",
      roadClass: "Collector",
      length: 15.2,
      currentCondition: "Fair",
      treatment: "Patching",
      cost: 988000,
      benefit: 1729000,
      bcRatio: 1.75,
      rank: 3,
      selected: true
    },
    {
      id: "P004",
      section: "NH-102 Section D",
      roadClass: "Highway",
      length: 10.8,
      currentCondition: "Poor",
      treatment: "Milling & Overlay",
      cost: 918000,
      benefit: 1560600,
      bcRatio: 1.7,
      rank: 4,
      selected: true
    },
    {
      id: "P005",
      section: "LR-450 Section E",
      roadClass: "Local",
      length: 22.4,
      currentCondition: "Very Poor",
      treatment: "Gravel Resurfacing",
      cost: 2128000,
      benefit: 3404800,
      bcRatio: 1.6,
      rank: 5,
      selected: true
    },
    {
      id: "P006",
      section: "AR-206 Section F",
      roadClass: "Arterial",
      length: 9.5,
      currentCondition: "Fair",
      treatment: "Crack Sealing",
      cost: 617500,
      benefit: 956250,
      bcRatio: 1.55,
      rank: 6,
      selected: true
    },
    {
      id: "P007",
      section: "CL-311 Section G",
      roadClass: "Collector",
      length: 18.7,
      currentCondition: "Good",
      treatment: "Routine Maintenance",
      cost: 1215500,
      benefit: 1823250,
      bcRatio: 1.5,
      rank: 7,
      selected: false
    },
    {
      id: "P008",
      section: "LR-451 Section H",
      roadClass: "Local",
      length: 14.3,
      currentCondition: "Poor",
      treatment: "Gravel Resurfacing",
      cost: 1358500,
      benefit: 1901900,
      bcRatio: 1.4,
      rank: 8,
      selected: false
    }
  ]);

  const selectedProjects = projects.filter(p => p.selected);
  const totalSpent = selectedProjects.reduce((sum, p) => sum + p.cost, 0);
  const totalBenefit = selectedProjects.reduce((sum, p) => sum + p.benefit, 0);
  const remainingBudget = parseFloat(availableBudget) - totalSpent;
  const budgetUtilization = (totalSpent / parseFloat(availableBudget)) * 100;

  const handleOptimize = () => {
    toast.success("Budget optimization completed");
  };

  const handleExport = () => {
    toast.success("Constrained budget exported to Excel");
  };

  const toggleProject = (id: string) => {
    setProjects(projects.map(p => 
      p.id === id ? { ...p, selected: !p.selected } : p
    ));
  };

  const getConditionBadge = (condition: string) => {
    const colors = {
      Excellent: "bg-green-100 text-green-700",
      Good: "bg-blue-100 text-blue-700",
      Fair: "bg-yellow-100 text-yellow-700",
      Poor: "bg-orange-100 text-orange-700",
      "Very Poor": "bg-red-100 text-red-700"
    };
    return colors[condition as keyof typeof colors] || colors.Fair;
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-lg">
              <Lock className="size-8 text-white" />
            </div>
            <div>
              <div className="text-orange-700">Constrained Budget</div>
              <p className="text-sm text-muted-foreground mt-1">
                Optimize limited budget allocation using benefit-cost analysis
              </p>
            </div>
          </h1>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={handleOptimize}
            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
          >
            <Zap className="size-4 mr-2" />
            Run Optimization
          </Button>
          <Button
            variant="outline"
            onClick={handleExport}
            className="border-orange-200 hover:bg-orange-50"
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
            <Settings className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">What is Constrained Budget Optimization?</p>
              <p className="text-blue-700">
                When available funding is less than the ideal needs-based budget, this module uses optimization 
                algorithms to prioritize projects that deliver maximum network benefit within budget constraints. 
                The system ranks projects using benefit-cost ratios, condition indices, and strategic importance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Panel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-orange-200">
          <CardHeader className="bg-gradient-to-br from-orange-50 to-red-50 border-b">
            <CardTitle className="text-base">Budget Constraint</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Available Budget ($)</Label>
              <Input
                type="number"
                value={availableBudget}
                onChange={(e) => setAvailableBudget(e.target.value)}
                placeholder="Enter budget amount"
              />
            </div>

            <div className="space-y-2">
              <Label>Fiscal Year</Label>
              <Select defaultValue="2026">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">FY 2026</SelectItem>
                  <SelectItem value="2027">FY 2027</SelectItem>
                  <SelectItem value="2028">FY 2028</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardHeader className="bg-gradient-to-br from-orange-50 to-red-50 border-b">
            <CardTitle className="text-base">Optimization Method</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Priority Method</Label>
              <Select value={optimizationMethod} onValueChange={setOptimizationMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bcr">Benefit-Cost Ratio</SelectItem>
                  <SelectItem value="condition">Worst Condition First</SelectItem>
                  <SelectItem value="traffic">Traffic Volume</SelectItem>
                  <SelectItem value="strategic">Strategic Importance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Road Class Weight</Label>
              <Select defaultValue="equal">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equal">Equal Weight</SelectItem>
                  <SelectItem value="highway">Highway Priority</SelectItem>
                  <SelectItem value="balanced">Balanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardHeader className="bg-gradient-to-br from-orange-50 to-red-50 border-b">
            <CardTitle className="text-base">Budget Status</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Allocated</span>
                  <span className="font-medium">${(totalSpent / 1000000).toFixed(2)}M</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Available</span>
                  <span className="font-medium">${(parseFloat(availableBudget) / 1000000).toFixed(2)}M</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-500 to-red-600 transition-all"
                    style={{ width: `${Math.min(budgetUtilization, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {budgetUtilization.toFixed(1)}% utilized
                </p>
              </div>

              <div className="pt-4 border-t">
                <div className="text-sm">
                  <span className="text-muted-foreground">Remaining:</span>
                  <span className={`ml-2 font-medium ${remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${(remainingBudget / 1000000).toFixed(2)}M
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardHeader className="bg-gradient-to-br from-orange-50 to-red-50 border-b">
            <CardTitle className="text-base">Optimization Results</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Projects Selected</p>
                <p className="text-2xl font-bold text-orange-700">{selectedProjects.length}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Benefit</p>
                <p className="text-2xl font-bold text-green-700">
                  ${(totalBenefit / 1000000).toFixed(2)}M
                </p>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle className="size-4" />
                  <span>Optimized allocation</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Optimized Projects Table */}
      <Card className="border-orange-200">
        <CardHeader className="bg-gradient-to-br from-orange-50 to-red-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <Zap className="size-5 text-orange-700" />
            Optimized Project List
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground w-16">
                    Select
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Rank
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Section ID
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Road Class
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Length (km)
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                    Condition
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Treatment
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Cost
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Benefit
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    B/C Ratio
                  </th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr 
                    key={project.id} 
                    className={`border-b hover:bg-orange-50/50 transition-colors ${!project.selected ? 'opacity-50' : ''}`}
                  >
                    <td className="py-4 px-4">
                      <input
                        type="checkbox"
                        checked={project.selected}
                        onChange={() => toggleProject(project.id)}
                        className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {project.rank}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium">{project.section}</td>
                    <td className="py-4 px-4">{project.roadClass}</td>
                    <td className="py-4 px-4 text-right">{project.length.toFixed(1)}</td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getConditionBadge(project.currentCondition)}`}>
                        {project.currentCondition}
                      </span>
                    </td>
                    <td className="py-4 px-4">{project.treatment}</td>
                    <td className="py-4 px-4 text-right">
                      ${(project.cost / 1000000).toFixed(2)}M
                    </td>
                    <td className="py-4 px-4 text-right text-green-700">
                      ${(project.benefit / 1000000).toFixed(2)}M
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="font-medium text-orange-700">{project.bcRatio.toFixed(2)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-orange-50 font-medium">
                  <td className="py-4 px-4" colSpan={7}>
                    <span className="text-orange-700">SELECTED PROJECTS TOTAL</span>
                  </td>
                  <td className="py-4 px-4 text-right text-orange-700">
                    ${(totalSpent / 1000000).toFixed(2)}M
                  </td>
                  <td className="py-4 px-4 text-right text-green-700">
                    ${(totalBenefit / 1000000).toFixed(2)}M
                  </td>
                  <td className="py-4 px-4 text-right text-orange-700">
                    {selectedProjects.length > 0 ? (totalBenefit / totalSpent).toFixed(2) : '0.00'}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Warnings */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="size-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-yellow-900">
              <p className="font-medium mb-1">Budget Shortfall Analysis</p>
              <p className="text-yellow-700">
                The current budget allocation of ${(parseFloat(availableBudget) / 1000000).toFixed(2)}M 
                covers only {selectedProjects.length} of {projects.length} prioritized projects. 
                Unfunded projects will continue to deteriorate, resulting in higher future costs. 
                Consider multi-year planning or emergency fund allocation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
