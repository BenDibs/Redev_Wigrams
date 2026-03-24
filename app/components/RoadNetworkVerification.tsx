import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  Plus,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Edit,
  Upload,
  Download,
  Filter,
  Map,
  AlertCircle,
  FileText,
  UserCheck,
  ClipboardCheck,
  RefreshCw,
  Navigation,
  Ruler,
  Route,
  Package,
  Building,
  Layers,
  Construction,
  Gauge,
  BarChart3,
  MoreVertical
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { toast } from "sonner";

interface AssignedRoad {
  id: string;
  roadCode: string;
  roadName: string;
  region: string;
  classification: string;
  length: number;
  assignedTo: string;
  surveyDate: string;
  status: "Verified" | "In Progress" | "Pending";
}

interface NewRoad {
  id: string;
  temporaryCode: string;
  discoveredName: string;
  coordinates: string;
  estimatedLength: number;
  discoveredBy: string;
  discoveryDate: string;
  status: "Submitted" | "Under Review";
}

interface PendingRoad {
  id: string;
  roadCode: string;
  roadName: string;
  submittedBy: string;
  submissionDate: string;
  verificationType: string;
  reason: string;
  status: "Awaiting Approval";
}

interface RejectedRoad {
  id: string;
  roadCode: string;
  roadName: string;
  submittedBy: string;
  rejectedBy: string;
  rejectionDate: string;
  rejectionReason: string;
  status: "Rejected";
}

interface QARoad {
  id: string;
  roadCode: string;
  roadName: string;
  reviewer: string;
  reviewDate: string;
  qaScore: number;
  issues: number;
  status: "Pass" | "Fail" | "Conditional";
}

interface ApprovedRoad {
  id: string;
  roadCode: string;
  roadName: string;
  region: string;
  classification: string;
  length: number;
  approvedBy: string;
  approvalDate: string;
  status: "Approved";
}

export function RoadNetworkVerification() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("assigned");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showInventoryDialog, setShowInventoryDialog] = useState(false);
  const [showConditionDialog, setShowConditionDialog] = useState(false);
  const [selectedRoad, setSelectedRoad] = useState<any>(null);
  const [inventoryTab, setInventoryTab] = useState("network");
  const [conditionTab, setConditionTab] = useState("defects");
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  // Mock data
  const assignedRoads: AssignedRoad[] = [
    {
      id: "1",
      roadCode: "RD-001",
      roadName: "Main Street",
      region: "Greater Accra",
      classification: "Primary",
      length: 12.5,
      assignedTo: "John Mensah",
      surveyDate: "2024-03-15",
      status: "Verified"
    },
    {
      id: "2",
      roadCode: "RD-045",
      roadName: "Airport Road",
      region: "Greater Accra",
      classification: "Secondary",
      length: 8.3,
      assignedTo: "Mary Asante",
      surveyDate: "2024-03-18",
      status: "In Progress"
    },
    {
      id: "3",
      roadCode: "RD-102",
      roadName: "University Avenue",
      region: "Ashanti",
      classification: "Primary",
      length: 15.2,
      assignedTo: "Kwame Osei",
      surveyDate: "2024-03-20",
      status: "Pending"
    }
  ];

  const newRoads: NewRoad[] = [
    {
      id: "1",
      temporaryCode: "NEW-2024-001",
      discoveredName: "Community Link Road",
      coordinates: "5.6037° N, 0.1870° W",
      estimatedLength: 2.8,
      discoveredBy: "Survey Team A",
      discoveryDate: "2024-03-12",
      status: "Submitted"
    },
    {
      id: "2",
      temporaryCode: "NEW-2024-002",
      discoveredName: "Industrial Access Road",
      coordinates: "5.6150° N, 0.2010° W",
      estimatedLength: 4.5,
      discoveredBy: "Survey Team B",
      discoveryDate: "2024-03-14",
      status: "Under Review"
    }
  ];

  const pendingRoads: PendingRoad[] = [
    {
      id: "1",
      roadCode: "RD-234",
      roadName: "Market Road",
      submittedBy: "Sarah Owusu",
      submissionDate: "2024-03-10",
      verificationType: "Reclassification",
      reason: "Road condition improved",
      status: "Awaiting Approval"
    },
    {
      id: "2",
      roadCode: "RD-456",
      roadName: "School Lane",
      submittedBy: "David Acheampong",
      submissionDate: "2024-03-11",
      verificationType: "Length Update",
      reason: "Extension completed",
      status: "Awaiting Approval"
    }
  ];

  const rejectedRoads: RejectedRoad[] = [
    {
      id: "1",
      roadCode: "RD-789",
      roadName: "Old Highway",
      submittedBy: "Peter Boateng",
      rejectedBy: "Engineering Manager",
      rejectionDate: "2024-03-08",
      rejectionReason: "Insufficient documentation",
      status: "Rejected"
    }
  ];

  const qaRoads: QARoad[] = [
    {
      id: "1",
      roadCode: "RD-567",
      roadName: "Coastal Highway",
      reviewer: "QA Team Lead",
      reviewDate: "2024-03-16",
      qaScore: 92,
      issues: 2,
      status: "Pass"
    },
    {
      id: "2",
      roadCode: "RD-890",
      roadName: "Mountain Pass",
      reviewer: "Senior QA Officer",
      reviewDate: "2024-03-17",
      qaScore: 68,
      issues: 8,
      status: "Conditional"
    }
  ];

  const approvedRoads: ApprovedRoad[] = [
    {
      id: "1",
      roadCode: "RD-123",
      roadName: "Independence Avenue",
      region: "Greater Accra",
      classification: "Primary",
      length: 18.4,
      approvedBy: "Regional Director",
      approvalDate: "2024-03-05",
      status: "Approved"
    },
    {
      id: "2",
      roadCode: "RD-345",
      roadName: "Trade Fair Road",
      region: "Greater Accra",
      classification: "Secondary",
      length: 6.7,
      approvedBy: "Regional Director",
      approvalDate: "2024-03-07",
      status: "Approved"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Verified":
      case "Approved":
      case "Pass":
        return "bg-green-50 text-green-700 border-green-200";
      case "In Progress":
      case "Under Review":
      case "Awaiting Approval":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Pending":
      case "Submitted":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "Rejected":
      case "Fail":
        return "bg-red-50 text-red-700 border-red-200";
      case "Conditional":
        return "bg-orange-50 text-orange-700 border-orange-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const handleViewDetails = (road: any) => {
    setSelectedRoad(road);
    setShowDetailsDialog(true);
  };

  const handleEdit = (road: any) => {
    setSelectedRoad(road);
    setShowEditDialog(true);
  };

  const handleApprove = (roadId: string) => {
    toast.success("Road approved successfully");
    // In a real app, this would update the backend
  };

  const handleReject = (roadId: string) => {
    setSelectedRoad({ id: roadId });
    setShowRejectDialog(true);
  };

  const handleRejectSubmit = () => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a rejection reason");
      return;
    }
    toast.error(`Road rejected: ${rejectReason}`);
    setShowRejectDialog(false);
    setRejectReason("");
  };

  const handleExport = () => {
    toast.success("Exporting data...");
    // In a real app, this would trigger a download
  };

  const handleSubmitNewRoad = () => {
    setShowSubmitDialog(true);
  };

  const handleSubmitRoadForm = () => {
    toast.success("New road submitted successfully");
    setShowSubmitDialog(false);
  };

  const handleFilter = () => {
    toast.info("Filter options coming soon");
  };

  const handleQAPass = (roadId: string) => {
    toast.success("Road passed QA/QC review");
  };

  const handleQAFail = (roadId: string) => {
    toast.error("Road failed QA/QC review");
  };

  const handleReApprove = (roadId: string) => {
    toast.success("Road re-submitted for approval");
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Road Network Verification</h1>
          <p className="text-muted-foreground mt-1">
            Verify and manage road network classifications and discoveries
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2" onClick={handleExport}>
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" onClick={handleSubmitNewRoad}>
            <Plus className="w-4 h-4" />
            Submit New Road
          </Button>
        </div>
      </div>

      {/* Tabs Section */}
      <Card>
        <CardContent className="pt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6 mb-6">
              <TabsTrigger value="assigned" className="gap-2">
                <Route className="w-4 h-4" />
                Assigned Roads
              </TabsTrigger>
              <TabsTrigger value="discoveries" className="gap-2">
                <Navigation className="w-4 h-4" />
                Unclassified Roads
              </TabsTrigger>
              <TabsTrigger value="pending" className="gap-2">
                <Clock className="w-4 h-4" />
                Pending Approval
              </TabsTrigger>
              <TabsTrigger value="rejected" className="gap-2">
                <XCircle className="w-4 h-4" />
                Rejected
              </TabsTrigger>
              <TabsTrigger value="qa" className="gap-2">
                <ClipboardCheck className="w-4 h-4" />
                QA/QC Review
              </TabsTrigger>
              <TabsTrigger value="approved" className="gap-2">
                <CheckCircle className="w-4 h-4" />
                Approved
              </TabsTrigger>
            </TabsList>

            {/* Tab 1: Assigned Roads (Classified) */}
            <TabsContent value="assigned" className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search assigned roads..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" className="gap-2" onClick={handleFilter}>
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Region</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Classification</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Length (km)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Assigned To</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Survey Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignedRoads.map((road) => (
                      <tr key={road.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{road.roadCode}</td>
                        <td className="px-4 py-3 text-sm">{road.roadName}</td>
                        <td className="px-4 py-3 text-sm">{road.region}</td>
                        <td className="px-4 py-3 text-sm">{road.classification}</td>
                        <td className="px-4 py-3 text-sm">{road.length}</td>
                        <td className="px-4 py-3 text-sm">{road.assignedTo}</td>
                        <td className="px-4 py-3 text-sm">{road.surveyDate}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(road.status)}>
                            {road.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                className="h-8 w-8 p-0"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={() => {
                                  setSelectedRoad(road);
                                  setShowInventoryDialog(true);
                                }}
                              >
                                <Package className="w-4 h-4 mr-2" />
                                Inventory Data
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => {
                                  setSelectedRoad(road);
                                  setShowConditionDialog(true);
                                }}
                              >
                                <AlertCircle className="w-4 h-4 mr-2" />
                                Condition Data
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {assignedRoads.length} assigned roads
              </div>
            </TabsContent>

            {/* Tab 2: Discover New Road (Unclassified) */}
            <TabsContent value="discoveries" className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search new discoveries..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" className="gap-2" onClick={handleFilter}>
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Temporary Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Discovered Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Coordinates</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Est. Length (km)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Discovered By</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Discovery Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newRoads.map((road) => (
                      <tr key={road.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{road.temporaryCode}</td>
                        <td className="px-4 py-3 text-sm">{road.discoveredName}</td>
                        <td className="px-4 py-3 text-sm font-mono text-xs">{road.coordinates}</td>
                        <td className="px-4 py-3 text-sm">{road.estimatedLength}</td>
                        <td className="px-4 py-3 text-sm">{road.discoveredBy}</td>
                        <td className="px-4 py-3 text-sm">{road.discoveryDate}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(road.status)}>
                            {road.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                className="h-8 w-8 p-0"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={() => {
                                  setSelectedRoad(road);
                                  setShowInventoryDialog(true);
                                }}
                              >
                                <Package className="w-4 h-4 mr-2" />
                                Inventory Data
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => {
                                  setSelectedRoad(road);
                                  setShowConditionDialog(true);
                                }}
                              >
                                <AlertCircle className="w-4 h-4 mr-2" />
                                Condition Data
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {newRoads.length} new road discoveries
              </div>
            </TabsContent>

            {/* Tab 3: Pending Approval */}
            <TabsContent value="pending" className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search pending approvals..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" className="gap-2" onClick={handleFilter}>
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Verification Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Reason</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Submitted By</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Submission Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingRoads.map((road) => (
                      <tr key={road.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{road.roadCode}</td>
                        <td className="px-4 py-3 text-sm">{road.roadName}</td>
                        <td className="px-4 py-3 text-sm">{road.verificationType}</td>
                        <td className="px-4 py-3 text-sm">{road.reason}</td>
                        <td className="px-4 py-3 text-sm">{road.submittedBy}</td>
                        <td className="px-4 py-3 text-sm">{road.submissionDate}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(road.status)}>
                            {road.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                className="h-8 w-8 p-0"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={() => {
                                  setSelectedRoad(road);
                                  setShowInventoryDialog(true);
                                }}
                              >
                                <Package className="w-4 h-4 mr-2" />
                                Inventory Data
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => {
                                  setSelectedRoad(road);
                                  setShowConditionDialog(true);
                                }}
                              >
                                <AlertCircle className="w-4 h-4 mr-2" />
                                Condition Data
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleViewDetails(road)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleApprove(road.id)}
                                className="text-green-600"
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Approve
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleReject(road.id)}
                                className="text-red-600"
                              >
                                <XCircle className="w-4 h-4 mr-2" />
                                Reject
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {pendingRoads.length} pending approvals
              </div>
            </TabsContent>

            {/* Tab 4: Rejected Surveys */}
            <TabsContent value="rejected" className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search rejected surveys..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" className="gap-2" onClick={handleFilter}>
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Submitted By</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Rejected By</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Rejection Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Rejection Reason</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rejectedRoads.map((road) => (
                      <tr key={road.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{road.roadCode}</td>
                        <td className="px-4 py-3 text-sm">{road.roadName}</td>
                        <td className="px-4 py-3 text-sm">{road.submittedBy}</td>
                        <td className="px-4 py-3 text-sm">{road.rejectedBy}</td>
                        <td className="px-4 py-3 text-sm">{road.rejectionDate}</td>
                        <td className="px-4 py-3 text-sm">{road.rejectionReason}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(road.status)}>
                            {road.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleViewDetails(road)}
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="text-blue-600 hover:text-blue-700"
                              onClick={() => handleReApprove(road.id)}
                              title="Re-submit for Approval"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {rejectedRoads.length} rejected surveys
              </div>
            </TabsContent>

            {/* Tab 5: QA/QC Review */}
            <TabsContent value="qa" className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search QA/QC reviews..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" className="gap-2" onClick={handleFilter}>
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Reviewer</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Review Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">QA Score</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Issues Found</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {qaRoads.map((road) => (
                      <tr key={road.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{road.roadCode}</td>
                        <td className="px-4 py-3 text-sm">{road.roadName}</td>
                        <td className="px-4 py-3 text-sm">{road.reviewer}</td>
                        <td className="px-4 py-3 text-sm">{road.reviewDate}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                              <div 
                                className={`h-2 rounded-full ${
                                  road.qaScore >= 80 
                                    ? 'bg-gradient-to-r from-green-600 to-green-700' 
                                    : road.qaScore >= 60 
                                    ? 'bg-gradient-to-r from-yellow-600 to-yellow-700'
                                    : 'bg-gradient-to-r from-red-600 to-red-700'
                                }`}
                                style={{ width: `${road.qaScore}%` }}
                              />
                            </div>
                            <span className="text-sm font-semibold min-w-[2rem]">{road.qaScore}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">{road.issues}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(road.status)}>
                            {road.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleViewDetails(road)}
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => toast.info("Viewing QA Report")}
                              title="View QA Report"
                            >
                              <FileText className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {qaRoads.length} QA/QC reviews
              </div>
            </TabsContent>

            {/* Tab 6: Approved Network */}
            <TabsContent value="approved" className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search approved roads..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" className="gap-2" onClick={handleFilter}>
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Road Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Region</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Classification</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Length (km)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Approved By</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Approval Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {approvedRoads.map((road) => (
                      <tr key={road.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{road.roadCode}</td>
                        <td className="px-4 py-3 text-sm">{road.roadName}</td>
                        <td className="px-4 py-3 text-sm">{road.region}</td>
                        <td className="px-4 py-3 text-sm">{road.classification}</td>
                        <td className="px-4 py-3 text-sm">{road.length}</td>
                        <td className="px-4 py-3 text-sm">{road.approvedBy}</td>
                        <td className="px-4 py-3 text-sm">{road.approvalDate}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(road.status)}>
                            {road.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                className="h-8 w-8 p-0"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={() => {
                                  setSelectedRoad(road);
                                  setShowInventoryDialog(true);
                                }}
                              >
                                <Package className="w-4 h-4 mr-2" />
                                Inventory Data
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => {
                                  setSelectedRoad(road);
                                  setShowConditionDialog(true);
                                }}
                              >
                                <AlertCircle className="w-4 h-4 mr-2" />
                                Condition Data
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleViewDetails(road)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleApprove(road.id)}
                                className="text-green-600"
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Re-Approve
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing {approvedRoads.length} approved roads
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Inventory Dialog */}
      <Dialog open={showInventoryDialog} onOpenChange={setShowInventoryDialog}>
        <DialogContent className="flex flex-col max-w-5xl max-h-[90vh]">
          <DialogHeader className="flex-shrink-0">
            <DialogTitle>Road Inventory Data - {selectedRoad?.roadCode || selectedRoad?.temporaryCode}</DialogTitle>
            <DialogDescription>
              View complete inventory data collected for this road
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto">
            <Tabs value={inventoryTab} onValueChange={setInventoryTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="network">
                  <Route className="w-4 h-4 mr-2" />
                  Road Network
                </TabsTrigger>
                <TabsTrigger value="structures">
                  <Building className="w-4 h-4 mr-2" />
                  Structures
                </TabsTrigger>
                <TabsTrigger value="furniture">
                  <Construction className="w-4 h-4 mr-2" />
                  Road Furniture
                </TabsTrigger>
                <TabsTrigger value="traffic">
                  <Layers className="w-4 h-4 mr-2" />
                  Traffic Facilities
                </TabsTrigger>
              </TabsList>

              <TabsContent value="network" className="space-y-4 mt-4">
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-medium">Attribute</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="px-4 py-3 text-sm font-medium">Surface Type</td>
                        <td className="px-4 py-3 text-sm">Asphalt</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-4 py-3 text-sm font-medium">Number of Lanes</td>
                        <td className="px-4 py-3 text-sm">4</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-4 py-3 text-sm font-medium">Lane Width (m)</td>
                        <td className="px-4 py-3 text-sm">3.5</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-4 py-3 text-sm font-medium">Shoulder Width (m)</td>
                        <td className="px-4 py-3 text-sm">1.5</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-4 py-3 text-sm font-medium">Median Type</td>
                        <td className="px-4 py-3 text-sm">Concrete Barrier</td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-4 py-3 text-sm font-medium">Speed Limit (km/h)</td>
                        <td className="px-4 py-3 text-sm">60</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="structures" className="space-y-4 mt-4">
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-medium">Type</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Location (Chainage)</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Dimensions</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Material</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Condition</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Bridge</td>
                        <td className="px-4 py-3 text-sm font-medium">BR-001</td>
                        <td className="px-4 py-3 text-sm">5.2 km</td>
                        <td className="px-4 py-3 text-sm">45m x 12m</td>
                        <td className="px-4 py-3 text-sm">Concrete</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-50 text-green-700">Good</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Culvert</td>
                        <td className="px-4 py-3 text-sm font-medium">CV-003</td>
                        <td className="px-4 py-3 text-sm">8.7 km</td>
                        <td className="px-4 py-3 text-sm">2m dia</td>
                        <td className="px-4 py-3 text-sm">Concrete Pipe</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-yellow-50 text-yellow-700">Fair</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Drain</td>
                        <td className="px-4 py-3 text-sm font-medium">DR-012</td>
                        <td className="px-4 py-3 text-sm">10.5 km</td>
                        <td className="px-4 py-3 text-sm">0.8m x 0.6m</td>
                        <td className="px-4 py-3 text-sm">Masonry</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-50 text-green-700">Good</Badge>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="furniture" className="space-y-4 mt-4">
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-medium">Item Type</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Quantity</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Condition</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Guard Rails</td>
                        <td className="px-4 py-3 text-sm font-medium">GR-045</td>
                        <td className="px-4 py-3 text-sm">2.0 - 4.5 km</td>
                        <td className="px-4 py-3 text-sm">250m</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-50 text-green-700">Good</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Street Lights</td>
                        <td className="px-4 py-3 text-sm font-medium">SL-089</td>
                        <td className="px-4 py-3 text-sm">Throughout</td>
                        <td className="px-4 py-3 text-sm">35 units</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-yellow-50 text-yellow-700">Fair</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Road Signs</td>
                        <td className="px-4 py-3 text-sm font-medium">RS-156</td>
                        <td className="px-4 py-3 text-sm">Various</td>
                        <td className="px-4 py-3 text-sm">18 signs</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-50 text-green-700">Good</Badge>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="traffic" className="space-y-4 mt-4">
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-medium">Facility Type</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Last Maintained</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Traffic Signals</td>
                        <td className="px-4 py-3 text-sm font-medium">TS-023</td>
                        <td className="px-4 py-3 text-sm">Intersection 1</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-50 text-green-700">Operational</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">2024-02-10</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Pedestrian Crossing</td>
                        <td className="px-4 py-3 text-sm font-medium">PC-014</td>
                        <td className="px-4 py-3 text-sm">6.5 km</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-50 text-green-700">Operational</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">2024-01-25</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Road Markings</td>
                        <td className="px-4 py-3 text-sm font-medium">RM-078</td>
                        <td className="px-4 py-3 text-sm">Throughout</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-yellow-50 text-yellow-700">Needs Refresh</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">2023-11-15</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <DialogFooter className="flex-shrink-0">
            <Button variant="outline" onClick={() => setShowInventoryDialog(false)}>
              Close
            </Button>
            <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Condition Data Dialog */}
      <Dialog open={showConditionDialog} onOpenChange={setShowConditionDialog}>
        <DialogContent className="flex flex-col max-w-5xl max-h-[90vh]">
          <DialogHeader className="flex-shrink-0">
            <DialogTitle>Condition Data - {selectedRoad?.roadCode || selectedRoad?.temporaryCode}</DialogTitle>
            <DialogDescription>
              View defects, severity ratings, and overall condition assessment
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto">
            <Tabs value={conditionTab} onValueChange={setConditionTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="defects">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Defects
                </TabsTrigger>
                <TabsTrigger value="severity">
                  <Gauge className="w-4 h-4 mr-2" />
                  Severity
                </TabsTrigger>
                <TabsTrigger value="rating">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Overall Rating
                </TabsTrigger>
              </TabsList>

              <TabsContent value="defects" className="space-y-4 mt-4">
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-medium">Defect Type</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Location (km)</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Extent</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Severity</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Detected Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Potholes</td>
                        <td className="px-4 py-3 text-sm">3.2</td>
                        <td className="px-4 py-3 text-sm">0.5 m²</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-red-50 text-red-700">High</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">2024-03-10</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Cracking</td>
                        <td className="px-4 py-3 text-sm">5.8</td>
                        <td className="px-4 py-3 text-sm">15 m</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-yellow-50 text-yellow-700">Medium</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">2024-03-12</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Edge Break</td>
                        <td className="px-4 py-3 text-sm">9.4</td>
                        <td className="px-4 py-3 text-sm">3 m</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-50 text-green-700">Low</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">2024-03-14</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm">Rutting</td>
                        <td className="px-4 py-3 text-sm">11.2</td>
                        <td className="px-4 py-3 text-sm">25 mm depth</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-orange-50 text-orange-700">Medium-High</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">2024-03-15</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="severity" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <Card className="border-l-4 border-l-red-500">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium">High Severity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">3</div>
                      <p className="text-xs text-muted-foreground mt-1">Require immediate attention</p>
                    </CardContent>
                  </Card>
                  <Card className="border-l-4 border-l-yellow-500">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium">Medium Severity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">5</div>
                      <p className="text-xs text-muted-foreground mt-1">Plan for maintenance</p>
                    </CardContent>
                  </Card>
                </div>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-medium">Section</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">From - To (km)</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Severity Index</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Priority</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm font-medium">Section A</td>
                        <td className="px-4 py-3 text-sm">0.0 - 4.0</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[150px]">
                              <div className="bg-gradient-to-r from-green-600 to-green-700 h-2 rounded-full" style={{ width: '75%' }} />
                            </div>
                            <span className="text-sm font-semibold">75</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-50 text-green-700">Low</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm font-medium">Section B</td>
                        <td className="px-4 py-3 text-sm">4.0 - 8.0</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[150px]">
                              <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 h-2 rounded-full" style={{ width: '55%' }} />
                            </div>
                            <span className="text-sm font-semibold">55</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className="bg-yellow-50 text-yellow-700">Medium</Badge>
                        </td>
                      </tr>
                      <tr className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm font-medium">Section C</td>
                        <td className="px-4 py-3 text-sm">8.0 - 12.0</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[150px]">
                              <div className="bg-gradient-to-r from-red-600 to-red-700 h-2 rounded-full" style={{ width: '35%' }} />
                            </div>
                            <span className="text-sm font-semibold">35</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className="bg-red-50 text-red-700">High</Badge>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="rating" className="space-y-4 mt-4">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium">Overall PCI</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-600">72</div>
                      <p className="text-xs text-muted-foreground mt-1">Good Condition</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium">IRI (m/km)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-yellow-600">4.5</div>
                      <p className="text-xs text-muted-foreground mt-1">Fair Roughness</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium">Rutting Index</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-600">85</div>
                      <p className="text-xs text-muted-foreground mt-1">Minimal Rutting</p>
                    </CardContent>
                  </Card>
                </div>
                <div className="border rounded-lg p-4 space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Pavement Condition Index (PCI)</span>
                      <span className="text-sm font-semibold text-green-600">72/100</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-3">
                      <div className="bg-gradient-to-r from-green-600 to-green-700 h-3 rounded-full" style={{ width: '72%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Structural Integrity</span>
                      <span className="text-sm font-semibold text-green-600">80/100</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-3">
                      <div className="bg-gradient-to-r from-green-600 to-green-700 h-3 rounded-full" style={{ width: '80%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Surface Distress</span>
                      <span className="text-sm font-semibold text-yellow-600">60/100</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-3">
                      <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 h-3 rounded-full" style={{ width: '60%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Drainage Adequacy</span>
                      <span className="text-sm font-semibold text-green-600">78/100</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-3">
                      <div className="bg-gradient-to-r from-green-600 to-green-700 h-3 rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <DialogFooter className="flex-shrink-0">
            <Button variant="outline" onClick={() => setShowConditionDialog(false)}>
              Close
            </Button>
            <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Road Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Road Information</DialogTitle>
            <DialogDescription>
              Update road details for {selectedRoad?.roadCode || selectedRoad?.temporaryCode}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-road-name">Road Name</Label>
                <Input 
                  id="edit-road-name" 
                  defaultValue={selectedRoad?.roadName || selectedRoad?.discoveredName} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-classification">Classification</Label>
                <Select defaultValue={selectedRoad?.classification || "Primary"}>
                  <SelectTrigger id="edit-classification">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Primary">Primary</SelectItem>
                    <SelectItem value="Secondary">Secondary</SelectItem>
                    <SelectItem value="Tertiary">Tertiary</SelectItem>
                    <SelectItem value="Local">Local</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-region">Region</Label>
                <Input 
                  id="edit-region" 
                  defaultValue={selectedRoad?.region || "Greater Accra"} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-length">Length (km)</Label>
                <Input 
                  id="edit-length" 
                  type="number" 
                  step="0.1" 
                  defaultValue={selectedRoad?.length || selectedRoad?.estimatedLength} 
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-notes">Notes</Label>
              <Textarea 
                id="edit-notes" 
                placeholder="Add any additional notes..."
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              onClick={() => {
                toast.success("Road information updated successfully");
                setShowEditDialog(false);
              }}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Submit New Road Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Submit New Road Discovery</DialogTitle>
            <DialogDescription>
              Add a newly discovered road to the system for verification
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="new-road-name">Road Name</Label>
                <Input 
                  id="new-road-name" 
                  placeholder="Enter road name" 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-coordinates">GPS Coordinates</Label>
                <Input 
                  id="new-coordinates" 
                  placeholder="5.6037, -0.1870" 
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="new-region">Region</Label>
                <Select defaultValue="Greater Accra">
                  <SelectTrigger id="new-region">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Greater Accra">Greater Accra</SelectItem>
                    <SelectItem value="Ashanti">Ashanti</SelectItem>
                    <SelectItem value="Eastern">Eastern</SelectItem>
                    <SelectItem value="Western">Western</SelectItem>
                    <SelectItem value="Central">Central</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-length">Estimated Length (km)</Label>
                <Input 
                  id="new-length" 
                  type="number" 
                  step="0.1" 
                  placeholder="0.0" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-description">Description</Label>
              <Textarea 
                id="new-description" 
                placeholder="Provide details about the road discovery..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-photos">Upload Photos (Optional)</Label>
              <div className="border-2 border-dashed rounded-lg p-4 text-center">
                <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  JPG, PNG up to 10MB
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSubmitDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              onClick={handleSubmitRoadForm}
            >
              Submit Road
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Road Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Reject Road Verification</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this road verification
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reject-reason">Rejection Reason</Label>
              <Textarea 
                id="reject-reason" 
                placeholder="Enter the reason for rejection..."
                rows={4}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reject-category">Category</Label>
              <Select defaultValue="incomplete">
                <SelectTrigger id="reject-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="incomplete">Incomplete Data</SelectItem>
                  <SelectItem value="inaccurate">Inaccurate Information</SelectItem>
                  <SelectItem value="duplicate">Duplicate Entry</SelectItem>
                  <SelectItem value="invalid">Invalid Classification</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowRejectDialog(false);
              setRejectReason("");
            }}>
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={handleRejectSubmit}
            >
              Reject Road
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
