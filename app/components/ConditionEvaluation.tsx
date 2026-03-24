import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { cn } from "./ui/utils";
import { 
  Video,
  Activity,
  Eye,
  MapPin,
  Play,
  Pause,
  Download,
  AlertCircle,
  CheckCircle2,
  TrendingDown,
  FileText,
  Save,
  Send,
  Gauge,
  Route,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  X
} from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { toast } from "sonner";

interface DataSource {
  id: string;
  name: string;
  icon: any;
  status: "active" | "pending" | "unavailable";
  dateCollected: string;
  coverage: number;
}

interface ConditionResult {
  indicator: string;
  score: number;
  weight: number;
  weightedScore: number;
  rating: string;
}

export function ConditionEvaluation() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSource, setSelectedSource] = useState<string>("video");
  const [selectedRoad, setSelectedRoad] = useState("RD-001");
  const [selectedSegment, setSelectedSegment] = useState("seg-1");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedSources, setSelectedSources] = useState<string[]>(["video"]);

  // Mock data sources
  const dataSources: DataSource[] = [
    {
      id: "video",
      name: "Video AI",
      icon: Video,
      status: "active",
      dateCollected: "2024-03-15",
      coverage: 100
    },
    {
      id: "iri",
      name: "IRI",
      icon: Activity,
      status: "active",
      dateCollected: "2024-03-14",
      coverage: 95
    },
    {
      id: "visual",
      name: "Visual Inspection",
      icon: Eye,
      status: "active",
      dateCollected: "2024-03-10",
      coverage: 100
    },
    {
      id: "gps",
      name: "GPS Speed",
      icon: Route,
      status: "active",
      dateCollected: "2024-03-12",
      coverage: 98
    }
  ];

  // Mock distress data
  const distressData = [
    { type: "Cracking", severity: "High", extent: "25%", deductValue: 18 },
    { type: "Rutting", severity: "Medium", extent: "15%", deductValue: 12 },
    { type: "Potholes", severity: "Low", extent: "5%", deductValue: 6 },
    { type: "Raveling", severity: "Medium", extent: "20%", deductValue: 10 }
  ];

  // Mock IRI chart data
  const iriData = [
    { chainage: "0.0", value: 2.1 },
    { chainage: "0.5", value: 2.4 },
    { chainage: "1.0", value: 3.2 },
    { chainage: "1.5", value: 2.8 },
    { chainage: "2.0", value: 3.5 }
  ];

  // Mock GPS data
  const gpsData = [
    { chainage: "0.0", speed: 45 },
    { chainage: "0.5", speed: 52 },
    { chainage: "1.0", speed: 38 },
    { chainage: "1.5", speed: 48 },
    { chainage: "2.0", speed: 42 }
  ];

  // Mock condition results data
  const conditionResults: ConditionResult[] = [
    { indicator: "Structural Integrity", score: 72, weight: 30, weightedScore: 21.6, rating: "Good" },
    { indicator: "Functional Performance", score: 68, weight: 25, weightedScore: 17.0, rating: "Fair" },
    { indicator: "Surface Condition", score: 58, weight: 25, weightedScore: 14.5, rating: "Fair" },
    { indicator: "Safety Rating", score: 75, weight: 20, weightedScore: 15.0, rating: "Good" }
  ];

  const overallPCI = conditionResults.reduce((sum, item) => sum + item.weightedScore, 0);

  const steps = [
    { number: 1, title: "Data Sources", description: "Select data sources" },
    { number: 2, title: "Evidence Viewer", description: "Review collected data" },
    { number: 3, title: "Condition Results", description: "Generate condition rating" }
  ];

  const toggleSourceSelection = (sourceId: string) => {
    setSelectedSources(prev => 
      prev.includes(sourceId) 
        ? prev.filter(id => id !== sourceId)
        : [...prev, sourceId]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-50 text-green-700 border-green-200";
      case "pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "unavailable":
        return "bg-gray-50 text-gray-700 border-gray-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getConditionRating = (score: number) => {
    if (score >= 85) return { rating: "Excellent", color: "text-blue-700", bgColor: "bg-blue-50", borderColor: "border-blue-200" };
    if (score >= 70) return { rating: "Good", color: "text-green-700", bgColor: "bg-green-50", borderColor: "border-green-200" };
    if (score >= 55) return { rating: "Fair", color: "text-yellow-700", bgColor: "bg-yellow-50", borderColor: "border-yellow-200" };
    if (score >= 40) return { rating: "Poor", color: "text-orange-700", bgColor: "bg-orange-50", borderColor: "border-orange-200" };
    return { rating: "Failed", color: "text-red-700", bgColor: "bg-red-50", borderColor: "border-red-200" };
  };

  const overallRating = getConditionRating(overallPCI);

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">Condition Evaluation</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Multi-source condition assessment and rating workflow
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Step Progress Indicator */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex items-center gap-3">
                  <div 
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all",
                      currentStep === step.number
                        ? "bg-gradient-to-br from-green-600 to-emerald-600 text-white shadow-lg"
                        : currentStep > step.number
                        ? "bg-green-100 text-green-700 border-2 border-green-600"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {currentStep > step.number ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      step.number
                    )}
                  </div>
                  <div>
                    <p className={cn(
                      "text-sm font-semibold",
                      currentStep >= step.number ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 bg-muted mx-4">
                    <div 
                      className={cn(
                        "h-full transition-all",
                        currentStep > step.number ? "bg-green-600" : "bg-muted"
                      )}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep - 1].title}</CardTitle>
          <p className="text-sm text-muted-foreground">{steps[currentStep - 1].description}</p>
        </CardHeader>
        <CardContent>
          {/* STEP 1: Data Sources */}
          {currentStep === 1 && (
            <div>
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">
                  Select the data sources to use for condition evaluation. You can select multiple sources.
                </p>
              </div>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium w-12">
                        <input 
                          type="checkbox"
                          className="rounded"
                          checked={selectedSources.length === dataSources.length}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedSources(dataSources.map(s => s.id));
                            } else {
                              setSelectedSources([]);
                            }
                          }}
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Data Source</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Date Collected</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Coverage</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataSources.map((source) => {
                      const Icon = source.icon;
                      const isSelected = selectedSources.includes(source.id);
                      return (
                        <tr 
                          key={source.id}
                          className={cn(
                            "border-b hover:bg-muted/30 transition-colors",
                            isSelected && "bg-green-50/50"
                          )}
                        >
                          <td className="px-4 py-4">
                            <input 
                              type="checkbox"
                              className="rounded"
                              checked={isSelected}
                              onChange={() => toggleSourceSelection(source.id)}
                            />
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "p-2 rounded-lg",
                                isSelected ? "bg-green-100" : "bg-muted"
                              )}>
                                <Icon className={cn(
                                  "w-4 h-4",
                                  isSelected ? "text-green-600" : "text-muted-foreground"
                                )} />
                              </div>
                              <span className="font-medium">{source.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <Badge 
                              variant="outline" 
                              className={cn("text-xs", getStatusColor(source.status))}
                            >
                              {source.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 text-sm">{source.dateCollected}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <Progress value={source.coverage} className="h-2 w-24" />
                              <span className="text-sm font-medium w-12">{source.coverage}%</span>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="h-8"
                                onClick={() => {
                                  toast.success(`Viewing ${source.name} data for ${selectedRoad}`);
                                  console.log("View data source:", source.id);
                                }}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="h-8"
                                onClick={() => {
                                  toast.success(`${source.name} data exported successfully`);
                                  console.log("Export data source:", source.id);
                                }}
                              >
                                <Download className="w-4 h-4 mr-1" />
                                Export
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>{selectedSources.length}</strong> data source{selectedSources.length !== 1 ? 's' : ''} selected
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: Evidence Viewer */}
          {currentStep === 2 && (
            <div>
              <Tabs defaultValue="video" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="video">
                    <Video className="w-4 h-4 mr-2" />
                    Video
                  </TabsTrigger>
                  <TabsTrigger value="charts">
                    <Activity className="w-4 h-4 mr-2" />
                    Charts
                  </TabsTrigger>
                  <TabsTrigger value="distress">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Distress
                  </TabsTrigger>
                  <TabsTrigger value="map">
                    <MapPin className="w-4 h-4 mr-2" />
                    Map
                  </TabsTrigger>
                </TabsList>

                {/* Video Tab */}
                <TabsContent value="video" className="space-y-4">
                  <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center relative">
                    <div className="text-center text-white">
                      <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-sm opacity-75">Road Survey Video - RD-001</p>
                      <p className="text-xs opacity-50 mt-1">Chainage: 0+000 to 1+000</p>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-10 h-10 p-0"
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      <div className="flex-1 bg-white/20 rounded-full h-1">
                        <div className="bg-green-500 h-1 rounded-full w-1/3" />
                      </div>
                      <span className="text-white text-xs">1:23 / 4:56</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="border rounded-lg p-4">
                      <p className="text-xs text-muted-foreground mb-1">AI Detections</p>
                      <p className="text-2xl font-bold">24</p>
                      <p className="text-xs text-muted-foreground">distresses found</p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                      <p className="text-2xl font-bold">94%</p>
                      <p className="text-xs text-muted-foreground">average score</p>
                    </div>
                  </div>
                </TabsContent>

                {/* Charts Tab */}
                <TabsContent value="charts" className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-3">IRI Profile</h4>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={iriData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="chainage" />
                          <YAxis />
                          <Tooltip />
                          <Line 
                            type="monotone" 
                            dataKey="value" 
                            stroke="#22c55e" 
                            strokeWidth={2}
                            dot={{ fill: '#22c55e' }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-3">Speed Profile</h4>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={gpsData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="chainage" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="speed" fill="#22c55e" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </TabsContent>

                {/* Distress Table Tab */}
                <TabsContent value="distress">
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50">
                        <tr className="border-b">
                          <th className="px-4 py-3 text-left text-sm font-medium">Distress Type</th>
                          <th className="px-4 py-3 text-left text-sm font-medium">Severity</th>
                          <th className="px-4 py-3 text-left text-sm font-medium">Extent</th>
                          <th className="px-4 py-3 text-left text-sm font-medium">Deduct Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {distressData.map((distress, idx) => (
                          <tr key={idx} className="border-b hover:bg-muted/30">
                            <td className="px-4 py-3 text-sm font-medium">{distress.type}</td>
                            <td className="px-4 py-3 text-sm">
                              <Badge 
                                variant="outline" 
                                className={
                                  distress.severity === "High" 
                                    ? "bg-red-50 text-red-700 border-red-200"
                                    : distress.severity === "Medium"
                                    ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                    : "bg-green-50 text-green-700 border-green-200"
                                }
                              >
                                {distress.severity}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 text-sm">{distress.extent}</td>
                            <td className="px-4 py-3 text-sm font-semibold">{distress.deductValue}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </TabsContent>

                {/* Map Tab */}
                <TabsContent value="map">
                  <div className="bg-muted rounded-lg aspect-video flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">GIS Map View</p>
                      <p className="text-xs text-muted-foreground mt-1">Road: RD-001 | Segment 1</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {/* STEP 3: Condition Results */}
          {currentStep === 3 && (
            <div className="space-y-6">
              {/* Overall Rating Card */}
              <div className={cn(
                "rounded-2xl p-8 text-center border-2",
                overallRating.bgColor,
                overallRating.borderColor
              )}>
                <div className={cn("text-6xl font-bold mb-2", overallRating.color)}>
                  {overallPCI.toFixed(1)}
                </div>
                <div className={cn("text-2xl font-semibold mb-1", overallRating.color)}>
                  {overallRating.rating}
                </div>
                <div className="text-sm text-muted-foreground">
                  Overall Pavement Condition Index
                </div>
              </div>

              {/* Condition Results Table */}
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Indicator</th>
                      <th className="px-4 py-3 text-center text-sm font-medium">Score</th>
                      <th className="px-4 py-3 text-center text-sm font-medium">Weight (%)</th>
                      <th className="px-4 py-3 text-center text-sm font-medium">Weighted Score</th>
                      <th className="px-4 py-3 text-center text-sm font-medium">Rating</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Progress</th>
                    </tr>
                  </thead>
                  <tbody>
                    {conditionResults.map((result, idx) => {
                      const rating = getConditionRating(result.score);
                      return (
                        <tr key={idx} className="border-b hover:bg-muted/30">
                          <td className="px-4 py-4 font-medium">{result.indicator}</td>
                          <td className="px-4 py-4 text-center">
                            <span className="text-lg font-bold">{result.score}</span>
                            <span className="text-sm text-muted-foreground">/100</span>
                          </td>
                          <td className="px-4 py-4 text-center text-sm">{result.weight}%</td>
                          <td className="px-4 py-4 text-center font-semibold">{result.weightedScore.toFixed(1)}</td>
                          <td className="px-4 py-4 text-center">
                            <Badge 
                              variant="outline" 
                              className={cn("text-xs", rating.bgColor, rating.borderColor, rating.color)}
                            >
                              {result.rating}
                            </Badge>
                          </td>
                          <td className="px-4 py-4">
                            <Progress value={result.score} className="h-2" />
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="bg-muted/50 font-semibold">
                      <td className="px-4 py-4">Overall PCI</td>
                      <td className="px-4 py-4 text-center" colSpan={2}>-</td>
                      <td className="px-4 py-4 text-center text-lg">{overallPCI.toFixed(1)}</td>
                      <td className="px-4 py-4 text-center">
                        <Badge 
                          variant="outline" 
                          className={cn("text-xs", overallRating.bgColor, overallRating.borderColor, overallRating.color)}
                        >
                          {overallRating.rating}
                        </Badge>
                      </td>
                      <td className="px-4 py-4">
                        <Progress value={overallPCI} className="h-2" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Additional Information */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 bg-red-50 border-red-200">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground mb-1">Dominant Failure</p>
                      <p className="text-sm font-semibold text-red-900">Alligator Cracking</p>
                      <p className="text-xs text-muted-foreground mt-1">25% extent, High severity</p>
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-4 bg-green-50 border-green-200">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground mb-1">Recommended Treatment</p>
                      <p className="text-sm font-semibold text-green-900">Medium Rehabilitation</p>
                      <p className="text-xs text-muted-foreground mt-1">Overlay + Patching</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">RD-001 - Segment 1</span>
              </div>
              <Badge variant="outline" className={cn(getStatusColor("active"))}>
                Step {currentStep} of {steps.length}
              </Badge>
            </div>
            <div className="flex gap-3">
              {currentStep > 1 && (
                <Button 
                  variant="outline" 
                  className="gap-2"
                  onClick={() => setCurrentStep(currentStep - 1)}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
              )}
              {currentStep < steps.length && (
                <Button 
                  className="gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  onClick={() => setCurrentStep(currentStep + 1)}
                  disabled={currentStep === 1 && selectedSources.length === 0}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
              {currentStep === steps.length && (
                <>
                  <Button 
                    variant="outline" 
                    className="gap-2"
                    onClick={() => {
                      toast.success(`Evaluation for ${selectedRoad} - Segment 1 saved as draft`);
                      console.log("Saving evaluation as draft");
                    }}
                  >
                    <Save className="w-4 h-4" />
                    Save Draft
                  </Button>
                  <Button 
                    variant="outline" 
                    className="gap-2"
                    onClick={() => {
                      toast.success(`Review request sent for ${selectedRoad} - Segment 1`);
                      console.log("Requesting review for evaluation");
                    }}
                  >
                    <Send className="w-4 h-4" />
                    Request Review
                  </Button>
                  <Button 
                    className="gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    onClick={() => {
                      toast.success(`Condition evaluation for ${selectedRoad} - Segment 1 finalized successfully (PCI: ${overallPCI.toFixed(1)} - ${overallRating.rating})`);
                      console.log("Finalizing evaluation:", {
                        road: selectedRoad,
                        segment: selectedSegment,
                        pci: overallPCI.toFixed(1),
                        rating: overallRating.rating,
                        dataSources: selectedSources
                      });
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Finalize Evaluation
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
