import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  AlertTriangle,
  Plus,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  MapPin,
  Camera
} from "lucide-react";
import { toast } from "sonner";

interface EmergencyProject {
  id: string;
  incidentDate: string;
  location: string;
  incidentType: string;
  severity: string;
  description: string;
  estimatedCost: number;
  status: string;
  priority: string;
}

export function EmergencyBudget() {
  const [emergencyFund, setEmergencyFund] = useState("15000000");
  const [projects, setProjects] = useState<EmergencyProject[]>([
    {
      id: "EM-2026-001",
      incidentDate: "2026-02-15",
      location: "NH-101, KM 45+200",
      incidentType: "Flood Damage",
      severity: "Critical",
      description: "Major flooding caused complete pavement failure and shoulder erosion",
      estimatedCost: 3250000,
      status: "Approved",
      priority: "Critical"
    },
    {
      id: "EM-2026-002",
      incidentDate: "2026-02-18",
      location: "AR-205, KM 12+800",
      incidentType: "Pavement Collapse",
      severity: "High",
      description: "Sudden pavement collapse due to underlying soil failure",
      estimatedCost: 1850000,
      status: "Under Review",
      priority: "High"
    },
    {
      id: "EM-2026-003",
      incidentDate: "2026-02-20",
      location: "CL-310, KM 28+500",
      incidentType: "Accident - Heavy Vehicle",
      severity: "Medium",
      description: "Heavy vehicle accident caused damage to guardrails and pavement surface",
      estimatedCost: 425000,
      status: "Approved",
      priority: "Medium"
    },
    {
      id: "EM-2026-004",
      incidentDate: "2026-02-22",
      location: "LR-450, KM 8+150",
      incidentType: "Landslide",
      severity: "Critical",
      description: "Landslide blocking roadway with retaining wall damage",
      estimatedCost: 2750000,
      status: "Pending",
      priority: "Critical"
    },
    {
      id: "EM-2026-005",
      incidentDate: "2026-02-24",
      location: "NH-102, KM 67+900",
      incidentType: "Bridge Damage - Flood",
      severity: "High",
      description: "Bridge pier scour and deck damage from flash flooding",
      estimatedCost: 4125000,
      status: "Under Review",
      priority: "High"
    }
  ]);

  const totalRequested = projects.reduce((sum, p) => sum + p.estimatedCost, 0);
  const approvedCost = projects
    .filter(p => p.status === "Approved")
    .reduce((sum, p) => sum + p.estimatedCost, 0);
  const remainingFund = parseFloat(emergencyFund) - approvedCost;
  const fundUtilization = (approvedCost / parseFloat(emergencyFund)) * 100;

  const handleExport = () => {
    toast.success("Emergency budget exported to Excel");
  };

  const handleNewIncident = () => {
    toast.info("New emergency incident form opened");
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      Approved: "bg-green-100 text-green-700 border-green-200",
      "Under Review": "bg-yellow-100 text-yellow-700 border-yellow-200",
      Pending: "bg-orange-100 text-orange-700 border-orange-200",
      Rejected: "bg-red-100 text-red-700 border-red-200"
    };
    return colors[status as keyof typeof colors] || colors.Pending;
  };

  const getSeverityBadge = (severity: string) => {
    const colors = {
      Critical: "bg-red-100 text-red-700",
      High: "bg-orange-100 text-orange-700",
      Medium: "bg-yellow-100 text-yellow-700",
      Low: "bg-blue-100 text-blue-700"
    };
    return colors[severity as keyof typeof colors] || colors.Medium;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Approved":
        return <CheckCircle className="size-5 text-green-600" />;
      case "Rejected":
        return <XCircle className="size-5 text-red-600" />;
      default:
        return <Clock className="size-5 text-yellow-600" />;
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl shadow-lg">
              <AlertTriangle className="size-8 text-white" />
            </div>
            <div>
              <div className="text-red-700">Emergency Budget</div>
              <p className="text-sm text-muted-foreground mt-1">
                Reserved funds for failures, disasters, and accidents
              </p>
            </div>
          </h1>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={handleNewIncident}
            className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
          >
            <Plus className="size-4 mr-2" />
            New Incident
          </Button>
          <Button
            variant="outline"
            onClick={handleExport}
            className="border-red-200 hover:bg-red-50"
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
            <AlertTriangle className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">What is Emergency Budget Management?</p>
              <p className="text-blue-700">
                Emergency budgets are pre-allocated funds reserved for unforeseen events such as flood damage, 
                pavement collapse, landslides, accidents, and natural disasters. These funds enable rapid response 
                to critical infrastructure failures without disrupting planned maintenance programs.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-red-200">
          <CardHeader className="bg-gradient-to-br from-red-50 to-orange-50 border-b">
            <CardTitle className="text-base">Emergency Fund Pool</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-700">
                ${(parseFloat(emergencyFund) / 1000000).toFixed(1)}M
              </div>
              <p className="text-sm text-muted-foreground mt-2">Total allocated</p>
              <div className="mt-4">
                <Input
                  type="number"
                  value={emergencyFund}
                  onChange={(e) => setEmergencyFund(e.target.value)}
                  className="text-center"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200">
          <CardHeader className="bg-gradient-to-br from-red-50 to-orange-50 border-b">
            <CardTitle className="text-base">Approved Expenditure</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-700">
                ${(approvedCost / 1000000).toFixed(2)}M
              </div>
              <p className="text-sm text-muted-foreground mt-2">Committed funds</p>
              <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-red-600 transition-all"
                  style={{ width: `${Math.min(fundUtilization, 100)}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {fundUtilization.toFixed(1)}% utilized
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200">
          <CardHeader className="bg-gradient-to-br from-red-50 to-orange-50 border-b">
            <CardTitle className="text-base">Remaining Balance</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className={`text-3xl font-bold ${remainingFund >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                ${(remainingFund / 1000000).toFixed(2)}M
              </div>
              <p className="text-sm text-muted-foreground mt-2">Available</p>
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center justify-center gap-2 text-sm">
                  {remainingFund >= 0 ? (
                    <>
                      <CheckCircle className="size-4 text-green-600" />
                      <span className="text-green-700">Adequate reserves</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="size-4 text-red-600" />
                      <span className="text-red-700">Overallocated</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200">
          <CardHeader className="bg-gradient-to-br from-red-50 to-orange-50 border-b">
            <CardTitle className="text-base">Incident Statistics</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Incidents</span>
                <span className="font-medium">{projects.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Approved</span>
                <span className="font-medium text-green-700">
                  {projects.filter(p => p.status === "Approved").length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Under Review</span>
                <span className="font-medium text-yellow-700">
                  {projects.filter(p => p.status === "Under Review").length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Pending</span>
                <span className="font-medium text-orange-700">
                  {projects.filter(p => p.status === "Pending").length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Incidents Table */}
      <Card className="border-red-200">
        <CardHeader className="bg-gradient-to-br from-red-50 to-orange-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="size-5 text-red-700" />
            Emergency Incidents & Requests
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Incident ID
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Location
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Incident Type
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                    Severity
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                    Description
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                    Est. Cost
                  </th>
                  <th className="text-center py-3 px-4 font-medium text-sm text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-b hover:bg-red-50/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-medium">{project.id}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm">{project.incidentDate}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm">{project.location}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-medium">{project.incidentType}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getSeverityBadge(project.severity)}`}>
                        {project.severity}
                      </span>
                    </td>
                    <td className="py-4 px-4 max-w-xs">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {project.description}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="font-medium text-red-700">
                        ${(project.estimatedCost / 1000000).toFixed(2)}M
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {getStatusIcon(project.status)}
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(project.status)}`}>
                          {project.status}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-red-50 font-medium">
                  <td className="py-4 px-4" colSpan={6}>
                    <span className="text-red-700">TOTAL EMERGENCY REQUESTS</span>
                  </td>
                  <td className="py-4 px-4 text-right text-red-700 text-lg">
                    ${(totalRequested / 1000000).toFixed(2)}M
                  </td>
                  <td className="py-4 px-4"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Guidelines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-red-200">
          <CardHeader className="bg-gradient-to-br from-red-50 to-orange-50 border-b">
            <CardTitle className="text-base">Emergency Fund Guidelines</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                <p>
                  <span className="font-medium">Critical Incidents:</span> Immediate threat to public safety 
                  or complete road closure. Approval within 24 hours.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                <p>
                  <span className="font-medium">High Priority:</span> Significant damage requiring urgent repair 
                  to prevent further deterioration. Approval within 72 hours.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                <p>
                  <span className="font-medium">Medium/Low Priority:</span> Localized damage that can be 
                  temporarily managed. Review and approval within 1 week.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <p>
                  <span className="font-medium">Fund Replenishment:</span> Emergency fund should be replenished 
                  to initial level at the start of each fiscal year.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200">
          <CardHeader className="bg-gradient-to-br from-red-50 to-orange-50 border-b">
            <CardTitle className="text-base">Incident Types & Examples</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-red-700 mb-1">Flood Damage</p>
                <p className="text-muted-foreground">
                  Pavement washout, shoulder erosion, drainage system failure
                </p>
              </div>
              <div>
                <p className="font-medium text-red-700 mb-1">Pavement Collapse</p>
                <p className="text-muted-foreground">
                  Sinkhole formation, soil subsidence, bearing capacity failure
                </p>
              </div>
              <div>
                <p className="font-medium text-red-700 mb-1">Landslide</p>
                <p className="text-muted-foreground">
                  Slope failure, retaining wall damage, roadway blockage
                </p>
              </div>
              <div>
                <p className="font-medium text-red-700 mb-1">Accidents</p>
                <p className="text-muted-foreground">
                  Heavy vehicle collision, guardrail damage, bridge impact
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
