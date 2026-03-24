import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { 
  Search, 
  Plus,
  MapPin,
  GitBranch,
  Ruler,
  Calendar,
  CheckCircle,
  Clock,
  Settings,
  Eye,
  Edit,
  Trash2,
  Users,
  Package,
  Activity,
  BarChart3,
  UserCheck,
  ClipboardCheck,
  AlertCircle,
  Upload,
  Download,
  Filter,
  Map,
  ChevronDown,
  ChevronUp,
  FileUp,
  Pencil,
  FileText,
  Database,
  CalendarCheck,
  UserPlus,
  ChevronRight,
  Home,
  X
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { Progress } from "./ui/progress";
import { Switch } from "./ui/switch";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

interface RoadGroup {
  id: string;
  groupCode: string;
  groupName: string;
  region: string;
  totalSections: number;
  totalLength: number;
  roadClass: string;
  status: "Active" | "Inactive" | "Under Review";
  createdDate: string;
  lastModified: string;
}

interface Survey {
  id: string;
  surveyName: string;
  surveyType: string;
  coverage: string;
  startDate: string;
  endDate: string;
  supervisor: string;
  status: string;
  progress: number;
}

interface SurveyPackage {
  id: string;
  packageCode: string;
  surveyId?: string;
  surveyType: string;
  areaName: string;
  region: string;
  sections: number;
  totalLength: number;
  estimatedDays: number;
  lastUsed: string;
  status: string;
}

interface RoadSegment {
  id: string;
  roadId: string;
  roadName: string;
  section: string;
  startChainage: number;
  endChainage: number;
  length: number;
  surfaceType: string;
  lastSurveyDate: string;
}

interface PackageInstance {
  id: string;
  instanceId: string;
  templateName: string;
  team: string;
  assignedDate: string;
  progress: number;
  status: "Prepared" | "Assigned" | "In Progress" | "Submitted" | "Approved";
}

interface CandidateSection {
  id: string;
  roadCode: string;
  functionalClass: string;
  section: string;
  chainage: string;
  package: string;
  assignedTeam: string;
  status: string;
}

interface Team {
  id: string;
  teamCode: string;
  teamName: string;
  region: string;
  teamLeader: string;
  members: number;
  dailyCapacity: number;
  assignedDevice: string;
  status: string;
  teamMembers?: TeamMember[];
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  isTeamLead: boolean;
  email: string;
}

interface Assignment {
  id: string;
  packageCode: string;
  packageId?: string;
  teamId?: string;
  kmLength: number;
  estimatedDays: number;
  priority: string;
  status: "Unassigned" | "Assigned" | "In Progress" | "Completed";
  team?: string;
  surveyTypes?: string[];
  assignedDate?: string;
}

interface FieldMonitor {
  id: string;
  team: string;
  package: string;
  progress: number;
  lastSync: string;
  pendingUploads: number;
  issues: number;
}

interface QAReview {
  id: string;
  section: string;
  road: string;
  inspector: string;
  completeness: number;
  photos: number;
  gpsAccuracy: string;
  submitted: string;
  status: string;
}

export function RoadGrouping() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateSurveyDialog, setShowCreateSurveyDialog] = useState(false);
  const [showCreatePackageDialog, setShowCreatePackageDialog] = useState(false);
  const [showCreateTeamDialog, setShowCreateTeamDialog] = useState(false);
  const [expandedTeamId, setExpandedTeamId] = useState<string | null>(null);
  
  // Navigation context for breadcrumbs
  const [selectedSurvey, setSelectedSurvey] = useState<Survey | null>(null);
  const [selectedPackageForNav, setSelectedPackageForNav] = useState<SurveyPackage | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  
  // Package loading workflow states
  const [showSegmentLoaderDialog, setShowSegmentLoaderDialog] = useState(false);
  const [showAssignPackageDialog, setShowAssignPackageDialog] = useState(false);
  const [showCandidateSectionsDialog, setShowCandidateSectionsDialog] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<SurveyPackage | null>(null);
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [selectedCandidateSections, setSelectedCandidateSections] = useState<string[]>([]);
  const [segmentSearchQuery, setSegmentSearchQuery] = useState("");
  const [selectedRegionFilter, setSelectedRegionFilter] = useState("all");
  const [candidateSectionSearchQuery, setCandidateSectionSearchQuery] = useState("");
  
  // Assignment form states
  const [assignmentForm, setAssignmentForm] = useState({
    team: "",
    teamLeader: "",
    assignedDate: new Date().toISOString().split('T')[0],
    plannedStart: "",
    plannedEnd: "",
    supervisor: "",
    instructions: "",
    offlineMapDownload: true
  });

  // Form state for surveys
  const [surveyForm, setSurveyForm] = useState({
    surveyName: "",
    surveyType: "",
    roadClass: "",
    regions: "",
    startDate: "",
    endDate: "",
    dataCaptureMode: "",
    collectionMethod: "",
    inspectionFrequency: "",
    supervisor: "",
    instructions: ""
  });

  // Header action dialogs state
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showQuickScheduleDialog, setShowQuickScheduleDialog] = useState(false);
  const [showQuickAssignDialog, setShowQuickAssignDialog] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importDataType, setImportDataType] = useState("");
  const [exportFormat, setExportFormat] = useState("excel");
  const [exportDateRange, setExportDateRange] = useState("all");
  const [quickScheduleForm, setQuickScheduleForm] = useState({
    surveyType: "",
    region: "",
    startDate: "",
    endDate: "",
    team: ""
  });
  const [quickAssignForm, setQuickAssignForm] = useState({
    package: "",
    team: "",
    priority: "normal"
  });

  // Form state for team creation
  const [teamForm, setTeamForm] = useState({
    teamCode: "",
    teamName: "",
    region: "",
    teamLeader: "",
    teamLeaderEmail: "",
    dailyCapacity: "",
    assignedDevice: "",
    status: "Active"
  });
  const [teamFormTab, setTeamFormTab] = useState("all");
  const [teamMembers, setTeamMembers] = useState<Array<{
    name: string;
    role: string;
    email: string;
    isTeamLead: boolean;
  }>>([]);
  const [showAddMemberDialog, setShowAddMemberDialog] = useState(false);
  const [newMember, setNewMember] = useState({
    name: "",
    role: "Surveyor",
    email: ""
  });

  // Form state for package creation
  const [packageForm, setPackageForm] = useState({
    packageCode: "",
    surveyType: [] as string[],
    surveyNameCode: "",
    areaName: "",
    region: "",
    team: "",
    sections: "",
    totalLength: "",
    estimatedDays: ""
  });
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [showSectionSelector, setShowSectionSelector] = useState(false);

  // Mock data for surveys
  const [surveys] = useState<Survey[]>([
    {
      id: "1",
      surveyName: "National Road Survey 2026",
      surveyType: "Comprehensive",
      coverage: "National",
      startDate: "2026-01-15",
      endDate: "2026-12-31",
      supervisor: "John Mensah",
      status: "Active",
      progress: 45
    },
    {
      id: "2",
      surveyName: "Urban Road Assessment",
      surveyType: "Visual Inspection",
      coverage: "Urban Areas",
      startDate: "2026-02-01",
      endDate: "2026-06-30",
      supervisor: "Sarah Osei",
      status: "Active",
      progress: 62
    },
    {
      id: "3",
      surveyName: "Highway Condition Monitoring",
      surveyType: "IRI + Visual",
      coverage: "Highway Network",
      startDate: "2026-03-01",
      endDate: "2026-09-30",
      supervisor: "Kwame Asare",
      status: "Planning",
      progress: 15
    }
  ]);

  // Mock data for packages
  const [packages] = useState<SurveyPackage[]>([
    {
      id: "1",
      packageCode: "PKG-001",
      surveyId: "1",
      surveyType: "Comprehensive",
      areaName: "Northern Highway Corridor",
      region: "Northern Region",
      sections: 45,
      totalLength: 234.5,
      estimatedDays: 12,
      lastUsed: "2025-11-20",
      status: "Active"
    },
    {
      id: "2",
      packageCode: "PKG-002",
      surveyId: "2",
      surveyType: "Visual Inspection",
      areaName: "Accra Metropolitan",
      region: "Greater Accra",
      sections: 78,
      totalLength: 156.8,
      estimatedDays: 8,
      lastUsed: "2026-01-10",
      status: "Active"
    },
    {
      id: "3",
      packageCode: "PKG-003",
      surveyId: "3",
      surveyType: "IRI + Visual",
      areaName: "Ashanti Regional Roads",
      region: "Ashanti Region",
      sections: 34,
      totalLength: 298.7,
      estimatedDays: 15,
      lastUsed: "2025-09-15",
      status: "Inactive"
    },
    {
      id: "4",
      packageCode: "PKG-004",
      surveyId: "1",
      surveyType: "Comprehensive",
      areaName: "Western Coastal Route",
      region: "Western Region",
      sections: 52,
      totalLength: 189.3,
      estimatedDays: 10,
      lastUsed: "2026-02-01",
      status: "Active"
    }
  ]);

  // Mock data for road segments
  const [roadSegments] = useState<RoadSegment[]>([
    { id: "1", roadId: "N1-001", roadName: "N1 Highway", section: "SEC-001", startChainage: 0, endChainage: 25.5, length: 25.5, surfaceType: "Asphalt", lastSurveyDate: "2025-08-15" },
    { id: "2", roadId: "N1-002", roadName: "N1 Highway", section: "SEC-002", startChainage: 25.5, endChainage: 48.2, length: 22.7, surfaceType: "Asphalt", lastSurveyDate: "2025-08-16" },
    { id: "3", roadId: "AT-001", roadName: "Accra-Tema Motorway", section: "SEC-001", startChainage: 0, endChainage: 19.8, length: 19.8, surfaceType: "Concrete", lastSurveyDate: "2025-11-20" },
    { id: "4", roadId: "KR-001", roadName: "Kumasi Ring Road", section: "SEC-001", startChainage: 0, endChainage: 15.3, length: 15.3, surfaceType: "Asphalt", lastSurveyDate: "2025-09-10" },
    { id: "5", roadId: "KR-002", roadName: "Kumasi Ring Road", section: "SEC-002", startChainage: 15.3, endChainage: 32.1, length: 16.8, surfaceType: "Asphalt", lastSurveyDate: "2025-09-11" },
    { id: "6", roadId: "WR-001", roadName: "Western Regional Road", section: "SEC-001", startChainage: 0, endChainage: 28.9, length: 28.9, surfaceType: "Gravel", lastSurveyDate: "2025-07-22" },
    { id: "7", roadId: "ER-001", roadName: "Eastern Regional Route", section: "SEC-001", startChainage: 0, endChainage: 12.4, length: 12.4, surfaceType: "Asphalt", lastSurveyDate: "2025-10-05" },
    { id: "8", roadId: "VR-001", roadName: "Volta Regional Link", section: "SEC-001", startChainage: 0, endChainage: 34.7, length: 34.7, surfaceType: "Asphalt", lastSurveyDate: "2025-06-18" },
    { id: "9", roadId: "CR-001", roadName: "Central Region Highway", section: "SEC-001", startChainage: 0, endChainage: 21.3, length: 21.3, surfaceType: "Asphalt", lastSurveyDate: "2025-12-03" },
    { id: "10", roadId: "UE-001", roadName: "Upper East Connector", section: "SEC-001", startChainage: 0, endChainage: 18.6, length: 18.6, surfaceType: "Gravel", lastSurveyDate: "2025-05-27" }
  ]);

  // Mock data for package instances
  const [packageInstances] = useState<PackageInstance[]>([
    { id: "1", instanceId: "INST-001", templateName: "PKG-001", team: "TEAM-001", assignedDate: "2026-02-20", progress: 67, status: "In Progress" },
    { id: "2", instanceId: "INST-002", templateName: "PKG-002", team: "TEAM-002", assignedDate: "2026-02-18", progress: 100, status: "Submitted" },
    { id: "3", instanceId: "INST-003", templateName: "PKG-003", team: "TEAM-003", assignedDate: "2026-02-15", progress: 35, status: "Assigned" },
    { id: "4", instanceId: "INST-004", templateName: "PKG-004", team: "TEAM-001", assignedDate: "2026-02-25", progress: 0, status: "Prepared" }
  ]);

  // Mock data for teams
  const [teams] = useState<Team[]>([
    {
      id: "1",
      teamCode: "TEAM-001",
      teamName: "Northern Survey Team",
      region: "Northern Region",
      teamLeader: "Daniel Boateng",
      members: 5,
      dailyCapacity: 25,
      assignedDevice: "GPS-001",
      status: "Active",
      teamMembers: [
        { id: "1", name: "Daniel Boateng", role: "Team Leader", isTeamLead: true, email: "daniel.boateng@example.com" },
        { id: "2", name: "Alice Johnson", role: "Surveyor", isTeamLead: false, email: "alice.johnson@example.com" },
        { id: "3", name: "Bob Smith", role: "Surveyor", isTeamLead: false, email: "bob.smith@example.com" },
        { id: "4", name: "Charlie Brown", role: "Surveyor", isTeamLead: false, email: "charlie.brown@example.com" },
        { id: "5", name: "Diana Prince", role: "Surveyor", isTeamLead: false, email: "diana.prince@example.com" }
      ]
    },
    {
      id: "2",
      teamCode: "TEAM-002",
      teamName: "Accra Assessment Team",
      region: "Greater Accra",
      teamLeader: "Grace Annan",
      members: 4,
      dailyCapacity: 20,
      assignedDevice: "GPS-002",
      status: "Active",
      teamMembers: [
        { id: "6", name: "Grace Annan", role: "Team Leader", isTeamLead: true, email: "grace.annan@example.com" },
        { id: "7", name: "Eve Davis", role: "Surveyor", isTeamLead: false, email: "eve.davis@example.com" },
        { id: "8", name: "Franklin Wright", role: "Surveyor", isTeamLead: false, email: "franklin.wright@example.com" },
        { id: "9", name: "Grace Kelly", role: "Surveyor", isTeamLead: false, email: "grace.kelly@example.com" }
      ]
    },
    {
      id: "3",
      teamCode: "TEAM-003",
      teamName: "Ashanti Highway Team",
      region: "Ashanti Region",
      teamLeader: "Michael Owusu",
      members: 6,
      dailyCapacity: 30,
      assignedDevice: "GPS-003",
      status: "Standby",
      teamMembers: [
        { id: "10", name: "Michael Owusu", role: "Team Leader", isTeamLead: true, email: "michael.owusu@example.com" },
        { id: "11", name: "Hannah Lee", role: "Surveyor", isTeamLead: false, email: "hannah.lee@example.com" },
        { id: "12", name: "Ian Thompson", role: "Surveyor", isTeamLead: false, email: "ian.thompson@example.com" },
        { id: "13", name: "Jasmine White", role: "Surveyor", isTeamLead: false, email: "jasmine.white@example.com" },
        { id: "14", name: "Kevin Brown", role: "Surveyor", isTeamLead: false, email: "kevin.brown@example.com" },
        { id: "15", name: "Laura Green", role: "Surveyor", isTeamLead: false, email: "laura.green@example.com" }
      ]
    }
  ]);

  // Mock data for assignments
  const [assignments, setAssignments] = useState<Assignment[]>([
    { id: "1", packageCode: "PKG-001", packageId: "1", teamId: "1", kmLength: 234.5, estimatedDays: 12, priority: "High", status: "In Progress", team: "TEAM-001", surveyTypes: ["Visual Inspection", "IRI Data Collection"], assignedDate: "2026-02-20" },
    { id: "2", packageCode: "PKG-002", packageId: "2", teamId: "2", kmLength: 156.8, estimatedDays: 8, priority: "Medium", status: "Assigned", team: "TEAM-002", surveyTypes: ["Visual Inspection"], assignedDate: "2026-02-22" },
    { id: "3", packageCode: "PKG-003", packageId: "3", kmLength: 298.7, estimatedDays: 15, priority: "High", status: "Unassigned" },
    { id: "4", packageCode: "PKG-004", packageId: "4", kmLength: 189.3, estimatedDays: 10, priority: "Low", status: "Unassigned" }
  ]);

  // Assignment management states
  const [showAssignmentDialog, setShowAssignmentDialog] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
  const [assignmentSearchQuery, setAssignmentSearchQuery] = useState("");
  const [selectedSurveyTypes, setSelectedSurveyTypes] = useState<string[]>([]);

  // Mock data for field monitoring
  const [fieldMonitors] = useState<FieldMonitor[]>([
    { id: "1", team: "TEAM-001", package: "PKG-001", progress: 67, lastSync: "2 hours ago", pendingUploads: 3, issues: 0 },
    { id: "2", team: "TEAM-002", package: "PKG-002", progress: 82, lastSync: "30 mins ago", pendingUploads: 1, issues: 2 },
    { id: "3", team: "TEAM-003", package: "PKG-005", progress: 45, lastSync: "5 hours ago", pendingUploads: 8, issues: 1 }
  ]);

  // Mock data for QA review
  const [qaReviews] = useState<QAReview[]>([
    { id: "1", section: "SEC-001", road: "N1 Highway", inspector: "John Doe", completeness: 98, photos: 45, gpsAccuracy: "High", submitted: "2026-02-24", status: "Pending" },
    { id: "2", section: "SEC-002", road: "Accra-Tema Road", inspector: "Jane Smith", completeness: 100, photos: 52, gpsAccuracy: "High", submitted: "2026-02-25", status: "Approved" },
    { id: "3", section: "SEC-003", road: "Kumasi Ring Road", inspector: "Mike Johnson", completeness: 85, photos: 38, gpsAccuracy: "Medium", submitted: "2026-02-26", status: "Rejected" }
  ]);

  // Mock data for candidate sections
  const [candidateSections] = useState<CandidateSection[]>([
    { id: "1", roadCode: "N1-001", functionalClass: "Primary", section: "SEC-001/A", chainage: "0+000 - 12+500", package: "-", assignedTeam: "-", status: "Available" },
    { id: "2", roadCode: "N1-002", functionalClass: "Primary", section: "SEC-001/B", chainage: "12+500 - 25+500", package: "-", assignedTeam: "-", status: "Available" },
    { id: "3", roadCode: "AT-001", functionalClass: "Primary", section: "SEC-002/A", chainage: "0+000 - 9+900", package: "PKG-002", assignedTeam: "TEAM-002", status: "Assigned" },
    { id: "4", roadCode: "AT-002", functionalClass: "Primary", section: "SEC-002/B", chainage: "9+900 - 19+800", package: "-", assignedTeam: "-", status: "Available" },
    { id: "5", roadCode: "KR-001", functionalClass: "Secondary", section: "SEC-003/A", chainage: "0+000 - 7+650", package: "-", assignedTeam: "-", status: "Available" },
    { id: "6", roadCode: "KR-002", functionalClass: "Secondary", section: "SEC-003/B", chainage: "7+650 - 15+300", package: "PKG-003", assignedTeam: "TEAM-003", status: "In Progress" },
    { id: "7", roadCode: "WR-001", functionalClass: "Secondary", section: "SEC-004/A", chainage: "0+000 - 14+450", package: "-", assignedTeam: "-", status: "Available" },
    { id: "8", roadCode: "WR-002", functionalClass: "Secondary", section: "SEC-004/B", chainage: "14+450 - 28+900", package: "-", assignedTeam: "-", status: "Available" },
    { id: "9", roadCode: "ER-001", functionalClass: "Tertiary", section: "SEC-005/A", chainage: "0+000 - 6+200", package: "-", assignedTeam: "-", status: "Available" },
    { id: "10", roadCode: "VR-001", functionalClass: "Secondary", section: "SEC-006/A", chainage: "0+000 - 17+350", package: "-", assignedTeam: "-", status: "Available" }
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

  const areaNames = [
    "Northern Highway Corridor",
    "Accra Metropolitan",
    "Ashanti Regional Roads",
    "Western Coastal Route",
    "Eastern Corridor",
    "Central Regional Network",
    "Volta Regional Roads",
    "Upper East Corridor",
    "Upper West Network",
    "Bono Regional Routes",
    "Kumasi Metropolitan",
    "Tema Motorway Network",
    "Cape Coast Coastal Roads",
    "Tamale Urban Roads",
    "Ho Regional Network"
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": 
      case "Approved": return "bg-green-100 text-green-700 border-green-300";
      case "Inactive": 
      case "Rejected": return "bg-red-100 text-red-700 border-red-300";
      case "Under Review": 
      case "Planning":
      case "Pending": 
      case "Prepared": return "bg-orange-100 text-orange-700 border-orange-300";
      case "In Progress": return "bg-blue-100 text-blue-700 border-blue-300";
      case "Assigned": return "bg-purple-100 text-purple-700 border-purple-300";
      case "Submitted": return "bg-indigo-100 text-indigo-700 border-indigo-300";
      case "Standby": return "bg-gray-100 text-gray-700 border-gray-300";
      default: return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-700";
      case "Medium": return "bg-orange-100 text-orange-700";
      case "Low": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getRoadClassColor = (roadClass: string) => {
    switch (roadClass) {
      case "Primary": return "bg-purple-100 text-purple-700";
      case "Secondary": return "bg-indigo-100 text-indigo-700";
      case "Tertiary": return "bg-cyan-100 text-cyan-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const handleCreateSurvey = () => {
    toast.success("Survey Created", {
      description: `${surveyForm.surveyName} has been successfully created`
    });
    setShowCreateSurveyDialog(false);
  };

  const handleCreatePackage = () => {
    if (!packageForm.packageCode || !packageForm.surveyType || !packageForm.areaName || !packageForm.region) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Package Created", {
      description: `${packageForm.packageCode} has been successfully created`
    });
    setShowCreatePackageDialog(false);
    // Reset form
    setPackageForm({
      packageCode: "",
      surveyType: "",
      areaName: "",
      region: "",
      team: "",
      sections: "",
      totalLength: "",
      estimatedDays: ""
    });
    setSelectedSections([]);
  };

  const handleLoadPackage = (pkg: SurveyPackage) => {
    setSelectedPackage(pkg);
    setSelectedSegments([]);
    setShowSegmentLoaderDialog(true);
  };

  const handleShowCandidateSections = (pkg: SurveyPackage) => {
    setSelectedPackage(pkg);
    setSelectedCandidateSections([]);
    setCandidateSectionSearchQuery("");
    setShowCandidateSectionsDialog(true);
  };

  const handleToggleCandidateSection = (sectionId: string) => {
    setSelectedCandidateSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleSelectAllCandidateSections = () => {
    const availableSections = filteredCandidateSections.filter(s => s.status === "Available");
    const availableIds = availableSections.map(s => s.id);
    const allSelected = availableIds.every(id => selectedCandidateSections.includes(id));
    
    if (allSelected && availableSections.length > 0) {
      // Deselect all from filtered list
      setSelectedCandidateSections(prev => prev.filter(id => !availableIds.includes(id)));
    } else {
      // Select all from filtered list
      setSelectedCandidateSections(prev => [...new Set([...prev, ...availableIds])]);
    }
  };

  const handleSaveCandidateSections = () => {
    setShowCandidateSectionsDialog(false);
    toast.success("Sections Added to Package", {
      description: `${selectedCandidateSections.length} sections added to ${selectedPackage?.packageCode}`
    });
    setSelectedCandidateSections([]);
  };

  const handleToggleSegment = (segmentId: string) => {
    setSelectedSegments(prev => 
      prev.includes(segmentId) 
        ? prev.filter(id => id !== segmentId)
        : [...prev, segmentId]
    );
  };

  const handleSelectAllSegments = () => {
    if (selectedSegments.length === filteredSegments.length) {
      setSelectedSegments([]);
    } else {
      setSelectedSegments(filteredSegments.map(s => s.id));
    }
  };

  const handleSavePackageInstance = () => {
    setShowSegmentLoaderDialog(false);
    setShowAssignPackageDialog(true);
    toast.success("Package Instance Saved", {
      description: `${selectedSegments.length} segments loaded into ${selectedPackage?.packageCode}`
    });
  };

  const handleAssignPackage = () => {
    setShowAssignPackageDialog(false);
    toast.success("Package Assigned", {
      description: `Package assigned to ${assignmentForm.team}`
    });
    // Reset form
    setAssignmentForm({
      team: "",
      teamLeader: "",
      assignedDate: new Date().toISOString().split('T')[0],
      plannedStart: "",
      plannedEnd: "",
      supervisor: "",
      instructions: "",
      offlineMapDownload: true
    });
  };

  const handleTeamChange = (teamCode: string) => {
    const team = teams.find(t => t.teamCode === teamCode);
    setAssignmentForm({
      ...assignmentForm,
      team: teamCode,
      teamLeader: team?.teamLeader || ""
    });
  };

  // Calculate overview statistics
  const activeSurveys = surveys.filter(c => c.status === "Active").length;
  const totalAssignedKm = fieldMonitors.reduce((sum, f) => {
    const pkg = packages.find(p => p.packageCode === f.package.split('-')[0] + '-' + f.package.split('-')[1]);
    return sum + (pkg?.totalLength || 0);
  }, 0);
  const completedKm = fieldMonitors.reduce((sum, f) => {
    const pkg = packages.find(p => p.packageCode === f.package.split('-')[0] + '-' + f.package.split('-')[1]);
    return sum + ((pkg?.totalLength || 0) * f.progress / 100);
  }, 0);
  const pendingQA = qaReviews.filter(q => q.status === "Pending").length;
  const activeTeamsToday = teams.filter(t => t.status === "Active").length;

  // Filter segments
  const filteredSegments = roadSegments.filter(segment => {
    const matchesSearch = segment.roadName.toLowerCase().includes(segmentSearchQuery.toLowerCase()) ||
                         segment.roadId.toLowerCase().includes(segmentSearchQuery.toLowerCase());
    const matchesRegion = selectedRegionFilter === "all" || true; // Would need region data on segments
    return matchesSearch && matchesRegion;
  });

  // Filter candidate sections
  const filteredCandidateSections = candidateSections.filter(section => {
    const searchLower = candidateSectionSearchQuery.toLowerCase();
    return section.roadCode.toLowerCase().includes(searchLower) ||
           section.section.toLowerCase().includes(searchLower) ||
           section.functionalClass.toLowerCase().includes(searchLower) ||
           section.chainage.toLowerCase().includes(searchLower);
  });

  // Calculate summary statistics
  const totalSelectedLength = selectedSegments.reduce((sum, id) => {
    const segment = roadSegments.find(s => s.id === id);
    return sum + (segment?.length || 0);
  }, 0);

  const estimatedSurveyDays = Math.ceil(totalSelectedLength / 20); // Assume 20km per day
  const recommendedTeamSize = estimatedSurveyDays > 10 ? 6 : estimatedSurveyDays > 5 ? 4 : 3;

  const surveyTypeOptions = [
    "Visual Inspection",
    "IRI Data Collection",
    "Video Logging (AI)",
    "GPS Speed",
    "Comprehensive Survey"
  ];

  const handleSaveAssignment = () => {
    if (!editingAssignment) {
      toast.error("Please select a package");
      return;
    }

    const updatedAssignments = assignments.map(a => 
      a.id === editingAssignment.id 
        ? { 
            ...a, 
            team: editingAssignment.team,
            status: editingAssignment.status,
            surveyTypes: selectedSurveyTypes,
            assignedDate: editingAssignment.assignedDate || new Date().toISOString().split('T')[0]
          }
        : a
    );

    setAssignments(updatedAssignments);
    setShowAssignmentDialog(false);
    toast.success("Assignment Updated", {
      description: `${editingAssignment.packageCode} has been updated successfully`
    });
  };

  const toggleSurveyType = (type: string) => {
    setSelectedSurveyTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  // Handler functions for header action buttons
  const handleImportData = () => {
    if (!importFile || !importDataType) {
      toast.error("Please select a file and data type");
      return;
    }
    
    toast.success(`Importing ${importDataType} data from ${importFile.name}...`);
    
    // Simulate import process
    setTimeout(() => {
      toast.success(`Successfully imported ${importDataType} data. 25 records added.`);
      setShowImportDialog(false);
      setImportFile(null);
      setImportDataType("");
    }, 2000);
  };

  const handleExportReport = () => {
    toast.success(`Generating ${exportFormat.toUpperCase()} report...`);
    
    // Simulate export process
    setTimeout(() => {
      toast.success(`Report exported successfully as ${exportFormat.toUpperCase()}`);
      setShowExportDialog(false);
    }, 1500);
  };

  const handleQuickSchedule = () => {
    if (!quickScheduleForm.surveyType || !quickScheduleForm.region || !quickScheduleForm.startDate) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    toast.success("Survey scheduled successfully");
    setShowQuickScheduleDialog(false);
    setQuickScheduleForm({
      surveyType: "",
      region: "",
      startDate: "",
      endDate: "",
      team: ""
    });
  };

  const handleQuickAssign = () => {
    if (!quickAssignForm.package || !quickAssignForm.team) {
      toast.error("Please select both package and team");
      return;
    }
    
    toast.success(`Package assigned to team successfully with ${quickAssignForm.priority} priority`);
    setShowQuickAssignDialog(false);
    setQuickAssignForm({
      package: "",
      team: "",
      priority: "normal"
    });
  };

  const handleAddTeamMember = () => {
    if (!newMember.name || !newMember.email) {
      toast.error("Please fill in member name and email");
      return;
    }

    // Check if email already exists
    if (teamMembers.some(member => member.email === newMember.email)) {
      toast.error("A member with this email already exists");
      return;
    }

    setTeamMembers([
      ...teamMembers,
      {
        ...newMember,
        isTeamLead: false
      }
    ]);

    toast.success(`${newMember.name} added to team`);
    setShowAddMemberDialog(false);
    setNewMember({
      name: "",
      role: "Surveyor",
      email: ""
    });
  };

  const handleRemoveTeamMember = (email: string) => {
    setTeamMembers(teamMembers.filter(member => member.email !== email));
    toast.success("Team member removed");
  };

  const handleCreateTeam = () => {
    // Validation
    if (!teamForm.teamName || !teamForm.region || !teamForm.teamLeader || !teamForm.teamLeaderEmail) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!teamForm.dailyCapacity || parseFloat(teamForm.dailyCapacity) <= 0) {
      toast.error("Please enter a valid daily capacity");
      return;
    }

    // Add team leader to members if not already added
    const allMembers = [
      {
        name: teamForm.teamLeader,
        role: "Team Leader",
        email: teamForm.teamLeaderEmail,
        isTeamLead: true
      },
      ...teamMembers
    ];

    // Generate team code if not provided
    const teamCode = teamForm.teamCode || `TEAM-${String(teams.length + 1).padStart(3, '0')}`;

    toast.success("Team Created Successfully", {
      description: `${teamForm.teamName} (${teamCode}) has been created with ${allMembers.length} member(s)`
    });

    // Reset form
    setShowCreateTeamDialog(false);
    setTeamForm({
      teamCode: "",
      teamName: "",
      region: "",
      teamLeader: "",
      teamLeaderEmail: "",
      dailyCapacity: "",
      assignedDevice: "",
      status: "Active"
    });
    setTeamMembers([]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImportFile(file);
      toast.success(`File "${file.name}" loaded successfully`);
    }
  };

  // Navigation handlers
  const handleViewSurveyPackages = (survey: Survey) => {
    setSelectedSurvey(survey);
    setSelectedPackageForNav(null);
    setSelectedTeam(null);
    setActiveTab("packages");
  };

  const handleViewPackageTeams = (pkg: SurveyPackage) => {
    setSelectedPackageForNav(pkg);
    setSelectedTeam(null);
    setActiveTab("teams");
  };

  const handleViewTeamAssignments = (team: Team) => {
    setSelectedTeam(team);
    setActiveTab("assignments");
  };

  const handleBreadcrumbClick = (level: "overview" | "surveys" | "packages" | "teams") => {
    if (level === "overview") {
      setSelectedSurvey(null);
      setSelectedPackageForNav(null);
      setSelectedTeam(null);
      setActiveTab("overview");
    } else if (level === "surveys") {
      setSelectedPackageForNav(null);
      setSelectedTeam(null);
      setActiveTab("campaigns");
    } else if (level === "packages") {
      setSelectedTeam(null);
      setActiveTab("packages");
    } else if (level === "teams") {
      setActiveTab("teams");
    }
  };

  // Filtered data based on navigation context
  const filteredPackages = selectedSurvey
    ? packages.filter(p => p.surveyId === selectedSurvey.id)
    : packages;

  const filteredTeams = selectedPackageForNav
    ? teams.filter(t => assignments.some(a => a.packageId === selectedPackageForNav.id && a.teamId === t.id))
    : teams;

  const filteredAssignments = selectedTeam
    ? assignments.filter(a => a.teamId === selectedTeam.id)
    : selectedPackageForNav
    ? assignments.filter(a => a.packageId === selectedPackageForNav.id)
    : assignments;

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Survey Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage surveys, packages, teams, and field operations
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setShowQuickScheduleDialog(true)}
          >
            <CalendarCheck className="w-4 h-4" />
            Quick Schedule
          </Button>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setShowQuickAssignDialog(true)}
          >
            <UserPlus className="w-4 h-4" />
            Quick Assign
          </Button>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setShowImportDialog(true)}
          >
            <Upload className="w-4 h-4" />
            Import Data
          </Button>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setShowExportDialog(true)}
          >
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Breadcrumbs */}
      {(selectedSurvey || selectedPackageForNav || selectedTeam) && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <button
            onClick={() => handleBreadcrumbClick("overview")}
            className="flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <Home className="w-4 h-4" />
            Overview
          </button>
          {selectedSurvey && (
            <>
              <ChevronRight className="w-4 h-4" />
              <button
                onClick={() => handleBreadcrumbClick("surveys")}
                className="hover:text-foreground transition-colors"
              >
                Surveys
              </button>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">{selectedSurvey.surveyName}</span>
            </>
          )}
          {selectedPackageForNav && (
            <>
              <ChevronRight className="w-4 h-4" />
              <button
                onClick={() => handleBreadcrumbClick("packages")}
                className="hover:text-foreground transition-colors"
              >
                Packages
              </button>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">{selectedPackageForNav.packageCode}</span>
            </>
          )}
          {selectedTeam && (
            <>
              <ChevronRight className="w-4 h-4" />
              <button
                onClick={() => handleBreadcrumbClick("teams")}
                className="hover:text-foreground transition-colors"
              >
                Teams
              </button>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">{selectedTeam.teamName}</span>
            </>
          )}
        </div>
      )}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-6 bg-muted/50">
          <TabsTrigger value="campaigns">Surveys</TabsTrigger>
          <TabsTrigger value="packages">Packages</TabsTrigger>
          <TabsTrigger value="teams">Teams</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="fieldmonitor">Field Monitor</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-600" />
                  Active Surveys
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-900">{activeSurveys}</div>
                <p className="text-xs text-green-700 mt-1">Currently running</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-blue-600" />
                  Total Assigned Km
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-900">{totalAssignedKm.toFixed(1)}</div>
                <p className="text-xs text-blue-700 mt-1">Under survey</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-purple-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600" />
                  Completed Km
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-900">{completedKm.toFixed(1)}</div>
                <p className="text-xs text-purple-700 mt-1">Survey complete</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 border-orange-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-orange-600" />
                  Pending QA Sections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-900">{pendingQA}</div>
                <p className="text-xs text-orange-700 mt-1">Awaiting review</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 border-indigo-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-600" />
                  Active Teams Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-indigo-900">{activeTeamsToday}</div>
                <p className="text-xs text-indigo-700 mt-1">In the field</p>
              </CardContent>
            </Card>
          </div>

          {/* Progress Table */}
          <Card>
            <CardHeader>
              <CardTitle>Survey Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Survey</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Survey Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Region</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Start Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">End Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Progress %</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {surveys.map((survey, index) => (
                      <tr key={survey.id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}>
                        <td className="px-4 py-3 text-sm font-medium">{survey.surveyName}</td>
                        <td className="px-4 py-3 text-sm">{survey.surveyType}</td>
                        <td className="px-4 py-3 text-sm">{survey.coverage}</td>
                        <td className="px-4 py-3 text-sm">{survey.startDate}</td>
                        <td className="px-4 py-3 text-sm">{survey.endDate}</td>
                        <td className="px-4 py-3 text-sm">
                          <div className="flex items-center gap-2">
                            <Progress value={survey.progress} className="h-2 flex-1" />
                            <span className="text-xs font-medium w-10">{survey.progress}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(survey.status)}>
                            {survey.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CAMPAIGNS TAB */}
        <TabsContent value="campaigns" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Data Collection Surveys</h2>
            <Button 
              onClick={() => setShowCreateSurveyDialog(true)}
              className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
            >
              <Plus className="w-4 h-4" />
              New Survey
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Survey Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Survey Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Coverage</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Start Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">End Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Supervisor</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Progress %</th>
                      <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {surveys.map((survey, index) => (
                      <tr key={survey.id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}>
                        <td className="px-4 py-3 text-sm font-medium">{survey.surveyName}</td>
                        <td className="px-4 py-3 text-sm">{survey.surveyType}</td>
                        <td className="px-4 py-3 text-sm">{survey.coverage}</td>
                        <td className="px-4 py-3 text-sm">{survey.startDate}</td>
                        <td className="px-4 py-3 text-sm">{survey.endDate}</td>
                        <td className="px-4 py-3 text-sm">{survey.supervisor}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(survey.status)}>
                            {survey.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">{survey.progress}%</td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewSurveyPackages(survey)}
                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          >
                            <Package className="w-4 h-4 mr-1" />
                            View Packages
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* PACKAGES TAB */}
        <TabsContent value="packages" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              {selectedSurvey 
                ? `Packages for ${selectedSurvey.surveyName}`
                : "Survey Packages"}
            </h2>
            <Button 
              onClick={() => setShowCreatePackageDialog(true)}
              className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
            >
              <Plus className="w-4 h-4" />
              Create Package
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Package Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Survey Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Area Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Region</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">No. Sections</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Total Length (km)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Estimated Days</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Last Used</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-center text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPackages.map((pkg, index) => (
                      <tr key={pkg.id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}>
                        <td className="px-4 py-3 text-sm font-medium font-mono">{pkg.packageCode}</td>
                        <td className="px-4 py-3 text-sm">{pkg.surveyType}</td>
                        <td className="px-4 py-3 text-sm">{pkg.areaName}</td>
                        <td className="px-4 py-3 text-sm">{pkg.region}</td>
                        <td className="px-4 py-3 text-sm text-center">{pkg.sections}</td>
                        <td className="px-4 py-3 text-sm">{pkg.totalLength.toFixed(1)}</td>
                        <td className="px-4 py-3 text-sm text-center">{pkg.estimatedDays}</td>
                        <td className="px-4 py-3 text-sm">{pkg.lastUsed}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={getStatusColor(pkg.status)}>
                            {pkg.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex gap-1 justify-center">
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => handleLoadPackage(pkg)}
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <Pencil className="w-4 h-4 mr-1" />
                              Edit
                            </Button>
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => handleViewPackageTeams(pkg)}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <Users className="w-4 h-4 mr-1" />
                              View Teams
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TEAMS TAB */}
        <TabsContent value="teams" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              {selectedPackageForNav 
                ? `Teams for ${selectedPackageForNav.packageCode}`
                : "Survey Teams"}
            </h2>
            <Button 
              onClick={() => setShowCreateTeamDialog(true)}
              className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
            >
              <Plus className="w-4 h-4" />
              Create Team
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium w-12"></th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Team Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Team Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Region</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Team Leader</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Members</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Daily Capacity (km/day)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-center text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTeams.map((team, index) => [
                        <tr 
                          key={`team-${team.id}`}
                          className={`border-b cursor-pointer hover:bg-muted/40 ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}
                          onClick={() => setExpandedTeamId(expandedTeamId === team.id ? null : team.id)}
                        >
                          <td className="px-4 py-3">
                            {expandedTeamId === team.id ? (
                              <ChevronUp className="w-4 h-4 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-muted-foreground" />
                            )}
                          </td>
                          <td className="px-4 py-3 text-sm font-medium font-mono">{team.teamCode}</td>
                          <td className="px-4 py-3 text-sm font-medium">{team.teamName}</td>
                          <td className="px-4 py-3 text-sm">{team.region}</td>
                          <td className="px-4 py-3 text-sm">{team.teamLeader}</td>
                          <td className="px-4 py-3 text-sm text-center">{team.members}</td>
                          <td className="px-4 py-3 text-sm text-center">{team.dailyCapacity}</td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className={getStatusColor(team.status)}>
                              {team.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewTeamAssignments(team);
                              }}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <ClipboardCheck className="w-4 h-4 mr-1" />
                              View Assignments
                            </Button>
                          </td>
                        </tr>,
                        expandedTeamId === team.id && team.teamMembers && (
                          <tr key={`team-expanded-${team.id}`}>
                            <td colSpan={9} className="p-0">
                              <div className="bg-muted/10 p-6 border-t">
                                <h4 className="font-semibold text-sm mb-3">Team Members</h4>
                                <div className="bg-white border rounded-lg overflow-hidden">
                                  <table className="w-full">
                                    <thead className="bg-muted/30">
                                      <tr className="border-b">
                                        <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Name</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Role</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Is Team Lead</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Email</th>
                                        <th className="px-4 py-2 text-center text-xs font-medium text-muted-foreground">Action</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {team.teamMembers.map((member, memberIndex) => (
                                        <tr key={member.id} className={`border-b last:border-0 ${memberIndex % 2 === 0 ? 'bg-white' : 'bg-muted/5'}`}>
                                          <td className="px-4 py-2 text-sm">{member.name}</td>
                                          <td className="px-4 py-2 text-sm">{member.role}</td>
                                          <td className="px-4 py-2 text-sm">
                                            <Badge className={member.isTeamLead ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"}>
                                              {member.isTeamLead ? "Yes" : "No"}
                                            </Badge>
                                          </td>
                                          <td className="px-4 py-2 text-sm text-muted-foreground">{member.email}</td>
                                          <td className="px-4 py-2 text-center">
                                            <Button 
                                              size="sm" 
                                              variant="ghost" 
                                              className="h-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                toast.success("Member Removed", {
                                                  description: `${member.name} has been removed from the team`
                                                });
                                              }}
                                            >
                                              <Trash2 className="w-3.5 h-3.5" />
                                            </Button>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )
                    ].filter(Boolean))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ASSIGNMENTS TAB */}
        <TabsContent value="assignments" className="space-y-6">
          {/* Assignments Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                  {selectedTeam 
                    ? `Assignments for ${selectedTeam.teamName}`
                    : selectedPackageForNav
                    ? `Assignments for ${selectedPackageForNav.packageCode}`
                    : "Package Assignments"}
                </CardTitle>
                <div className="flex items-center gap-3">
                  <div className="relative w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search packages..."
                      value={assignmentSearchQuery}
                      onChange={(e) => setAssignmentSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Button
                    onClick={() => {
                      setEditingAssignment(null);
                      setSelectedSurveyTypes([]);
                      setShowAssignmentDialog(true);
                    }}
                    className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                  >
                    <Plus className="w-4 h-4" />
                    New Assignment
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Package Code</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Length (km)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Est. Days</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Assigned Team</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Survey Types</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Priority</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAssignments
                      .filter(a => 
                        a.packageCode.toLowerCase().includes(assignmentSearchQuery.toLowerCase()) ||
                        a.team?.toLowerCase().includes(assignmentSearchQuery.toLowerCase())
                      )
                      .map((assignment) => (
                        <tr key={assignment.id} className="border-b hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium">{assignment.packageCode}</td>
                          <td className="px-4 py-3 text-sm">{assignment.kmLength.toFixed(1)}</td>
                          <td className="px-4 py-3 text-sm">{assignment.estimatedDays}</td>
                          <td className="px-4 py-3 text-sm">
                            {assignment.team ? (
                              <span className="font-medium text-green-700">{assignment.team}</span>
                            ) : (
                              <span className="text-muted-foreground italic">Not assigned</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            {assignment.surveyTypes && assignment.surveyTypes.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {assignment.surveyTypes.map((type) => (
                                  <Badge key={type} variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                                    {type}
                                  </Badge>
                                ))}
                              </div>
                            ) : (
                              <span className="text-muted-foreground italic">Not specified</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className={getStatusColor(assignment.status)}>
                              {assignment.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <Badge className={getPriorityColor(assignment.priority)}>
                              {assignment.priority}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setEditingAssignment(assignment);
                                setSelectedSurveyTypes(assignment.surveyTypes || []);
                                setShowAssignmentDialog(true);
                              }}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              <div className="text-sm text-muted-foreground mt-4">
                Showing {assignments.filter(a => 
                  a.packageCode.toLowerCase().includes(assignmentSearchQuery.toLowerCase()) ||
                  a.team?.toLowerCase().includes(assignmentSearchQuery.toLowerCase())
                ).length} of {assignments.length} assignments
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FIELD MONITOR TAB */}
        <TabsContent value="fieldmonitor" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Km Assigned</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-900">{totalAssignedKm.toFixed(1)}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Km Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-900">{completedKm.toFixed(1)}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-purple-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Teams Active</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-900">{activeTeamsToday}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 border-orange-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Last Sync Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-900">
                  {fieldMonitors.filter(f => f.lastSync.includes("hours")).length}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Field Activity Monitor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left text-sm font-medium">Team</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Package</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Progress %</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Last Sync</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Pending Uploads</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Issues</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fieldMonitors.map((monitor, index) => (
                      <tr key={monitor.id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}>
                        <td className="px-4 py-3 text-sm font-medium">{monitor.team}</td>
                        <td className="px-4 py-3 text-sm">{monitor.package}</td>
                        <td className="px-4 py-3 text-sm">
                          <div className="flex items-center gap-2">
                            <Progress value={monitor.progress} className="h-2 flex-1" />
                            <span className="text-xs font-medium w-10">{monitor.progress}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">{monitor.lastSync}</td>
                        <td className="px-4 py-3 text-sm text-center">
                          {monitor.pendingUploads > 0 ? (
                            <Badge className="bg-orange-100 text-orange-700">{monitor.pendingUploads}</Badge>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-center">
                          {monitor.issues > 0 ? (
                            <Badge className="bg-red-100 text-red-700">{monitor.issues}</Badge>
                          ) : (
                            <Badge className="bg-green-100 text-green-700">None</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Segment Loader Dialog */}
      <Dialog open={showSegmentLoaderDialog} onOpenChange={setShowSegmentLoaderDialog}>
        <DialogContent className="w-[600px] h-[520px] p-0 flex flex-col" style={{ maxWidth: '600px', maxHeight: '520px' }}>
          <DialogHeader className="px-6 pt-6 pb-4">
            <DialogTitle className="text-xl">Load Segments Into Package</DialogTitle>
            <DialogDescription>
              Package: {selectedPackage?.packageCode} - {selectedPackage?.areaName}
            </DialogDescription>
          </DialogHeader>
          
          <div className="px-6 pb-6 space-y-4 flex-1 overflow-y-auto">
            {/* Top Tools Bar */}
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search Road..."
                  value={segmentSearchQuery}
                  onChange={(e) => setSegmentSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={selectedRegionFilter} onValueChange={setSelectedRegionFilter}>
                <SelectTrigger className="w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  {regions.map((region) => (
                    <SelectItem key={region} value={region}>
                      {region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <FileUp className="w-4 h-4" />
                Import From Last Survey
              </Button>
              <Button variant="outline" className="gap-2">
                <Pencil className="w-4 h-4" />
                Draw Selection
              </Button>
            </div>

            {/* Segment Table */}
            <Card className="h-[65vh]">
              <CardContent className="p-0 h-full flex flex-col">
                <div className="border rounded-lg h-full overflow-y-auto">
                  <table className="w-full">
                      <thead className="bg-muted/50 sticky top-0">
                        <tr className="border-b">
                          <th className="px-3 py-2 text-left w-12">
                            <Checkbox 
                              checked={selectedSegments.length === filteredSegments.length && filteredSegments.length > 0}
                              onCheckedChange={handleSelectAllSegments}
                            />
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-medium">Road ID</th>
                          <th className="px-3 py-2 text-left text-xs font-medium">Road Name</th>
                          <th className="px-3 py-2 text-left text-xs font-medium">Section</th>
                          <th className="px-3 py-2 text-left text-xs font-medium">Start Ch.</th>
                          <th className="px-3 py-2 text-left text-xs font-medium">End Ch.</th>
                          <th className="px-3 py-2 text-left text-xs font-medium">Length</th>
                          <th className="px-3 py-2 text-left text-xs font-medium">Surface</th>
                          <th className="px-3 py-2 text-left text-xs font-medium">Last Survey</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredSegments.map((segment, index) => (
                          <tr 
                            key={segment.id} 
                            className={`border-b cursor-pointer hover:bg-muted/20 ${index % 2 === 0 ? 'bg-white' : 'bg-muted/10'}`}
                            onClick={() => handleToggleSegment(segment.id)}
                          >
                            <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                              <Checkbox 
                                checked={selectedSegments.includes(segment.id)}
                                onCheckedChange={() => handleToggleSegment(segment.id)}
                              />
                            </td>
                            <td className="px-3 py-2 text-xs font-mono">{segment.roadId}</td>
                            <td className="px-3 py-2 text-xs">{segment.roadName}</td>
                            <td className="px-3 py-2 text-xs">{segment.section}</td>
                            <td className="px-3 py-2 text-xs">{segment.startChainage.toFixed(1)}</td>
                            <td className="px-3 py-2 text-xs">{segment.endChainage.toFixed(1)}</td>
                            <td className="px-3 py-2 text-xs">{segment.length.toFixed(1)} km</td>
                            <td className="px-3 py-2 text-xs">{segment.surfaceType}</td>
                            <td className="px-3 py-2 text-xs">{segment.lastSurveyDate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

            {/* Bottom Summary Card */}
            <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Total Selected Length</p>
                    <p className="text-2xl font-bold text-green-900">{totalSelectedLength.toFixed(1)} km</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Estimated Survey Days</p>
                    <p className="text-2xl font-bold text-green-900">{estimatedSurveyDays} days</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Recommended Team Size</p>
                    <p className="text-2xl font-bold text-green-900">{recommendedTeamSize} members</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <DialogFooter className="px-6 pb-6">
            <Button variant="outline" onClick={() => setShowSegmentLoaderDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSavePackageInstance}
              disabled={selectedSegments.length === 0}
              className="bg-green-600 hover:bg-green-700"
            >
              Save Package Instance
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Package Dialog */}
      <Dialog open={showAssignPackageDialog} onOpenChange={setShowAssignPackageDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Assign Package</DialogTitle>
            <DialogDescription>
              Assign {selectedPackage?.packageCode} to a survey team
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="team">Team</Label>
                <Select value={assignmentForm.team} onValueChange={handleTeamChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select team" />
                  </SelectTrigger>
                  <SelectContent>
                    {teams.map((team) => (
                      <SelectItem key={team.teamCode} value={team.teamCode}>
                        {team.teamName} ({team.teamCode})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="teamLeader">Team Leader</Label>
                <Input
                  id="teamLeader"
                  value={assignmentForm.teamLeader}
                  disabled
                  className="bg-muted"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignedDate">Assigned Date</Label>
                <Input
                  id="assignedDate"
                  type="date"
                  value={assignmentForm.assignedDate}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, assignedDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="supervisor">Supervisor</Label>
                <Input
                  id="supervisor"
                  placeholder="Supervisor name"
                  value={assignmentForm.supervisor}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, supervisor: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="plannedStart">Planned Start</Label>
                <Input
                  id="plannedStart"
                  type="date"
                  value={assignmentForm.plannedStart}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, plannedStart: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="plannedEnd">Planned End</Label>
                <Input
                  id="plannedEnd"
                  type="date"
                  value={assignmentForm.plannedEnd}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, plannedEnd: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                placeholder="Enter assignment instructions..."
                rows={3}
                value={assignmentForm.instructions}
                onChange={(e) => setAssignmentForm({ ...assignmentForm, instructions: e.target.value })}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="offlineMap"
                checked={assignmentForm.offlineMapDownload}
                onCheckedChange={(checked) => setAssignmentForm({ ...assignmentForm, offlineMapDownload: checked })}
              />
              <Label htmlFor="offlineMap" className="cursor-pointer">
                Offline Map Download
              </Label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignPackageDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAssignPackage}
              disabled={!assignmentForm.team}
              className="bg-green-600 hover:bg-green-700"
            >
              Assign Package
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Survey Dialog */}
      <Dialog open={showCreateSurveyDialog} onOpenChange={setShowCreateSurveyDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>New Survey</DialogTitle>
            <DialogDescription>Create a new data collection survey</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="surveyName">Survey Name</Label>
                <Input
                  id="surveyName"
                  placeholder="e.g., National Road Survey 2026"
                  value={surveyForm.surveyName}
                  onChange={(e) => setSurveyForm({ ...surveyForm, surveyName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="surveyType">Survey Type</Label>
                <Select value={surveyForm.surveyType} onValueChange={(value) => setSurveyForm({ ...surveyForm, surveyType: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="comprehensive">Comprehensive</SelectItem>
                    <SelectItem value="visual">Visual Inspection</SelectItem>
                    <SelectItem value="iri">IRI Data Collection</SelectItem>
                    <SelectItem value="combined">IRI + Visual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="roadClass">Road Class</Label>
                <Select value={surveyForm.roadClass} onValueChange={(value) => setSurveyForm({ ...surveyForm, roadClass: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select road class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="primary">Primary</SelectItem>
                    <SelectItem value="secondary">Secondary</SelectItem>
                    <SelectItem value="tertiary">Tertiary</SelectItem>
                    <SelectItem value="all">All Classes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="regions">Regions</Label>
                <Select value={surveyForm.regions} onValueChange={(value) => setSurveyForm({ ...surveyForm, regions: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select regions" />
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={surveyForm.startDate}
                  onChange={(e) => setSurveyForm({ ...surveyForm, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={surveyForm.endDate}
                  onChange={(e) => setSurveyForm({ ...surveyForm, endDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dataCaptureMode">Data Capture Mode</Label>
                <Select value={surveyForm.dataCaptureMode} onValueChange={(value) => setSurveyForm({ ...surveyForm, dataCaptureMode: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online">Online</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="collectionMethod">Collection Method</Label>
                <Select value={surveyForm.collectionMethod} onValueChange={(value) => setSurveyForm({ ...surveyForm, collectionMethod: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vehicle">Vehicle-mounted</SelectItem>
                    <SelectItem value="walking">Walking Survey</SelectItem>
                    <SelectItem value="drone">Drone Survey</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="inspectionFrequency">Inspection Frequency</Label>
                <Select value={surveyForm.inspectionFrequency} onValueChange={(value) => setSurveyForm({ ...surveyForm, inspectionFrequency: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="biannual">Bi-annual</SelectItem>
                    <SelectItem value="annual">Annual</SelectItem>
                    <SelectItem value="adhoc">Ad-hoc</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="supervisor">Supervisor</Label>
                <Input
                  id="supervisor"
                  placeholder="Supervisor name"
                  value={surveyForm.supervisor}
                  onChange={(e) => setSurveyForm({ ...surveyForm, supervisor: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                placeholder="Enter survey instructions..."
                rows={3}
                value={surveyForm.instructions}
                onChange={(e) => setSurveyForm({ ...surveyForm, instructions: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateSurveyDialog(false)}>
              Save Draft
            </Button>
            <Button onClick={handleCreateSurvey} className="bg-green-600 hover:bg-green-700">
              Publish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assignment Dialog */}
      <Dialog open={showAssignmentDialog} onOpenChange={setShowAssignmentDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingAssignment ? `Edit Assignment - ${editingAssignment.packageCode}` : "New Assignment"}
            </DialogTitle>
            <DialogDescription>
              Assign a package to a team and specify survey types and status
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            {/* Package Selection */}
            <div className="grid gap-2">
              <Label htmlFor="package">
                Package <span className="text-red-500">*</span>
              </Label>
              <Select
                value={editingAssignment?.packageCode || undefined}
                onValueChange={(value) => {
                  const pkg = packages.find(p => p.packageCode === value);
                  const assignment = assignments.find(a => a.packageCode === value);
                  if (assignment) {
                    setEditingAssignment(assignment);
                    setSelectedSurveyTypes(assignment.surveyTypes || []);
                  } else if (pkg) {
                    setEditingAssignment({
                      id: String(assignments.length + 1),
                      packageCode: pkg.packageCode,
                      kmLength: pkg.totalLength,
                      estimatedDays: pkg.estimatedDays,
                      priority: "Medium",
                      status: "Unassigned"
                    });
                  }
                }}
              >
                <SelectTrigger id="package">
                  <SelectValue placeholder="Select a package" />
                </SelectTrigger>
                <SelectContent>
                  {packages.map((pkg) => (
                    <SelectItem key={pkg.id} value={pkg.packageCode}>
                      {pkg.packageCode} - {pkg.areaName} ({pkg.totalLength.toFixed(1)} km)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {editingAssignment && (
              <>
                {/* Package Details */}
                <div className="p-3 bg-muted/30 rounded-lg border">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Length</div>
                      <div className="font-medium">{editingAssignment.kmLength.toFixed(1)} km</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Est. Days</div>
                      <div className="font-medium">{editingAssignment.estimatedDays} days</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Priority</div>
                      <Badge className={getPriorityColor(editingAssignment.priority)}>
                        {editingAssignment.priority}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Team Assignment */}
                <div className="grid gap-2">
                  <Label htmlFor="team">Assigned Team</Label>
                  <Select
                    value={editingAssignment.team || undefined}
                    onValueChange={(value) => {
                      setEditingAssignment({
                        ...editingAssignment,
                        team: value,
                        status: value ? "Assigned" : "Unassigned"
                      });
                    }}
                  >
                    <SelectTrigger id="team">
                      <SelectValue placeholder="Select a team (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((team) => (
                        <SelectItem key={team.id} value={team.teamCode}>
                          {team.teamCode} - {team.teamName} ({team.region})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {editingAssignment.team && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-fit text-xs"
                      onClick={() => {
                        setEditingAssignment({
                          ...editingAssignment,
                          team: undefined,
                          status: "Unassigned"
                        });
                      }}
                    >
                      Clear Team Assignment
                    </Button>
                  )}
                </div>

                {/* Survey Types */}
                <div className="grid gap-2">
                  <Label>Survey Types</Label>
                  <div className="border rounded-lg p-3 space-y-2">
                    {surveyTypeOptions.map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox
                          id={`survey-${type}`}
                          checked={selectedSurveyTypes.includes(type)}
                          onCheckedChange={() => toggleSurveyType(type)}
                        />
                        <label
                          htmlFor={`survey-${type}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {type}
                        </label>
                      </div>
                    ))}
                  </div>
                  {selectedSurveyTypes.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {selectedSurveyTypes.map((type) => (
                        <Badge key={type} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Status */}
                <div className="grid gap-2">
                  <Label htmlFor="status">
                    Survey Status <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={editingAssignment.status}
                    onValueChange={(value: "Unassigned" | "Assigned" | "In Progress" | "Completed") => {
                      setEditingAssignment({
                        ...editingAssignment,
                        status: value
                      });
                    }}
                  >
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Unassigned">Unassigned</SelectItem>
                      <SelectItem value="Assigned">Assigned</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignmentDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSaveAssignment} 
              className="bg-green-600 hover:bg-green-700"
              disabled={!editingAssignment}
            >
              Save Assignment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Import Data Dialog */}
      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Import Survey Data
            </DialogTitle>
            <DialogDescription>
              Import survey data, road networks, or team information from external files
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Data Type Selection */}
            <div className="grid gap-2">
              <Label htmlFor="import-type">
                Data Type <span className="text-red-500">*</span>
              </Label>
              <Select value={importDataType} onValueChange={setImportDataType}>
                <SelectTrigger id="import-type">
                  <SelectValue placeholder="Select data type to import" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="road-network">Road Network Data</SelectItem>
                  <SelectItem value="survey-results">Survey Results</SelectItem>
                  <SelectItem value="team-data">Team Information</SelectItem>
                  <SelectItem value="package-templates">Package Templates</SelectItem>
                  <SelectItem value="campaign-data">Campaign Data</SelectItem>
                  <SelectItem value="gps-tracks">GPS Tracks</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* File Upload */}
            <div className="grid gap-2">
              <Label htmlFor="import-file">
                Select File <span className="text-red-500">*</span>
              </Label>
              <Input
                id="import-file"
                type="file"
                accept=".xlsx,.xls,.csv,.json,.gpx,.kml"
                onChange={handleFileChange}
                className="cursor-pointer"
              />
              {importFile && (
                <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <FileText className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-700">{importFile.name}</span>
                  <Badge variant="secondary" className="ml-auto">Ready</Badge>
                </div>
              )}
            </div>

            {/* Import Options */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="text-sm font-medium text-blue-900 mb-2">Import Features:</h4>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• Automatic data validation and error checking</li>
                <li>• Duplicate detection and merge options</li>
                <li>• Preview data before final import</li>
                <li>• Rollback capability for failed imports</li>
                <li>• Support for Excel, CSV, JSON, GPX, and KML formats</li>
              </ul>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowImportDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleImportData}
              disabled={!importFile || !importDataType}
              className="bg-green-600 hover:bg-green-700"
            >
              <Upload className="w-4 h-4 mr-2" />
              Import Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Export Report Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Export Survey Report
            </DialogTitle>
            <DialogDescription>
              Generate and download comprehensive survey management reports
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Export Format */}
            <div className="grid gap-2">
              <Label htmlFor="export-format">Export Format</Label>
              <Select value={exportFormat} onValueChange={setExportFormat}>
                <SelectTrigger id="export-format">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excel">Excel Workbook (.xlsx)</SelectItem>
                  <SelectItem value="csv">CSV Files (.csv)</SelectItem>
                  <SelectItem value="pdf">PDF Report (.pdf)</SelectItem>
                  <SelectItem value="json">JSON Data (.json)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div className="grid gap-2">
              <Label htmlFor="date-range">Date Range</Label>
              <Select value={exportDateRange} onValueChange={setExportDateRange}>
                <SelectTrigger id="date-range">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="current-year">Current Year</SelectItem>
                  <SelectItem value="last-quarter">Last Quarter</SelectItem>
                  <SelectItem value="last-month">Last Month</SelectItem>
                  <SelectItem value="last-week">Last Week</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Report Contents */}
            <div className="grid gap-2">
              <Label>Report Contents</Label>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="inc-campaigns" defaultChecked />
                  <label htmlFor="inc-campaigns" className="text-sm cursor-pointer">
                    Campaigns
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="inc-packages" defaultChecked />
                  <label htmlFor="inc-packages" className="text-sm cursor-pointer">
                    Packages
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="inc-teams" defaultChecked />
                  <label htmlFor="inc-teams" className="text-sm cursor-pointer">
                    Teams
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="inc-assignments" defaultChecked />
                  <label htmlFor="inc-assignments" className="text-sm cursor-pointer">
                    Assignments
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="inc-progress" defaultChecked />
                  <label htmlFor="inc-progress" className="text-sm cursor-pointer">
                    Progress Stats
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="inc-qa" />
                  <label htmlFor="inc-qa" className="text-sm cursor-pointer">
                    QA Reviews
                  </label>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <div className="text-sm text-green-700">
                  <p className="font-medium mb-1">Report will include:</p>
                  <p className="text-xs">
                    • Comprehensive survey statistics and KPIs<br />
                    • Team performance metrics and productivity<br />
                    • Campaign progress and completion rates<br />
                    • Quality assurance review summaries
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExportDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleExportReport}
              className="bg-green-600 hover:bg-green-700"
            >
              <Download className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quick Schedule Dialog */}
      <Dialog open={showQuickScheduleDialog} onOpenChange={setShowQuickScheduleDialog}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-primary" />
              Quick Schedule Survey
            </DialogTitle>
            <DialogDescription>
              Quickly schedule a new survey activity without creating a full campaign
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Survey Type */}
            <div className="grid gap-2">
              <Label htmlFor="quick-survey-type">
                Survey Type <span className="text-red-500">*</span>
              </Label>
              <Select 
                value={quickScheduleForm.surveyType} 
                onValueChange={(value) => setQuickScheduleForm({...quickScheduleForm, surveyType: value})}
              >
                <SelectTrigger id="quick-survey-type">
                  <SelectValue placeholder="Select survey type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="visual-inspection">Visual Inspection</SelectItem>
                  <SelectItem value="iri-collection">IRI Data Collection</SelectItem>
                  <SelectItem value="gps-speed">GPS Speed Survey</SelectItem>
                  <SelectItem value="video-logging">Video Logging</SelectItem>
                  <SelectItem value="comprehensive">Comprehensive Survey</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Region */}
            <div className="grid gap-2">
              <Label htmlFor="quick-region">
                Region <span className="text-red-500">*</span>
              </Label>
              <Select 
                value={quickScheduleForm.region} 
                onValueChange={(value) => setQuickScheduleForm({...quickScheduleForm, region: value})}
              >
                <SelectTrigger id="quick-region">
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="northern">Northern Region</SelectItem>
                  <SelectItem value="southern">Southern Region</SelectItem>
                  <SelectItem value="eastern">Eastern Region</SelectItem>
                  <SelectItem value="western">Western Region</SelectItem>
                  <SelectItem value="central">Central Region</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="quick-start">
                  Start Date <span className="text-red-500">*</span>
                </Label>
                <Input 
                  id="quick-start"
                  type="date" 
                  value={quickScheduleForm.startDate}
                  onChange={(e) => setQuickScheduleForm({...quickScheduleForm, startDate: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="quick-end">End Date</Label>
                <Input 
                  id="quick-end"
                  type="date" 
                  value={quickScheduleForm.endDate}
                  onChange={(e) => setQuickScheduleForm({...quickScheduleForm, endDate: e.target.value})}
                />
              </div>
            </div>

            {/* Assign Team (Optional) */}
            <div className="grid gap-2">
              <Label htmlFor="quick-team">Assign Team (Optional)</Label>
              <Select 
                value={quickScheduleForm.team} 
                onValueChange={(value) => setQuickScheduleForm({...quickScheduleForm, team: value})}
              >
                <SelectTrigger id="quick-team">
                  <SelectValue placeholder="Select team or leave empty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="team-01">Team Alpha (T-001)</SelectItem>
                  <SelectItem value="team-02">Team Beta (T-002)</SelectItem>
                  <SelectItem value="team-03">Team Gamma (T-003)</SelectItem>
                  <SelectItem value="team-04">Team Delta (T-004)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Info Box */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-700">
                  <p className="font-medium mb-1">Quick Schedule Mode</p>
                  <p className="text-xs">
                    This creates a simplified survey schedule. For advanced settings like custom parameters, 
                    notification rules, or multi-team coordination, use the full Campaign creation workflow.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowQuickScheduleDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleQuickSchedule}
              className="bg-green-600 hover:bg-green-700"
              disabled={!quickScheduleForm.surveyType || !quickScheduleForm.region || !quickScheduleForm.startDate}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Survey
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quick Assign Dialog */}
      <Dialog open={showQuickAssignDialog} onOpenChange={setShowQuickAssignDialog}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              Quick Assign Package
            </DialogTitle>
            <DialogDescription>
              Quickly assign an existing survey package to a team
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Package Selection */}
            <div className="grid gap-2">
              <Label htmlFor="quick-package">
                Survey Package <span className="text-red-500">*</span>
              </Label>
              <Select 
                value={quickAssignForm.package} 
                onValueChange={(value) => setQuickAssignForm({...quickAssignForm, package: value})}
              >
                <SelectTrigger id="quick-package">
                  <SelectValue placeholder="Select package to assign" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pkg-001">PKG-001 - Northern Highways (45.2 km)</SelectItem>
                  <SelectItem value="pkg-002">PKG-002 - Urban Roads Survey (32.8 km)</SelectItem>
                  <SelectItem value="pkg-003">PKG-003 - Rural Network (67.5 km)</SelectItem>
                  <SelectItem value="pkg-004">PKG-004 - Coastal Routes (28.3 km)</SelectItem>
                  <SelectItem value="pkg-005">PKG-005 - District Roads (52.1 km)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Team Selection */}
            <div className="grid gap-2">
              <Label htmlFor="quick-assign-team">
                Assign to Team <span className="text-red-500">*</span>
              </Label>
              <Select 
                value={quickAssignForm.team} 
                onValueChange={(value) => setQuickAssignForm({...quickAssignForm, team: value})}
              >
                <SelectTrigger id="quick-assign-team">
                  <SelectValue placeholder="Select team" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="team-alpha">Team Alpha (T-001) - Available</SelectItem>
                  <SelectItem value="team-beta">Team Beta (T-002) - 1 Active Assignment</SelectItem>
                  <SelectItem value="team-gamma">Team Gamma (T-003) - Available</SelectItem>
                  <SelectItem value="team-delta">Team Delta (T-004) - 2 Active Assignments</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Priority */}
            <div className="grid gap-2">
              <Label htmlFor="quick-priority">Priority Level</Label>
              <Select 
                value={quickAssignForm.priority} 
                onValueChange={(value) => setQuickAssignForm({...quickAssignForm, priority: value})}
              >
                <SelectTrigger id="quick-priority">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low Priority</SelectItem>
                  <SelectItem value="normal">Normal Priority</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Package Preview (if selected) */}
            {quickAssignForm.package && (
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Package Details</h4>
                <div className="grid grid-cols-2 gap-3 text-xs text-gray-700">
                  <div>
                    <p className="text-gray-500">Survey Type</p>
                    <p className="font-medium">Visual Inspection</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Estimated Days</p>
                    <p className="font-medium">5-7 days</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Sections</p>
                    <p className="font-medium">12 sections</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Status</p>
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                      Unassigned
                    </Badge>
                  </div>
                </div>
              </div>
            )}

            {/* Info Box */}
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-2">
                <UserCheck className="w-4 h-4 text-green-600 mt-0.5" />
                <div className="text-sm text-green-700">
                  <p className="font-medium mb-1">Quick Assignment</p>
                  <p className="text-xs">
                    The selected team will be immediately notified and the package will appear in their 
                    active assignments. For detailed configuration including custom instructions or 
                    multi-team assignments, use the full Assignment workflow.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowQuickAssignDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleQuickAssign}
              className="bg-green-600 hover:bg-green-700"
              disabled={!quickAssignForm.package || !quickAssignForm.team}
            >
              <UserCheck className="w-4 h-4 mr-2" />
              Assign Package
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Team Dialog */}
      <Dialog open={showCreateTeamDialog} onOpenChange={setShowCreateTeamDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Create New Survey Team
            </DialogTitle>
            <DialogDescription>
              Set up a new survey team with members and assign equipment
            </DialogDescription>
          </DialogHeader>
          
          <Tabs value={teamFormTab} onValueChange={setTeamFormTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">Definition</TabsTrigger>
              <TabsTrigger value="formation">Team Formation</TabsTrigger>
              <TabsTrigger value="assignment">Assignment</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6 py-4">
              {/* Basic Team Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-foreground border-b pb-2">Basic Information</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="teamCode">
                    Team Code <span className="text-muted-foreground text-xs">(Optional)</span>
                  </Label>
                  <Input
                    id="teamCode"
                    placeholder="Auto-generated if left empty"
                    value={teamForm.teamCode}
                    onChange={(e) => setTeamForm({ ...teamForm, teamCode: e.target.value.toUpperCase() })}
                  />
                  <p className="text-xs text-muted-foreground">
                    Format: TEAM-XXX (e.g., TEAM-004)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teamName">
                    Team Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="teamName"
                    placeholder="e.g., Western Survey Team"
                    value={teamForm.teamName}
                    onChange={(e) => setTeamForm({ ...teamForm, teamName: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="region">
                    Region <span className="text-red-500">*</span>
                  </Label>
                  <Select 
                    value={teamForm.region} 
                    onValueChange={(value) => setTeamForm({ ...teamForm, region: value })}
                  >
                    <SelectTrigger id="region">
                      <SelectValue placeholder="Select region" />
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

                <div className="space-y-2">
                  <Label htmlFor="status">Team Status</Label>
                  <Select 
                    value={teamForm.status} 
                    onValueChange={(value) => setTeamForm({ ...teamForm, status: value })}
                  >
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Standby">Standby</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Equipment & Capacity */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Equipment & Capacity</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dailyCapacity">
                    Daily Capacity (km/day) <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="dailyCapacity"
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="e.g., 25"
                    value={teamForm.dailyCapacity}
                    onChange={(e) => setTeamForm({ ...teamForm, dailyCapacity: e.target.value })}
                  />
                  <p className="text-xs text-muted-foreground">
                    Average kilometers this team can survey per day
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="formation" className="space-y-6 py-4">
            {/* Team Leader Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Team Leader</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="teamLeader">
                    Team Leader Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="teamLeader"
                    placeholder="Full name"
                    value={teamForm.teamLeader}
                    onChange={(e) => setTeamForm({ ...teamForm, teamLeader: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teamLeaderEmail">
                    Team Leader Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="teamLeaderEmail"
                    type="email"
                    placeholder="email@example.com"
                    value={teamForm.teamLeaderEmail}
                    onChange={(e) => setTeamForm({ ...teamForm, teamLeaderEmail: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Team Members */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <h3 className="text-sm font-semibold text-foreground">Team Members</h3>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowAddMemberDialog(true)}
                  className="gap-1"
                >
                  <UserPlus className="w-3 h-3" />
                  Add Member
                </Button>
              </div>

              {teamMembers.length > 0 ? (
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Name</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Role</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Email</th>
                        <th className="px-4 py-2 text-center text-xs font-medium text-muted-foreground w-20">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teamMembers.map((member, index) => (
                        <tr key={member.email} className={`border-b last:border-0 ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}>
                          <td className="px-4 py-2 text-sm">{member.name}</td>
                          <td className="px-4 py-2 text-sm">{member.role}</td>
                          <td className="px-4 py-2 text-sm text-muted-foreground">{member.email}</td>
                          <td className="px-4 py-2 text-center">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleRemoveTeamMember(member.email)}
                              className="h-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="border border-dashed rounded-lg p-8 text-center">
                  <Users className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No team members added yet</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Click "Add Member" to add surveyors to this team
                  </p>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-blue-700">
                    <p className="font-medium">Team Composition</p>
                    <p className="mt-0.5">
                      Team Leader: {teamForm.teamLeader || 'Not specified'} • 
                      Members: {teamMembers.length} • 
                      Total: {teamForm.teamLeader ? teamMembers.length + 1 : teamMembers.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="assignment" className="space-y-6 py-4">
            {/* Survey Package Assignment */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Assign to Survey Packages</h3>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-blue-700">
                    <p className="font-medium">Assignment Information</p>
                    <p className="mt-0.5">
                      Team assignments can be configured after the team is created. You can assign this team to survey packages from the Survey Management module.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-dashed rounded-lg p-8 text-center">
                <ClipboardCheck className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No assignments yet</p>
                <p className="text-xs text-muted-foreground mt-1">
                  This team will be available for assignment to survey packages once created
                </p>
              </div>
            </div>

            {/* Quick Assignment Preview */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Team Availability</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 bg-muted/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">Availability Status</span>
                  </div>
                  <p className="text-sm font-semibold">Available</p>
                </div>

                <div className="border rounded-lg p-4 bg-muted/20">
                  <div className="flex items-center gap-2 mb-2">
                    <ClipboardCheck className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">Current Assignments</span>
                  </div>
                  <p className="text-sm font-semibold">0 Packages</p>
                </div>
              </div>
            </div>
          </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateTeamDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleCreateTeam}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              disabled={!teamForm.teamName || !teamForm.region || !teamForm.teamLeader || !teamForm.teamLeaderEmail || !teamForm.dailyCapacity}
            >
              <Users className="w-4 h-4 mr-2" />
              Create Team
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Team Member Dialog */}
      <Dialog open={showAddMemberDialog} onOpenChange={setShowAddMemberDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              Add Team Member
            </DialogTitle>
            <DialogDescription>
              Add a new surveyor to this team
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="memberName">
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="memberName"
                placeholder="Enter member name"
                value={newMember.name}
                onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="memberRole">Role</Label>
              <Select 
                value={newMember.role} 
                onValueChange={(value) => setNewMember({ ...newMember, role: value })}
              >
                <SelectTrigger id="memberRole">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Surveyor">Surveyor</SelectItem>
                  <SelectItem value="Senior Surveyor">Senior Surveyor</SelectItem>
                  <SelectItem value="Data Collector">Data Collector</SelectItem>
                  <SelectItem value="Equipment Operator">Equipment Operator</SelectItem>
                  <SelectItem value="Field Assistant">Field Assistant</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="memberEmail">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                id="memberEmail"
                type="email"
                placeholder="email@example.com"
                value={newMember.email}
                onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddMemberDialog(false);
              setNewMember({ name: "", role: "Surveyor", email: "" });
            }}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddTeamMember}
              className="bg-green-600 hover:bg-green-700"
              disabled={!newMember.name || !newMember.email}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Package Dialog */}
      <Dialog open={showCreatePackageDialog} onOpenChange={setShowCreatePackageDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Package</DialogTitle>
            <DialogDescription>
              Create a survey package by defining package details and selecting road sections
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="definition" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="definition">Definition</TabsTrigger>
              <TabsTrigger value="sections">Selected Sections</TabsTrigger>
            </TabsList>

            <TabsContent value="definition" className="space-y-6 mt-4">
              {/* Basic Package Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm text-muted-foreground">Package Details</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="packageCode">
                    Package Code <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="packageCode"
                    placeholder="e.g., PKG-005"
                    value={packageForm.packageCode}
                    onChange={(e) => setPackageForm({ ...packageForm, packageCode: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="surveyType">
                    Survey Type <span className="text-red-500">*</span>
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className="w-full justify-between font-normal"
                      >
                        {packageForm.surveyType.length > 0 
                          ? `${packageForm.surveyType.length} selected`
                          : "Select survey types"}
                        <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-full p-0" align="start">
                      <div className="p-2 space-y-2">
                        {["Comprehensive", "Visual Inspection", "IRI Data Collection", "IRI + Visual"].map((type) => (
                          <div key={type} className="flex items-center space-x-2">
                            <Checkbox
                              id={`survey-${type}`}
                              checked={packageForm.surveyType.includes(type)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setPackageForm({
                                    ...packageForm,
                                    surveyType: [...packageForm.surveyType, type]
                                  });
                                } else {
                                  setPackageForm({
                                    ...packageForm,
                                    surveyType: packageForm.surveyType.filter((t) => t !== type)
                                  });
                                }
                              }}
                            />
                            <label
                              htmlFor={`survey-${type}`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                            >
                              {type}
                            </label>
                          </div>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                  {packageForm.surveyType.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {packageForm.surveyType.map((type) => (
                        <Badge
                          key={type}
                          variant="secondary"
                          className="pl-2 pr-1 py-1"
                        >
                          {type}
                          <button
                            type="button"
                            className="ml-1 hover:bg-muted rounded-full p-0.5"
                            onClick={() => {
                              setPackageForm({
                                ...packageForm,
                                surveyType: packageForm.surveyType.filter((t) => t !== type)
                              });
                            }}
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="surveyNameCode">
                    Survey Name and Code <span className="text-red-500">*</span>
                  </Label>
                  <Select 
                    value={packageForm.surveyNameCode} 
                    onValueChange={(value) => setPackageForm({ ...packageForm, surveyNameCode: value })}
                  >
                    <SelectTrigger id="surveyNameCode">
                      <SelectValue placeholder="Select survey" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SV-2024-001">SV-2024-001 - Annual Road Survey 2024</SelectItem>
                      <SelectItem value="SV-2024-002">SV-2024-002 - Bridge Inspection Q1</SelectItem>
                      <SelectItem value="SV-2024-003">SV-2024-003 - IRI Data Collection</SelectItem>
                      <SelectItem value="SV-2024-004">SV-2024-004 - Visual Assessment</SelectItem>
                      <SelectItem value="SV-2024-005">SV-2024-005 - Comprehensive Network Survey</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="areaName">
                    Area Name <span className="text-red-500">*</span>
                  </Label>
                  <Select 
                    value={packageForm.areaName} 
                    onValueChange={(value) => setPackageForm({ ...packageForm, areaName: value })}
                  >
                    <SelectTrigger id="areaName">
                      <SelectValue placeholder="Select area name" />
                    </SelectTrigger>
                    <SelectContent>
                      {areaNames.map((area) => (
                        <SelectItem key={area} value={area}>
                          {area}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="region">
                    Region <span className="text-red-500">*</span>
                  </Label>
                  <Select 
                    value={packageForm.region} 
                    onValueChange={(value) => setPackageForm({ ...packageForm, region: value })}
                  >
                    <SelectTrigger id="region">
                      <SelectValue placeholder="Select region" />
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

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="team">Assign To Team</Label>
                  <Select 
                    value={packageForm.team} 
                    onValueChange={(value) => setPackageForm({ ...packageForm, team: value })}
                  >
                    <SelectTrigger id="team">
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((team) => (
                        <SelectItem key={team.id} value={team.teamCode}>
                          {team.teamCode} - {team.teamName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estimatedDays">Estimated Days</Label>
                  <Input
                    id="estimatedDays"
                    type="number"
                    placeholder="e.g., 10"
                    value={packageForm.estimatedDays}
                    onChange={(e) => setPackageForm({ ...packageForm, estimatedDays: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="sections" className="space-y-6 mt-4">
            {/* Section Selection Area */}
            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-muted/20">
                <div className="grid grid-cols-2 gap-4">
                    {/* Left: Map Placeholder */}
                    <div className="space-y-2">
                      <Label className="text-xs">Map View</Label>
                      <div className="h-64 border-2 border-dashed border-muted-foreground/30 rounded-lg flex items-center justify-center bg-muted/10">
                        <div className="text-center text-muted-foreground">
                          <Map className="w-12 h-12 mx-auto mb-2 opacity-30" />
                          <p className="text-sm">Map Preview</p>
                          <p className="text-xs mt-1">Select sections from the list</p>
                        </div>
                      </div>
                    </div>

                    {/* Right: Selectable Sections List */}
                    <div className="space-y-2">
                      <Label className="text-xs">Available Sections</Label>
                      <div className="h-64 border rounded-lg overflow-y-auto bg-background">
                        <div className="p-2 space-y-1">
                          {roadSegments.slice(0, 10).map((segment) => (
                            <div
                              key={segment.id}
                              className="flex items-start gap-2 p-2 hover:bg-muted/50 rounded cursor-pointer"
                              onClick={() => {
                                setSelectedSections((prev) =>
                                  prev.includes(segment.id)
                                    ? prev.filter((id) => id !== segment.id)
                                    : [...prev, segment.id]
                                );
                              }}
                            >
                              <Checkbox
                                checked={selectedSections.includes(segment.id)}
                                onCheckedChange={(checked) => {
                                  setSelectedSections((prev) =>
                                    checked
                                      ? [...prev, segment.id]
                                      : prev.filter((id) => id !== segment.id)
                                  );
                                }}
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium">{segment.roadName}</p>
                                <p className="text-xs text-muted-foreground">
                                  {segment.section} • {segment.length.toFixed(1)} km • {segment.surfaceType}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              {/* Summary of selected sections */}
              {selectedSections.length > 0 && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Selected Sections</div>
                      <div className="text-lg font-semibold text-green-700">{selectedSections.length}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Total Length</div>
                      <div className="text-lg font-semibold text-green-700">
                        {roadSegments
                          .filter((s) => selectedSections.includes(s.id))
                          .reduce((sum, s) => sum + s.length, 0)
                          .toFixed(1)} km
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Expected Team Size</div>
                      <div className="text-lg font-semibold text-green-700">
                        {Math.ceil(selectedSections.length / 10)} teams
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowCreatePackageDialog(false);
                setShowSectionSelector(false);
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleCreatePackage} 
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              disabled={!packageForm.packageCode || !packageForm.surveyType || !packageForm.areaName || !packageForm.region}
            >
              <Package className="w-4 h-4 mr-2" />
              Create Package
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
