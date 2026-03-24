import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Checkbox } from "./ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { 
  FileBarChart, 
  FileText,
  Download,
  Eye,
  Calendar,
  Filter,
  Search,
  Clock,
  CheckCircle2,
  FileSpreadsheet,
  FileImage,
  Printer,
  Share2,
  Settings,
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
  MapPin,
  Route,
  Construction,
  DollarSign,
  AlertTriangle,
  Plus,
  ChevronRight
} from "lucide-react";
import { toast } from "sonner";

interface Report {
  id: string;
  name: string;
  category: string;
  description: string;
  lastGenerated: string;
  generatedBy: string;
  format: "PDF" | "Excel" | "Word" | "CSV";
  size: string;
  status: "available" | "generating" | "scheduled";
}

interface ReportTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  parameters: string[];
  icon: any;
  color: string;
}

export function Reports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [generateDialogOpen, setGenerateDialogOpen] = useState(false);
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate | null>(null);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  // Report templates available in the system
  const reportTemplates: ReportTemplate[] = [
    {
      id: "RT-001",
      name: "Network Condition Summary",
      category: "Condition Assessment",
      description: "Comprehensive overview of road network condition ratings and trends",
      parameters: ["Date Range", "Region", "Road Classification"],
      icon: TrendingUp,
      color: "blue"
    },
    {
      id: "RT-002",
      name: "Asset Inventory Report",
      category: "Asset Management",
      description: "Complete listing of all road assets including pavement, bridges, drainage, and furniture",
      parameters: ["Asset Type", "Region", "Condition Status"],
      icon: Construction,
      color: "green"
    },
    {
      id: "RT-003",
      name: "Maintenance Work Program",
      category: "Maintenance",
      description: "Scheduled and completed maintenance activities with budget allocation",
      parameters: ["Fiscal Year", "Region", "Activity Type"],
      icon: Calendar,
      color: "orange"
    },
    {
      id: "RT-004",
      name: "Budget Utilization Report",
      category: "Financial",
      description: "Analysis of budget allocation vs actual expenditure across regions",
      parameters: ["Fiscal Year", "Budget Category", "Region"],
      icon: DollarSign,
      color: "purple"
    },
    {
      id: "RT-005",
      name: "Road Survey Data",
      category: "Survey",
      description: "Detailed survey data including visual inspection, IRI, and GPS coordinates",
      parameters: ["Survey Period", "Road Section", "Data Type"],
      icon: MapPin,
      color: "cyan"
    },
    {
      id: "RT-006",
      name: "Deterioration Analysis",
      category: "Condition Assessment",
      description: "Road deterioration trends and predictive maintenance needs",
      parameters: ["Analysis Period", "Road Type", "Region"],
      icon: Activity,
      color: "red"
    },
    {
      id: "RT-007",
      name: "Pavement Condition Index (PCI)",
      category: "Condition Assessment",
      description: "PCI ratings for all road sections with distress type breakdown",
      parameters: ["Date", "Region", "PCI Range"],
      icon: BarChart3,
      color: "blue"
    },
    {
      id: "RT-008",
      name: "Bridge Inspection Report",
      category: "Asset Management",
      description: "Structural condition and safety ratings for all bridges",
      parameters: ["Inspection Date", "Region", "Bridge Type"],
      icon: Construction,
      color: "amber"
    },
    {
      id: "RT-009",
      name: "Road Network Statistics",
      category: "Network",
      description: "Statistical summary of road network by classification, surface type, and region",
      parameters: ["Region", "Classification", "Surface Type"],
      icon: Route,
      color: "green"
    },
    {
      id: "RT-010",
      name: "Critical Issues Report",
      category: "Safety",
      description: "High-priority safety concerns and critical condition ratings requiring immediate attention",
      parameters: ["Severity Level", "Region", "Issue Type"],
      icon: AlertTriangle,
      color: "red"
    },
    {
      id: "RT-011",
      name: "Performance Dashboard",
      category: "Analytics",
      description: "Key performance indicators and metrics for road management effectiveness",
      parameters: ["Reporting Period", "KPI Category", "Region"],
      icon: PieChart,
      color: "indigo"
    },
    {
      id: "RT-012",
      name: "Drainage System Inventory",
      category: "Asset Management",
      description: "Complete inventory of drainage assets with condition ratings",
      parameters: ["Region", "Drainage Type", "Condition"],
      icon: Construction,
      color: "blue"
    }
  ];

  // Previously generated reports
  const generatedReports: Report[] = [
    {
      id: "REP-2024-001",
      name: "Network Condition Summary - Q1 2024",
      category: "Condition Assessment",
      description: "Quarterly condition assessment for all regions",
      lastGenerated: "2024-02-15 14:30",
      generatedBy: "Benjamin Boakye",
      format: "PDF",
      size: "2.4 MB",
      status: "available"
    },
    {
      id: "REP-2024-002",
      name: "Asset Inventory Report - Greater Accra",
      category: "Asset Management",
      description: "Complete asset inventory for Greater Accra Region",
      lastGenerated: "2024-02-18 09:15",
      generatedBy: "Sarah Mensah",
      format: "Excel",
      size: "5.1 MB",
      status: "available"
    },
    {
      id: "REP-2024-003",
      name: "Maintenance Work Program 2024",
      category: "Maintenance",
      description: "Annual maintenance schedule and budget allocation",
      lastGenerated: "2024-02-20 16:45",
      generatedBy: "Benjamin Boakye",
      format: "PDF",
      size: "3.8 MB",
      status: "available"
    },
    {
      id: "REP-2024-004",
      name: "Budget Utilization Report - FY 2023",
      category: "Financial",
      description: "Annual budget utilization analysis",
      lastGenerated: "2024-02-22 11:20",
      generatedBy: "John Appiah",
      format: "Excel",
      size: "1.9 MB",
      status: "available"
    },
    {
      id: "REP-2024-005",
      name: "Road Survey Data - February 2024",
      category: "Survey",
      description: "Monthly survey data compilation",
      lastGenerated: "2024-02-25 08:00",
      generatedBy: "Sarah Mensah",
      format: "CSV",
      size: "12.3 MB",
      status: "available"
    },
    {
      id: "REP-2024-006",
      name: "Critical Issues Report",
      category: "Safety",
      description: "High-priority safety concerns identification",
      lastGenerated: "2024-02-26 13:10",
      generatedBy: "Benjamin Boakye",
      format: "PDF",
      size: "1.2 MB",
      status: "available"
    },
    {
      id: "REP-2024-007",
      name: "PCI Analysis - National Network",
      category: "Condition Assessment",
      description: "Nationwide PCI ratings and trends",
      lastGenerated: "2024-02-27 10:30",
      generatedBy: "John Appiah",
      format: "PDF",
      size: "4.5 MB",
      status: "generating"
    }
  ];

  // Summary statistics
  const summaryStats = [
    {
      label: "Total Reports",
      value: "1,247",
      change: "+23 this month",
      icon: FileBarChart,
      color: "blue"
    },
    {
      label: "Report Templates",
      value: reportTemplates.length.toString(),
      change: "Available",
      icon: FileText,
      color: "green"
    },
    {
      label: "Scheduled Reports",
      value: "15",
      change: "Active schedules",
      icon: Clock,
      color: "orange"
    },
    {
      label: "This Month",
      value: "42",
      change: "Reports generated",
      icon: CheckCircle2,
      color: "purple"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: string } = {
      blue: "bg-blue-50 text-blue-700 border-blue-200",
      green: "bg-green-50 text-green-700 border-green-200",
      orange: "bg-orange-50 text-orange-700 border-orange-200",
      purple: "bg-purple-50 text-purple-700 border-purple-200",
      cyan: "bg-cyan-50 text-cyan-700 border-cyan-200",
      red: "bg-red-50 text-red-700 border-red-200",
      amber: "bg-amber-50 text-amber-700 border-amber-200",
      indigo: "bg-indigo-50 text-indigo-700 border-indigo-200"
    };
    return colors[color] || colors.blue;
  };

  const getIconColorClasses = (color: string) => {
    const colors: { [key: string]: string } = {
      blue: "bg-blue-100 text-blue-600",
      green: "bg-green-100 text-green-600",
      orange: "bg-orange-100 text-orange-600",
      purple: "bg-purple-100 text-purple-600",
      cyan: "bg-cyan-100 text-cyan-600",
      red: "bg-red-100 text-red-600",
      amber: "bg-amber-100 text-amber-600",
      indigo: "bg-indigo-100 text-indigo-600"
    };
    return colors[color] || colors.blue;
  };

  const filteredReports = generatedReports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || report.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(reportTemplates.map(t => t.category)));

  const handleGenerateReport = () => {
    toast.success("Report Generation Started", {
      description: `${selectedTemplate?.name} is being generated. You'll be notified when it's ready.`
    });
    setGenerateDialogOpen(false);
    setSelectedTemplate(null);
  };

  const handleDownloadReport = (report: Report) => {
    toast.success("Download Started", {
      description: `${report.name} (${report.format}) is downloading...`
    });
  };

  const handlePreviewReport = (report: Report) => {
    setSelectedReport(report);
    setPreviewDialogOpen(true);
  };

  const handleScheduleReport = () => {
    toast.success("Report Scheduled", {
      description: "Report will be automatically generated based on your schedule."
    });
    setScheduleDialogOpen(false);
    setSelectedTemplate(null);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8faf9' }}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Reports</h1>
            <p className="text-muted-foreground mt-1">
              Generate and manage system reports
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              Report Settings
            </Button>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="templates" className="space-y-4">
          <TabsList className="bg-white border">
            <TabsTrigger value="templates" className="gap-2">
              <FileText className="w-4 h-4" />
              Report Templates
            </TabsTrigger>
            <TabsTrigger value="generated" className="gap-2">
              <FileBarChart className="w-4 h-4" />
              Generated Reports
            </TabsTrigger>
            <TabsTrigger value="scheduled" className="gap-2">
              <Clock className="w-4 h-4" />
              Scheduled Reports
            </TabsTrigger>
          </TabsList>

          {/* Report Templates Tab */}
          <TabsContent value="templates" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Available Report Templates</CardTitle>
                    <CardDescription>
                      Select a template to generate a new report
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">#</TableHead>
                        <TableHead>Template Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reportTemplates.map((template, index) => {
                        const Icon = template.icon;
                        return (
                          <TableRow key={template.id} className="hover:bg-muted/50">
                            <TableCell>
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getIconColorClasses(template.color)}`}>
                                <Icon className="w-4 h-4" />
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">{template.name}</div>
                              <div className="text-xs text-muted-foreground">{template.id}</div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className={`${getColorClasses(template.color)}`}>
                                {template.category}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="max-w-md text-sm text-muted-foreground">
                                {template.description}
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button 
                                  size="sm" 
                                  className="gap-2"
                                  onClick={() => {
                                    setSelectedTemplate(template);
                                    setGenerateDialogOpen(true);
                                  }}
                                >
                                  <Plus className="w-4 h-4" />
                                  Generate
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="gap-2"
                                  onClick={() => {
                                    setSelectedTemplate(template);
                                    setScheduleDialogOpen(true);
                                  }}
                                >
                                  <Clock className="w-4 h-4" />
                                  Schedule
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Generated Reports Tab */}
          <TabsContent value="generated" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle>Generated Reports</CardTitle>
                    <CardDescription>
                      View and download previously generated reports
                    </CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1 sm:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search reports..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map(cat => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredReports.map((report) => (
                    <div
                      key={report.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          {report.format === "PDF" && <FileText className="w-6 h-6 text-primary" />}
                          {report.format === "Excel" && <FileSpreadsheet className="w-6 h-6 text-green-600" />}
                          {report.format === "CSV" && <FileBarChart className="w-6 h-6 text-blue-600" />}
                          {report.format === "Word" && <FileText className="w-6 h-6 text-blue-600" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-sm truncate">{report.name}</h4>
                            {report.status === "generating" && (
                              <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
                                Generating...
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground truncate">
                            {report.description}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {report.lastGenerated}
                            </span>
                            <span>{report.generatedBy}</span>
                            <Badge variant="outline" className="text-xs">
                              {report.format}
                            </Badge>
                            <span>{report.size}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {report.status === "available" && (
                          <>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handlePreviewReport(report)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDownloadReport(report)}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Share2 className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Printer className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {filteredReports.length === 0 && (
                  <div className="text-center py-12">
                    <FileBarChart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground">No reports found</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Try adjusting your search or filters
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Scheduled Reports Tab */}
          <TabsContent value="scheduled" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Scheduled Reports</CardTitle>
                    <CardDescription>
                      Manage automated report generation schedules
                    </CardDescription>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    New Schedule
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      id: "SCH-001",
                      name: "Monthly Network Summary",
                      template: "Network Condition Summary",
                      frequency: "Monthly",
                      nextRun: "Mar 1, 2024 08:00",
                      recipients: "3 recipients",
                      status: "active"
                    },
                    {
                      id: "SCH-002",
                      name: "Weekly Budget Report",
                      template: "Budget Utilization Report",
                      frequency: "Weekly",
                      nextRun: "Feb 28, 2024 09:00",
                      recipients: "5 recipients",
                      status: "active"
                    },
                    {
                      id: "SCH-003",
                      name: "Quarterly Asset Inventory",
                      template: "Asset Inventory Report",
                      frequency: "Quarterly",
                      nextRun: "Apr 1, 2024 08:00",
                      recipients: "8 recipients",
                      status: "active"
                    }
                  ].map((schedule) => (
                    <div
                      key={schedule.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <Clock className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm mb-1">{schedule.name}</h4>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              {schedule.template}
                            </span>
                            <span>{schedule.frequency}</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Next: {schedule.nextRun}
                            </span>
                            <span>{schedule.recipients}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          Active
                        </Badge>
                        <Button size="sm" variant="ghost">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Generate Report Dialog */}
      <Dialog open={generateDialogOpen} onOpenChange={setGenerateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Generate Report: {selectedTemplate?.name}</DialogTitle>
            <DialogDescription>
              Configure report parameters and generate
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {selectedTemplate?.parameters.map((param, idx) => (
              <div key={idx} className="space-y-2">
                <Label>{param}</Label>
                {param.toLowerCase().includes("date") || param.toLowerCase().includes("period") ? (
                  <div className="grid grid-cols-2 gap-2">
                    <Input type="date" />
                    <Input type="date" />
                  </div>
                ) : (
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${param.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="option1">Option 1</SelectItem>
                      <SelectItem value="option2">Option 2</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
            ))}

            <div className="space-y-2">
              <Label>Output Format</Label>
              <Select defaultValue="pdf">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Document</SelectItem>
                  <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                  <SelectItem value="word">Word Document</SelectItem>
                  <SelectItem value="csv">CSV File</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="email" />
              <label
                htmlFor="email"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Email report when ready
              </label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setGenerateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleGenerateReport} className="gap-2">
              <FileBarChart className="w-4 h-4" />
              Generate Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Report Dialog */}
      <Dialog open={previewDialogOpen} onOpenChange={setPreviewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>{selectedReport?.name}</DialogTitle>
            <DialogDescription>
              Report preview
            </DialogDescription>
          </DialogHeader>

          <div className="border rounded-lg bg-muted/30 h-96 flex items-center justify-center">
            <div className="text-center">
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Report preview would be displayed here</p>
              <p className="text-sm text-muted-foreground mt-2">
                {selectedReport?.format} • {selectedReport?.size}
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setPreviewDialogOpen(false)}>
              Close
            </Button>
            <Button onClick={() => selectedReport && handleDownloadReport(selectedReport)} className="gap-2">
              <Download className="w-4 h-4" />
              Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Report Dialog */}
      <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Report: {selectedTemplate?.name}</DialogTitle>
            <DialogDescription>
              Set up automatic report generation
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Schedule Name</Label>
              <Input placeholder="e.g., Monthly Network Report" />
            </div>

            <div className="space-y-2">
              <Label>Frequency</Label>
              <Select defaultValue="monthly">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Time</Label>
                <Input type="time" defaultValue="08:00" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Email Recipients</Label>
              <Input placeholder="Enter email addresses (comma separated)" />
            </div>

            <div className="space-y-2">
              <Label>Output Format</Label>
              <Select defaultValue="pdf">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Document</SelectItem>
                  <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setScheduleDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleScheduleReport} className="gap-2">
              <Clock className="w-4 h-4" />
              Create Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
