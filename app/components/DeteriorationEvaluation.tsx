import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { 
  TrendingDown, 
  AlertTriangle, 
  Clock,
  BarChart3,
  Activity,
  Eye,
  Download,
  CheckCircle2,
  ArrowDownRight
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, ComposedChart } from "recharts";

export function DeteriorationEvaluation() {
  // Deterioration Rate Data
  const deteriorationRateData = [
    { roadName: "Main Street", currentPCI: 92, projectedPCI: 85, deteriorationRate: 1.2, years: 5 },
    { roadName: "Highway 101", currentPCI: 78, projectedPCI: 65, deteriorationRate: 2.6, years: 5 },
    { roadName: "Park Avenue", currentPCI: 65, projectedPCI: 48, deteriorationRate: 3.4, years: 5 },
    { roadName: "Industrial Road", currentPCI: 48, projectedPCI: 32, deteriorationRate: 3.2, years: 5 },
    { roadName: "Old Market Road", currentPCI: 32, projectedPCI: 18, deteriorationRate: 2.8, years: 5 }
  ];

  // Historical PCI Data for Deterioration Analysis
  const historicalPCIData = [
    { year: "2020", mainStreet: 98, highway101: 92, parkAvenue: 85, industrialRoad: 72, oldMarket: 58 },
    { year: "2021", mainStreet: 96, highway101: 88, parkAvenue: 80, industrialRoad: 65, oldMarket: 52 },
    { year: "2022", mainStreet: 94, highway101: 84, parkAvenue: 74, industrialRoad: 58, oldMarket: 45 },
    { year: "2023", mainStreet: 93, highway101: 81, parkAvenue: 69, industrialRoad: 53, oldMarket: 38 },
    { year: "2024", mainStreet: 92, highway101: 78, parkAvenue: 65, industrialRoad: 48, oldMarket: 32 }
  ];

  // Future Projection Data
  const projectionData = [
    { year: "2024", actual: 63, projected: null, lowerBound: null, upperBound: null },
    { year: "2025", actual: null, projected: 61, lowerBound: 59, upperBound: 63 },
    { year: "2026", actual: null, projected: 58, lowerBound: 55, upperBound: 61 },
    { year: "2027", actual: null, projected: 55, lowerBound: 51, upperBound: 59 },
    { year: "2028", actual: null, projected: 52, lowerBound: 47, upperBound: 57 },
    { year: "2029", actual: null, projected: 49, lowerBound: 43, upperBound: 55 },
    { year: "2030", actual: null, projected: 46, lowerBound: 39, upperBound: 53 }
  ];

  // Deterioration by Traffic Volume
  const deteriorationByTrafficData = [
    { volume: "Very High", avgRate: 3.8, roadCount: 1 },
    { volume: "High", avgRate: 3.2, roadCount: 2 },
    { volume: "Medium", avgRate: 2.4, roadCount: 2 },
    { volume: "Low", avgRate: 1.5, roadCount: 0 }
  ].filter(d => d.roadCount > 0);

  const avgDeteriorationRate = deteriorationRateData.reduce((sum, r) => sum + r.deteriorationRate, 0) / deteriorationRateData.length;

  const getDeteriorationColor = (rate: number) => {
    if (rate >= 3.5) return "text-red-600";
    if (rate >= 2.5) return "text-orange-600";
    if (rate >= 1.5) return "text-yellow-600";
    return "text-green-600";
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Deterioration Evaluation</h1>
          <p className="text-muted-foreground mt-1">
            Advanced deterioration analysis, trends, and future projections
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export Deterioration Report
        </Button>
      </div>

      {/* Deterioration Rate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-900">Network Avg Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-6 h-6 text-orange-600" />
              <div className="text-3xl font-semibold text-orange-900">{avgDeteriorationRate.toFixed(1)}</div>
            </div>
            <p className="text-xs text-orange-700 mt-1">PCI points per year</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100/50 border-red-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-900">Critical Deterioration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <div className="text-3xl font-semibold text-red-900">
                {deteriorationRateData.filter(r => r.deteriorationRate >= 3).length}
              </div>
            </div>
            <p className="text-xs text-red-700 mt-1">Roads with rate ≥ 3.0</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-900">5-Year Projection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-purple-600" />
              <div className="text-3xl font-semibold text-purple-900">46</div>
            </div>
            <p className="text-xs text-purple-700 mt-1">Projected avg PCI (2030)</p>
          </CardContent>
        </Card>
      </div>

      {/* Historical Deterioration Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-green-600" />
              Historical PCI Trends by Road
            </CardTitle>
            <CardDescription>
              5-year historical deterioration patterns
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalPCIData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="year" stroke="#6b7280" />
                <YAxis stroke="#6b7280" domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Line key="mainStreet-line" type="monotone" dataKey="mainStreet" stroke="#22c55e" strokeWidth={2} name="Main Street" />
                <Line key="highway101-line" type="monotone" dataKey="highway101" stroke="#3b82f6" strokeWidth={2} name="Highway 101" />
                <Line key="parkAvenue-line" type="monotone" dataKey="parkAvenue" stroke="#f59e0b" strokeWidth={2} name="Park Avenue" />
                <Line key="industrialRoad-line" type="monotone" dataKey="industrialRoad" stroke="#ef4444" strokeWidth={2} name="Industrial Road" />
                <Line key="oldMarket-line" type="monotone" dataKey="oldMarket" stroke="#8b5cf6" strokeWidth={2} name="Old Market" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-blue-600" />
              Future PCI Projection
            </CardTitle>
            <CardDescription>
              Network-wide 7-year forecast with confidence interval
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="year" stroke="#6b7280" />
                <YAxis stroke="#6b7280" domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Area 
                  key="upperBound-area"
                  type="monotone" 
                  dataKey="upperBound" 
                  fill="#93c5fd" 
                  stroke="none" 
                  fillOpacity={0.3}
                  name="Upper Bound"
                />
                <Area 
                  key="lowerBound-area"
                  type="monotone" 
                  dataKey="lowerBound" 
                  fill="#93c5fd" 
                  stroke="none" 
                  fillOpacity={0.3}
                  name="Lower Bound"
                />
                <Line 
                  key="actual-line"
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', r: 5 }}
                  name="Actual PCI"
                />
                <Line 
                  key="projected-line"
                  type="monotone" 
                  dataKey="projected" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  dot={{ fill: '#ef4444', r: 5 }}
                  name="Projected PCI"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Deterioration by Traffic Volume */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-600" />
              Deterioration Rate by Traffic Volume
            </CardTitle>
            <CardDescription>
              Impact of traffic on pavement deterioration
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deteriorationByTrafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="volume" stroke="#6b7280" />
                <YAxis stroke="#6b7280" label={{ value: 'PCI/year', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Bar key="avgRate-bar" dataKey="avgRate" fill="#8b5cf6" name="Avg Deterioration Rate" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Deterioration Rate Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-orange-600" />
              Road-Specific Deterioration Analysis
            </CardTitle>
            <CardDescription>
              Individual road deterioration rates and projections
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {deteriorationRateData.map((road, index) => (
                <div key={index} className="p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{road.roadName}</p>
                      <span className={`text-xs font-bold flex items-center gap-1 ${getDeteriorationColor(road.deteriorationRate)}`}>
                        <ArrowDownRight className="w-3 h-3" />
                        {road.deteriorationRate.toFixed(1)} PCI/yr
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span>Current PCI: <span className="font-semibold text-foreground">{road.currentPCI}</span></span>
                    <span>→</span>
                    <span>Projected (2029): <span className="font-semibold text-orange-600">{road.projectedPCI}</span></span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-orange-500 h-2 rounded-full transition-all"
                      style={{ width: `${road.currentPCI}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deterioration Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600" />
            Deterioration Analysis Insights
          </CardTitle>
          <CardDescription>
            Key findings and recommendations from deterioration evaluation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <TrendingDown className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Accelerated Deterioration</h4>
                  <p className="text-sm text-blue-700">
                    High-traffic roads (Highway 101, Industrial Road) showing accelerated deterioration rates 
                    of 2.6-3.2 PCI points/year, requiring immediate preventive maintenance.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">Stable Performance</h4>
                  <p className="text-sm text-green-700">
                    Main Street maintaining excellent condition with low deterioration rate of 1.2 PCI/year, 
                    demonstrating effective preventive maintenance strategy.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-1">Intervention Required</h4>
                  <p className="text-sm text-orange-700">
                    Park Avenue and Old Market Road require major rehabilitation within 2-3 years 
                    to prevent critical condition threshold.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="flex items-start gap-3">
                <BarChart3 className="w-5 h-5 text-purple-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-purple-900 mb-1">Network Forecast</h4>
                  <p className="text-sm text-purple-700">
                    Without intervention, network average PCI projected to decline from 63 to 46 by 2030, 
                    crossing into "Poor" category and requiring $2.5M in reactive maintenance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
