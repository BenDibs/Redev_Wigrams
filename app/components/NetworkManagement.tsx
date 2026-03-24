import React, { useState, useEffect } from "react";
import { cn } from "./ui/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "./ui/dialog";
import { BiggerModal, BiggerModalContent, BiggerModalDescription, BiggerModalHeader, BiggerModalTitle, BiggerModalTrigger, BiggerModalClose, BiggerModalFooter } from "./ui/bigger-modals";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { 
  Network, 
  MapPin, 
  GitBranch, 
  GitMerge, 
  Plus, 
  Edit, 
  Trash2,
  Download,
  Upload,
  Map,
  Layers,
  ArrowLeftRight,
  Split,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Route,
  Construction,
  MoreVertical,
  FileText,
  Search,
  X,
  Eye,
  ChevronDown,
  ChevronUp,
  Building2,
  BarChart3,
  AlertTriangle,
  Folder
} from "lucide-react";
import { toast } from "sonner";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { SectionDetailsDialog } from "./SectionDetailsDialog";
import { DefectsDialog } from "./DefectsDialog";
import { MaintenanceHistoryDialog } from "./MaintenanceHistoryDialog";
import { ConditionHistoryDialog } from "./ConditionHistoryDialog";
import { SurveyHistoryDialog } from "./SurveyHistoryDialog";
import { AddSection } from "./AddSection";
import { 
  boundaries, 
  routes, 
  links, 
  sections, 
  subsections, 
  mergeSplitOperations,
  defects,
  maintenanceRecords,
  surveyRecords,
  type Boundary,
  type RoadRoute,
  type RoadLink,
  type LinkSection,
  type Subsection,
  type MergeSplitOperation,
  type Defect
} from "./networkData";

interface SectionGroup {
  id: string;
  name: string;
  description?: string;
  sectionIds: string[];
  manager: string;
  color: string;
}

interface NetworkManagementProps {
  activeTab?: "boundaries" | "links" | "sections" | "subsections" | "road-groups";
  onNavigate?: (page: string) => void;
}

export function NetworkManagement({ activeTab, onNavigate }: NetworkManagementProps = {}) {
  // Helper function to determine initial tab value
  const getInitialTabValue = () => {
    if (activeTab === "links" || activeTab === "sections" || activeTab === "subsections" || activeTab === "road-groups") {
      return "boundaries";
    }
    return activeTab || "boundaries";
  };
  
  // Helper function to determine initial boundary tab value
  const getInitialBoundaryTabValue = () => {
    if (activeTab === "links") return "links";
    if (activeTab === "sections") return "sections";
    if (activeTab === "subsections") return "subsections";
    if (activeTab === "road-groups") return "road-groups";
    return "regions";
  };
  
  const [tabValue, setTabValue] = useState(getInitialTabValue());
  const [boundaryTabValue, setBoundaryTabValue] = useState(getInitialBoundaryTabValue());
  const [searchQuery, setSearchQuery] = useState("");
  
  // Set the boundary tab value when activeTab is links, sections, subsections, or road-groups
  useEffect(() => {
    if (activeTab === "links" || activeTab === "sections" || activeTab === "subsections") {
      setTabValue("boundaries");
      setBoundaryTabValue(activeTab);
    } else if (activeTab === "road-groups") {
      setTabValue("boundaries");
      setBoundaryTabValue("road-groups");
      setFilterByParent(null);
      setBreadcrumbPath([]);
    } else if (activeTab) {
      setTabValue(activeTab);
    }
  }, [activeTab]);
  const [addRouteOpen, setAddRouteOpen] = useState(false);
  const [addLinkOpen, setAddLinkOpen] = useState(false);
  const [addSectionOpen, setAddSectionOpen] = useState(false);
  const [addSubsectionOpen, setAddSubsectionOpen] = useState(false);
  const [mergeSplitOpen, setMergeSplitOpen] = useState(false);
  const [operationType, setOperationType] = useState<"merge" | "split">("merge");
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [selectedLink, setSelectedLink] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [sectionDetailsOpen, setSectionDetailsOpen] = useState(false);
  const [selectedSectionForDetails, setSelectedSectionForDetails] = useState<LinkSection | null>(null);
  const [defectsDialogOpen, setDefectsDialogOpen] = useState(false);
  const [selectedSubsectionForDefects, setSelectedSubsectionForDefects] = useState<Subsection | null>(null);
  const [maintenanceHistoryDialogOpen, setMaintenanceHistoryDialogOpen] = useState(false);
  const [selectedSubsectionForMaintenance, setSelectedSubsectionForMaintenance] = useState<Subsection | null>(null);
  const [conditionHistoryDialogOpen, setConditionHistoryDialogOpen] = useState(false);
  const [selectedSubsectionForCondition, setSelectedSubsectionForCondition] = useState<Subsection | null>(null);
  const [surveyHistoryDialogOpen, setSurveyHistoryDialogOpen] = useState(false);
  const [selectedSectionForSurvey, setSelectedSectionForSurvey] = useState<LinkSection | null>(null);
  const [showProceedDialog, setShowProceedDialog] = useState(false);
  const [proceedAction, setProceedAction] = useState<"link" | "section" | "subsection" | null>(null);
  const [newlyCreatedRoute, setNewlyCreatedRoute] = useState<string | null>(null);
  const [newlyCreatedLink, setNewlyCreatedLink] = useState<string | null>(null);
  const [newlyCreatedSection, setNewlyCreatedSection] = useState<string | null>(null);
  const [groups, setGroups] = useState<SectionGroup[]>([
    {
      id: "GRP-001",
      name: "Greater Accra Coastal Roads",
      description: "Major coastal routes in Greater Accra",
      sectionIds: ["SECTION-001", "SECTION-002"],
      manager: "Kwame Mensah",
      color: "#3b82f6"
    },
    {
      id: "GRP-002",
      name: "Ashanti Region Highways",
      description: "Primary highway network in Ashanti",
      sectionIds: ["SECTION-003"],
      manager: "Abena Osei",
      color: "#10b981"
    }
  ]);
  const [addGroupOpen, setAddGroupOpen] = useState(false);
  const [addSectionsToGroupOpen, setAddSectionsToGroupOpen] = useState(false);
  const [transferSectionsOpen, setTransferSectionsOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedGroupForFilter, setSelectedGroupForFilter] = useState<string | null>(null);
  const [selectedSectionsForGroup, setSelectedSectionsForGroup] = useState<string[]>([]);
  const [targetGroup, setTargetGroup] = useState("");
  const [groupSearchQuery, setGroupSearchQuery] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const [viewRegionOpen, setViewRegionOpen] = useState(false);
  const [editRegionOpen, setEditRegionOpen] = useState(false);
  const [detailsRegionOpen, setDetailsRegionOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<Boundary | null>(null);
  const [viewDistrictOpen, setViewDistrictOpen] = useState(false);
  const [editDistrictOpen, setEditDistrictOpen] = useState(false);
  const [detailsDistrictOpen, setDetailsDistrictOpen] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState<Boundary | null>(null);
  const [viewMunicipalOpen, setViewMunicipalOpen] = useState(false);
  const [editMunicipalOpen, setEditMunicipalOpen] = useState(false);
  const [detailsMunicipalOpen, setDetailsMunicipalOpen] = useState(false);
  const [selectedMunicipal, setSelectedMunicipal] = useState<Boundary | null>(null);
  
  // Subsection form state
  const [startChainage, setStartChainage] = useState<number>(0);
  const [endChainage, setEndChainage] = useState<number>(0);
  const [calculatedLength, setCalculatedLength] = useState<number>(0);

  // Calculate length when chainages change
  useEffect(() => {
    const length = (endChainage - startChainage) / 1000; // Convert meters to kilometers
    setCalculatedLength(length > 0 ? length : 0);
  }, [startChainage, endChainage]);
  const [filterByParent, setFilterByParent] = useState<string | null>(null);
  const [breadcrumbPath, setBreadcrumbPath] = useState<Array<{id: string, name: string, type: string}>>([]);

  const getBreadcrumbIcon = (type: string) => {
    switch (type) {
      case 'region':
        return <MapPin className="w-3 h-3" />;
      case 'district':
        return <MapPin className="w-3 h-3" />;
      case 'municipal':
        return <Building2 className="w-3 h-3" />;
      case 'road-group':
        return <Folder className="w-3 h-3" />;
      case 'route':
        return <Route className="w-3 h-3" />;
      case 'link':
        return <GitBranch className="w-3 h-3" />;
      case 'section':
        return <Layers className="w-3 h-3" />;
      case 'subsection':
        return <Network className="w-3 h-3" />;
      default:
        return <MapPin className="w-3 h-3" />;
    }
  };

  const getBreadcrumbLabel = (type: string) => {
    switch (type) {
      case 'region':
        return 'Region';
      case 'district':
        return 'District';
      case 'municipal':
        return 'Municipal';
      case 'road-group':
        return 'Road Area';
      case 'route':
        return 'Route';
      case 'link':
        return 'Link';
      case 'section':
        return 'Section';
      case 'subsection':
        return 'Subsection';
      default:
        return '';
    }
  };

  const getBoundaryTypeColor = (type: string) => {
    switch (type) {
      case "region":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "district":
        return "bg-green-50 text-green-700 border-green-200";
      case "municipal":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "merged":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      case "split":
        return "bg-orange-500/10 text-orange-700 border-orange-500/20";
      case "under-construction":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "planned":
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "approved":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      case "completed":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case "Good":
        return "text-green-700 border-green-500/20";
      case "Fair":
        return "text-yellow-700 border-yellow-500/20";
      case "Poor":
        return "text-red-700 border-red-500/20";
      default:
        return "text-gray-700 border-gray-500/20";
    }
  };

  // Calculate network size for a boundary based on routes
  const calculateNetworkSize = (boundaryId: string, boundaryType: string): number => {
    if (boundaryType === "region") {
      // Sum all routes in this region
      return routes
        .filter(r => r.region === boundaryId)
        .reduce((sum, r) => {
          const length = parseFloat(r.totalLength.replace(" km", ""));
          return sum + (isNaN(length) ? 0 : length);
        }, 0);
    } else if (boundaryType === "district") {
      // Get the parent region and calculate portion
      const district = boundaries.find(b => b.id === boundaryId);
      if (!district || !district.parent) return 0;
      
      const parentRegion = boundaries.find(b => b.id === district.parent);
      if (!parentRegion) return 0;
      
      const totalRegionSize = calculateNetworkSize(parentRegion.id, "region");
      const districtsInRegion = boundaries.filter(b => b.type === "district" && b.parent === parentRegion.id);
      
      // Distribute proportionally based on route count
      const totalRouteCount = districtsInRegion.reduce((sum, d) => sum + d.routeCount, 0);
      return totalRouteCount > 0 ? (district.routeCount / totalRouteCount) * totalRegionSize : 0;
    } else if (boundaryType === "municipal") {
      // Get the parent district and calculate portion
      const municipal = boundaries.find(b => b.id === boundaryId);
      if (!municipal || !municipal.parent) return 0;
      
      const parentDistrict = boundaries.find(b => b.id === municipal.parent);
      if (!parentDistrict) return 0;
      
      const districtSize = calculateNetworkSize(parentDistrict.id, "district");
      const municipalsInDistrict = boundaries.filter(b => b.type === "municipal" && b.parent === parentDistrict.id);
      
      // Distribute proportionally based on route count
      const totalRouteCount = municipalsInDistrict.reduce((sum, m) => sum + m.routeCount, 0);
      return totalRouteCount > 0 ? (municipal.routeCount / totalRouteCount) * districtSize : 0;
    }
    return 0;
  };

  const handleViewDistricts = (regionId: string) => {
    const region = boundaries.find(b => b.id === regionId);
    setFilterByParent(regionId);
    setBoundaryTabValue("districts");
    if (region) {
      setBreadcrumbPath([{ id: region.id, name: region.name, type: 'region' }]);
    }
    toast.info("Showing districts for selected region");
  };

  const handleViewMunicipalAssemblies = (districtId: string) => {
    const district = boundaries.find(b => b.id === districtId);
    const region = district ? boundaries.find(b => b.id === district.parent) : null;
    setFilterByParent(districtId);
    setBoundaryTabValue("municipal");
    if (region && district) {
      setBreadcrumbPath([
        { id: region.id, name: region.name, type: 'region' },
        { id: district.id, name: district.name, type: 'district' }
      ]);
    }
    toast.info("Showing municipal assemblies for selected district");
  };

  const handleViewGroups = (municipalId: string) => {
    const municipal = boundaries.find(b => b.id === municipalId);
    const district = municipal ? boundaries.find(b => b.id === municipal.parent) : null;
    const region = district ? boundaries.find(b => b.id === district.parent) : null;
    setFilterByParent(municipalId);
    setBoundaryTabValue("road-groups");
    if (region && district && municipal) {
      setBreadcrumbPath([
        { id: region.id, name: region.name, type: 'region' },
        { id: district.id, name: district.name, type: 'district' },
        { id: municipal.id, name: municipal.name, type: 'municipal' }
      ]);
    }
    toast.info("Showing groups for selected municipal assembly");
  };

  const handleClearFilter = () => {
    setFilterByParent(null);
    setBreadcrumbPath([]);
    toast.success("Filter cleared");
  };

  const handleBreadcrumbClick = (index: number) => {
    const clickedItem = breadcrumbPath[index];
    if (clickedItem.type === 'region') {
      setFilterByParent(clickedItem.id);
      setBoundaryTabValue("districts");
      setBreadcrumbPath([clickedItem]);
    } else if (clickedItem.type === 'district') {
      setFilterByParent(clickedItem.id);
      setBoundaryTabValue("municipal");
      setBreadcrumbPath(breadcrumbPath.slice(0, index + 1));
    } else if (clickedItem.type === 'municipal') {
      setFilterByParent(clickedItem.id);
      setBoundaryTabValue("road-groups");
      setBreadcrumbPath(breadcrumbPath.slice(0, index + 1));
    } else if (clickedItem.type === 'road-group') {
      setSelectedGroupForFilter(clickedItem.id);
      setBoundaryTabValue("routes");
      setBreadcrumbPath(breadcrumbPath.slice(0, index + 1));
    } else if (clickedItem.type === 'route') {
      setSelectedRoute(clickedItem.id);
      setBoundaryTabValue("links");
      setBreadcrumbPath(breadcrumbPath.slice(0, index + 1));
    } else if (clickedItem.type === 'link') {
      setSelectedLink(clickedItem.id);
      setBoundaryTabValue("sections");
      setBreadcrumbPath(breadcrumbPath.slice(0, index + 1));
    } else if (clickedItem.type === 'section') {
      setSelectedSection(clickedItem.id);
      setBoundaryTabValue("subsections");
      setBreadcrumbPath(breadcrumbPath.slice(0, index + 1));
    }
  };

  const handleViewRoutesForRegion = (regionId: string) => {
    // Navigate to Routes tab - will need to implement filtering there later
    setTabValue("routes");
    toast.info("Showing routes for selected region");
  };

  const handleAddRoute = () => {
    const routeId = "ROUTE-NEW-" + Date.now();
    setNewlyCreatedRoute(routeId);
    toast.success("New route created successfully");
    setAddRouteOpen(false);
    setProceedAction("link");
    setShowProceedDialog(true);
  };

  const handleAddLink = () => {
    const linkId = "LINK-NEW-" + Date.now();
    setNewlyCreatedLink(linkId);
    toast.success("New link added successfully");
    setAddLinkOpen(false);
    setProceedAction("section");
    setShowProceedDialog(true);
  };

  const handleAddSection = () => {
    const sectionId = "SECTION-NEW-" + Date.now();
    setNewlyCreatedSection(sectionId);
    toast.success("New section added successfully");
    setProceedAction("subsection");
    setShowProceedDialog(true);
  };

  const handleAddSubsection = () => {
    toast.success("New subsection added successfully");
    setAddSubsectionOpen(false);
  };

  const handleProceedYes = () => {
    setShowProceedDialog(false);
    if (proceedAction === "link") {
      setAddLinkOpen(true);
    } else if (proceedAction === "section") {
      setAddSectionOpen(true);
    } else if (proceedAction === "subsection") {
      setAddSubsectionOpen(true);
    }
    setProceedAction(null);
  };

  const handleProceedNo = () => {
    setShowProceedDialog(false);
    setNewlyCreatedRoute(null);
    setNewlyCreatedLink(null);
    setNewlyCreatedSection(null);
    setProceedAction(null);
  };

  const handleMergeSplit = () => {
    const action = operationType === "merge" ? "Merge" : "Split";
    toast.success(`${action} operation created and pending approval`);
    setMergeSplitOpen(false);
  };

  const handleRouteClick = (routeId: string) => {
    setSelectedRoute(routeId);
    setSelectedLink(null);
    setSelectedSection(null);
    setBoundaryTabValue("links");
    setTabValue("boundaries");
    const route = routes.find(r => r.id === routeId);
    if (route) {
      const currentPath = [...breadcrumbPath];
      currentPath.push({ id: route.id, name: route.routeCode, type: 'route' });
      setBreadcrumbPath(currentPath);
    }
    toast.info(`Showing links for ${route?.routeCode}`);
  };

  const handleLinkClick = (linkId: string) => {
    setSelectedLink(linkId);
    setSelectedSection(null);
    setBoundaryTabValue("sections");
    setTabValue("boundaries");
    const link = links.find(l => l.id === linkId);
    if (link) {
      const currentPath = [...breadcrumbPath];
      currentPath.push({ id: link.id, name: link.linkCode, type: 'link' });
      setBreadcrumbPath(currentPath);
    }
    toast.info(`Showing sections for ${link?.linkCode}`);
  };

  const handleSectionClick = (sectionId: string) => {
    setSelectedSection(sectionId);
    setBoundaryTabValue("subsections");
    setTabValue("boundaries");
    const section = sections.find(s => s.id === sectionId);
    if (section) {
      const currentPath = [...breadcrumbPath];
      currentPath.push({ id: section.id, name: section.sectionCode, type: 'section' });
      setBreadcrumbPath(currentPath);
    }
    toast.info(`Showing subsections for ${section?.sectionCode}`);
  };

  const handleSectionDetailsClick = (section: LinkSection) => {
    setSelectedSectionForDetails(section);
    setSectionDetailsOpen(true);
  };

  const handleViewDefectsClick = (subsection: Subsection) => {
    setSelectedSubsectionForDefects(subsection);
    setDefectsDialogOpen(true);
  };

  const handleViewMaintenanceHistoryClick = (subsection: Subsection) => {
    setSelectedSubsectionForMaintenance(subsection);
    setMaintenanceHistoryDialogOpen(true);
  };

  const handleViewConditionHistoryClick = (subsection: Subsection) => {
    setSelectedSubsectionForCondition(subsection);
    setConditionHistoryDialogOpen(true);
  };

  const handleViewSurveyHistoryClick = (section: LinkSection) => {
    setSelectedSectionForSurvey(section);
    setSurveyHistoryDialogOpen(true);
  };

  const handleViewGroupSections = (groupId: string) => {
    const group = groups.find(g => g.id === groupId);
    setSelectedGroupForFilter(groupId);
    setBoundaryTabValue("sections");
    setTabValue("boundaries");
    if (group) {
      // Build breadcrumb based on current path
      const currentPath = [...breadcrumbPath];
      currentPath.push({ id: group.id, name: group.name, type: 'road-group' });
      setBreadcrumbPath(currentPath);
    }
    toast.info(`Showing sections for ${group?.name}`);
  };

  const handleViewGroupSubsections = (groupId: string) => {
    const group = groups.find(g => g.id === groupId);
    setSelectedGroupForFilter(groupId);
    setBoundaryTabValue("subsections");
    setTabValue("boundaries");
    if (group) {
      // Build breadcrumb based on current path
      const currentPath = [...breadcrumbPath];
      currentPath.push({ id: group.id, name: group.name, type: 'road-group' });
      setBreadcrumbPath(currentPath);
    }
    toast.info(`Showing subsections for ${group?.name}`);
  };

  const clearFilters = () => {
    setSelectedRoute(null);
    setSelectedLink(null);
    setSelectedSection(null);
    setSelectedGroupForFilter(null);
    setBoundaryTabValue("routes");
    setTabValue("boundaries");
    toast.info("Filters cleared");
  };

  const filteredLinks = selectedRoute ? links.filter(l => l.routeId === selectedRoute) : links;
  
  // Filter sections by link OR by group
  const filteredSections = (() => {
    if (selectedGroupForFilter) {
      const group = groups.find(g => g.id === selectedGroupForFilter);
      return group ? sections.filter(s => group.sectionIds.includes(s.id)) : sections;
    }
    return selectedLink ? sections.filter(s => s.linkId === selectedLink) : sections;
  })();
  
  // Filter subsections by section OR by group
  const filteredSubsections = (() => {
    if (selectedGroupForFilter) {
      const group = groups.find(g => g.id === selectedGroupForFilter);
      if (group) {
        // Get all subsections that belong to sections in this group
        return subsections.filter(ss => group.sectionIds.includes(ss.sectionId));
      }
      return subsections;
    }
    return selectedSection ? subsections.filter(ss => ss.sectionId === selectedSection) : subsections;
  })();

  const handleCreateGroup = (name: string, description: string, color: string) => {
    const newGroup: SectionGroup = {
      id: `GRP-${String(groups.length + 1).padStart(3, '0')}`,
      name,
      description,
      sectionIds: [],
      createdDate: new Date().toISOString().split('T')[0],
      color
    };
    setGroups([...groups, newGroup]);
    setAddGroupOpen(false);
    toast.success(`Group "${name}" created successfully`);
  };

  const handleDeleteGroup = (groupId: string) => {
    const group = groups.find(g => g.id === groupId);
    setGroups(groups.filter(g => g.id !== groupId));
    toast.success(`Group "${group?.name}" deleted successfully`);
  };

  const handleAddSectionsToGroup = (groupId: string, sectionIds: string[]) => {
    setGroups(groups.map(g => {
      if (g.id === groupId) {
        const newSectionIds = [...new Set([...g.sectionIds, ...sectionIds])];
        return { ...g, sectionIds: newSectionIds };
      }
      return g;
    }));
    setAddSectionsToGroupOpen(false);
    setSelectedSectionsForGroup([]);
    setGroupSearchQuery("");
    toast.success(`${sectionIds.length} section(s) added to group`);
  };

  const handleRemoveSectionFromGroup = (groupId: string, sectionId: string) => {
    setGroups(groups.map(g => {
      if (g.id === groupId) {
        return { ...g, sectionIds: g.sectionIds.filter(id => id !== sectionId) };
      }
      return g;
    }));
    const section = sections.find(s => s.id === sectionId);
    toast.success(`Section ${section?.sectionCode} removed from group`);
  };

  const handleTransferSections = (fromGroupId: string, toGroupId: string, sectionIds: string[]) => {
    setGroups(groups.map(g => {
      if (g.id === fromGroupId) {
        return { ...g, sectionIds: g.sectionIds.filter(id => !sectionIds.includes(id)) };
      }
      if (g.id === toGroupId) {
        const newSectionIds = [...new Set([...g.sectionIds, ...sectionIds])];
        return { ...g, sectionIds: newSectionIds };
      }
      return g;
    }));
    setTransferSectionsOpen(false);
    setSelectedSectionsForGroup([]);
    setTargetGroup("");
    toast.success(`${sectionIds.length} section(s) transferred successfully`);
  };

  const toggleSectionSelection = (sectionId: string) => {
    setSelectedSectionsForGroup(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const getAvailableSections = (groupId: string) => {
    const group = groups.find(g => g.id === groupId);
    if (!group) return sections;
    return sections.filter(s => !group.sectionIds.includes(s.id));
  };

  const filteredAvailableSections = (groupId: string) => {
    const available = getAvailableSections(groupId);
    if (!groupSearchQuery) return available;
    return available.filter(s =>
      s.sectionCode.toLowerCase().includes(groupSearchQuery.toLowerCase()) ||
      s.routeName?.toLowerCase().includes(groupSearchQuery.toLowerCase())
    );
  };

  const toggleGroupExpansion = (groupId: string) => {
    setExpandedGroups(prev => {
      const newSet = new Set(prev);
      if (newSet.has(groupId)) {
        newSet.delete(groupId);
      } else {
        newSet.add(groupId);
      }
      return newSet;
    });
  };

  const handleViewRegion = (region: Boundary) => {
    setSelectedRegion(region);
    setViewRegionOpen(true);
  };

  const handleEditRegion = (region: Boundary) => {
    setSelectedRegion(region);
    setEditRegionOpen(true);
  };

  const handleDetailsRegion = (region: Boundary) => {
    setSelectedRegion(region);
    setDetailsRegionOpen(true);
  };

  const handleUpdateRegion = () => {
    toast.success(`Region "${selectedRegion?.name}" updated successfully`);
    setEditRegionOpen(false);
    setSelectedRegion(null);
  };

  const handleViewDistrict = (district: Boundary) => {
    setSelectedDistrict(district);
    setViewDistrictOpen(true);
  };

  const handleEditDistrict = (district: Boundary) => {
    setSelectedDistrict(district);
    setEditDistrictOpen(true);
  };

  const handleDetailsDistrict = (district: Boundary) => {
    setSelectedDistrict(district);
    setDetailsDistrictOpen(true);
  };

  const handleUpdateDistrict = () => {
    toast.success(`District "${selectedDistrict?.name}" updated successfully`);
    setEditDistrictOpen(false);
    setSelectedDistrict(null);
  };

  const handleViewMunicipal = (municipal: Boundary) => {
    setSelectedMunicipal(municipal);
    setViewMunicipalOpen(true);
  };

  const handleEditMunicipal = (municipal: Boundary) => {
    setSelectedMunicipal(municipal);
    setEditMunicipalOpen(true);
  };

  const handleDetailsMunicipal = (municipal: Boundary) => {
    setSelectedMunicipal(municipal);
    setDetailsMunicipalOpen(true);
  };

  const handleUpdateMunicipal = () => {
    toast.success(`Municipal Assembly "${selectedMunicipal?.name}" updated successfully`);
    setEditMunicipalOpen(false);
    setSelectedMunicipal(null);
  };

  // Pre-calculate region data to avoid expensive operations during render
  const regionData = boundaries
    .filter(b => b.type === "region")
    .map(region => {
      const districtList = boundaries.filter(b => b.type === "district" && b.parent === region.id);
      const districtCount = districtList.length;
      const districtIds = districtList.map(d => d.id);
      const municipalCount = boundaries.filter(b => b.type === "municipal" && districtIds.includes(b.parent || "")).length;
      
      const groupCount = groups.filter(g => {
        return g.name.toLowerCase().includes(region.name.toLowerCase().split(" ")[0]) ||
               g.name.toLowerCase().includes(region.name.toLowerCase().split(" ")[1] || "");
      }).length;
      
      const regionRoutes = routes.filter(r => {
        if (!r.code) return false;
        if (region.id === "REG-01") return ["N1", "N4", "N6"].some(code => r.code.startsWith(code));
        if (region.id === "REG-02") return ["N2", "N8"].some(code => r.code.startsWith(code));
        if (region.id === "REG-03") return ["N3", "N5"].some(code => r.code.startsWith(code));
        if (region.id === "REG-04") return ["N10"].some(code => r.code.startsWith(code));
        return false;
      });
      const networkSize = regionRoutes.reduce((sum, route) => {
        if (!route.totalLength) return sum;
        const length = parseFloat(route.totalLength.replace(/[^\d.]/g, ""));
        return sum + (isNaN(length) ? 0 : length);
      }, 0).toFixed(1);

      return {
        region,
        districtCount,
        municipalCount,
        groupCount,
        networkSize
      };
    });

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Network & Boundary Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage road networks, administrative boundaries, and network topology
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Network
          </Button>
          <Button variant="outline" className="gap-2">
            <Upload className="w-4 h-4" />
            Import Data
          </Button>
        </div>
      </div>

      {/* Main Content - Tabs */}
      <Tabs value={tabValue} onValueChange={setTabValue} className="space-y-4">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="boundaries">
            <MapPin className="w-4 h-4 mr-2" />
            Boundaries
          </TabsTrigger>
          <TabsTrigger value="merge-split">
            <ArrowLeftRight className="w-4 h-4 mr-2" />
            Merge/Split Operations
          </TabsTrigger>
        </TabsList>

        {/* Boundaries Tab */}
        <TabsContent value="boundaries" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Administrative Boundaries</CardTitle>
                  <CardDescription>Manage regions, districts, and municipal assemblies</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={boundaryTabValue} onValueChange={setBoundaryTabValue} className="space-y-4">
                <TabsList>
                  <TabsTrigger value="regions">Regions</TabsTrigger>
                  <TabsTrigger value="districts">Districts</TabsTrigger>
                  <TabsTrigger value="municipal">Municipal Assemblies</TabsTrigger>
                  <TabsTrigger value="road-groups">Road Area</TabsTrigger>
                  <TabsTrigger value="routes">
                    <Route className="w-4 h-4 mr-2" />
                    Routes
                  </TabsTrigger>
                  <TabsTrigger value="links">
                    <GitBranch className="w-4 h-4 mr-2" />
                    Links
                  </TabsTrigger>
                  <TabsTrigger value="sections">
                    <Layers className="w-4 h-4 mr-2" />
                    Sections
                  </TabsTrigger>
                  <TabsTrigger value="subsections">
                    <Network className="w-4 h-4 mr-2" />
                    Subsections
                  </TabsTrigger>
                </TabsList>

                {/* Breadcrumb Navigation */}
                {breadcrumbPath.length > 0 && (
                  <div className="flex items-center gap-2 p-3 bg-primary/10 border-primary/30 rounded-lg border shadow-sm">
                    <div className="flex items-center gap-2 flex-wrap flex-1">
                      {breadcrumbPath.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            className="h-auto px-2 py-1 text-sm font-medium text-primary hover:text-primary/80 hover:bg-primary/20 gap-1.5"
                            onClick={() => handleBreadcrumbClick(index)}
                          >
                            {getBreadcrumbIcon(item.type)}
                            <span className="text-xs text-primary/70">{getBreadcrumbLabel(item.type)}:</span>
                            <span>{item.name}</span>
                          </Button>
                          {index < breadcrumbPath.length - 1 && (
                            <ChevronRight className="w-4 h-4 text-primary/70" />
                          )}
                        </div>
                      ))}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleClearFilter}
                      className="gap-1.5 text-primary/70 hover:text-primary"
                    >
                      <X className="w-4 h-4" />
                      Clear
                    </Button>
                  </div>
                )}

                <TabsContent value="regions" className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search regions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Districts</TableHead>
                        <TableHead>Municipal Assemblies</TableHead>
                        <TableHead>Road Area</TableHead>
                        <TableHead>Network Size (km)</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {regionData
                        .filter(({ region }) => 
                          !searchQuery || 
                          region.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          region.id.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .map(({ region, districtCount, municipalCount, groupCount, networkSize }) => {
                          return (
                            <TableRow key={region.id} className="hover:bg-muted/50">
                              <TableCell className="font-mono text-sm">{region.id}</TableCell>
                              <TableCell className="font-medium">{region.name}</TableCell>
                              <TableCell>
                                <Button 
                                  variant="link" 
                                  size="sm" 
                                  className="text-blue-600 hover:text-blue-800"
                                  onClick={() => handleViewDistricts(region.id)}
                                >
                                  {districtCount}
                                </Button>
                              </TableCell>
                              <TableCell>{municipalCount}</TableCell>
                              <TableCell>
                                <Button 
                                  variant="link" 
                                  size="sm" 
                                  className="text-blue-600 hover:text-blue-800"
                                  onClick={() => {
                                    setFilterByParent(region.id);
                                    setBoundaryTabValue("group");
                                    setBreadcrumbPath([{ id: region.id, name: region.name, type: 'region' }]);
                                  }}
                                >
                                  {groupCount}
                                </Button>
                              </TableCell>
                              <TableCell>{networkSize} km</TableCell>
                              <TableCell className="text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <MoreVertical className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleViewRegion(region)}>
                                      <Eye className="w-4 h-4 mr-2" />
                                      View
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleViewDistricts(region.id)}>
                                      <Building2 className="w-4 h-4 mr-2" />
                                      View Districts
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => {
                                      setFilterByParent(region.id);
                                      setBoundaryTabValue("group");
                                      setBreadcrumbPath([{ id: region.id, name: region.name, type: 'region' }]);
                                      toast.info("Showing road area for selected region");
                                    }}>
                                      <Layers className="w-4 h-4 mr-2" />
                                      View Road Area
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleEditRegion(region)}>
                                      <Edit className="w-4 h-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleDetailsRegion(region)}>
                                      <FileText className="w-4 h-4 mr-2" />
                                      Details
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </TabsContent>

                <TabsContent value="districts" className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search districts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Parent Region</TableHead>
                        <TableHead>Municipal Assemblies</TableHead>
                        <TableHead>Road Area</TableHead>
                        <TableHead>Network Size (km)</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {boundaries
                        .filter(b => b.type === "district")
                        .filter(b => !filterByParent || b.parent === filterByParent)
                        .filter(b => 
                          !searchQuery || 
                          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.id.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .map(district => {
                          const parentRegion = boundaries.find(r => r.id === district.parent);
                          const municipalCount = boundaries.filter(b => b.type === "municipal" && b.parent === district.id).length;
                          const networkSize = calculateNetworkSize(district.id, "district");
                          
                          // Calculate groups count for this district
                          const groupCount = groups.filter(g => {
                            return g.name.toLowerCase().includes(district.name.toLowerCase().split(" ")[0]) ||
                                   (parentRegion && g.name.toLowerCase().includes(parentRegion.name.toLowerCase().split(" ")[0]));
                          }).length;
                          
                          return (
                            <TableRow key={district.id} className="hover:bg-muted/50">
                              <TableCell className="font-mono text-sm">{district.id}</TableCell>
                              <TableCell className="font-medium">{district.name}</TableCell>
                              <TableCell>{parentRegion ? parentRegion.name : "-"}</TableCell>
                              <TableCell>
                                <Button 
                                  variant="link" 
                                  size="sm" 
                                  className="text-blue-600 hover:text-blue-800"
                                  onClick={() => handleViewMunicipalAssemblies(district.id)}
                                >
                                  {municipalCount}
                                </Button>
                              </TableCell>
                              <TableCell>
                                <Button 
                                  variant="link" 
                                  size="sm" 
                                  className="text-blue-600 hover:text-blue-800"
                                  onClick={() => {
                                    setFilterByParent(district.id);
                                    setBoundaryTabValue("group");
                                    if (parentRegion) {
                                      setBreadcrumbPath([
                                        { id: parentRegion.id, name: parentRegion.name, type: 'region' },
                                        { id: district.id, name: district.name, type: 'district' }
                                      ]);
                                    }
                                  }}
                                >
                                  {groupCount}
                                </Button>
                              </TableCell>
                              <TableCell className="font-medium">{networkSize.toFixed(2)}</TableCell>
                              <TableCell className="text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <MoreVertical className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleViewDistrict(district)}>
                                      <Eye className="w-4 h-4 mr-2" />
                                      View
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleViewMunicipalAssemblies(district.id)}>
                                      <Building2 className="w-4 h-4 mr-2" />
                                      View Municipal Assemblies
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleEditDistrict(district)}>
                                      <Edit className="w-4 h-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleDetailsDistrict(district)}>
                                      <FileText className="w-4 h-4 mr-2" />
                                      Details
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </TabsContent>

                <TabsContent value="municipal" className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search municipal assemblies..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>District</TableHead>
                        <TableHead>Region</TableHead>
                        <TableHead>Road Area</TableHead>
                        <TableHead>Network Size (km)</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {boundaries
                        .filter(b => b.type === "municipal")
                        .filter(b => !filterByParent || b.parent === filterByParent)
                        .filter(b => 
                          !searchQuery || 
                          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.id.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .map(municipal => {
                          const parentDistrict = boundaries.find(d => d.id === municipal.parent);
                          const parentRegion = parentDistrict ? boundaries.find(r => r.id === parentDistrict.parent) : null;
                          const groupCount = 0; // Placeholder - will connect to groups later
                          const networkSize = calculateNetworkSize(municipal.id, "municipal");
                          return (
                            <TableRow key={municipal.id} className="hover:bg-muted/50">
                              <TableCell className="font-mono text-sm">{municipal.id}</TableCell>
                              <TableCell className="font-medium">{municipal.name}</TableCell>
                              <TableCell>{parentDistrict ? parentDistrict.name : "-"}</TableCell>
                              <TableCell>{parentRegion ? parentRegion.name : "-"}</TableCell>
                              <TableCell>
                                <Button 
                                  variant="link" 
                                  size="sm" 
                                  className="text-blue-600 hover:text-blue-800"
                                  onClick={() => handleViewGroups(municipal.id)}
                                >
                                  {groupCount}
                                </Button>
                              </TableCell>
                              <TableCell className="font-medium">{networkSize.toFixed(2)}</TableCell>
                              <TableCell className="text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <MoreVertical className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleViewMunicipal(municipal)}>
                                      <Eye className="w-4 h-4 mr-2" />
                                      View
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleEditMunicipal(municipal)}>
                                      <Edit className="w-4 h-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleDetailsMunicipal(municipal)}>
                                      <FileText className="w-4 h-4 mr-2" />
                                      Details
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </TabsContent>

                <TabsContent value="road-groups" className="space-y-4">
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search groups..."
                      value={groupSearchQuery}
                      onChange={(e) => setGroupSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Group ID</TableHead>
                        <TableHead>Group Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Sections</TableHead>
                        <TableHead>Network Size (km)</TableHead>
                        <TableHead>Manager</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {groups
                        .filter(g => 
                          !groupSearchQuery || 
                          g.name.toLowerCase().includes(groupSearchQuery.toLowerCase()) ||
                          g.id.toLowerCase().includes(groupSearchQuery.toLowerCase())
                        )
                        .map(group => {
                          // Calculate network size based on sections in the group
                          const groupNetworkSize = group.sectionIds.reduce((sum, sectionId) => {
                            const section = sections.find(s => s.id === sectionId);
                            if (section) {
                              const length = parseFloat(section.length.replace(" km", ""));
                              return sum + (isNaN(length) ? 0 : length);
                            }
                            return sum;
                          }, 0);
                          
                          return (
                            <TableRow key={group.id} className="hover:bg-muted/50">
                              <TableCell className="font-mono text-sm">{group.id}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: group.color }} />
                                  <span className="font-medium">{group.name}</span>
                                </div>
                              </TableCell>
                              <TableCell>{group.description || "-"}</TableCell>
                              <TableCell>
                                <Badge variant="outline">{group.sectionIds.length} sections</Badge>
                              </TableCell>
                              <TableCell className="font-medium">{groupNetworkSize.toFixed(2)}</TableCell>
                              <TableCell>{group.manager}</TableCell>
                              <TableCell className="text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <MoreVertical className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => {
                                      setSelectedGroup(group.id);
                                      // Could add view dialog here
                                      toast.info(`Viewing details for ${group.name}`);
                                    }}>
                                      <Eye className="w-4 h-4 mr-2" />
                                      View
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleViewGroupSections(group.id)}>
                                      <Layers className="w-4 h-4 mr-2" />
                                      View Sections
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleViewGroupSubsections(group.id)}>
                                      <BarChart3 className="w-4 h-4 mr-2" />
                                      View Subsections
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => {
                                      setSelectedGroup(group.id);
                                      setAddSectionsToGroupOpen(true);
                                    }}>
                                      <Plus className="w-4 h-4 mr-2" />
                                      Add Sections
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => {
                                      toast.info(`Editing ${group.name}`);
                                    }}>
                                      <Edit className="w-4 h-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </TabsContent>

                {/* Routes Tab - moved to be part of boundary tabs */}
                <TabsContent value="routes" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Road Routes</CardTitle>
                  <CardDescription>Manage road route network</CardDescription>
                </div>
                <Dialog open={addRouteOpen} onOpenChange={setAddRouteOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2">
                      <Plus className="w-4 h-4" />
                      Add Route
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Route</DialogTitle>
                      <DialogDescription>Create a new road route</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Route Code</Label>
                        <Input placeholder="e.g., N1" />
                      </div>
                      <div>
                        <Label>Route Name</Label>
                        <Input placeholder="Enter route name" />
                      </div>
                      <div>
                        <Label>Route Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="National">National Highway</SelectItem>
                            <SelectItem value="Regional">Regional Road</SelectItem>
                            <SelectItem value="Urban">Urban Road</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button onClick={handleAddRoute} className="w-full">Create Route</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search routes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Route Code</TableHead>
                    <TableHead>Route Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Start Location</TableHead>
                    <TableHead>End Location</TableHead>
                    <TableHead>Total Length</TableHead>
                    <TableHead>Links</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {routes.map(route => (
                    <TableRow key={route.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="font-medium">{route.routeCode}</TableCell>
                      <TableCell>{route.name}</TableCell>
                      <TableCell>{route.type}</TableCell>
                      <TableCell>{route.startLocation}</TableCell>
                      <TableCell>{route.endLocation}</TableCell>
                      <TableCell>{route.totalLength}</TableCell>
                      <TableCell>{route.linkCount}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(route.status)}>
                          {route.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleRouteClick(route.id)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Links
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="w-4 h-4 mr-2" />
                              Details
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

                {/* Links Tab - moved to be part of boundary tabs */}
                <TabsContent value="links" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Road Links</CardTitle>
                  <CardDescription>
                    {selectedRoute 
                      ? `Links for route ${routes.find(r => r.id === selectedRoute)?.routeCode}`
                      : "Manage road link network"
                    }
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Dialog open={addLinkOpen} onOpenChange={setAddLinkOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Link
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Link</DialogTitle>
                        <DialogDescription>Create a new road link</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Start Node</Label>
                            <Input placeholder="e.g., N001" />
                          </div>
                          <div>
                            <Label>End Node</Label>
                            <Input placeholder="e.g., N002" />
                          </div>
                        </div>
                        <div>
                          <Label>Link Name</Label>
                          <Input placeholder="Enter link name" />
                        </div>
                        <div>
                          <Label>Route</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select route" />
                            </SelectTrigger>
                            <SelectContent>
                              {routes.map(r => (
                                <SelectItem key={r.id} value={r.id}>{r.routeCode} - {r.routeName}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Start Chainage (m)</Label>
                            <Input type="number" placeholder="0" />
                          </div>
                          <div>
                            <Label>End Chainage (m)</Label>
                            <Input type="number" placeholder="1000" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Length (m)</Label>
                            <Input type="number" placeholder="Auto-calculated" disabled />
                          </div>
                          <div>
                            <Label>Lanes</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select lanes" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="1">1</SelectItem>
                                <SelectItem value="2">2</SelectItem>
                                <SelectItem value="3">3</SelectItem>
                                <SelectItem value="4">4</SelectItem>
                                <SelectItem value="6">6</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div>
                          <Label>Status</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="active">Active</SelectItem>
                              <SelectItem value="under-construction">Under Construction</SelectItem>
                              <SelectItem value="planned">Planned</SelectItem>
                              <SelectItem value="inactive">Inactive</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button onClick={handleAddLink} className="w-full">Create Link</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search links..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Link Code</TableHead>
                    <TableHead>Route</TableHead>
                    <TableHead>Start Chainage</TableHead>
                    <TableHead>End Chainage</TableHead>
                    <TableHead>Length</TableHead>
                    <TableHead>Lanes</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLinks.map(link => {
                    const route = routes.find(r => r.id === link.routeId);
                    return (
                      <TableRow key={link.id} className="cursor-pointer hover:bg-muted/50">
                        <TableCell className="font-medium">{link.linkCode}</TableCell>
                        <TableCell>{route?.routeCode}</TableCell>
                        <TableCell>{link.startChainage}</TableCell>
                        <TableCell>{link.endChainage}</TableCell>
                        <TableCell>{link.length}</TableCell>
                        <TableCell>{link.lanes}</TableCell>
                        <TableCell>{link.status}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleLinkClick(link.id)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Sections
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <FileText className="w-4 h-4 mr-2" />
                                Details
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

                {/* Sections Tab - moved to be part of boundary tabs */}
                <TabsContent value="sections" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Road Sections</CardTitle>
                  <CardDescription>
                    {selectedGroupForFilter
                      ? `Sections for group ${groups.find(g => g.id === selectedGroupForFilter)?.name}`
                      : selectedLink 
                        ? `Sections for link ${links.find(l => l.id === selectedLink)?.linkCode}`
                        : "Manage road section network"
                    }
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button className="gap-2" onClick={() => setAddSectionOpen(true)}>
                    <Plus className="w-4 h-4" />
                    Add Section
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search sections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Section Code</TableHead>
                    <TableHead>Link</TableHead>
                    <TableHead>Route</TableHead>
                    <TableHead>Start Chainage</TableHead>
                    <TableHead>End Chainage</TableHead>
                    <TableHead>Length</TableHead>
                    <TableHead>Width</TableHead>
                    <TableHead>Surface Type</TableHead>
                    <TableHead>Culverts</TableHead>
                    <TableHead>Drains</TableHead>
                    <TableHead>Bridges</TableHead>
                    <TableHead>Last Survey</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSections.map(section => {
                    const link = links.find(l => l.id === section.linkId);
                    return (
                      <TableRow key={section.id} className="cursor-pointer hover:bg-muted/50">
                        <TableCell className="font-medium">{section.sectionCode}</TableCell>
                        <TableCell>{link?.linkCode}</TableCell>
                        <TableCell>{section.routeName}</TableCell>
                        <TableCell>{section.startChainage}</TableCell>
                        <TableCell>{section.endChainage}</TableCell>
                        <TableCell>{section.length}</TableCell>
                        <TableCell>{section.width}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={
                            section.surfaceType === "Asphalt" ? "bg-gray-100 text-gray-700" :
                            section.surfaceType === "Concrete" ? "bg-blue-100 text-blue-700" :
                            section.surfaceType === "Gravel" ? "bg-amber-100 text-amber-700" :
                            "bg-slate-100 text-slate-700"
                          }>
                            {section.surfaceType}
                          </Badge>
                        </TableCell>
                        <TableCell>{section.culverts || 0}</TableCell>
                        <TableCell>{section.drains || 0}</TableCell>
                        <TableCell>{section.bridges || 0}</TableCell>
                        <TableCell>{section.lastSurvey}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleSectionClick(section.id)}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Subsections
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleViewSurveyHistoryClick(section)}>
                                <BarChart3 className="w-4 h-4 mr-2" />
                                Survey History
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

                {/* Subsections Tab - moved to be part of boundary tabs */}
                <TabsContent value="subsections" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Road Subsections</CardTitle>
                  <CardDescription>
                    {selectedGroupForFilter
                      ? `Subsections for group ${groups.find(g => g.id === selectedGroupForFilter)?.name}`
                      : selectedSection 
                        ? `Subsections for section ${sections.find(s => s.id === selectedSection)?.sectionCode}`
                        : "Manage road subsection network"
                    }
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <BiggerModal open={addSubsectionOpen} onOpenChange={setAddSubsectionOpen}>
                    <BiggerModalTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Subsection
                      </Button>
                    </BiggerModalTrigger>
                    <BiggerModalContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
                      <BiggerModalHeader>
                        <BiggerModalTitle>Add New Subsection</BiggerModalTitle>
                        <BiggerModalDescription>
                          Subsections are created to divide a road section into smaller, homogeneous units so that condition, inventory, and maintenance decisions are more accurate.
                        </BiggerModalDescription>
                      </BiggerModalHeader>
                      <Tabs defaultValue="definition" className="space-y-4">
                        <TabsList className="grid w-full grid-cols-2">
                          <TabsTrigger value="definition">Definition</TabsTrigger>
                          <TabsTrigger value="photos">Photos</TabsTrigger>
                        </TabsList>

                        <TabsContent value="definition" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Subsection Code</Label>
                              <Input placeholder="e.g., SS001" />
                            </div>
                            <div>
                              <Label>Section</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select section" />
                                </SelectTrigger>
                                <SelectContent>
                                  {sections.map(s => (
                                    <SelectItem key={s.id} value={s.id}>{s.sectionCode}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Start Chainage (m)</Label>
                              <Input 
                                type="number" 
                                placeholder="0" 
                                value={startChainage || ''}
                                onChange={(e) => setStartChainage(parseFloat(e.target.value) || 0)}
                              />
                            </div>
                            <div>
                              <Label>End Chainage (m)</Label>
                              <Input 
                                type="number" 
                                placeholder="0" 
                                value={endChainage || ''}
                                onChange={(e) => setEndChainage(parseFloat(e.target.value) || 0)}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Length (km)</Label>
                              <Input 
                                type="number" 
                                placeholder="0" 
                                value={calculatedLength.toFixed(3)}
                                disabled
                                className="bg-gray-50"
                              />
                            </div>
                            <div>
                              <Label>Visual Inspection</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select rating" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="good">Good</SelectItem>
                                  <SelectItem value="fair">Fair</SelectItem>
                                  <SelectItem value="poor">Poor</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>IRI</Label>
                              <Input type="number" placeholder="0" />
                            </div>
                            <div>
                              <Label>Overall Rating</Label>
                              <Select>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select rating" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="good">Good</SelectItem>
                                  <SelectItem value="fair">Fair</SelectItem>
                                  <SelectItem value="poor">Poor</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Last Inspection Date</Label>
                              <Input type="date" />
                            </div>
                            <div>
                              <Label>Last Maintenance Date</Label>
                              <Input type="date" />
                            </div>
                          </div>

                          <div>
                            <Label>Notes</Label>
                            <textarea 
                              className="w-full min-h-[100px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
                              placeholder="Add any additional notes or observations about this subsection..."
                            />
                          </div>
                        </TabsContent>

                        <TabsContent value="photos" className="space-y-4">
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                            <input
                              type="file"
                              id="subsection-photo-upload"
                              className="hidden"
                              accept="image/*"
                              multiple
                              onChange={(e) => {
                                const files = Array.from(e.target.files || []);
                                if (files.length > 0) {
                                  toast.success(`${files.length} photo(s) uploaded successfully`);
                                }
                              }}
                            />
                            <label htmlFor="subsection-photo-upload" className="cursor-pointer">
                              <div className="flex flex-col items-center gap-2">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                  </svg>
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-700">Click to upload photos</p>
                                  <p className="text-xs text-gray-500 mt-1">or drag and drop</p>
                                  <p className="text-xs text-gray-400 mt-1">PNG, JPG, JPEG up to 10MB</p>
                                </div>
                              </div>
                            </label>
                          </div>

                          <div className="space-y-3">
                            <Label className="text-sm font-medium">Photo Categories</Label>
                            <div className="grid grid-cols-2 gap-3">
                              <Button variant="outline" size="sm" className="justify-start">
                                <span className="mr-2">📸</span> Overall View
                              </Button>
                              <Button variant="outline" size="sm" className="justify-start">
                                <span className="mr-2">🚧</span> Distress Close-up
                              </Button>
                              <Button variant="outline" size="sm" className="justify-start">
                                <span className="mr-2">🛣️</span> Surface Condition
                              </Button>
                              <Button variant="outline" size="sm" className="justify-start">
                                <span className="mr-2">💧</span> Drainage
                              </Button>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label className="text-sm font-medium">Uploaded Photos (0)</Label>
                            <div className="border rounded-lg p-4 bg-gray-50 text-center text-sm text-gray-500">
                              No photos uploaded yet
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                      
                      <BiggerModalFooter>
                        <BiggerModalClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </BiggerModalClose>
                        <Button onClick={handleAddSubsection}>Create Subsection</Button>
                      </BiggerModalFooter>
                    </BiggerModalContent>
                  </BiggerModal>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search subsections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subsection Code</TableHead>
                    <TableHead>Section</TableHead>
                    <TableHead>Start Chainage</TableHead>
                    <TableHead>End Chainage</TableHead>
                    <TableHead>Length</TableHead>
                    <TableHead>Visual Inspection</TableHead>
                    <TableHead>IRI</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Last Maintenance</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSubsections.map(subsection => {
                    const section = sections.find(s => s.id === subsection.sectionId);
                    return (
                      <TableRow key={subsection.id} className="cursor-pointer hover:bg-muted/50">
                        <TableCell className="font-medium">{subsection.subsectionCode}</TableCell>
                        <TableCell>{section?.sectionCode}</TableCell>
                        <TableCell>{subsection.startChainage}</TableCell>
                        <TableCell>{subsection.endChainage}</TableCell>
                        <TableCell>{subsection.length}</TableCell>
                        <TableCell>{subsection.visualInspection}</TableCell>
                        <TableCell>{subsection.iri}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getRatingColor(subsection.rating)}>
                            {subsection.rating}
                          </Badge>
                        </TableCell>
                        <TableCell>{subsection.lastMaintenance}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                View
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleViewDefectsClick(subsection)}>
                                <AlertTriangle className="w-4 h-4 mr-2" />
                                View Defects
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleViewMaintenanceHistoryClick(subsection)}>
                                <Construction className="w-4 h-4 mr-2" />
                                Maintenance History
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleViewConditionHistoryClick(subsection)}>
                                <FileText className="w-4 h-4 mr-2" />
                                Condition History
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Merge/Split Operations Tab */}
        <TabsContent value="merge-split" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Merge/Split Operations</CardTitle>
                  <CardDescription>Manage network topology changes</CardDescription>
                </div>
                <Dialog open={mergeSplitOpen} onOpenChange={setMergeSplitOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2">
                      <Plus className="w-4 h-4" />
                      New Operation
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create Merge/Split Operation</DialogTitle>
                      <DialogDescription>Request a network topology change</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Operation Type</Label>
                        <Select value={operationType} onValueChange={(val) => setOperationType(val as "merge" | "split")}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="merge">Merge</SelectItem>
                            <SelectItem value="split">Split</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Reason</Label>
                        <Input placeholder="Enter reason for operation" />
                      </div>
                      <Button onClick={handleMergeSplit} className="w-full">Submit Request</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Operation ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Source/Target</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Requested By</TableHead>
                    <TableHead>Request Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mergeSplitOperations.map(operation => (
                    <TableRow key={operation.id}>
                      <TableCell className="font-medium">{operation.id}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {operation.type === "merge" ? <GitMerge className="w-3 h-3 mr-1" /> : <Split className="w-3 h-3 mr-1" />}
                          {operation.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {operation.sourceSections?.join(", ") || "N/A"}
                          {operation.type === "merge" && operation.targetSection && (
                            <div className="text-muted-foreground">→ {operation.targetSection}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{operation.reason}</TableCell>
                      <TableCell>{operation.requestedBy}</TableCell>
                      <TableCell>{operation.requestDate}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(operation.status)}>
                          {operation.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            {operation.status === "pending" && (
                              <>
                                <DropdownMenuItem>
                                  <CheckCircle2 className="w-4 h-4 mr-2" />
                                  Approve
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <X className="w-4 h-4 mr-2" />
                                  Reject
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* View Region Dialog */}
      <Dialog open={viewRegionOpen} onOpenChange={setViewRegionOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>View Region Details</DialogTitle>
            <DialogDescription>
              Comprehensive information about {selectedRegion?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedRegion && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Region ID</Label>
                  <p className="font-mono text-sm mt-1">{selectedRegion.id}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Region Name</Label>
                  <p className="font-medium mt-1">{selectedRegion.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Routes</Label>
                  <p className="mt-1">{selectedRegion.routeCount}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-muted-foreground mb-2 block">Child Boundaries</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Districts</p>
                    <p className="text-lg font-semibold">
                      {boundaries.filter(b => b.type === "district" && b.parent === selectedRegion.id).length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Municipal Assemblies</p>
                    <p className="text-lg font-semibold">
                      {(() => {
                        const districtIds = boundaries.filter(b => b.type === "district" && b.parent === selectedRegion.id).map(d => d.id);
                        return boundaries.filter(b => b.type === "municipal" && districtIds.includes(b.parent || "")).length;
                      })()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-muted-foreground mb-3 block">Districts in this Region</Label>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {boundaries
                    .filter(b => b.type === "district" && b.parent === selectedRegion.id)
                    .map(district => (
                      <div key={district.id} className="p-3 border rounded-lg flex items-center justify-between hover:bg-muted/50">
                        <div>
                          <p className="font-medium">{district.name}</p>
                          <p className="text-sm text-muted-foreground">{district.id}</p>
                        </div>
                        <Badge variant="outline" className={getBoundaryTypeColor(district.type)}>
                          {district.type}
                        </Badge>
                      </div>
                    ))}
                  {boundaries.filter(b => b.type === "district" && b.parent === selectedRegion.id).length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">No districts in this region</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Region Dialog */}
      <Dialog open={editRegionOpen} onOpenChange={setEditRegionOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Edit Region</DialogTitle>
            <DialogDescription>
              Update information for {selectedRegion?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedRegion && (
            <div className="space-y-4">
              <div>
                <Label>Region ID</Label>
                <Input 
                  defaultValue={selectedRegion.id} 
                  disabled 
                  className="bg-muted"
                />
              </div>
              <div>
                <Label>Region Name</Label>
                <Input 
                  id="edit-region-name"
                  defaultValue={selectedRegion.name} 
                  placeholder="Enter region name"
                />
              </div>
              <div>
                <Label>Number of Routes</Label>
                <Input 
                  id="edit-region-routes"
                  type="number"
                  defaultValue={selectedRegion.routeCount} 
                  placeholder="Enter route count"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setEditRegionOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1"
                  onClick={handleUpdateRegion}
                >
                  Update Region
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Details Region Dialog */}
      <Dialog open={detailsRegionOpen} onOpenChange={setDetailsRegionOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detailed Region Information</DialogTitle>
            <DialogDescription>
              Complete details and statistics for {selectedRegion?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedRegion && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Basic Information
                </h3>
                <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Region ID</p>
                    <p className="font-mono text-sm font-medium">{selectedRegion.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedRegion.name}</p>
                  </div>
                </div>
              </div>

              {/* Road Network Statistics */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Network className="w-4 h-4" />
                  Road Network Statistics
                </h3>
                <div className="grid grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Routes</p>
                    <p className="text-2xl font-bold">{selectedRegion.routeCount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Links</p>
                    <p className="text-2xl font-bold">
                      {links.filter(l => {
                        const route = routes.find(r => r.id === l.routeId);
                        return route?.boundary === selectedRegion.id;
                      }).length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Sections</p>
                    <p className="text-2xl font-bold">
                      {sections.filter(s => {
                        const link = links.find(l => l.id === s.linkId);
                        const route = link ? routes.find(r => r.id === link.routeId) : null;
                        return route?.boundary === selectedRegion.id;
                      }).length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Child Boundaries */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  Administrative Subdivisions
                </h3>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">Districts</h4>
                      <Badge variant="outline">
                        {boundaries.filter(b => b.type === "district" && b.parent === selectedRegion.id).length} districts
                      </Badge>
                    </div>
                    <div className="max-h-40 overflow-y-auto space-y-2">
                      {boundaries
                        .filter(b => b.type === "district" && b.parent === selectedRegion.id)
                        .map(district => (
                          <div key={district.id} className="p-2 border rounded bg-background flex items-center justify-between text-sm">
                            <span className="font-medium">{district.name}</span>
                            <span className="text-muted-foreground">{district.id}</span>
                          </div>
                        ))}
                      {boundaries.filter(b => b.type === "district" && b.parent === selectedRegion.id).length === 0 && (
                        <p className="text-sm text-muted-foreground text-center py-2">No districts</p>
                      )}
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">Municipal Assemblies</h4>
                      <Badge variant="outline">
                        {(() => {
                          const districtIds = boundaries.filter(b => b.type === "district" && b.parent === selectedRegion.id).map(d => d.id);
                          return boundaries.filter(b => b.type === "municipal" && districtIds.includes(b.parent || "")).length;
                        })()} assemblies
                      </Badge>
                    </div>
                    <div className="max-h-40 overflow-y-auto space-y-2">
                      {(() => {
                        const districtIds = boundaries.filter(b => b.type === "district" && b.parent === selectedRegion.id).map(d => d.id);
                        const municipals = boundaries.filter(b => b.type === "municipal" && districtIds.includes(b.parent || ""));
                        return municipals.length > 0 ? (
                          municipals.map(municipal => (
                            <div key={municipal.id} className="p-2 border rounded bg-background flex items-center justify-between text-sm">
                              <span className="font-medium">{municipal.name}</span>
                              <span className="text-muted-foreground">{municipal.id}</span>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground text-center py-2">No municipal assemblies</p>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View District Dialog */}
      <Dialog open={viewDistrictOpen} onOpenChange={setViewDistrictOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>View District Details</DialogTitle>
            <DialogDescription>
              Comprehensive information about {selectedDistrict?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedDistrict && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">District ID</Label>
                  <p className="font-mono text-sm mt-1">{selectedDistrict.id}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">District Name</Label>
                  <p className="font-medium mt-1">{selectedDistrict.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Parent Region</Label>
                  <p className="mt-1">
                    {boundaries.find(r => r.id === selectedDistrict.parent)?.name || "-"}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Routes</Label>
                  <p className="mt-1">{selectedDistrict.routeCount}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Municipal Assemblies</Label>
                  <p className="text-lg font-semibold mt-1">
                    {boundaries.filter(b => b.type === "municipal" && b.parent === selectedDistrict.id).length}
                  </p>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-muted-foreground mb-3 block">Municipal Assemblies in this District</Label>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {boundaries
                    .filter(b => b.type === "municipal" && b.parent === selectedDistrict.id)
                    .map(municipal => (
                      <div key={municipal.id} className="p-3 border rounded-lg flex items-center justify-between hover:bg-muted/50">
                        <div>
                          <p className="font-medium">{municipal.name}</p>
                          <p className="text-sm text-muted-foreground">{municipal.id}</p>
                        </div>
                        <Badge variant="outline" className={getBoundaryTypeColor(municipal.type)}>
                          {municipal.type}
                        </Badge>
                      </div>
                    ))}
                  {boundaries.filter(b => b.type === "municipal" && b.parent === selectedDistrict.id).length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">No municipal assemblies in this district</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit District Dialog */}
      <Dialog open={editDistrictOpen} onOpenChange={setEditDistrictOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Edit District</DialogTitle>
            <DialogDescription>
              Update information for {selectedDistrict?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedDistrict && (
            <div className="space-y-4">
              <div>
                <Label>District ID</Label>
                <Input 
                  defaultValue={selectedDistrict.id} 
                  disabled 
                  className="bg-muted"
                />
              </div>
              <div>
                <Label>District Name</Label>
                <Input 
                  id="edit-district-name"
                  defaultValue={selectedDistrict.name} 
                  placeholder="Enter district name"
                />
              </div>
              <div>
                <Label>Parent Region</Label>
                <Select defaultValue={selectedDistrict.parent}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {boundaries
                      .filter(b => b.type === "region")
                      .map(region => (
                        <SelectItem key={region.id} value={region.id}>
                          {region.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Number of Routes</Label>
                <Input 
                  id="edit-district-routes"
                  type="number"
                  defaultValue={selectedDistrict.routeCount} 
                  placeholder="Enter route count"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setEditDistrictOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1"
                  onClick={handleUpdateDistrict}
                >
                  Update District
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Details District Dialog */}
      <Dialog open={detailsDistrictOpen} onOpenChange={setDetailsDistrictOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detailed District Information</DialogTitle>
            <DialogDescription>
              Complete details and statistics for {selectedDistrict?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedDistrict && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Basic Information
                </h3>
                <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/20">
                  <div>
                    <p className="text-sm text-muted-foreground">District ID</p>
                    <p className="font-mono text-sm font-medium">{selectedDistrict.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedDistrict.name}</p>
                  </div>
                </div>
              </div>

              {/* Hierarchy Information */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  Administrative Hierarchy
                </h3>
                <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Parent Region</p>
                    <p className="font-medium">
                      {boundaries.find(r => r.id === selectedDistrict.parent)?.name || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Municipal Assemblies</p>
                    <p className="text-lg font-semibold">
                      {boundaries.filter(b => b.type === "municipal" && b.parent === selectedDistrict.id).length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Road Network Statistics */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Network className="w-4 h-4" />
                  Road Network Statistics
                </h3>
                <div className="grid grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Routes</p>
                    <p className="text-2xl font-bold">{selectedDistrict.routeCount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Links</p>
                    <p className="text-2xl font-bold">
                      {links.filter(l => {
                        const route = routes.find(r => r.id === l.routeId);
                        return route?.boundary === selectedDistrict.id;
                      }).length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Sections</p>
                    <p className="text-2xl font-bold">
                      {sections.filter(s => {
                        const link = links.find(l => l.id === s.linkId);
                        const route = link ? routes.find(r => r.id === link.routeId) : null;
                        return route?.boundary === selectedDistrict.id;
                      }).length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Municipal Assemblies */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Municipal Assemblies
                </h3>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">Assemblies in this District</h4>
                    <Badge variant="outline">
                      {boundaries.filter(b => b.type === "municipal" && b.parent === selectedDistrict.id).length} assemblies
                    </Badge>
                  </div>
                  <div className="max-h-40 overflow-y-auto space-y-2">
                    {boundaries
                      .filter(b => b.type === "municipal" && b.parent === selectedDistrict.id)
                      .map(municipal => (
                        <div key={municipal.id} className="p-2 border rounded bg-background flex items-center justify-between text-sm">
                          <span className="font-medium">{municipal.name}</span>
                          <span className="text-muted-foreground">{municipal.id}</span>
                        </div>
                      ))}
                    {boundaries.filter(b => b.type === "municipal" && b.parent === selectedDistrict.id).length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-2">No municipal assemblies</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View Municipal Assembly Dialog */}
      <Dialog open={viewMunicipalOpen} onOpenChange={setViewMunicipalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>View Municipal Assembly Details</DialogTitle>
            <DialogDescription>
              Comprehensive information about {selectedMunicipal?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedMunicipal && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Assembly ID</Label>
                  <p className="font-mono text-sm mt-1">{selectedMunicipal.id}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Assembly Name</Label>
                  <p className="font-medium mt-1">{selectedMunicipal.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Parent District</Label>
                  <p className="mt-1">
                    {boundaries.find(d => d.id === selectedMunicipal.parent)?.name || "-"}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Parent Region</Label>
                  <p className="mt-1">
                    {(() => {
                      const district = boundaries.find(d => d.id === selectedMunicipal.parent);
                      return district ? (boundaries.find(r => r.id === district.parent)?.name || "-") : "-";
                    })()}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Routes</Label>
                  <p className="mt-1">{selectedMunicipal.routeCount}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <Label className="text-muted-foreground mb-3 block">Administrative Location</Label>
                <div className="p-4 border rounded-lg bg-muted/20">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-blue-50">Region</Badge>
                      <span className="text-sm">
                        {(() => {
                          const district = boundaries.find(d => d.id === selectedMunicipal.parent);
                          return district ? (boundaries.find(r => r.id === district.parent)?.name || "-") : "-";
                        })()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-green-50">District</Badge>
                      <span className="text-sm">
                        {boundaries.find(d => d.id === selectedMunicipal.parent)?.name || "-"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-purple-50">Municipal Assembly</Badge>
                      <span className="text-sm font-medium">{selectedMunicipal.name}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Municipal Assembly Dialog */}
      <Dialog open={editMunicipalOpen} onOpenChange={setEditMunicipalOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Edit Municipal Assembly</DialogTitle>
            <DialogDescription>
              Update information for {selectedMunicipal?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedMunicipal && (
            <div className="space-y-4">
              <div>
                <Label>Assembly ID</Label>
                <Input 
                  defaultValue={selectedMunicipal.id} 
                  disabled 
                  className="bg-muted"
                />
              </div>
              <div>
                <Label>Assembly Name</Label>
                <Input 
                  id="edit-municipal-name"
                  defaultValue={selectedMunicipal.name} 
                  placeholder="Enter municipal assembly name"
                />
              </div>
              <div>
                <Label>Parent District</Label>
                <Select defaultValue={selectedMunicipal.parent}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {boundaries
                      .filter(b => b.type === "district")
                      .map(district => (
                        <SelectItem key={district.id} value={district.id}>
                          {district.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Number of Routes</Label>
                <Input 
                  id="edit-municipal-routes"
                  type="number"
                  defaultValue={selectedMunicipal.routeCount} 
                  placeholder="Enter route count"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setEditMunicipalOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1"
                  onClick={handleUpdateMunicipal}
                >
                  Update Assembly
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Details Municipal Assembly Dialog */}
      <Dialog open={detailsMunicipalOpen} onOpenChange={setDetailsMunicipalOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detailed Municipal Assembly Information</DialogTitle>
            <DialogDescription>
              Complete details and statistics for {selectedMunicipal?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedMunicipal && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Basic Information
                </h3>
                <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Assembly ID</p>
                    <p className="font-mono text-sm font-medium">{selectedMunicipal.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedMunicipal.name}</p>
                  </div>
                </div>
              </div>

              {/* Hierarchy Information */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  Administrative Hierarchy
                </h3>
                <div className="p-4 border rounded-lg bg-muted/20">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded bg-background">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="bg-blue-50">Region</Badge>
                        <span className="font-medium">
                          {(() => {
                            const district = boundaries.find(d => d.id === selectedMunicipal.parent);
                            const region = district ? boundaries.find(r => r.id === district.parent) : null;
                            return region?.name || "-";
                          })()}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {(() => {
                          const district = boundaries.find(d => d.id === selectedMunicipal.parent);
                          const region = district ? boundaries.find(r => r.id === district.parent) : null;
                          return region?.id || "-";
                        })()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded bg-background">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="bg-green-50">District</Badge>
                        <span className="font-medium">
                          {boundaries.find(d => d.id === selectedMunicipal.parent)?.name || "-"}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {boundaries.find(d => d.id === selectedMunicipal.parent)?.id || "-"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded bg-primary/5">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="bg-purple-50">Municipal Assembly</Badge>
                        <span className="font-semibold">{selectedMunicipal.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{selectedMunicipal.id}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Road Network Statistics */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Network className="w-4 h-4" />
                  Road Network Statistics
                </h3>
                <div className="grid grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Routes</p>
                    <p className="text-2xl font-bold">{selectedMunicipal.routeCount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Links</p>
                    <p className="text-2xl font-bold">
                      {links.filter(l => {
                        const route = routes.find(r => r.id === l.routeId);
                        return route?.boundary === selectedMunicipal.id;
                      }).length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Sections</p>
                    <p className="text-2xl font-bold">
                      {sections.filter(s => {
                        const link = links.find(l => l.id === s.linkId);
                        const route = link ? routes.find(r => r.id === link.routeId) : null;
                        return route?.boundary === selectedMunicipal.id;
                      }).length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Proceed Dialog */}
      <AlertDialog open={showProceedDialog} onOpenChange={setShowProceedDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Continue Adding?</AlertDialogTitle>
            <AlertDialogDescription>
              {proceedAction === "link" && "Would you like to add a link to this route?"}
              {proceedAction === "section" && "Would you like to add a section to this link?"}
              {proceedAction === "subsection" && "Would you like to add a subsection to this section?"}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleProceedNo}>No, I'm done</AlertDialogCancel>
            <AlertDialogAction onClick={handleProceedYes}>Yes, continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Add Sections to Group Dialog */}
      <Dialog open={addSectionsToGroupOpen} onOpenChange={setAddSectionsToGroupOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Sections to Group</DialogTitle>
            <DialogDescription>
              Select sections to add to {groups.find(g => g.id === selectedGroup)?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search sections..."
                value={groupSearchQuery}
                onChange={(e) => setGroupSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="max-h-96 overflow-y-auto space-y-2 border rounded-lg p-4">
              {selectedGroup && filteredAvailableSections(selectedGroup).map(section => (
                <div
                  key={section.id}
                  className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer"
                  onClick={() => toggleSectionSelection(section.id)}
                >
                  <Checkbox
                    checked={selectedSectionsForGroup.includes(section.id)}
                    onCheckedChange={() => toggleSectionSelection(section.id)}
                  />
                  <div className="flex-1">
                    <div className="font-medium">{section.sectionCode}</div>
                    <div className="text-sm text-muted-foreground">
                      {section.routeName} • {section.length}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setAddSectionsToGroupOpen(false);
                  setSelectedSectionsForGroup([]);
                  setGroupSearchQuery("");
                }}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                disabled={selectedSectionsForGroup.length === 0}
                onClick={() => {
                  if (selectedGroup) {
                    handleAddSectionsToGroup(selectedGroup, selectedSectionsForGroup);
                  }
                }}
              >
                Add {selectedSectionsForGroup.length} Section(s)
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Transfer Sections Dialog */}
      <Dialog open={transferSectionsOpen} onOpenChange={setTransferSectionsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Transfer Sections</DialogTitle>
            <DialogDescription>
              Transfer sections from {groups.find(g => g.id === selectedGroup)?.name} to another group
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Target Group</Label>
              <Select value={targetGroup} onValueChange={setTargetGroup}>
                <SelectTrigger>
                  <SelectValue placeholder="Select target group" />
                </SelectTrigger>
                <SelectContent>
                  {groups.filter(g => g.id !== selectedGroup).map(g => (
                    <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="max-h-96 overflow-y-auto space-y-2 border rounded-lg p-4">
              {selectedGroup && groups.find(g => g.id === selectedGroup)?.sectionIds.map(sectionId => {
                const section = sections.find(s => s.id === sectionId);
                if (!section) return null;
                return (
                  <div
                    key={sectionId}
                    className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer"
                    onClick={() => toggleSectionSelection(sectionId)}
                  >
                    <Checkbox
                      checked={selectedSectionsForGroup.includes(sectionId)}
                      onCheckedChange={() => toggleSectionSelection(sectionId)}
                    />
                    <div className="flex-1">
                      <div className="font-medium">{section.sectionCode}</div>
                      <div className="text-sm text-muted-foreground">
                        {section.routeName} • {section.length}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setTransferSectionsOpen(false);
                  setSelectedSectionsForGroup([]);
                  setTargetGroup("");
                }}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                disabled={selectedSectionsForGroup.length === 0 || !targetGroup}
                onClick={() => {
                  if (selectedGroup && targetGroup) {
                    handleTransferSections(selectedGroup, targetGroup, selectedSectionsForGroup);
                  }
                }}
              >
                Transfer {selectedSectionsForGroup.length} Section(s)
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Section Details Dialog */}
      <SectionDetailsDialog
        open={sectionDetailsOpen}
        onOpenChange={setSectionDetailsOpen}
        section={selectedSectionForDetails}
        mode="view"
      />

      {/* Defects Dialog */}
      {selectedSubsectionForDefects && (
        <DefectsDialog
          open={defectsDialogOpen}
          onOpenChange={setDefectsDialogOpen}
          subsection={selectedSubsectionForDefects}
          defects={defects.filter(d => d.subsectionId === selectedSubsectionForDefects.id)}
        />
      )}

      {/* Maintenance History Dialog */}
      {selectedSubsectionForMaintenance && (
        <MaintenanceHistoryDialog
          open={maintenanceHistoryDialogOpen}
          onOpenChange={setMaintenanceHistoryDialogOpen}
          subsection={selectedSubsectionForMaintenance}
          maintenanceRecords={maintenanceRecords.filter(m => m.subsectionId === selectedSubsectionForMaintenance.id)}
        />
      )}

      {/* Condition History Dialog */}
      {selectedSubsectionForCondition && (
        <ConditionHistoryDialog
          open={conditionHistoryDialogOpen}
          onOpenChange={setConditionHistoryDialogOpen}
          subsection={selectedSubsectionForCondition}
        />
      )}

      {/* Survey History Dialog */}
      {selectedSectionForSurvey && (
        <SurveyHistoryDialog
          open={surveyHistoryDialogOpen}
          onOpenChange={setSurveyHistoryDialogOpen}
          section={selectedSectionForSurvey}
          surveyRecords={surveyRecords.filter(s => s.sectionId === selectedSectionForSurvey.id)}
        />
      )}

      {/* Add Section Modal */}
      <AddSection
        open={addSectionOpen}
        onOpenChange={setAddSectionOpen}
      />
    </div>
  );
}
