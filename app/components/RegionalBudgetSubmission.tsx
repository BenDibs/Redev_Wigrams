import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { 
  Search, 
  CheckCircle,
  XCircle,
  Clock,
  Send,
  MapPin,
  DollarSign,
  TrendingUp,
  FileText,
  RefreshCw,
  CheckSquare,
  Square,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  History,
  MessageSquare,
  Edit,
  Eye,
  Plus,
  Trash2,
  Upload,
  X,
  File
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { toast } from "sonner";

interface RoadSegment {
  id: string;
  roadName: string;
  roadCode: string;
  section: string;
  chainage: string;
  featureType: string;
  intervention: string;
  treatmentType: string;
  cost: number;
  priority: number;
  included: boolean;
}

interface BudgetStatus {
  status: "Draft" | "Submitted to Agency" | "Under Consolidation" | "Approved Nationally" | "Returned for Revision";
  submissionDate: string | null;
  lastUpdate: string;
  comment: string;
  reviewedBy: string | null;
}

interface EngagementRecord {
  id: string;
  timestamp: string;
  action: "Created" | "Edited" | "Submitted" | "Reviewed" | "Commented" | "Approved" | "Rejected" | "Revised";
  actor: string;
  role: string;
  details: string;
  budgetAmount?: number;
  segmentsCount?: number;
}

interface ChildSection {
  id: string;
  section: string;
  featureType: string;
  intervention: string;
  treatmentType: string;
  cost: number;
}

interface AttachedDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedDate: string;
}

export function RegionalBudgetSubmission() {
  const [selectedRegion, setSelectedRegion] = useState("Northern Region");
  const [selectedFiscalYear, setSelectedFiscalYear] = useState("2026/2027");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [justification, setJustification] = useState("");
  const [sortField, setSortField] = useState<keyof RoadSegment | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  
  // Budget Input Form State
  const [showAddItemDialog, setShowAddItemDialog] = useState(false);
  const [newItem, setNewItem] = useState({
    roadName: "",
    roadCode: "",
    section: "",
    chainage: "",
    featureType: "Road",
    intervention: "",
    treatmentType: "Preventive Maintenance",
    cost: "",
    priority: ""
  });
  
  // Parent-Child Budget Input State
  const [parentRoadCode, setParentRoadCode] = useState("");
  const [parentRoadName, setParentRoadName] = useState("");
  const [childSections, setChildSections] = useState<ChildSection[]>([]);
  const [attachedDocuments, setAttachedDocuments] = useState<AttachedDocument[]>([]);
  const [showAddSectionDialog, setShowAddSectionDialog] = useState(false);
  const [newChildSection, setNewChildSection] = useState({
    section: "",
    featureType: "Road",
    intervention: "",
    treatmentType: "Preventive Maintenance",
    cost: ""
  });
  
  // Mock engagement history
  const [engagementHistory] = useState<EngagementRecord[]>([
    {
      id: "1",
      timestamp: "2026-02-20 10:15",
      action: "Created",
      actor: "James Mensah",
      role: "Regional Budget Officer",
      details: "Initial budget draft created for Northern Region FY 2026/2027",
      budgetAmount: 12500000,
      segmentsCount: 6
    },
    {
      id: "2",
      timestamp: "2026-02-21 14:30",
      action: "Edited",
      actor: "James Mensah",
      role: "Regional Budget Officer",
      details: "Updated priority rankings and included N4-112 drainage rehabilitation project",
      budgetAmount: 13980000,
      segmentsCount: 6
    },
    {
      id: "3",
      timestamp: "2026-02-22 09:45",
      action: "Commented",
      actor: "Sarah Kofi",
      role: "Regional Engineer",
      details: "Recommended prioritizing N2-045 rehabilitation due to high traffic volume and deteriorating condition",
    },
    {
      id: "4",
      timestamp: "2026-02-23 11:20",
      action: "Edited",
      actor: "James Mensah",
      role: "Regional Budget Officer",
      details: "Adjusted priorities based on engineering feedback. N2-045 moved to priority 3",
      budgetAmount: 13980000,
      segmentsCount: 6
    },
    {
      id: "5",
      timestamp: "2026-02-24 16:00",
      action: "Reviewed",
      actor: "Dr. Akua Asante",
      role: "Regional Director",
      details: "Reviewed and approved budget submission for agency consolidation",
    },
    {
      id: "6",
      timestamp: "2026-02-25 08:30",
      action: "Submitted",
      actor: "James Mensah",
      role: "Regional Budget Officer",
      details: "Budget submitted to Ghana Highway Authority for consolidation and review",
      budgetAmount: 13980000,
      segmentsCount: 5
    }
  ]);

  // Mock budget status
  const [budgetStatus, setBudgetStatus] = useState<BudgetStatus>({
    status: "Draft",
    submissionDate: null,
    lastUpdate: "2026-02-26 09:30",
    comment: "",
    reviewedBy: null
  });

  // Mock road segments data
  const [roadSegments, setRoadSegments] = useState<RoadSegment[]>([
    {
      id: "1",
      roadName: "Main Road",
      roadCode: "N1-001",
      section: "Sect 1A",
      chainage: "0+000 - 2+500",
      featureType: "Road",
      intervention: "Asphalt Overlay - Thin",
      treatmentType: "Preventive Maintenance",
      cost: 3500000,
      priority: 1,
      included: true
    },
    {
      id: "2",
      roadName: "Main Road",
      roadCode: "N1-002",
      section: "Sect 1B",
      chainage: "2+500 - 5+000",
      featureType: "Road",
      intervention: "Crack Sealing",
      treatmentType: "Preventive Maintenance",
      cost: 850000,
      priority: 2,
      included: true
    },
    {
      id: "3",
      roadName: "Secondary Road",
      roadCode: "N2-045",
      section: "Sect 2A",
      chainage: "0+000 - 3+200",
      featureType: "Road",
      intervention: "Rehabilitation - Full Depth",
      treatmentType: "Rehabilitation",
      cost: 5200000,
      priority: 3,
      included: true
    },
    {
      id: "4",
      roadName: "Secondary Road",
      roadCode: "N2-046",
      section: "Sect 2B",
      chainage: "3+200 - 6+800",
      featureType: "Road",
      intervention: "Microsurfacing",
      treatmentType: "Preventive Maintenance",
      cost: 1450000,
      priority: 4,
      included: true
    },
    {
      id: "5",
      roadName: "Tertiary Road",
      roadCode: "N3-078",
      section: "Sect 3A",
      chainage: "0+000 - 4+100",
      featureType: "Road",
      intervention: "Pothole Patching",
      treatmentType: "Routine Maintenance",
      cost: 680000,
      priority: 5,
      included: false
    },
    {
      id: "6",
      roadName: "Tertiary Road",
      roadCode: "N4-112",
      section: "Sect 4A",
      chainage: "0+000 - 2+900",
      featureType: "Road",
      intervention: "Drainage Rehabilitation",
      treatmentType: "Rehabilitation",
      cost: 2300000,
      priority: 6,
      included: true
    }
  ]);

  const regions = [
    "Northern Region",
    "Ashanti Region",
    "Greater Accra Region",
    "Western Region",
    "Eastern Region",
    "Central Region",
    "Volta Region",
    "Upper East Region",
    "Upper West Region",
    "Bono Region"
  ];

  const fiscalYears = [
    "2024/2025",
    "2025/2026",
    "2026/2027",
    "2027/2028",
    "2028/2029"
  ];

  const filteredSegments = roadSegments.filter(seg => 
    seg.roadCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    seg.section.toLowerCase().includes(searchQuery.toLowerCase()) ||
    seg.intervention.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalBudget = roadSegments.filter(s => s.included).reduce((sum, seg) => sum + seg.cost, 0);
  const totalSegments = roadSegments.length;
  const includedSegments = roadSegments.filter(s => s.included).length;

  // Calculate budget summary by Feature Type and Treatment Type
  const budgetSummary = roadSegments
    .filter(s => s.included)
    .reduce((acc, seg) => {
      const key = `${seg.featureType}|${seg.treatmentType}`;
      if (!acc[key]) {
        acc[key] = {
          featureType: seg.featureType,
          treatmentType: seg.treatmentType,
          cost: 0,
          count: 0
        };
      }
      acc[key].cost += seg.cost;
      acc[key].count += 1;
      return acc;
    }, {} as Record<string, { featureType: string; treatmentType: string; cost: number; count: number }>);

  const budgetSummaryArray = Object.values(budgetSummary);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft": return "bg-gray-100 text-gray-700 border-gray-300";
      case "Submitted to Agency": return "bg-blue-100 text-blue-700 border-blue-300";
      case "Under Consolidation": return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Approved Nationally": return "bg-green-100 text-green-700 border-green-300";
      case "Returned for Revision": return "bg-red-100 text-red-700 border-red-300";
      default: return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const toggleSegmentInclusion = (id: string) => {
    setRoadSegments(prev => 
      prev.map(seg => seg.id === id ? { ...seg, included: !seg.included } : seg)
    );
  };

  const toggleAllSegments = () => {
    const allIncluded = roadSegments.every(seg => seg.included);
    setRoadSegments(prev => 
      prev.map(seg => ({ ...seg, included: !allIncluded }))
    );
  };

  const handleSubmitBudget = () => {
    setShowSubmitDialog(true);
  };

  const confirmSubmit = () => {
    setBudgetStatus({
      status: "Submitted to Agency",
      submissionDate: new Date().toISOString().slice(0, 10),
      lastUpdate: new Date().toISOString().slice(0, 16).replace("T", " "),
      comment: justification,
      reviewedBy: null
    });
    toast.success("Budget Submitted Successfully", {
      description: "Your regional budget has been submitted to the Agency for review"
    });
    setShowSubmitDialog(false);
    setJustification("");
  };

  const handleResubmit = () => {
    setBudgetStatus({
      status: "Draft",
      submissionDate: null,
      lastUpdate: new Date().toISOString().slice(0, 16).replace("T", " "),
      comment: "",
      reviewedBy: null
    });
    toast.info("Budget reopened for editing", {
      description: "You can now make changes and resubmit"
    });
  };

  const getTreatmentTypeColor = (type: string) => {
    switch (type) {
      case "Preventive Maintenance": return "bg-blue-100 text-blue-700";
      case "Rehabilitation": return "bg-orange-100 text-orange-700";
      case "Routine Maintenance": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getFeatureTypeColor = (type: string) => {
    switch (type) {
      case "Road": return "bg-purple-100 text-purple-700";
      case "Bridge": return "bg-cyan-100 text-cyan-700";
      case "Drainage": return "bg-indigo-100 text-indigo-700";
      case "Furniture": return "bg-amber-100 text-amber-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getSortIcon = (field: keyof RoadSegment) => {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3" />;
    return sortDirection === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />;
  };

  const getActionIcon = (action: EngagementRecord["action"]) => {
    switch (action) {
      case "Created": return <FileText className="w-4 h-4" />;
      case "Edited": return <Edit className="w-4 h-4" />;
      case "Submitted": return <Send className="w-4 h-4" />;
      case "Reviewed": return <Eye className="w-4 h-4" />;
      case "Commented": return <MessageSquare className="w-4 h-4" />;
      case "Approved": return <CheckCircle className="w-4 h-4" />;
      case "Rejected": return <XCircle className="w-4 h-4" />;
      case "Revised": return <RefreshCw className="w-4 h-4" />;
      default: return <History className="w-4 h-4" />;
    }
  };

  const getActionColor = (action: EngagementRecord["action"]) => {
    switch (action) {
      case "Created": return "bg-blue-500";
      case "Edited": return "bg-amber-500";
      case "Submitted": return "bg-purple-500";
      case "Reviewed": return "bg-indigo-500";
      case "Commented": return "bg-cyan-500";
      case "Approved": return "bg-green-500";
      case "Rejected": return "bg-red-500";
      case "Revised": return "bg-orange-500";
      default: return "bg-gray-500";
    }
  };

  const isEditable = budgetStatus.status === "Draft" || budgetStatus.status === "Returned for Revision";

  const handleSort = (field: keyof RoadSegment) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedSegments = [...filteredSegments].sort((a, b) => {
    if (!sortField) return 0;
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (typeof aVal === "number" && typeof bVal === "number") {
      return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
    }
    if (typeof aVal === "string" && typeof bVal === "string") {
      return sortDirection === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return 0;
  });

  const handleAddNewItem = () => {
    if (!newItem.roadCode || !newItem.section || !newItem.cost || !newItem.intervention || !newItem.priority) {
      toast.error("Please fill all required fields");
      return;
    }

    const newSegment: RoadSegment = {
      id: String(roadSegments.length + 1),
      roadName: newItem.roadName,
      roadCode: newItem.roadCode,
      section: newItem.section,
      chainage: newItem.chainage || "N/A",
      featureType: newItem.featureType,
      intervention: newItem.intervention,
      treatmentType: newItem.treatmentType,
      cost: Number(newItem.cost),
      priority: Number(newItem.priority),
      included: true
    };

    setRoadSegments(prev => [...prev, newSegment]);
    
    toast.success("Budget Item Added", {
      description: `${newItem.roadCode} added successfully`
    });

    setNewItem({
      roadName: "",
      roadCode: "",
      section: "",
      chainage: "",
      featureType: "Road",
      intervention: "",
      treatmentType: "Preventive Maintenance",
      cost: "",
      priority: ""
    });
    
    setShowAddItemDialog(false);
  };

  const resetNewItemForm = () => {
    setNewItem({
      roadName: "",
      roadCode: "",
      section: "",
      chainage: "",
      featureType: "Road",
      intervention: "",
      treatmentType: "Preventive Maintenance",
      cost: "",
      priority: ""
    });
  };

  // Parent-Child Form Handlers
  const handleAddChildSection = () => {
    if (!newChildSection.section || !newChildSection.intervention || !newChildSection.cost) {
      toast.error("Please fill all required fields");
      return;
    }

    const childSection: ChildSection = {
      id: String(childSections.length + 1),
      section: newChildSection.section,
      featureType: newChildSection.featureType,
      intervention: newChildSection.intervention,
      treatmentType: newChildSection.treatmentType,
      cost: Number(newChildSection.cost)
    };

    setChildSections(prev => [...prev, childSection]);
    toast.success("Section Added", {
      description: `Section ${newChildSection.section} added successfully`
    });

    setNewChildSection({
      section: "",
      featureType: "Road",
      intervention: "",
      treatmentType: "Preventive Maintenance",
      cost: ""
    });
    setShowAddSectionDialog(false);
  };

  const handleRemoveChildSection = (id: string) => {
    setChildSections(prev => prev.filter(section => section.id !== id));
    toast.info("Section Removed");
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newDocs: AttachedDocument[] = Array.from(files).map((file, index) => ({
      id: String(attachedDocuments.length + index + 1),
      name: file.name,
      type: file.type,
      size: file.size,
      uploadedDate: new Date().toISOString().slice(0, 10)
    }));

    setAttachedDocuments(prev => [...prev, ...newDocs]);
    toast.success(`${files.length} document(s) attached`);
  };

  const handleRemoveDocument = (id: string) => {
    setAttachedDocuments(prev => prev.filter(doc => doc.id !== id));
    toast.info("Document Removed");
  };

  const handleSaveParentChild = () => {
    if (!parentRoadCode || !parentRoadName) {
      toast.error("Please enter Road Code and Road Name");
      return;
    }

    if (childSections.length === 0) {
      toast.error("Please add at least one section");
      return;
    }

    toast.success("Budget Data Saved", {
      description: `${parentRoadName} (${parentRoadCode}) with ${childSections.length} section(s) saved successfully`
    });
  };

  const totalChildCost = childSections.reduce((sum, section) => sum + section.cost, 0);

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Regional Budget Submission</h1>
          <p className="text-muted-foreground mt-1">
            Prepare and submit your regional budget for approval
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Label className="text-sm font-medium">Region:</Label>
          <Select value={selectedRegion} onValueChange={setSelectedRegion} disabled={!isEditable}>
            <SelectTrigger className="w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Budget Status Banner */}
      {budgetStatus.status === "Returned for Revision" && (
        <Card className="bg-gradient-to-r from-red-50 to-red-100/50 border-red-200">
          <CardContent className="py-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-red-900">Budget Returned for Revision</h3>
                    <Badge className="bg-red-600 text-white border-0">ACTION REQUIRED</Badge>
                  </div>
                  <p className="text-red-800 text-sm mt-1">
                    <strong>Reason:</strong> Budget ceiling exceeded - please reduce allocation by 8% or defer low-priority projects
                  </p>
                  <p className="text-red-700 text-xs mt-2">
                    Reviewed by: Agency Director • {budgetStatus.lastUpdate}
                  </p>
                </div>
              </div>
              <Button 
                onClick={handleResubmit}
                className="bg-red-600 hover:bg-red-700 gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Start Revision
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {budgetStatus.status === "Submitted to Agency" && (
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100/50 border-blue-200">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-blue-900">Budget Under Review</h3>
                    <Badge className="bg-blue-600 text-white border-0">PENDING</Badge>
                  </div>
                  <p className="text-blue-800 text-sm mt-1">
                    Submitted on {budgetStatus.submissionDate} • Awaiting Agency consolidation
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {budgetStatus.status === "Approved Nationally" && (
        <Card className="bg-gradient-to-r from-green-50 to-green-100/50 border-green-200">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-green-900">Budget Approved</h3>
                    <Badge className="bg-green-600 text-white border-0">APPROVED</Badge>
                  </div>
                  <p className="text-green-800 text-sm mt-1">
                    Your budget has been approved nationally and locked for procurement
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabbed Content - Interventions & Budget Engagements */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="parent-child-input">Budget Input</TabsTrigger>
              <TabsTrigger value="interventions">Budget Review</TabsTrigger>
              <TabsTrigger value="engagements">Budget Engagements</TabsTrigger>
            </TabsList>
            
            {/* Tab 1: Overview */}
            <TabsContent value="overview" className="space-y-4">
              {/* Fiscal Year Selection */}
              <div className="flex items-center gap-3">
                <Label className="text-sm font-medium">Fiscal Year:</Label>
                <Select value={selectedFiscalYear} onValueChange={setSelectedFiscalYear} disabled={!isEditable}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {fiscalYears.map((year) => (
                      <SelectItem key={year} value={year}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Current Budget Items Summary */}
              <div className="border rounded-lg p-6 bg-muted/20">
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">{roadSegments.length}</div>
                    <div className="text-sm text-muted-foreground mt-1">Total Items</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">${(totalBudget / 1000000).toFixed(2)}M</div>
                    <div className="text-sm text-muted-foreground mt-1">Total Budget</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">{includedSegments}</div>
                    <div className="text-sm text-muted-foreground mt-1">Included Items</div>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <Card className="bg-gradient-to-r from-blue-50 to-blue-100/50 border-blue-200">
                <CardContent className="py-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-900">Budget Input Instructions</h4>
                      <ul className="text-sm text-blue-800 mt-2 space-y-1 list-disc list-inside">
                        <li>Click \"Add Budget Item\" to input new road segments and interventions</li>
                        <li>Specify all required details: Road Code, Section, Intervention Type, and Cost</li>
                        <li>Assign priority levels to help with budget allocation decisions</li>
                        <li>Review all items in the "Budget Input" tab before submission</li>
                        <li>Only items marked as "Included" will be part of your budget request</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Budget Items */}
              <div>
                <h4 className="font-semibold mb-3">Recent Budget Items</h4>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-medium">Road Code</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Section</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Intervention</th>
                        <th className="px-4 py-3 text-left text-sm font-medium">Treatment Type</th>
                        <th className="px-4 py-3 text-right text-sm font-medium">Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {roadSegments.slice(-5).reverse().map((item) => (
                        <tr key={item.id} className="border-b hover:bg-muted/20 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium">{item.roadCode}</td>
                          <td className="px-4 py-3 text-sm">{item.section}</td>
                          <td className="px-4 py-3 text-sm">{item.intervention}</td>
                          <td className="px-4 py-3">
                            <Badge className={getTreatmentTypeColor(item.treatmentType)}>
                              {item.treatmentType}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-semibold text-green-600">
                            ${(item.cost / 1000000).toFixed(2)}M
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
            
            {/* Tab 2: Interventions & Budget List */}
            <TabsContent value="interventions" className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by road code, section, or intervention..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    onClick={() => setShowAddItemDialog(true)}
                    disabled={!isEditable}
                    className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                  >
                    <Plus className="w-4 h-4" />
                    Add Budget Item
                  </Button>
                  {isEditable && (
                    <Button 
                      onClick={handleSubmitBudget}
                      className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                      disabled={includedSegments === 0}
                    >
                      <Send className="w-4 h-4" />
                      Submit Budget
                    </Button>
                  )}
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">
                        <button 
                          onClick={() => handleSort("priority")}
                          className="flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Priority
                          {getSortIcon("priority")}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium">
                        <button 
                          onClick={() => handleSort("roadName")}
                          className="flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Road Name
                          {getSortIcon("roadName")}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium">
                        <button 
                          onClick={() => handleSort("roadCode")}
                          className="flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Road Code
                          {getSortIcon("roadCode")}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium">
                        <button 
                          onClick={() => handleSort("section")}
                          className="flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Section
                          {getSortIcon("section")}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium">
                        <button 
                          onClick={() => handleSort("featureType")}
                          className="flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Feature Type
                          {getSortIcon("featureType")}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium">
                        <button 
                          onClick={() => handleSort("intervention")}
                          className="flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Intervention
                          {getSortIcon("intervention")}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium">
                        <button 
                          onClick={() => handleSort("treatmentType")}
                          className="flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Treatment Type
                          {getSortIcon("treatmentType")}
                        </button>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium">
                        <button 
                          onClick={() => handleSort("cost")}
                          className="flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                          Cost
                          {getSortIcon("cost")}
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedSegments.map((segment) => (
                      <tr 
                        key={segment.id} 
                        className="border-b transition-colors hover:bg-muted/30"
                      >
                        <td className="px-4 py-3">
                          <Badge variant="outline" className="font-mono">
                            #{segment.priority}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm font-medium">{segment.roadName}</td>
                        <td className="px-4 py-3 text-sm font-medium">{segment.roadCode}</td>
                        <td className="px-4 py-3 text-sm">{segment.section}</td>
                        <td className="px-4 py-3">
                          <Badge className={getFeatureTypeColor(segment.featureType)}>
                            {segment.featureType}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">{segment.intervention}</td>
                        <td className="px-4 py-3">
                          <Badge className={getTreatmentTypeColor(segment.treatmentType)}>
                            {segment.treatmentType}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold">
                          ${(segment.cost / 1000000).toFixed(2)}M
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-muted/80 border-t-2">
                    <tr>
                      <td colSpan={7} className="px-4 py-3 text-sm font-semibold text-right">
                        Total Budget Request:
                      </td>
                      <td className="px-4 py-3 text-sm font-bold text-green-600">
                        ${(totalBudget / 1000000).toFixed(2)}M
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="text-sm text-muted-foreground mt-4">
                Showing {filteredSegments.length} segments • {includedSegments} included in budget submission
              </div>
            </TabsContent>

            {/* Tab 3: Budget Engagements */}
            <TabsContent value="engagements" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">Budget Engagement History</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Complete audit trail of all budget activities and stakeholder engagements
                  </p>
                </div>
                <Badge variant="outline">
                  {engagementHistory.length} Activities
                </Badge>
              </div>

              <div className="space-y-3">
                {engagementHistory.map((record) => (
                  <div key={record.id} className="border rounded-lg p-4 hover:bg-muted/20 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full ${getActionColor(record.action)} flex items-center justify-center flex-shrink-0`}>
                        <div className="text-white">
                          {getActionIcon(record.action)}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <Badge variant="outline" className="font-semibold">{record.action}</Badge>
                          <span className="text-sm font-medium">{record.actor}</span>
                          <span className="text-xs text-muted-foreground">• {record.role}</span>
                          <span className="text-xs text-muted-foreground ml-auto">{record.timestamp}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{record.details}</p>
                        {(record.budgetAmount || record.segmentsCount) && (
                          <div className="flex gap-4 mt-3 pt-3 border-t">
                            {record.budgetAmount && (
                              <div className="text-xs">
                                <span className="text-muted-foreground">Budget: </span>
                                <span className="font-semibold text-green-600">
                                  ${(record.budgetAmount / 1000000).toFixed(2)}M
                                </span>
                              </div>
                            )}
                            {record.segmentsCount && (
                              <div className="text-xs">
                                <span className="text-muted-foreground">Segments: </span>
                                <span className="font-semibold">{record.segmentsCount}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-dashed text-center">
                <History className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">
                  Complete engagement history from draft creation to submission
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Submission Timeline */}
      {budgetStatus.submissionDate && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Submission Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-0.5 h-12 bg-border"></div>
                </div>
                <div className="flex-1 pb-4">
                  <div className="font-medium">Budget Submitted</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Submitted on {budgetStatus.submissionDate}
                  </div>
                  {budgetStatus.comment && (
                    <div className="text-sm mt-2 p-2 bg-muted rounded">
                      "{budgetStatus.comment}"
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    budgetStatus.status === "Under Consolidation" || budgetStatus.status === "Approved Nationally" 
                      ? "bg-blue-600" 
                      : "bg-gray-300"
                  }`}>
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                  {(budgetStatus.status === "Under Consolidation" || budgetStatus.status === "Approved Nationally") && (
                    <div className="w-0.5 h-12 bg-border"></div>
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="font-medium">Agency Review</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {budgetStatus.status === "Submitted to Agency" 
                      ? "Awaiting consolidation" 
                      : budgetStatus.status === "Under Consolidation" || budgetStatus.status === "Approved Nationally"
                      ? "Consolidated with other regions"
                      : "Pending"}
                  </div>
                </div>
              </div>

              {(budgetStatus.status === "Approved Nationally") && (
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">National Approval</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Approved and locked for procurement
                    </div>
                  </div>
                </div>
              )}

              {budgetStatus.status === "Returned for Revision" && (
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center">
                      <XCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-red-600">Returned for Revision</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Reviewed by {budgetStatus.reviewedBy || "Agency Director"}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submit Budget Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Regional Budget</DialogTitle>
            <DialogDescription>
              You are about to submit your regional budget request of ${(totalBudget / 1000000).toFixed(2)}M for {includedSegments} road segments.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="justification">Justification (Optional)</Label>
              <Textarea
                id="justification"
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                placeholder="Provide justification for your budget request..."
                rows={4}
              />
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="text-sm">
                <div className="font-medium mb-2">Budget Summary:</div>
                <div className="space-y-1 text-muted-foreground">
                  <div>• Region: <span className="font-medium text-foreground">{selectedRegion}</span></div>
                  <div>• Total Cost: <span className="font-medium text-foreground">${(totalBudget / 1000000).toFixed(2)}M</span></div>
                  <div>• Segments: <span className="font-medium text-foreground">{includedSegments}</span></div>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSubmitDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmSubmit} className="bg-green-600 hover:bg-green-700">
              <Send className="w-4 h-4 mr-2" />
              Submit Budget
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Budget Item Dialog */}
      <Dialog open={showAddItemDialog} onOpenChange={(open) => {
        setShowAddItemDialog(open);
        if (!open) resetNewItemForm();
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Budget Item</DialogTitle>
            <DialogDescription>
              Enter details for a new road segment or intervention to include in your budget
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="roadName">
                  Road Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="roadName"
                  value={newItem.roadName}
                  onChange={(e) => setNewItem({ ...newItem, roadName: e.target.value })}
                  placeholder="e.g., Main Road"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="roadCode">
                  Road Code <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="roadCode"
                  value={newItem.roadCode}
                  onChange={(e) => setNewItem({ ...newItem, roadCode: e.target.value })}
                  placeholder="e.g., N1-001"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="section">
                  Section <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="section"
                  value={newItem.section}
                  onChange={(e) => setNewItem({ ...newItem, section: e.target.value })}
                  placeholder="e.g., Sect 1A"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="chainage">Chainage</Label>
                <Input
                  id="chainage"
                  value={newItem.chainage}
                  onChange={(e) => setNewItem({ ...newItem, chainage: e.target.value })}
                  placeholder="e.g., 0+000 - 2+500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="featureType">Feature Type</Label>
                <Select
                  value={newItem.featureType}
                  onValueChange={(value) => setNewItem({ ...newItem, featureType: value })}
                >
                  <SelectTrigger id="featureType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Road">Road</SelectItem>
                    <SelectItem value="Bridge">Bridge</SelectItem>
                    <SelectItem value="Drainage">Drainage</SelectItem>
                    <SelectItem value="Furniture">Road Furniture</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="intervention">
                Intervention Type <span className="text-red-500">*</span>
              </Label>
              <Input
                id="intervention"
                value={newItem.intervention}
                onChange={(e) => setNewItem({ ...newItem, intervention: e.target.value })}
                placeholder="e.g., Asphalt Overlay - Thin, Rehabilitation - Full Depth"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="treatmentType">Treatment Type</Label>
                <Select
                  value={newItem.treatmentType}
                  onValueChange={(value) => setNewItem({ ...newItem, treatmentType: value })}
                >
                  <SelectTrigger id="treatmentType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Preventive Maintenance">Preventive Maintenance</SelectItem>
                    <SelectItem value="Rehabilitation">Rehabilitation</SelectItem>
                    <SelectItem value="Routine Maintenance">Routine Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="priority">
                  Priority <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="priority"
                  type="number"
                  value={newItem.priority}
                  onChange={(e) => setNewItem({ ...newItem, priority: e.target.value })}
                  placeholder="e.g., 1, 2, 3"
                  min="1"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="cost">
                Estimated Cost (in USD) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="cost"
                type="number"
                value={newItem.cost}
                onChange={(e) => setNewItem({ ...newItem, cost: e.target.value })}
                placeholder="e.g., 3500000"
                min="0"
              />
              {newItem.cost && Number(newItem.cost) > 0 && (
                <p className="text-sm text-muted-foreground">
                  ≈ ${(Number(newItem.cost) / 1000000).toFixed(2)}M
                </p>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowAddItemDialog(false);
                resetNewItemForm();
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAddNewItem} 
              className="bg-green-600 hover:bg-green-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
