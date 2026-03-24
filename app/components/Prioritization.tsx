import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Slider } from "./ui/slider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Target,
  TrendingUp,
  Sliders,
  Download,
  Eye,
  Search,
  Settings,
  AlertTriangle,
  CheckCircle2,
  ArrowUpDown,
  Filter,
  Play,
  Save,
  RotateCcw,
  DollarSign,
  Activity,
  Users,
  Construction,
  ChevronDown,
  ChevronUp,
  Info
} from "lucide-react";
import { toast } from "sonner";

interface PriorityCriteria {
  id: string;
  name: string;
  weight: number;
  enabled: boolean;
  description: string;
}

interface RoadProject {
  id: string;
  roadId: string;
  roadName: string;
  section: string;
  length: number;
  pci: number;
  aadt: number;
  functionalClass: string;
  estimatedCost: number;
  safetyScore: number;
  economicScore: number;
  priorityScore: number;
  rank: number;
  status: "pending" | "approved" | "rejected";
}

export function Prioritization() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [criteriaDialogOpen, setCriteriaDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<RoadProject | null>(null);
  const [runningAnalysis, setRunningAnalysis] = useState(false);

  // Prioritization criteria with weights
  const [criteria, setCriteria] = useState<PriorityCriteria[]>([
    {
      id: "condition",
      name: "Pavement Condition",
      weight: 30,
      enabled: true,
      description: "Based on PCI, IRI, and visual distress ratings"
    },
    {
      id: "traffic",
      name: "Traffic Volume",
      weight: 25,
      enabled: true,
      description: "Annual Average Daily Traffic (AADT)"
    },
    {
      id: "safety",
      name: "Safety Concerns",
      weight: 20,
      enabled: true,
      description: "Accident history and safety audit scores"
    },
    {
      id: "economic",
      name: "Economic Impact",
      weight: 15,
      enabled: true,
      description: "Economic activity and connectivity importance"
    },
    {
      id: "cost",
      name: "Cost Effectiveness",
      weight: 10,
      enabled: true,
      description: "Cost per kilometer and benefit-cost ratio"
    }
  ]);

  // Sample prioritized projects data
  const [projects, setProjects] = useState<RoadProject[]>([
    {
      id: "P-001",
      roadId: "N1-001",
      roadName: "Accra-Kumasi Highway",
      section: "Km 45-55",
      length: 10.0,
      pci: 42,
      aadt: 18500,
      functionalClass: "Highway",
      estimatedCost: 8.5,
      safetyScore: 65,
      economicScore: 88,
      priorityScore: 92.5,
      rank: 1,
      status: "approved"
    },
    {
      id: "P-002",
      roadId: "R4-022",
      roadName: "Tema Port Access Road",
      section: "Km 2-8",
      length: 6.0,
      pci: 38,
      aadt: 22000,
      functionalClass: "Arterial",
      estimatedCost: 5.2,
      safetyScore: 72,
      economicScore: 95,
      priorityScore: 89.3,
      rank: 2,
      status: "approved"
    },
    {
      id: "P-003",
      roadId: "N6-015",
      roadName: "Takoradi-Elubo Road",
      section: "Km 12-20",
      length: 8.0,
      pci: 45,
      aadt: 9500,
      functionalClass: "Highway",
      estimatedCost: 6.8,
      safetyScore: 58,
      economicScore: 75,
      priorityScore: 84.7,
      rank: 3,
      status: "approved"
    },
    {
      id: "P-004",
      roadId: "R2-008",
      roadName: "Achimota-Nsawam Road",
      section: "Km 5-12",
      length: 7.0,
      pci: 51,
      aadt: 14200,
      functionalClass: "Arterial",
      estimatedCost: 4.9,
      safetyScore: 61,
      economicScore: 82,
      priorityScore: 81.2,
      rank: 4,
      status: "pending"
    },
    {
      id: "P-005",
      roadId: "C3-045",
      roadName: "Sunyani Ring Road",
      section: "Section A",
      length: 5.5,
      pci: 48,
      aadt: 7800,
      functionalClass: "Collector",
      estimatedCost: 3.2,
      safetyScore: 55,
      economicScore: 68,
      priorityScore: 76.8,
      rank: 5,
      status: "pending"
    },
    {
      id: "P-006",
      roadId: "R5-031",
      roadName: "Tamale-Bolgatanga Road",
      section: "Km 25-35",
      length: 10.0,
      pci: 44,
      aadt: 6500,
      functionalClass: "Arterial",
      estimatedCost: 7.1,
      safetyScore: 62,
      economicScore: 71,
      priorityScore: 74.5,
      rank: 6,
      status: "pending"
    },
    {
      id: "P-007",
      roadId: "L1-092",
      roadName: "Cape Coast Town Road",
      section: "Section B",
      length: 4.2,
      pci: 53,
      aadt: 5200,
      functionalClass: "Local",
      estimatedCost: 2.1,
      safetyScore: 48,
      economicScore: 62,
      priorityScore: 68.3,
      rank: 7,
      status: "pending"
    }
  ]);

  const handleRunPrioritization = () => {
    setRunningAnalysis(true);
    setTimeout(() => {
      toast.success("Prioritization analysis complete", {
        description: `${projects.length} projects ranked based on weighted criteria`
      });
      setRunningAnalysis(false);
    }, 2500);
  };

  const handleSaveCriteria = () => {
    const totalWeight = criteria.filter(c => c.enabled).reduce((sum, c) => sum + c.weight, 0);
    if (Math.abs(totalWeight - 100) > 0.1) {
      toast.error("Weight validation failed", {
        description: `Total weight must equal 100%. Current total: ${totalWeight}%`
      });
      return;
    }
    toast.success("Criteria weights saved", {
      description: "Prioritization model updated successfully"
    });
    setCriteriaDialogOpen(false);
  };

  const handleResetWeights = () => {
    setCriteria([
      { id: "condition", name: "Pavement Condition", weight: 30, enabled: true, description: "Based on PCI, IRI, and visual distress ratings" },
      { id: "traffic", name: "Traffic Volume", weight: 25, enabled: true, description: "Annual Average Daily Traffic (AADT)" },
      { id: "safety", name: "Safety Concerns", weight: 20, enabled: true, description: "Accident history and safety audit scores" },
      { id: "economic", name: "Economic Impact", weight: 15, enabled: true, description: "Economic activity and connectivity importance" },
      { id: "cost", name: "Cost Effectiveness", weight: 10, enabled: true, description: "Cost per kilometer and benefit-cost ratio" }
    ]);
    toast.info("Weights reset to defaults");
  };

  const handleUpdateWeight = (id: string, newWeight: number) => {
    setCriteria(prev => prev.map(c => c.id === id ? { ...c, weight: newWeight } : c));
  };

  const handleToggleCriteria = (id: string) => {
    setCriteria(prev => prev.map(c => c.id === id ? { ...c, enabled: !c.enabled } : c));
  };

  const handleExport = () => {
    toast.success("Priority list exported", {
      description: "Downloaded as priority_ranking.xlsx"
    });
  };

  const handleApprove = (projectId: string) => {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, status: "approved" } : p));
    toast.success("Project approved for implementation");
  };

  const totalWeight = criteria.filter(c => c.enabled).reduce((sum, c) => sum + c.weight, 0);
  const approvedProjects = projects.filter(p => p.status === "approved");
  const totalCost = approvedProjects.reduce((sum, p) => sum + p.estimatedCost, 0);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.roadName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.roadId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === "all" || true; // Add region filtering logic
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
              <Target className="size-8 text-white" />
            </div>
            <div>
              <div className="text-blue-700">Prioritization</div>
              <p className="text-sm text-muted-foreground mt-1">
                Multi-criteria project ranking and selection
              </p>
            </div>
          </h1>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setCriteriaDialogOpen(true)}
            className="border-blue-200 hover:bg-blue-50 gap-2"
          >
            <Sliders className="size-4" />
            Configure Criteria
          </Button>
          <Button
            onClick={handleRunPrioritization}
            disabled={runningAnalysis}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 gap-2"
          >
            {runningAnalysis ? (
              <>
                <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Play className="size-4" />
                Run Prioritization
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Info Banner */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Info className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">How Prioritization Works</p>
              <p className="text-blue-700">
                The prioritization engine uses multi-criteria decision analysis (MCDA) to rank road projects. 
                Each project is scored based on configurable criteria weights, considering pavement condition, 
                traffic volume, safety concerns, economic impact, and cost-effectiveness. The final priority 
                score determines the optimal allocation of limited maintenance budgets.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-blue-900">
                Total Projects
              </CardTitle>
              <Construction className="size-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-blue-900">
              {projects.length}
            </div>
            <p className="text-xs text-blue-700 mt-1">
              Awaiting prioritization
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-green-900">
                Approved Projects
              </CardTitle>
              <CheckCircle2 className="size-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-green-900">
              {approvedProjects.length}
            </div>
            <p className="text-xs text-green-700 mt-1">
              Ready for implementation
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-purple-200">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-purple-900">
                Total Budget
              </CardTitle>
              <DollarSign className="size-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-purple-900">
              ${totalCost.toFixed(1)}M
            </div>
            <p className="text-xs text-purple-700 mt-1">
              Approved allocation
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 border-orange-200">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-orange-900">
                Active Criteria
              </CardTitle>
              <Activity className="size-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-orange-900">
              {criteria.filter(c => c.enabled).length}
            </div>
            <p className="text-xs text-orange-700 mt-1">
              Weighted factors
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="rankings" className="space-y-4">
        <TabsList className="bg-white border">
          <TabsTrigger value="rankings" className="gap-2">
            <TrendingUp className="size-4" />
            Priority Rankings
          </TabsTrigger>
          <TabsTrigger value="criteria" className="gap-2">
            <Sliders className="size-4" />
            Criteria Weights
          </TabsTrigger>
          <TabsTrigger value="analysis" className="gap-2">
            <Activity className="size-4" />
            Sensitivity Analysis
          </TabsTrigger>
        </TabsList>

        {/* Priority Rankings Tab */}
        <TabsContent value="rankings" className="space-y-4">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Project Priority Rankings</CardTitle>
                  <CardDescription className="mt-1">
                    Projects ranked by weighted multi-criteria scores
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  onClick={handleExport}
                  className="border-blue-200 hover:bg-blue-50 gap-2"
                >
                  <Download className="size-4" />
                  Export List
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Search and Filters */}
              <div className="flex gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by road name or ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Regions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="greater-accra">Greater Accra</SelectItem>
                    <SelectItem value="ashanti">Ashanti</SelectItem>
                    <SelectItem value="western">Western</SelectItem>
                    <SelectItem value="northern">Northern</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Projects Table */}
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead className="w-16">Rank</TableHead>
                      <TableHead>Road ID</TableHead>
                      <TableHead>Road Name</TableHead>
                      <TableHead>Section</TableHead>
                      <TableHead className="text-right">Length (km)</TableHead>
                      <TableHead className="text-right">PCI</TableHead>
                      <TableHead className="text-right">AADT</TableHead>
                      <TableHead className="text-right">Cost ($M)</TableHead>
                      <TableHead className="text-right">Priority Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProjects.map((project) => (
                      <TableRow key={project.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-medium">
                          <div className={`inline-flex items-center justify-center size-8 rounded-full ${
                            project.rank <= 3 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white font-semibold' :
                            project.rank <= 5 ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white' :
                            'bg-gray-200 text-gray-700'
                          }`}>
                            {project.rank}
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{project.roadId}</TableCell>
                        <TableCell className="font-medium">{project.roadName}</TableCell>
                        <TableCell className="text-muted-foreground">{project.section}</TableCell>
                        <TableCell className="text-right">{project.length.toFixed(1)}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={project.pci < 40 ? "destructive" : project.pci < 70 ? "default" : "secondary"}>
                            {project.pci}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">{project.aadt.toLocaleString()}</TableCell>
                        <TableCell className="text-right">${project.estimatedCost.toFixed(1)}</TableCell>
                        <TableCell className="text-right">
                          <div className="font-semibold text-blue-700">
                            {project.priorityScore.toFixed(1)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              project.status === "approved" ? "default" :
                              project.status === "rejected" ? "destructive" :
                              "outline"
                            }
                          >
                            {project.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setSelectedProject(project);
                                setDetailsDialogOpen(true);
                              }}
                            >
                              <Eye className="size-4" />
                            </Button>
                            {project.status === "pending" && (
                              <Button
                                size="sm"
                                onClick={() => handleApprove(project.id)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                Approve
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Criteria Weights Tab */}
        <TabsContent value="criteria" className="space-y-4">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <CardTitle className="flex items-center gap-2">
                <Sliders className="size-5 text-blue-700" />
                Prioritization Criteria Configuration
              </CardTitle>
              <CardDescription className="mt-1">
                Adjust weights for each criterion (must total 100%)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2">
                  <Settings className="size-5 text-blue-600" />
                  <span className="font-medium">Total Weight:</span>
                </div>
                <div className={`text-2xl font-bold ${
                  Math.abs(totalWeight - 100) < 0.1 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {totalWeight.toFixed(1)}%
                </div>
              </div>

              {criteria.map((criterion) => (
                <div key={criterion.id} className="space-y-3 p-4 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={criterion.enabled}
                        onChange={() => handleToggleCriteria(criterion.id)}
                        className="size-4 rounded border-gray-300"
                      />
                      <div>
                        <div className="font-medium">{criterion.name}</div>
                        <div className="text-sm text-muted-foreground">{criterion.description}</div>
                      </div>
                    </div>
                    <div className="text-xl font-semibold text-blue-700 w-20 text-right">
                      {criterion.weight}%
                    </div>
                  </div>
                  {criterion.enabled && (
                    <div className="ml-7">
                      <Slider
                        value={[criterion.weight]}
                        onValueChange={([value]) => handleUpdateWeight(criterion.id, value)}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>0%</span>
                        <span>50%</span>
                        <span>100%</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleSaveCriteria}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 gap-2"
                >
                  <Save className="size-4" />
                  Save Weights
                </Button>
                <Button
                  variant="outline"
                  onClick={handleResetWeights}
                  className="gap-2"
                >
                  <RotateCcw className="size-4" />
                  Reset to Defaults
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sensitivity Analysis Tab */}
        <TabsContent value="analysis" className="space-y-4">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <CardTitle className="flex items-center gap-2">
                <Activity className="size-5 text-blue-700" />
                Sensitivity Analysis
              </CardTitle>
              <CardDescription className="mt-1">
                Analyze how ranking changes with different criteria weights
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-center py-12 text-muted-foreground">
                <Activity className="size-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">Sensitivity Analysis Tools</p>
                <p className="text-sm">
                  Configure and run sensitivity analysis to understand how changes in criteria weights affect project rankings
                </p>
                <Button className="mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  Run Analysis
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Configure Criteria Dialog */}
      <Dialog open={criteriaDialogOpen} onOpenChange={setCriteriaDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sliders className="size-5 text-blue-600" />
              Configure Prioritization Criteria
            </DialogTitle>
            <DialogDescription>
              Adjust the weight and importance of each criterion
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 flex items-center justify-between">
              <span className="text-sm font-medium">Current Total Weight:</span>
              <span className={`text-lg font-bold ${
                Math.abs(totalWeight - 100) < 0.1 ? 'text-green-600' : 'text-red-600'
              }`}>
                {totalWeight.toFixed(1)}%
              </span>
            </div>

            {criteria.map((criterion) => (
              <div key={criterion.id} className="space-y-2 p-3 border rounded-lg">
                <div className="flex items-center justify-between">
                  <Label className="font-medium">{criterion.name}</Label>
                  <span className="text-lg font-semibold text-blue-700">{criterion.weight}%</span>
                </div>
                <p className="text-xs text-muted-foreground">{criterion.description}</p>
                <Slider
                  value={[criterion.weight]}
                  onValueChange={([value]) => handleUpdateWeight(criterion.id, value)}
                  max={100}
                  step={1}
                />
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setCriteriaDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveCriteria} className="bg-blue-600 hover:bg-blue-700">
              <Save className="size-4 mr-2" />
              Save Configuration
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Project Details Dialog */}
      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Target className="size-5 text-blue-600" />
              Project Priority Details
            </DialogTitle>
            <DialogDescription>
              Detailed breakdown of prioritization scores
            </DialogDescription>
          </DialogHeader>

          {selectedProject && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">Road ID</Label>
                  <p className="font-mono font-medium">{selectedProject.roadId}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Priority Rank</Label>
                  <p className="font-semibold text-lg text-blue-700">#{selectedProject.rank}</p>
                </div>
                <div className="col-span-2">
                  <Label className="text-xs text-muted-foreground">Road Name</Label>
                  <p className="font-medium">{selectedProject.roadName}</p>
                </div>
              </div>

              <div className="space-y-3 border-t pt-4">
                <h4 className="font-medium">Score Breakdown</h4>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Pavement Condition (30%)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600" style={{ width: `${(100 - selectedProject.pci)}%` }} />
                      </div>
                      <span className="font-medium w-12 text-right">{(100 - selectedProject.pci).toFixed(0)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Traffic Volume (25%)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-600" style={{ width: `${Math.min(selectedProject.aadt / 250, 100)}%` }} />
                      </div>
                      <span className="font-medium w-12 text-right">{Math.min((selectedProject.aadt / 250), 100).toFixed(0)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Safety Score (20%)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-600" style={{ width: `${selectedProject.safetyScore}%` }} />
                      </div>
                      <span className="font-medium w-12 text-right">{selectedProject.safetyScore}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Economic Impact (15%)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-600" style={{ width: `${selectedProject.economicScore}%` }} />
                      </div>
                      <span className="font-medium w-12 text-right">{selectedProject.economicScore}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Cost Effectiveness (10%)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600" style={{ width: `${Math.max(100 - (selectedProject.estimatedCost * 5), 0)}%` }} />
                      </div>
                      <span className="font-medium w-12 text-right">{Math.max(100 - (selectedProject.estimatedCost * 5), 0).toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t">
                  <span className="font-semibold">Overall Priority Score</span>
                  <span className="text-2xl font-bold text-blue-700">{selectedProject.priorityScore.toFixed(1)}</span>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailsDialogOpen(false)}>
              Close
            </Button>
            {selectedProject?.status === "pending" && (
              <Button
                onClick={() => {
                  handleApprove(selectedProject.id);
                  setDetailsDialogOpen(false);
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle2 className="size-4 mr-2" />
                Approve Project
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  );
}
