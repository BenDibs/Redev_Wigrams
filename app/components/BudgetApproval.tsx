import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  FileText,
  DollarSign,
  Users,
  ArrowRight,
  Undo2,
  Check,
  Send,
  Lock,
  Shield,
  Building2,
  MapPin,
  Calendar,
  User
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";

interface RegionalSubmission {
  region: string;
  submittedCost: number;
  approvedCost: number;
  deferredCost: number;
  submissionDate: string;
  status: "Draft" | "Submitted to Agency" | "Under Consolidation" | "Financial Review" | "Returned for Revision" | "Approved Nationally" | "Locked";
}

interface ConsolidatedBudgetItem {
  region: string;
  road: string;
  treatment: string;
  priorityRank: number;
  cost: number;
  adjustment: number;
  newApprovedCost: number;
}

interface FinancialReviewItem {
  road: string;
  costBefore: number;
  costAfter: number;
  reason: string;
}

interface ApprovalHistoryItem {
  user: string;
  role: string;
  action: string;
  comment: string;
  date: string;
}

export function BudgetApproval() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("regional");
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [currentStage, setCurrentStage] = useState<"Regional" | "Agency" | "Finance" | "National">("Regional");
  const [isBudgetLocked, setIsBudgetLocked] = useState(false);
  const [approvalDate, setApprovalDate] = useState<string | null>(null);
  const [approvedBy, setApprovedBy] = useState<string | null>(null);
  
  // Dialog states
  const [showReturnDialog, setShowReturnDialog] = useState(false);
  const [showAcceptDialog, setShowAcceptDialog] = useState(false);
  const [showSendDialog, setShowSendDialog] = useState(false);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [returnComment, setReturnComment] = useState("");

  // Mock data for regional submissions
  const regionalSubmissions: RegionalSubmission[] = [
    {
      region: "Northern Region",
      submittedCost: 12500000,
      approvedCost: 12500000,
      deferredCost: 0,
      submissionDate: "2026-02-20",
      status: "Submitted to Agency"
    },
    {
      region: "Ashanti Region",
      submittedCost: 18750000,
      approvedCost: 17500000,
      deferredCost: 1250000,
      submissionDate: "2026-02-18",
      status: "Under Consolidation"
    },
    {
      region: "Greater Accra Region",
      submittedCost: 22000000,
      approvedCost: 22000000,
      deferredCost: 0,
      submissionDate: "2026-02-22",
      status: "Submitted to Agency"
    },
    {
      region: "Western Region",
      submittedCost: 9800000,
      approvedCost: 9800000,
      deferredCost: 0,
      submissionDate: "2026-02-19",
      status: "Financial Review"
    },
    {
      region: "Eastern Region",
      submittedCost: 14200000,
      approvedCost: 13500000,
      deferredCost: 700000,
      submissionDate: "2026-02-21",
      status: "Under Consolidation"
    }
  ];

  // Mock data for consolidated budget
  const consolidatedBudget: ConsolidatedBudgetItem[] = [
    {
      region: "Northern Region",
      road: "N1-001",
      treatment: "Asphalt Overlay - Thin",
      priorityRank: 1,
      cost: 3500000,
      adjustment: 0,
      newApprovedCost: 3500000
    },
    {
      region: "Ashanti Region",
      road: "AR-045",
      treatment: "Rehabilitation - Full Depth",
      priorityRank: 2,
      cost: 5200000,
      adjustment: -500000,
      newApprovedCost: 4700000
    },
    {
      region: "Greater Accra Region",
      road: "GA-012",
      treatment: "Microsurfacing",
      priorityRank: 3,
      cost: 2800000,
      adjustment: 0,
      newApprovedCost: 2800000
    },
    {
      region: "Western Region",
      road: "WR-078",
      treatment: "Crack Sealing",
      priorityRank: 4,
      cost: 1200000,
      adjustment: 0,
      newApprovedCost: 1200000
    }
  ];

  // Mock data for financial review
  const financialReviewItems: FinancialReviewItem[] = [
    {
      road: "AR-045",
      costBefore: 5200000,
      costAfter: 4700000,
      reason: "Budget ceiling exceeded - proportional reduction"
    },
    {
      road: "ER-023",
      costBefore: 3800000,
      costAfter: 3500000,
      reason: "Increased preventive maintenance allocation"
    },
    {
      road: "NR-056",
      costBefore: 2500000,
      costAfter: 2500000,
      reason: "Approved - within constraints"
    }
  ];

  // Mock data for approval history
  const approvalHistory: ApprovalHistoryItem[] = [
    {
      user: "Regional Manager - Northern",
      role: "Regional Manager",
      action: "Submitted regional budget",
      comment: "All high-priority roads included",
      date: "2026-02-20 14:30"
    },
    {
      user: "Agency Director",
      role: "Agency Director",
      action: "Accepted submission from Northern Region",
      comment: "Budget allocation reasonable",
      date: "2026-02-21 09:15"
    },
    {
      user: "Director Planning",
      role: "Agency Engineer",
      action: "Removed project AR-045",
      comment: "Budget ceiling exceeded",
      date: "2026-02-22 11:20"
    },
    {
      user: "Finance Controller",
      role: "Finance",
      action: "Applied proportional cuts",
      comment: "Total reduced by 8% to meet affordability",
      date: "2026-02-23 16:45"
    }
  ];

  const filteredSubmissions = regionalSubmissions.filter(sub => 
    sub.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredConsolidatedBudget = consolidatedBudget.filter(item => 
    item.road.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalRegionalRequests = regionalSubmissions.reduce((sum, sub) => sum + sub.submittedCost, 0);
  const totalApprovedAmount = regionalSubmissions.reduce((sum, sub) => sum + sub.approvedCost, 0);
  const nationalBudgetCeiling = 75000000;
  const fundingGap = totalRegionalRequests - nationalBudgetCeiling;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft": return "bg-gray-100 text-gray-700 border-gray-300";
      case "Submitted to Agency": return "bg-blue-100 text-blue-700 border-blue-300";
      case "Under Consolidation": return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Financial Review": return "bg-purple-100 text-purple-700 border-purple-300";
      case "Returned for Revision": return "bg-red-100 text-red-700 border-red-300";
      case "Approved Nationally": return "bg-green-100 text-green-700 border-green-300";
      case "Locked": return "bg-gray-800 text-white border-gray-900";
      default: return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "Regional": return "bg-blue-500";
      case "Agency": return "bg-yellow-500";
      case "Finance": return "bg-purple-500";
      case "National": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const handleReturnToRegion = () => {
    setShowReturnDialog(true);
  };

  const handleAcceptSubmission = () => {
    setShowAcceptDialog(true);
  };

  const handleSendToFinance = () => {
    setShowSendDialog(true);
  };

  const handleFinalApprove = () => {
    setShowApproveDialog(true);
  };

  const confirmReturn = () => {
    toast.error("Submission returned to region", {
      description: "Region has been notified of required changes"
    });
    setShowReturnDialog(false);
    setReturnComment("");
  };

  const confirmAccept = () => {
    toast.success("Submission accepted", {
      description: "Regional budget has been accepted for consolidation"
    });
    setShowAcceptDialog(false);
  };

  const confirmSendToFinance = () => {
    toast.success("Sent to Finance Directorate", {
      description: "Financial validation process has been initiated"
    });
    setCurrentStage("Finance");
    setShowSendDialog(false);
  };

  const confirmFinalApprove = () => {
    toast.success("Budget Approved & Locked", {
      description: "Works program is now official and locked for procurement"
    });
    setCurrentStage("National");
    setIsBudgetLocked(true);
    setApprovalDate(new Date().toISOString().slice(0, 10));
    setApprovedBy("Agency Director");
    setShowApproveDialog(false);
  };

  const handleAutoBalance = () => {
    toast.success("Budget auto-balanced", {
      description: "Allocations adjusted across regions to meet ceiling"
    });
  };

  const handleApplyEquity = () => {
    toast.success("Equity rule applied", {
      description: "Budget distributed based on road length weighted formula"
    });
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Budget Approval & Consolidation</h1>
          <p className="text-muted-foreground mt-1">
            Regional budget review, consolidation, and national approval workflow
          </p>
        </div>
      </div>

      {/* Budget Locked Banner */}
      {isBudgetLocked && (
        <Card className="bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-white">Budget Locked & Approved</h3>
                    <Badge className="bg-green-500 text-white border-0">OFFICIAL</Badge>
                  </div>
                  <p className="text-gray-300 text-sm mt-1">
                    This works program is now official and cannot be modified. Procurement is authorized.
                  </p>
                </div>
              </div>
              <div className="text-right text-sm text-gray-300">
                <div>Approved: {approvalDate}</div>
                <div>By: {approvedBy}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Top Summary Card */}
      <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
        <CardHeader>
          <CardTitle className="text-lg">National Budget Consolidation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Fiscal Year
              </div>
              <div className="text-xl font-semibold mt-1">2026/2027</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                Total Regional Requests
              </div>
              <div className="text-xl font-semibold mt-1">${(totalRegionalRequests / 1000000).toFixed(1)}M</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <DollarSign className="w-3 h-3" />
                National Budget Ceiling
              </div>
              <div className="text-xl font-semibold mt-1">${(nationalBudgetCeiling / 1000000).toFixed(1)}M</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                Approved Amount
              </div>
              <div className="text-xl font-semibold mt-1">${(totalApprovedAmount / 1000000).toFixed(1)}M</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Funding Gap
              </div>
              <div className="text-xl font-semibold mt-1 text-red-600">
                ${(fundingGap / 1000000).toFixed(1)}M
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-2">Current Stage</div>
              <Badge className={`${getStageColor(currentStage)} text-white border-0`}>
                {currentStage}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs Section */}
      <Card>
        <CardContent className="pt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 max-w-3xl">
              <TabsTrigger value="regional">Regional Submissions</TabsTrigger>
              <TabsTrigger value="consolidated">Consolidated Budget</TabsTrigger>
              <TabsTrigger value="financial">Financial Review</TabsTrigger>
              <TabsTrigger value="history">Approval History</TabsTrigger>
            </TabsList>

            {/* Tab 1: Regional Submissions */}
            <TabsContent value="regional" className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search regions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                    disabled={isBudgetLocked}
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="gap-2 text-red-600 border-red-200" 
                    onClick={handleReturnToRegion}
                    disabled={isBudgetLocked}
                  >
                    <Undo2 className="w-4 h-4" />
                    Return to Region
                  </Button>
                  <Button 
                    className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" 
                    onClick={handleAcceptSubmission}
                    disabled={isBudgetLocked}
                  >
                    <CheckCircle className="w-4 h-4" />
                    Accept Submission
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Region</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Submitted Cost</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Approved Cost</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Deferred Cost</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Submission Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubmissions.map((submission, idx) => (
                      <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-muted-foreground" />
                          {submission.region}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold">
                          ${(submission.submittedCost / 1000000).toFixed(2)}M
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-green-600">
                          ${(submission.approvedCost / 1000000).toFixed(2)}M
                        </td>
                        <td className="px-4 py-3 text-sm text-red-600">
                          ${(submission.deferredCost / 1000000).toFixed(2)}M
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {submission.submissionDate}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(submission.status)}>
                            {submission.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Button variant="ghost" size="sm" className="gap-1">
                            <FileText className="w-4 h-4" />
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {filteredSubmissions.length} regional submissions
              </div>
            </TabsContent>

            {/* Tab 2: Consolidated Budget */}
            <TabsContent value="consolidated" className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search roads or regions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                    disabled={isBudgetLocked}
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="gap-2" 
                    onClick={handleAutoBalance}
                    disabled={isBudgetLocked}
                  >
                    <DollarSign className="w-4 h-4" />
                    Auto Balance Budget
                  </Button>
                  <Button 
                    variant="outline" 
                    className="gap-2" 
                    onClick={handleApplyEquity}
                    disabled={isBudgetLocked}
                  >
                    <Users className="w-4 h-4" />
                    Apply Equity Rule
                  </Button>
                  <Button 
                    className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" 
                    onClick={handleSendToFinance}
                    disabled={isBudgetLocked}
                  >
                    <Send className="w-4 h-4" />
                    Send to Finance
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Region</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Treatment</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Priority Rank</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Cost</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Adjustment</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">New Approved Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredConsolidatedBudget.map((item, idx) => (
                      <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm">{item.region}</td>
                        <td className="px-4 py-3 text-sm font-medium">{item.road}</td>
                        <td className="px-4 py-3 text-sm">{item.treatment}</td>
                        <td className="px-4 py-3 text-sm text-center">
                          <Badge variant="outline">{item.priorityRank}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold">
                          ${(item.cost / 1000000).toFixed(2)}M
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className={item.adjustment < 0 ? "text-red-600" : item.adjustment > 0 ? "text-green-600" : ""}>
                            {item.adjustment !== 0 && (item.adjustment > 0 ? "+" : "")}
                            {item.adjustment !== 0 ? `$${(item.adjustment / 1000000).toFixed(2)}M` : "-"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-green-600">
                          ${(item.newApprovedCost / 1000000).toFixed(2)}M
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Right Panel Summary */}
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Total Cost (Live Updating)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-900">
                    ${(consolidatedBudget.reduce((sum, item) => sum + item.newApprovedCost, 0) / 1000000).toFixed(2)}M
                  </div>
                  <p className="text-xs text-blue-700 mt-1">Consolidated across all regions</p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 3: Financial Review */}
            <TabsContent value="financial" className="space-y-4 mt-6">
              {/* Checks Panel */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium">Within Budget Ceiling</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium">Preventive Maintenance ≥ Min %</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium">Regional Balance OK</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100/50 border-yellow-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-yellow-600" />
                      <span className="text-sm font-medium">Multi-year Affordability Review</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Cost Adjustments</h3>
                <div className="flex gap-2">
                  <Button variant="outline" className="gap-2 text-red-600 border-red-200">
                    <ArrowRight className="w-4 h-4 rotate-180" />
                    Return to Agency
                  </Button>
                  <Button className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleFinalApprove}>
                    <Shield className="w-4 h-4" />
                    Approve Financially
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Road</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Cost Before</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Cost After Finance</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {financialReviewItems.map((item, idx) => (
                      <tr key={idx} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{item.road}</td>
                        <td className="px-4 py-3 text-sm font-semibold">
                          ${(item.costBefore / 1000000).toFixed(2)}M
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold">
                          <span className={item.costAfter < item.costBefore ? "text-red-600" : "text-green-600"}>
                            ${(item.costAfter / 1000000).toFixed(2)}M
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{item.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            {/* Tab 4: Approval History */}
            <TabsContent value="history" className="space-y-4 mt-6">
              <h3 className="text-lg font-semibold">Timeline</h3>

              <div className="space-y-4">
                {approvalHistory.map((entry, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      {idx < approvalHistory.length - 1 && (
                        <div className="w-0.5 h-16 bg-border"></div>
                      )}
                    </div>
                    <Card className="flex-1">
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-medium">{entry.action}</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              {entry.user} • {entry.role}
                            </div>
                            {entry.comment && (
                              <div className="text-sm mt-2 p-2 bg-muted rounded">
                                "{entry.comment}"
                              </div>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                            {entry.date}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Right Sidebar Actions (Stage-based) */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Stage Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {currentStage === "Regional" && (
            <Button className="w-full gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              <Send className="w-4 h-4" />
              Submit to Agency
            </Button>
          )}
          {currentStage === "Agency" && (
            <Button className="w-full gap-2 bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800" onClick={handleSendToFinance}>
              <ArrowRight className="w-4 h-4" />
              Forward to Finance
            </Button>
          )}
          {currentStage === "Finance" && (
            <Button className="w-full gap-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
              <ArrowRight className="w-4 h-4" />
              Forward to National
            </Button>
          )}
          {currentStage === "National" && (
            <Button className="w-full gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleFinalApprove}>
              <Lock className="w-4 h-4" />
              FINAL APPROVE & LOCK
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Return to Region Dialog */}
      <Dialog open={showReturnDialog} onOpenChange={setShowReturnDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Return to Region</DialogTitle>
            <DialogDescription>
              Provide a reason for returning this submission to the region.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="comment">Comment</Label>
              <Textarea
                id="comment"
                value={returnComment}
                onChange={(e) => setReturnComment(e.target.value)}
                placeholder="Enter reason for returning..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReturnDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmReturn} className="bg-red-600 hover:bg-red-700">
              Return to Region
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Accept Submission Dialog */}
      <Dialog open={showAcceptDialog} onOpenChange={setShowAcceptDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Accept Submission</DialogTitle>
            <DialogDescription>
              Are you sure you want to accept this regional budget submission?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAcceptDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmAccept} className="bg-green-600 hover:bg-green-700">
              Accept
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Send to Finance Dialog */}
      <Dialog open={showSendDialog} onOpenChange={setShowSendDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send to Finance</DialogTitle>
            <DialogDescription>
              Forward the consolidated budget to Finance Directorate for validation?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSendDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmSendToFinance} className="bg-purple-600 hover:bg-purple-700">
              Send to Finance
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Final Approve Dialog */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Final Approval & Lock</DialogTitle>
            <DialogDescription>
              This will lock the budget and make it official. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApproveDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmFinalApprove} className="bg-green-600 hover:bg-green-700">
              <Lock className="w-4 h-4 mr-2" />
              Approve & Lock
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
