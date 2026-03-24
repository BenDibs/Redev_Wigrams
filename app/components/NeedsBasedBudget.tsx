import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  TrendingUp,
  Calculator,
  Download,
  RefreshCw,
  Info,
  DollarSign,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { toast } from "sonner";

interface BudgetCalculation {
  category: string;
  networkLength: number;
  condition: string;
  unitCost: number;
  totalCost: number;
  priority: string;
}

export function NeedsBasedBudget() {
  const [analysisYear, setAnalysisYear] = useState("2026");
  const [networkCondition, setNetworkCondition] = useState("current");
  const [calculations, setCalculations] = useState<BudgetCalculation[]>([
    {
      category: "Highway - Asphalt",
      networkLength: 450.5,
      condition: "Fair",
      unitCost: 85000,
      totalCost: 38292500,
      priority: "High"
    },
    {
      category: "Arterial - Concrete",
      networkLength: 225.3,
      condition: "Poor",
      unitCost: 125000,
      totalCost: 28162500,
      priority: "Critical"
    },
    {
      category: "Collector - Asphalt",
      networkLength: 687.2,
      condition: "Good",
      unitCost: 65000,
      totalCost: 44668000,
      priority: "Medium"
    },
    {
      category: "Local - Gravel",
      networkLength: 892.7,
      condition: "Very Poor",
      unitCost: 95000,
      totalCost: 84806500,
      priority: "Critical"
    }
  ]);

  const totalBudgetNeeded = calculations.reduce((sum, item) => sum + item.totalCost, 0);
  const criticalBudget = calculations
    .filter(item => item.priority === "Critical")
    .reduce((sum, item) => sum + item.totalCost, 0);
  const highBudget = calculations
    .filter(item => item.priority === "High")
    .reduce((sum, item) => sum + item.totalCost, 0);

  const handleCalculate = () => {
    toast.success("Budget needs recalculated successfully");
  };

  const handleExport = () => {
    toast.success("Needs-based budget exported to Excel");
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      Critical: "bg-red-100 text-red-700 border-red-200",
      High: "bg-orange-100 text-orange-700 border-orange-200",
      Medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
      Low: "bg-green-100 text-green-700 border-green-200"
    };
    return colors[priority as keyof typeof colors] || colors.Medium;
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
            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
              <TrendingUp className="size-8 text-white" />
            </div>
            <div>
              <div className="text-green-700">Needs-Based Budget</div>
              <p className="text-sm text-muted-foreground mt-1">
                Ideal budget required to maintain network in good condition
              </p>
            </div>
          </h1>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={handleCalculate}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            <Calculator className="size-4 mr-2" />
            Calculate Budget
          </Button>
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
              <p className="font-medium mb-1">What is Needs-Based Budgeting?</p>
              <p className="text-blue-700">
                This budget type calculates the total funding required to bring all road assets to a desired 
                condition level and maintain them over time. It represents the "ideal budget" without financial 
                constraints, based on engineering assessments and network condition data.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-green-200">
          <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
            <CardTitle className="text-base">Analysis Parameters</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Analysis Year</Label>
              <Select value={analysisYear} onValueChange={setAnalysisYear}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2027">2027</SelectItem>
                  <SelectItem value="2028">2028</SelectItem>
                  <SelectItem value="2029">2029</SelectItem>
                  <SelectItem value="2030">2030</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Network Condition</Label>
              <Select value={networkCondition} onValueChange={setNetworkCondition}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="current">Current Condition</SelectItem>
                  <SelectItem value="projected">Projected Condition</SelectItem>
                  <SelectItem value="target">Target Condition (Good)</SelectItem>
                  <SelectItem value="excellent">Target Condition (Excellent)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Planning Horizon</Label>
              <Select defaultValue="1">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Year</SelectItem>
                  <SelectItem value="3">3 Years</SelectItem>
                  <SelectItem value="5">5 Years</SelectItem>
                  <SelectItem value="10">10 Years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <Card className="border-green-200">
          <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
            <CardTitle className="text-base">Total Budget Required</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-700">
                ${(totalBudgetNeeded / 1000000).toFixed(2)}M
              </div>
              <p className="text-sm text-muted-foreground mt-2">Annual budget needed</p>
              <div className="mt-4 pt-4 border-t space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Critical Priority:</span>
                  <span className="font-medium text-red-700">
                    ${(criticalBudget / 1000000).toFixed(2)}M
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">High Priority:</span>
                  <span className="font-medium text-orange-700">
                    ${(highBudget / 1000000).toFixed(2)}M
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200">
          <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
            <CardTitle className="text-base">Network Coverage</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Total Network Length</span>
                  <span className="font-medium">2,255.7 km</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-emerald-600 w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Sections Requiring Work</span>
                  <span className="font-medium">1,780.2 km (79%)</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 w-[79%]" />
                </div>
              </div>

              <div className="pt-2 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="size-4 text-green-600" />
                  <span>100% of network analyzed</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budget Breakdown Table */}
      <Card className="border-green-200">
        <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="size-5 text-green-700" />
            Budget Needs by Category
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Road Category
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Network Length (km)
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                    Condition
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Unit Cost ($/km)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Total Cost
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                    Priority
                  </th>
                </tr>
              </thead>
              <tbody>
                {calculations.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-green-50/50 transition-colors">
                    <td className="py-4 px-4 font-medium">{item.category}</td>
                    <td className="py-4 px-4 text-right">{item.networkLength.toFixed(1)}</td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getConditionBadge(item.condition)}`}>
                        {item.condition}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      ${item.unitCost.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right font-medium text-green-700">
                      ${(item.totalCost / 1000000).toFixed(2)}M
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getPriorityBadge(item.priority)}`}>
                        {item.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-green-50 font-medium">
                  <td className="py-4 px-4" colSpan={4}>
                    <span className="text-green-700">TOTAL BUDGET REQUIRED</span>
                  </td>
                  <td className="py-4 px-4 text-right text-green-700 text-lg">
                    ${(totalBudgetNeeded / 1000000).toFixed(2)}M
                  </td>
                  <td className="py-4 px-4"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="border-green-200">
        <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="size-5 text-green-700" />
            Budget Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="size-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-red-900">Critical Funding Gap</p>
                <p className="text-sm text-red-700 mt-1">
                  Local roads (gravel) require immediate attention with $84.8M needed for rehabilitation. 
                  Delaying this work will result in 15-20% cost escalation annually.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <Info className="size-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-yellow-900">Preventive Maintenance Opportunity</p>
                <p className="text-sm text-yellow-700 mt-1">
                  Collector roads currently in "Good" condition can be maintained cost-effectively with 
                  routine maintenance programs, avoiding expensive rehabilitation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-green-900">Long-term Savings</p>
                <p className="text-sm text-green-700 mt-1">
                  Funding the full needs-based budget will reduce future maintenance costs by 30-40% 
                  over a 10-year period by preventing deterioration.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
