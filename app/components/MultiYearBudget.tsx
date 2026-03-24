import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  CalendarRange,
  TrendingUp,
  Download,
  BarChart3,
  DollarSign,
  AlertCircle,
  Settings
} from "lucide-react";
import { toast } from "sonner";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";

interface YearlyBudget {
  year: string;
  needsBased: number;
  allocated: number;
  deficit: number;
  cumulativeDeficit: number;
  networkCondition: number;
}

interface CategoryBudget {
  category: string;
  y2026: number;
  y2027: number;
  y2028: number;
  y2029: number;
  y2030: number;
  total: number;
}

export function MultiYearBudget() {
  const [planningHorizon, setPlanningHorizon] = useState("5");
  const [annualIncrease, setAnnualIncrease] = useState("3");
  const [yearlyData] = useState<YearlyBudget[]>([
    {
      year: "2026",
      needsBased: 195.9,
      allocated: 150.0,
      deficit: 45.9,
      cumulativeDeficit: 45.9,
      networkCondition: 68
    },
    {
      year: "2027",
      needsBased: 201.8,
      allocated: 154.5,
      deficit: 47.3,
      cumulativeDeficit: 93.2,
      networkCondition: 65
    },
    {
      year: "2028",
      needsBased: 207.9,
      allocated: 159.1,
      deficit: 48.8,
      cumulativeDeficit: 142.0,
      networkCondition: 62
    },
    {
      year: "2029",
      needsBased: 214.1,
      allocated: 163.9,
      deficit: 50.2,
      cumulativeDeficit: 192.2,
      networkCondition: 59
    },
    {
      year: "2030",
      needsBased: 220.5,
      allocated: 168.8,
      deficit: 51.7,
      cumulativeDeficit: 243.9,
      networkCondition: 56
    }
  ]);

  const [categoryBudgets] = useState<CategoryBudget[]>([
    {
      category: "Highway - Asphalt",
      y2026: 38.3,
      y2027: 39.4,
      y2028: 40.6,
      y2029: 41.8,
      y2030: 43.1,
      total: 203.2
    },
    {
      category: "Arterial - Concrete",
      y2026: 28.2,
      y2027: 29.0,
      y2028: 29.9,
      y2029: 30.8,
      y2030: 31.7,
      total: 149.6
    },
    {
      category: "Collector - Asphalt",
      y2026: 44.7,
      y2027: 46.0,
      y2028: 47.4,
      y2029: 48.8,
      y2030: 50.3,
      total: 237.2
    },
    {
      category: "Local - Gravel",
      y2026: 84.8,
      y2027: 87.3,
      y2028: 89.9,
      y2029: 92.6,
      y2030: 95.4,
      total: 450.0
    }
  ]);

  const totalAllocated = yearlyData.reduce((sum, year) => sum + year.allocated, 0);
  const totalNeeded = yearlyData.reduce((sum, year) => sum + year.needsBased, 0);
  const totalDeficit = yearlyData.reduce((sum, year) => sum + year.deficit, 0);

  const handleGenerate = () => {
    toast.success("Multi-year budget plan generated");
  };

  const handleExport = () => {
    toast.success("Multi-year budget exported to Excel");
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
              <CalendarRange className="size-8 text-white" />
            </div>
            <div>
              <div className="text-blue-700">Multi-Year Budget</div>
              <p className="text-sm text-muted-foreground mt-1">
                3-10 year capital planning and financial forecasting
              </p>
            </div>
          </h1>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={handleGenerate}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          >
            <BarChart3 className="size-4 mr-2" />
            Generate Plan
          </Button>
          <Button
            variant="outline"
            onClick={handleExport}
            className="border-blue-200 hover:bg-blue-50"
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
              <p className="font-medium mb-1">What is Multi-Year Budget Planning?</p>
              <p className="text-blue-700">
                This module forecasts budget requirements and network condition over a 3-10 year period, 
                accounting for inflation, deterioration rates, and treatment effectiveness. It helps plan 
                capital expenditures and identify long-term funding gaps.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-blue-200">
          <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
            <CardTitle className="text-base">Planning Parameters</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Planning Horizon</Label>
              <Select value={planningHorizon} onValueChange={setPlanningHorizon}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 Years</SelectItem>
                  <SelectItem value="5">5 Years</SelectItem>
                  <SelectItem value="7">7 Years</SelectItem>
                  <SelectItem value="10">10 Years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Annual Budget Increase (%)</Label>
              <Input
                type="number"
                value={annualIncrease}
                onChange={(e) => setAnnualIncrease(e.target.value)}
                placeholder="3"
              />
            </div>

            <div className="space-y-2">
              <Label>Inflation Rate (%)</Label>
              <Input
                type="number"
                defaultValue="2.5"
                placeholder="2.5"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200">
          <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
            <CardTitle className="text-base">5-Year Total</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Needed</p>
                <p className="text-3xl font-bold text-blue-700">
                  ${totalNeeded.toFixed(1)}M
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Allocated</p>
                <p className="text-3xl font-bold text-green-700">
                  ${totalAllocated.toFixed(1)}M
                </p>
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground mb-1">Funding Gap</p>
                <p className="text-2xl font-bold text-red-700">
                  -${totalDeficit.toFixed(1)}M
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200">
          <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
            <CardTitle className="text-base">Network Projection</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Current (2026)</span>
                  <span className="font-medium">68%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-blue-600 w-[68%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Projected (2030)</span>
                  <span className="font-medium text-orange-600">56%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 w-[56%]" />
                </div>
              </div>

              <div className="pt-2 border-t">
                <div className="flex items-center gap-2 text-sm text-red-600">
                  <AlertCircle className="size-4" />
                  <span>12% deterioration</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200">
          <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
            <CardTitle className="text-base">Key Metrics</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg. Annual Deficit</p>
                <p className="text-2xl font-bold text-red-700">
                  ${(totalDeficit / 5).toFixed(1)}M
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Cumulative Gap (2030)</p>
                <p className="text-2xl font-bold text-red-700">
                  ${yearlyData[4].cumulativeDeficit.toFixed(1)}M
                </p>
              </div>

              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground">
                  Budget adequacy: {((totalAllocated / totalNeeded) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budget Trend Chart */}
      <Card className="border-blue-200">
        <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="size-5 text-blue-700" />
            Budget Trends & Network Condition Forecast
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis yAxisId="left" label={{ value: 'Budget ($ Millions)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'Network Condition (%)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Area 
                key="needs-based"
                yAxisId="left" 
                type="monotone" 
                dataKey="needsBased" 
                stackId="1"
                stroke="#ef4444" 
                fill="#ef4444" 
                fillOpacity={0.3}
                name="Needs-Based Budget"
              />
              <Area 
                key="allocated"
                yAxisId="left" 
                type="monotone" 
                dataKey="allocated" 
                stackId="2"
                stroke="#10b981" 
                fill="#10b981" 
                fillOpacity={0.4}
                name="Allocated Budget"
              />
              <Line 
                key="network-condition"
                yAxisId="right" 
                type="monotone" 
                dataKey="networkCondition" 
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 4 }}
                name="Network Condition (%)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Yearly Breakdown Table */}
      <Card className="border-blue-200">
        <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="size-5 text-blue-700" />
            Year-by-Year Budget Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Year
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Needs-Based ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Allocated ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Annual Deficit ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Cumulative Deficit ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Network Condition (%)
                  </th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.map((year) => (
                  <tr key={year.year} className="border-b hover:bg-blue-50/50 transition-colors">
                    <td className="py-4 px-4 font-medium">{year.year}</td>
                    <td className="py-4 px-4 text-right text-red-700">
                      ${year.needsBased.toFixed(1)}
                    </td>
                    <td className="py-4 px-4 text-right text-green-700">
                      ${year.allocated.toFixed(1)}
                    </td>
                    <td className="py-4 px-4 text-right text-orange-700">
                      -${year.deficit.toFixed(1)}
                    </td>
                    <td className="py-4 px-4 text-right font-medium text-red-700">
                      -${year.cumulativeDeficit.toFixed(1)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-500 to-blue-600"
                            style={{ width: `${year.networkCondition}%` }}
                          />
                        </div>
                        <span className="font-medium">{year.networkCondition}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-blue-50 font-medium">
                  <td className="py-4 px-4">TOTAL (5 Years)</td>
                  <td className="py-4 px-4 text-right text-red-700">
                    ${totalNeeded.toFixed(1)}
                  </td>
                  <td className="py-4 px-4 text-right text-green-700">
                    ${totalAllocated.toFixed(1)}
                  </td>
                  <td className="py-4 px-4 text-right text-orange-700">
                    -${totalDeficit.toFixed(1)}
                  </td>
                  <td className="py-4 px-4 text-right text-red-700">
                    -${yearlyData[4].cumulativeDeficit.toFixed(1)}
                  </td>
                  <td className="py-4 px-4"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Category Budget Distribution */}
      <Card className="border-blue-200">
        <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="size-5 text-blue-700" />
            Budget by Road Category (5-Year Plan)
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Category
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    2026 ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    2027 ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    2028 ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    2029 ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    2030 ($M)
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    5-Year Total ($M)
                  </th>
                </tr>
              </thead>
              <tbody>
                {categoryBudgets.map((cat, index) => (
                  <tr key={index} className="border-b hover:bg-blue-50/50 transition-colors">
                    <td className="py-4 px-4 font-medium">{cat.category}</td>
                    <td className="py-4 px-4 text-right">${cat.y2026.toFixed(1)}</td>
                    <td className="py-4 px-4 text-right">${cat.y2027.toFixed(1)}</td>
                    <td className="py-4 px-4 text-right">${cat.y2028.toFixed(1)}</td>
                    <td className="py-4 px-4 text-right">${cat.y2029.toFixed(1)}</td>
                    <td className="py-4 px-4 text-right">${cat.y2030.toFixed(1)}</td>
                    <td className="py-4 px-4 text-right font-medium text-blue-700">
                      ${cat.total.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
