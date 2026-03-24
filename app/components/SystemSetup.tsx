import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Settings,
  Plus,
  Search,
  Edit,
  Trash2,
  Save,
  X,
  Building2,
  MapPin,
  FolderTree,
  Tag,
  Calendar,
  CheckCircle2,
  XCircle,
  Database,
  Server,
  HardDrive,
  Cog,
  FileText,
  AlertTriangle,
  Download,
  Upload,
  RotateCcw,
  Activity,
  Globe,
  Sliders,
  CircleDot,
  Droplet,
  Construction,
  Ruler,
  Layers,
  Shield,
  BarChart3,
  Waves,
  Box,
  Triangle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "./ui/utils";
import { Badge } from "./ui/badge";
import { GlobalSidebar, GlobalSidebarItem } from "./GlobalSidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";
import { GlobalBreadcrumb, type BreadcrumbItem } from "./GlobalBreadcrumb";

interface SystemSetupProps {
  onNavigate: (page: string) => void;
}

interface Region {
  id: string;
  code: string;
  name: string;
  description: string;
  capital: string;
  districts: number;
  roadLength: number;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface District {
  id: string;
  code: string;
  name: string;
  region: string;
  description: string;
  roadLength: number;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface MunicipalAssembly {
  id: string;
  code: string;
  name: string;
  type: "Metropolitan" | "Municipal" | "District";
  district: string;
  region: string;
  description: string;
  roadLength: number;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface RoadClass {
  id: string;
  code: string;
  name: string;
  description: string;
  color: string;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface SurfaceType {
  id: string;
  code: string;
  name: string;
  description: string;
  unitCost: number;
  lifespan: number;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface SystemParameter {
  id: string;
  category: string;
  parameter: string;
  value: string;
  dataType: string;
  description: string;
  lastModified: string;
}

interface CulvertType {
  id: string;
  code: string;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface CulvertSize {
  id: string;
  code: string;
  name: string;
  diameter: string;
  shapeCode: string;
  unitCost: number;
  description: string;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface CulvertMaterial {
  id: string;
  code: string;
  name: string;
  description: string;
  unitCost: number;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface CulvertDefect {
  id: string;
  code: string;
  name: string;
  description: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  status: "Active" | "Inactive";
  createdDate: string;
}

interface CulvertElement {
  id: string;
  code: string;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface DrainType {
  id: string;
  code: string;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface DrainMaterial {
  id: string;
  code: string;
  name: string;
  description: string;
  unitCost: number;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface DrainDefect {
  id: string;
  code: string;
  name: string;
  description: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  status: "Active" | "Inactive";
  createdDate: string;
}

interface DrainElement {
  id: string;
  code: string;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface BridgeType {
  id: string;
  code: string;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface BridgeMaterial {
  id: string;
  code: string;
  name: string;
  description: string;
  unitCost: number;
  status: "Active" | "Inactive";
  createdDate: string;
}

interface BridgeDefect {
  id: string;
  code: string;
  name: string;
  description: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  status: "Active" | "Inactive";
  createdDate: string;
}

interface BridgeElement {
  id: string;
  code: string;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  createdDate: string;
}

type SystemSetupSection = "general" | "geographic" | "road-attributes" | "culvert" | "drains" | "bridges" | "system-config";

export function SystemSetup({ onNavigate }: SystemSetupProps) {
  const [currentSection, setCurrentSection] = useState<SystemSetupSection>("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedShapeFilter, setSelectedShapeFilter] = useState<string | null>(null);
  const [culvertActiveTab, setCulvertActiveTab] = useState("type");
  const [drainsActiveTab, setDrainsActiveTab] = useState("type");
  const [bridgesActiveTab, setBridgesActiveTab] = useState("type");

  // Dialog states
  const [regionDialogOpen, setRegionDialogOpen] = useState(false);
  const [districtDialogOpen, setDistrictDialogOpen] = useState(false);
  const [municipalAssemblyDialogOpen, setMunicipalAssemblyDialogOpen] = useState(false);
  const [roadClassDialogOpen, setRoadClassDialogOpen] = useState(false);
  const [surfaceTypeDialogOpen, setSurfaceTypeDialogOpen] = useState(false);
  const [parameterDialogOpen, setParameterDialogOpen] = useState(false);

  const [editingRegion, setEditingRegion] = useState<Region | null>(null);
  const [editingDistrict, setEditingDistrict] = useState<District | null>(null);
  const [editingMunicipalAssembly, setEditingMunicipalAssembly] = useState<MunicipalAssembly | null>(null);
  const [editingRoadClass, setEditingRoadClass] = useState<RoadClass | null>(null);
  const [editingSurfaceType, setEditingSurfaceType] = useState<SurfaceType | null>(null);
  const [editingParameter, setEditingParameter] = useState<SystemParameter | null>(null);

  // Sample data
  const [regions, setRegions] = useState<Region[]>([
    {
      id: "R001",
      code: "GA",
      name: "Greater Accra",
      description: "Greater Accra Region",
      capital: "Accra",
      districts: 29,
      roadLength: 2450,
      status: "Active",
      createdDate: "2024-01-15"
    },
    {
      id: "R002",
      code: "AS",
      name: "Ashanti",
      description: "Ashanti Region",
      capital: "Kumasi",
      districts: 43,
      roadLength: 4200,
      status: "Active",
      createdDate: "2024-01-15"
    },
    {
      id: "R003",
      code: "WR",
      name: "Western",
      description: "Western Region",
      capital: "Sekondi-Takoradi",
      districts: 22,
      roadLength: 3100,
      status: "Active",
      createdDate: "2024-01-15"
    },
  ]);

  const [districts, setDistricts] = useState<District[]>([
    {
      id: "D001",
      code: "GA-ACC",
      name: "Accra Metropolitan",
      region: "Greater Accra",
      description: "Accra Metropolitan District",
      roadLength: 850,
      status: "Active",
      createdDate: "2024-01-20"
    },
    {
      id: "D002",
      code: "GA-TEM",
      name: "Tema Metropolitan",
      region: "Greater Accra",
      description: "Tema Metropolitan District",
      roadLength: 320,
      status: "Active",
      createdDate: "2024-01-20"
    },
  ]);

  const [municipalAssemblies, setMunicipalAssemblies] = useState<MunicipalAssembly[]>([
    {
      id: "MA001",
      code: "GA-ACC-MET",
      name: "Accra Metropolitan Assembly",
      type: "Metropolitan",
      district: "Accra Metropolitan",
      region: "Greater Accra",
      description: "Accra Metropolitan Assembly",
      roadLength: 850,
      status: "Active",
      createdDate: "2024-01-20"
    },
    {
      id: "MA002",
      code: "GA-TEM-MET",
      name: "Tema Metropolitan Assembly",
      type: "Metropolitan",
      district: "Tema Metropolitan",
      region: "Greater Accra",
      description: "Tema Metropolitan Assembly",
      roadLength: 320,
      status: "Active",
      createdDate: "2024-01-20"
    },
  ]);

  const [roadClasses, setRoadClasses] = useState<RoadClass[]>([
    {
      id: "RC001",
      code: "NH",
      name: "National Highway",
      description: "Primary trunk roads connecting major cities",
      color: "#FF5722",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "RC002",
      code: "AR",
      name: "Arterial Road",
      description: "Regional roads connecting districts",
      color: "#2196F3",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "RC003",
      code: "CR",
      name: "Collector Road",
      description: "Roads collecting traffic from local roads",
      color: "#4CAF50",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [surfaceTypes, setSurfaceTypes] = useState<SurfaceType[]>([
    {
      id: "ST001",
      code: "AC",
      name: "Asphalt Concrete",
      description: "Hot mix asphalt pavement",
      unitCost: 85.50,
      lifespan: 15,
      status: "Active",
      createdDate: "2024-01-12"
    },
    {
      id: "ST002",
      code: "CC",
      name: "Cement Concrete",
      description: "Portland cement concrete pavement",
      unitCost: 125.00,
      lifespan: 25,
      status: "Active",
      createdDate: "2024-01-12"
    },
    {
      id: "ST003",
      code: "GR",
      name: "Gravel",
      description: "Compacted gravel surface",
      unitCost: 25.00,
      lifespan: 5,
      status: "Active",
      createdDate: "2024-01-12"
    },
  ]);

  const [systemParameters, setSystemParameters] = useState<SystemParameter[]>([
    {
      id: "SP001",
      category: "PCI Thresholds",
      parameter: "Good Condition Minimum",
      value: "70",
      dataType: "Number",
      description: "Minimum PCI value for good pavement condition",
      lastModified: "2024-03-10"
    },
    {
      id: "SP002",
      category: "PCI Thresholds",
      parameter: "Fair Condition Minimum",
      value: "40",
      dataType: "Number",
      description: "Minimum PCI value for fair pavement condition",
      lastModified: "2024-03-10"
    },
    {
      id: "SP003",
      category: "Analysis Settings",
      parameter: "Default Analysis Period",
      value: "5",
      dataType: "Number",
      description: "Default multi-year analysis period in years",
      lastModified: "2024-03-08"
    },
    {
      id: "SP004",
      category: "Budget Settings",
      parameter: "Currency Symbol",
      value: "GHS",
      dataType: "Text",
      description: "Default currency symbol for budget calculations",
      lastModified: "2024-02-15"
    },
  ]);

  const [culvertTypes, setCulvertTypes] = useState<CulvertType[]>([
    {
      id: "CT001",
      code: "BOX",
      name: "Box Culvert",
      description: "Rectangular box-shaped culvert structure",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "CT002",
      code: "PIPE",
      name: "Pipe Culvert",
      description: "Circular pipe culvert",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [culvertSizes, setCulvertSizes] = useState<CulvertSize[]>([
    {
      id: "CS001",
      code: "300MM",
      name: "300mm",
      diameter: "300mm",
      shapeCode: "PIPE",
      unitCost: 125.50,
      description: "300mm diameter culvert",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "CS002",
      code: "450MM",
      name: "450mm",
      diameter: "450mm",
      shapeCode: "PIPE",
      unitCost: 185.75,
      description: "450mm diameter culvert",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "CS003",
      code: "600MM",
      name: "600mm",
      diameter: "600mm",
      shapeCode: "PIPE",
      unitCost: 245.00,
      description: "600mm diameter culvert",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "CS004",
      code: "900MM",
      name: "900mm",
      diameter: "900mm",
      shapeCode: "BOX",
      unitCost: 425.00,
      description: "900mm diameter culvert",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "CS005",
      code: "1200MM",
      name: "1200mm",
      diameter: "1200mm",
      shapeCode: "BOX",
      unitCost: 580.00,
      description: "1200mm box culvert",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [culvertMaterials, setCulvertMaterials] = useState<CulvertMaterial[]>([
    {
      id: "CM001",
      code: "RCC",
      name: "Reinforced Concrete",
      description: "Reinforced cement concrete",
      unitCost: 450.00,
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "CM002",
      code: "HDPE",
      name: "HDPE Pipe",
      description: "High-density polyethylene pipe",
      unitCost: 180.00,
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [culvertDefects, setCulvertDefects] = useState<CulvertDefect[]>([
    {
      id: "CD001",
      code: "CRK",
      name: "Cracking",
      description: "Structural cracks in culvert",
      severity: "High",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "CD002",
      code: "BLK",
      name: "Blockage",
      description: "Debris blocking culvert",
      severity: "Medium",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [culvertElements, setCulvertElements] = useState<CulvertElement[]>([
    {
      id: "CE001",
      code: "BRL",
      name: "Barrel",
      description: "Main culvert barrel structure",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "CE002",
      code: "HDW",
      name: "Headwall",
      description: "Culvert headwall structure",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [drainTypes, setDrainTypes] = useState<DrainType[]>([
    {
      id: "DT001",
      code: "OPEN",
      name: "Open Drain",
      description: "Open channel drainage system",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "DT002",
      code: "COVD",
      name: "Covered Drain",
      description: "Covered drainage channel",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [drainMaterials, setDrainMaterials] = useState<DrainMaterial[]>([
    {
      id: "DM001",
      code: "CONC",
      name: "Concrete",
      description: "Precast or cast-in-place concrete",
      unitCost: 120.00,
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "DM002",
      code: "MSNR",
      name: "Masonry",
      description: "Stone or brick masonry",
      unitCost: 85.00,
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [drainDefects, setDrainDefects] = useState<DrainDefect[]>([
    {
      id: "DD001",
      code: "SILT",
      name: "Siltation",
      description: "Accumulation of silt and sediment",
      severity: "Medium",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "DD002",
      code: "ERO",
      name: "Erosion",
      description: "Erosion of drain structure",
      severity: "High",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [drainElements, setDrainElements] = useState<DrainElement[]>([
    {
      id: "DE001",
      code: "CHN",
      name: "Channel",
      description: "Main drainage channel",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "DE002",
      code: "GRT",
      name: "Grate",
      description: "Drain cover grate",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [bridgeTypes, setBridgeTypes] = useState<BridgeType[]>([
    {
      id: "BT001",
      code: "BEAM",
      name: "Beam Bridge",
      description: "Simple beam bridge structure",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "BT002",
      code: "ARCH",
      name: "Arch Bridge",
      description: "Arch-type bridge structure",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [bridgeMaterials, setBridgeMaterials] = useState<BridgeMaterial[]>([
    {
      id: "BM001",
      code: "STEEL",
      name: "Structural Steel",
      description: "Steel girders and beams",
      unitCost: 850.00,
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "BM002",
      code: "PSC",
      name: "Prestressed Concrete",
      description: "Prestressed concrete beams",
      unitCost: 620.00,
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [bridgeDefects, setBridgeDefects] = useState<BridgeDefect[]>([
    {
      id: "BD001",
      code: "SPALL",
      name: "Spalling",
      description: "Concrete spalling and delamination",
      severity: "High",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "BD002",
      code: "CORR",
      name: "Corrosion",
      description: "Steel reinforcement corrosion",
      severity: "Critical",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  const [bridgeElements, setBridgeElements] = useState<BridgeElement[]>([
    {
      id: "BE001",
      code: "DECK",
      name: "Deck",
      description: "Bridge deck structure",
      status: "Active",
      createdDate: "2024-01-10"
    },
    {
      id: "BE002",
      code: "PIER",
      name: "Pier",
      description: "Bridge pier support",
      status: "Active",
      createdDate: "2024-01-10"
    },
  ]);

  // Show more state for tabs with longer content
  const [showMoreStates, setShowMoreStates] = useState<Record<string, boolean>>({
    'sediment-level': false,
    'waterflow': false,
    'condition': false,
    'headwall-type': false,
    'wingwall-type': false,
    'severity-level': false,
  });

  const toggleShowMore = (tab: string) => {
    setShowMoreStates(prev => ({ ...prev, [tab]: !prev[tab] }));
  };

  const sidebarItems: GlobalSidebarItem[] = [
    {
      id: "general",
      label: "General Settings",
      icon: Settings,
    },
    {
      id: "geographic",
      label: "Administrative Boundaries",
      icon: MapPin,
    },
    {
      id: "road-attributes",
      label: "Road Attributes",
      icon: FolderTree,
    },
    {
      id: "culvert",
      label: "Culvert",
      icon: CircleDot,
    },
    {
      id: "drains",
      label: "Drains",
      icon: Droplet,
    },
    {
      id: "bridges",
      label: "Bridges",
      icon: Construction,
    },
    {
      id: "system-config",
      label: "System Configuration",
      icon: Sliders,
    },
  ];

  // Breadcrumb helper functions
  const getSectionLabel = (section: SystemSetupSection): string => {
    const labels: Record<SystemSetupSection, string> = {
      "general": "General Settings",
      "geographic": "Administrative Boundaries",
      "road-attributes": "Road Attributes",
      "culvert": "Culvert",
      "drains": "Drains",
      "bridges": "Bridges",
      "system-config": "System Configuration"
    };
    return labels[section];
  };

  const getTabLabel = (tab: string): string => {
    const labels: Record<string, string> = {
      "type": "Shape",
      "sizes": "Sizes",
      "material": "Material",
      "defects": "Defects",
      "element": "Element",
      "cover-type": "Cover Type",
      "sediment-level": "Sediment Level",
      "waterflow": "Waterflow",
      "condition": "Condition",
      "headwall-type": "Headwall Type",
      "wingwall-type": "Wingwall Type",
      "severity-level": "Severity Level"
    };
    return labels[tab] || tab;
  };

  const getBreadcrumbItems = (): BreadcrumbItem[] => {
    const items: BreadcrumbItem[] = [];
    
    // Add section breadcrumb for infrastructure sections
    if (["culvert", "drains", "bridges"].includes(currentSection)) {
      items.push({
        id: currentSection,
        name: getSectionLabel(currentSection),
        type: "section",
        icon: currentSection === "culvert" ? <CircleDot className="w-4 h-4" /> :
              currentSection === "drains" ? <Droplet className="w-4 h-4" /> :
              <Construction className="w-4 h-4" />
      });

      // Add tab breadcrumb based on section
      if (currentSection === "culvert" && culvertActiveTab) {
        items.push({
          id: culvertActiveTab,
          name: getTabLabel(culvertActiveTab),
          type: "tab",
          icon: culvertActiveTab === "type" ? <Tag className="w-4 h-4" /> :
                culvertActiveTab === "sizes" ? <Ruler className="w-4 h-4" /> :
                culvertActiveTab === "material" ? <HardDrive className="w-4 h-4" /> :
                culvertActiveTab === "defects" ? <AlertTriangle className="w-4 h-4" /> :
                culvertActiveTab === "element" ? <Database className="w-4 h-4" /> :
                culvertActiveTab === "cover-type" ? <Layers className="w-4 h-4" /> :
                culvertActiveTab === "sediment-level" ? <BarChart3 className="w-4 h-4" /> :
                culvertActiveTab === "waterflow" ? <Waves className="w-4 h-4" /> :
                culvertActiveTab === "condition" ? <Activity className="w-4 h-4" /> :
                culvertActiveTab === "headwall-type" ? <Box className="w-4 h-4" /> :
                culvertActiveTab === "wingwall-type" ? <Triangle className="w-4 h-4" /> :
                culvertActiveTab === "severity-level" ? <AlertCircle className="w-4 h-4" /> :
                <Database className="w-4 h-4" />
        });
      } else if (currentSection === "drains" && drainsActiveTab) {
        items.push({
          id: drainsActiveTab,
          name: getTabLabel(drainsActiveTab),
          type: "tab",
          icon: drainsActiveTab === "type" ? <Tag className="w-4 h-4" /> :
                drainsActiveTab === "material" ? <HardDrive className="w-4 h-4" /> :
                drainsActiveTab === "defects" ? <AlertTriangle className="w-4 h-4" /> :
                <Database className="w-4 h-4" />
        });
      } else if (currentSection === "bridges" && bridgesActiveTab) {
        items.push({
          id: bridgesActiveTab,
          name: getTabLabel(bridgesActiveTab),
          type: "tab",
          icon: bridgesActiveTab === "type" ? <Tag className="w-4 h-4" /> :
                bridgesActiveTab === "material" ? <HardDrive className="w-4 h-4" /> :
                bridgesActiveTab === "defects" ? <AlertTriangle className="w-4 h-4" /> :
                <Database className="w-4 h-4" />
        });
      }
    }
    
    return items;
  };

  const getBreadcrumbLabel = (type: string): string => {
    if (type === "section") return "Section";
    if (type === "tab") return "Tab";
    return type;
  };

  const handleBreadcrumbItemClick = (index: number, item: BreadcrumbItem) => {
    if (item.type === "section") {
      setCurrentSection(item.id as SystemSetupSection);
      if (item.id === "culvert") {
        setCulvertActiveTab("type");
        setSelectedShapeFilter(null);
      } else if (item.id === "drains") {
        setDrainsActiveTab("type");
      } else if (item.id === "bridges") {
        setBridgesActiveTab("type");
      }
    } else if (item.type === "tab") {
      if (currentSection === "culvert") {
        setCulvertActiveTab(item.id);
        if (item.id === "type") {
          setSelectedShapeFilter(null);
        }
      } else if (currentSection === "drains") {
        setDrainsActiveTab(item.id);
      } else if (currentSection === "bridges") {
        setBridgesActiveTab(item.id);
      }
    }
  };

  const handleBreadcrumbClear = () => {
    if (currentSection === "culvert") {
      setCulvertActiveTab("type");
      setSelectedShapeFilter(null);
    } else if (currentSection === "drains") {
      setDrainsActiveTab("type");
    } else if (currentSection === "bridges") {
      setBridgesActiveTab("type");
    }
  };

  const handleAddRegion = () => {
    setEditingRegion(null);
    setRegionDialogOpen(true);
  };

  const handleEditRegion = (region: Region) => {
    setEditingRegion(region);
    setRegionDialogOpen(true);
  };

  const handleDeleteRegion = (id: string) => {
    setRegions(prev => prev.filter(r => r.id !== id));
    toast.success("Region deleted successfully");
  };

  const handleSaveRegion = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success(editingRegion ? "Region updated successfully" : "Region created successfully");
      setRegionDialogOpen(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleAddDistrict = () => {
    setEditingDistrict(null);
    setDistrictDialogOpen(true);
  };

  const handleEditDistrict = (district: District) => {
    setEditingDistrict(district);
    setDistrictDialogOpen(true);
  };

  const handleDeleteDistrict = (id: string) => {
    setDistricts(prev => prev.filter(d => d.id !== id));
    toast.success("District deleted successfully");
  };

  const handleSaveDistrict = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success(editingDistrict ? "District updated successfully" : "District created successfully");
      setDistrictDialogOpen(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleAddMunicipalAssembly = () => {
    setEditingMunicipalAssembly(null);
    setMunicipalAssemblyDialogOpen(true);
  };

  const handleEditMunicipalAssembly = (municipalAssembly: MunicipalAssembly) => {
    setEditingMunicipalAssembly(municipalAssembly);
    setMunicipalAssemblyDialogOpen(true);
  };

  const handleDeleteMunicipalAssembly = (id: string) => {
    setMunicipalAssemblies(prev => prev.filter(ma => ma.id !== id));
    toast.success("Municipal Assembly deleted successfully");
  };

  const handleSaveMunicipalAssembly = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success(editingMunicipalAssembly ? "Municipal Assembly updated successfully" : "Municipal Assembly created successfully");
      setMunicipalAssemblyDialogOpen(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleAddRoadClass = () => {
    setEditingRoadClass(null);
    setRoadClassDialogOpen(true);
  };

  const handleEditRoadClass = (roadClass: RoadClass) => {
    setEditingRoadClass(roadClass);
    setRoadClassDialogOpen(true);
  };

  const handleDeleteRoadClass = (id: string) => {
    setRoadClasses(prev => prev.filter(rc => rc.id !== id));
    toast.success("Road class deleted successfully");
  };

  const handleSaveRoadClass = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success(editingRoadClass ? "Road class updated successfully" : "Road class created successfully");
      setRoadClassDialogOpen(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleAddSurfaceType = () => {
    setEditingSurfaceType(null);
    setSurfaceTypeDialogOpen(true);
  };

  const handleEditSurfaceType = (surfaceType: SurfaceType) => {
    setEditingSurfaceType(surfaceType);
    setSurfaceTypeDialogOpen(true);
  };

  const handleDeleteSurfaceType = (id: string) => {
    setSurfaceTypes(prev => prev.filter(st => st.id !== id));
    toast.success("Surface type deleted successfully");
  };

  const handleSaveSurfaceType = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success(editingSurfaceType ? "Surface type updated successfully" : "Surface type created successfully");
      setSurfaceTypeDialogOpen(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleEditParameter = (parameter: SystemParameter) => {
    setEditingParameter(parameter);
    setParameterDialogOpen(true);
  };

  const handleSaveParameter = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Parameter updated successfully");
      setParameterDialogOpen(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleBackupDatabase = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Database backup created", {
        description: "Backup saved as backup_2026-03-16.sql"
      });
      setIsLoading(false);
    }, 2000);
  };

  const handleRestoreDatabase = () => {
    toast.warning("Database restore", {
      description: "Please select a backup file to restore"
    });
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <Card className="border-blue-200">
        <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <Settings className="size-5 text-blue-700" />
            System Information
          </CardTitle>
          <CardDescription>View and manage system details</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <Label className="text-sm text-muted-foreground">System Name</Label>
              <p className="font-medium mt-1">Web Integrated Road Asset Management System</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Version</Label>
              <p className="font-medium mt-1">2.5.0</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Organization</Label>
              <p className="font-medium mt-1">Ghana Highway Authority</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">License Type</Label>
              <p className="font-medium mt-1">Enterprise</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Last Updated</Label>
              <p className="font-medium mt-1">March 10, 2026</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Server Status</Label>
              <Badge className="bg-green-600">Online</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-blue-200">
        <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <Database className="size-5 text-blue-700" />
            Database Management
          </CardTitle>
          <CardDescription>Backup and restore system data</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <Button
              onClick={handleBackupDatabase}
              disabled={isLoading}
              className="bg-[#525468] hover:bg-[#424356] gap-2"
            >
              {isLoading ? (
                <>
                  <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating Backup...
                </>
              ) : (
                <>
                  <Download className="size-4" />
                  Backup Database
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={handleRestoreDatabase}
              className="gap-2"
            >
              <Upload className="size-4" />
              Restore Database
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Last backup: March 15, 2026 at 11:30 PM
          </p>
        </CardContent>
      </Card>

      <Card className="border-blue-200">
        <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
          <CardTitle className="flex items-center gap-2">
            <Activity className="size-5 text-blue-700" />
            System Statistics
          </CardTitle>
          <CardDescription>Current system usage metrics</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-700">
                {regions.length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Regions</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-2xl font-bold text-green-700">
                {districts.length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Districts</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-2xl font-bold text-purple-700">
                {roadClasses.length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Road Classes</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div className="text-2xl font-bold text-orange-700">
                {surfaceTypes.length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Surface Types</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderGeographicSetup = () => (
    <div className="space-y-6">
      <Tabs defaultValue="regions" className="space-y-4">
        <TabsList className="bg-white border">
          <TabsTrigger value="regions" className="gap-2">
            <Globe className="size-4" />
            Regions
          </TabsTrigger>
          <TabsTrigger value="districts" className="gap-2">
            <MapPin className="size-4" />
            Districts
          </TabsTrigger>
          <TabsTrigger value="municipal-assemblies" className="gap-2">
            <Building2 className="size-4" />
            Municipal Assemblies
          </TabsTrigger>
        </TabsList>

        <TabsContent value="regions">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Regions</CardTitle>
                  <CardDescription className="mt-1">
                    Manage administrative regions
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddRegion}
                  className="bg-[#525468] hover:bg-[#424356] gap-2"
                >
                  <Plus className="size-4" />
                  Add Region
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Capital</TableHead>
                      <TableHead className="text-right">Districts</TableHead>
                      <TableHead className="text-right">Road Length (km)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {regions.map((region) => (
                      <TableRow key={region.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{region.code}</TableCell>
                        <TableCell className="font-medium">{region.name}</TableCell>
                        <TableCell>{region.capital}</TableCell>
                        <TableCell className="text-right">{region.districts}</TableCell>
                        <TableCell className="text-right">{region.roadLength.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={region.status === "Active" ? "default" : "secondary"}>
                            {region.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditRegion(region)}
                            >
                              <Edit className="size-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteRegion(region.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="districts">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Districts</CardTitle>
                  <CardDescription className="mt-1">
                    Manage administrative districts
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddDistrict}
                  className="bg-[#525468] hover:bg-[#424356] gap-2"
                >
                  <Plus className="size-4" />
                  Add District
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Region</TableHead>
                      <TableHead className="text-right">Road Length (km)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {districts.map((district) => (
                      <TableRow key={district.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{district.code}</TableCell>
                        <TableCell className="font-medium">{district.name}</TableCell>
                        <TableCell>{district.region}</TableCell>
                        <TableCell className="text-right">{district.roadLength.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={district.status === "Active" ? "default" : "secondary"}>
                            {district.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditDistrict(district)}
                            >
                              <Edit className="size-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteDistrict(district.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="municipal-assemblies">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Municipal Assemblies</CardTitle>
                  <CardDescription className="mt-1">
                    Manage municipal assemblies
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddMunicipalAssembly}
                  className="bg-[#525468] hover:bg-[#424356] gap-2"
                >
                  <Plus className="size-4" />
                  Add Municipal Assembly
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Region</TableHead>
                      <TableHead>District</TableHead>
                      <TableHead className="text-right">Road Length (km)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {municipalAssemblies.map((ma) => (
                      <TableRow key={ma.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{ma.code}</TableCell>
                        <TableCell className="font-medium">{ma.name}</TableCell>
                        <TableCell>{ma.type}</TableCell>
                        <TableCell>{ma.region}</TableCell>
                        <TableCell>{ma.district}</TableCell>
                        <TableCell className="text-right">{ma.roadLength.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={ma.status === "Active" ? "default" : "secondary"}>
                            {ma.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditMunicipalAssembly(ma)}
                            >
                              <Edit className="size-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteMunicipalAssembly(ma.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="size-4" />
                            </Button>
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
      </Tabs>
    </div>
  );

  const renderRoadAttributes = () => (
    <div className="space-y-6">
      <Tabs defaultValue="road-classes" className="space-y-4">
        <TabsList className="bg-white border">
          <TabsTrigger value="road-classes" className="gap-2">
            <FolderTree className="size-4" />
            Road Classes
          </TabsTrigger>
          <TabsTrigger value="surface-types" className="gap-2">
            <Tag className="size-4" />
            Surface Types
          </TabsTrigger>
        </TabsList>

        <TabsContent value="road-classes">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Road Classifications</CardTitle>
                  <CardDescription className="mt-1">
                    Define functional road classes
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddRoadClass}
                  className="bg-[#525468] hover:bg-[#424356] gap-2"
                >
                  <Plus className="size-4" />
                  Add Road Class
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Color</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {roadClasses.map((roadClass) => (
                      <TableRow key={roadClass.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{roadClass.code}</TableCell>
                        <TableCell className="font-medium">{roadClass.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div
                              className="size-6 rounded border"
                              style={{ backgroundColor: roadClass.color }}
                            />
                            <span className="font-mono text-sm">{roadClass.color}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={roadClass.status === "Active" ? "default" : "secondary"}>
                            {roadClass.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditRoadClass(roadClass)}
                            >
                              <Edit className="size-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteRoadClass(roadClass.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="surface-types">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Surface Types</CardTitle>
                  <CardDescription className="mt-1">
                    Define pavement surface materials
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddSurfaceType}
                  className="bg-[#525468] hover:bg-[#424356] gap-2"
                >
                  <Plus className="size-4" />
                  Add Surface Type
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead className="text-right">Unit Cost ($/m²)</TableHead>
                      <TableHead className="text-right">Lifespan (years)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {surfaceTypes.map((surfaceType) => (
                      <TableRow key={surfaceType.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{surfaceType.code}</TableCell>
                        <TableCell className="font-medium">{surfaceType.name}</TableCell>
                        <TableCell className="text-right">${surfaceType.unitCost.toFixed(2)}</TableCell>
                        <TableCell className="text-right">{surfaceType.lifespan}</TableCell>
                        <TableCell>
                          <Badge variant={surfaceType.status === "Active" ? "default" : "secondary"}>
                            {surfaceType.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditSurfaceType(surfaceType)}
                            >
                              <Edit className="size-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteSurfaceType(surfaceType.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="size-4" />
                            </Button>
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
      </Tabs>
    </div>
  );

  const renderSystemConfiguration = () => (
    <Card className="border-blue-200">
      <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>System Parameters</CardTitle>
            <CardDescription className="mt-1">
              Configure system-wide settings and thresholds
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-50/50">
                <TableHead>Category</TableHead>
                <TableHead>Parameter</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {systemParameters.map((parameter) => (
                <TableRow key={parameter.id} className="hover:bg-blue-50/30">
                  <TableCell className="font-medium">{parameter.category}</TableCell>
                  <TableCell>{parameter.parameter}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{parameter.value}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{parameter.dataType}</TableCell>
                  <TableCell className="text-muted-foreground">{parameter.lastModified}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEditParameter(parameter)}
                    >
                      <Edit className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );

  const renderCulvert = () => {
    const filteredSizes = selectedShapeFilter
      ? culvertSizes.filter(size => size.shapeCode === selectedShapeFilter)
      : culvertSizes;

    const handleShapeClick = (shapeCode: string) => {
      setSelectedShapeFilter(shapeCode);
      setCulvertActiveTab("sizes");
    };

    const handleClearFilter = () => {
      setSelectedShapeFilter(null);
    };

    return (
      <div className="space-y-6">
        <Tabs value={culvertActiveTab} onValueChange={setCulvertActiveTab} className="space-y-4">
          <TabsList className="bg-white border">
          <TabsTrigger value="type" className="gap-2">
            <Tag className="size-4" />
            Shape
          </TabsTrigger>
          <TabsTrigger value="sizes" className="gap-2">
            <Ruler className="size-4" />
            Sizes
          </TabsTrigger>
          <TabsTrigger value="material" className="gap-2">
            <HardDrive className="size-4" />
            Material
          </TabsTrigger>
          <TabsTrigger value="defects" className="gap-2">
            <AlertTriangle className="size-4" />
            Defects
          </TabsTrigger>
          <TabsTrigger value="element" className="gap-2">
            <Database className="size-4" />
            Element
          </TabsTrigger>
          <TabsTrigger value="cover-type" className="gap-2">
            <Layers className="size-4" />
            Cover Type
          </TabsTrigger>
          <TabsTrigger value="sediment-level" className="gap-2">
            <BarChart3 className="size-4" />
            Sediment Level
          </TabsTrigger>
          <TabsTrigger value="waterflow" className="gap-2">
            <Waves className="size-4" />
            Waterflow
          </TabsTrigger>
          <TabsTrigger value="condition" className="gap-2">
            <Activity className="size-4" />
            Condition
          </TabsTrigger>
          <TabsTrigger value="headwall-type" className="gap-2">
            <Box className="size-4" />
            Headwall Type
          </TabsTrigger>
          <TabsTrigger value="wingwall-type" className="gap-2">
            <Triangle className="size-4" />
            Wingwall Type
          </TabsTrigger>
          <TabsTrigger value="severity-level" className="gap-2">
            <AlertCircle className="size-4" />
            Severity Level
          </TabsTrigger>
        </TabsList>

        {/* Breadcrumbs */}
        {getBreadcrumbItems().length > 0 && (
          <GlobalBreadcrumb
            items={getBreadcrumbItems()}
            onItemClick={handleBreadcrumbItemClick}
            onClear={handleBreadcrumbClear}
            getLabel={getBreadcrumbLabel}
            variant="blue"
          />
        )}

        <TabsContent value="type">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Culvert Shape</CardTitle>
                  <CardDescription className="mt-1">
                    Define culvert shape classifications
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Shape
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {culvertTypes.map((type) => (
                      <TableRow 
                        key={type.id} 
                        className="hover:bg-blue-50/30 cursor-pointer"
                        onClick={() => handleShapeClick(type.code)}
                      >
                        <TableCell className="font-mono font-medium">{type.code}</TableCell>
                        <TableCell className="font-medium">{type.name}</TableCell>
                        <TableCell>{type.description}</TableCell>
                        <TableCell>
                          <Badge variant={type.status === "Active" ? "default" : "secondary"}>
                            {type.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end" onClick={(e) => e.stopPropagation()}>
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="sizes">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-3">
                    Culvert Sizes
                    {selectedShapeFilter && (
                      <Badge variant="outline" className="gap-2">
                        Filter: {selectedShapeFilter}
                        <X 
                          className="size-3 cursor-pointer hover:text-red-600" 
                          onClick={handleClearFilter}
                        />
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    {selectedShapeFilter 
                      ? `Showing sizes for ${culvertTypes.find(t => t.code === selectedShapeFilter)?.name || selectedShapeFilter}`
                      : "Define standard culvert size dimensions"}
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Size
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Shape Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Diameter</TableHead>
                      <TableHead className="text-right">Unit Cost ($/unit)</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSizes.map((size) => (
                      <TableRow key={size.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{size.code}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-mono">
                            {size.shapeCode}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{size.name}</TableCell>
                        <TableCell>{size.diameter}</TableCell>
                        <TableCell className="text-right">${size.unitCost.toFixed(2)}</TableCell>
                        <TableCell>{size.description}</TableCell>
                        <TableCell>
                          <Badge variant={size.status === "Active" ? "default" : "secondary"}>
                            {size.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="material">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Culvert Materials</CardTitle>
                  <CardDescription className="mt-1">
                    Define culvert construction materials
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Material
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {culvertMaterials.map((material) => (
                      <TableRow key={material.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{material.code}</TableCell>
                        <TableCell className="font-medium">{material.name}</TableCell>
                        <TableCell>{material.description}</TableCell>
                        <TableCell>
                          <Badge variant={material.status === "Active" ? "default" : "secondary"}>
                            {material.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="defects">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Culvert Defects</CardTitle>
                  <CardDescription className="mt-1">
                    Define culvert defect types
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Defect
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {culvertDefects.map((defect) => (
                      <TableRow key={defect.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{defect.code}</TableCell>
                        <TableCell className="font-medium">{defect.name}</TableCell>
                        <TableCell>{defect.description}</TableCell>
                        <TableCell>
                          <Badge variant={defect.severity === "Critical" ? "destructive" : "outline"}>
                            {defect.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={defect.status === "Active" ? "default" : "secondary"}>
                            {defect.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="element">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Culvert Elements</CardTitle>
                  <CardDescription className="mt-1">
                    Define culvert structural elements
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Element
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {culvertElements.map((element) => (
                      <TableRow key={element.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{element.code}</TableCell>
                        <TableCell className="font-medium">{element.name}</TableCell>
                        <TableCell>{element.description}</TableCell>
                        <TableCell>
                          <Badge variant={element.status === "Active" ? "default" : "secondary"}>
                            {element.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="cover-type">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Cover Types</CardTitle>
                  <CardDescription className="mt-1">
                    Define culvert cover type classifications
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Cover Type
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "1", code: "CT-01", name: "Concrete Slab", description: "Reinforced concrete cover slab", status: "Active" },
                      { id: "2", code: "CT-02", name: "Metal Grate", description: "Steel grate cover system", status: "Active" },
                      { id: "3", code: "CT-03", name: "Precast Cover", description: "Precast concrete cover unit", status: "Active" },
                      { id: "4", code: "CT-04", name: "Open Channel", description: "No cover - open channel", status: "Active" },
                    ].map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{item.code}</TableCell>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell>
                          <Badge variant={item.status === "Active" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="sediment-level">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Sediment Level Classifications</CardTitle>
                  <CardDescription className="mt-1">
                    Define sediment accumulation level categories
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Level
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Level</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Capacity Blocked (%)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "1", code: "SL-01", level: "Clear", description: "No significant sediment accumulation", blocked: "0-10", status: "Active" },
                      { id: "2", code: "SL-02", level: "Light", description: "Minor sediment present", blocked: "11-25", status: "Active" },
                      { id: "3", code: "SL-03", level: "Moderate", description: "Moderate sediment buildup", blocked: "26-50", status: "Active" },
                      { id: "4", code: "SL-04", level: "Heavy", description: "Heavy sediment accumulation", blocked: "51-75", status: "Active" },
                      { id: "5", code: "SL-05", level: "Severe", description: "Severe blockage - cleaning required", blocked: "76-100", status: "Active" },
                    ].slice(0, showMoreStates['sediment-level'] ? undefined : 3).map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{item.code}</TableCell>
                        <TableCell className="font-medium">{item.level}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="text-muted-foreground">{item.blocked}%</TableCell>
                        <TableCell>
                          <Badge variant={item.status === "Active" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center border-t pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => toggleShowMore('sediment-level')}
                  className="gap-2"
                >
                  {showMoreStates['sediment-level'] ? (
                    <>
                      <ChevronUp className="size-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      Show More (2 more items)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="waterflow">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Waterflow Conditions</CardTitle>
                  <CardDescription className="mt-1">
                    Define waterflow condition classifications
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Condition
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Flow Capacity (%)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "1", code: "WF-01", condition: "Excellent", description: "Unrestricted flow, full capacity", capacity: "90-100", status: "Active" },
                      { id: "2", code: "WF-02", condition: "Good", description: "Minor flow restriction", capacity: "75-89", status: "Active" },
                      { id: "3", code: "WF-03", condition: "Fair", description: "Moderate flow restriction", capacity: "50-74", status: "Active" },
                      { id: "4", code: "WF-04", condition: "Poor", description: "Significant flow restriction", capacity: "25-49", status: "Active" },
                      { id: "5", code: "WF-05", condition: "Blocked", description: "Severely restricted or blocked", capacity: "0-24", status: "Active" },
                    ].slice(0, showMoreStates['waterflow'] ? undefined : 3).map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{item.code}</TableCell>
                        <TableCell className="font-medium">{item.condition}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="text-muted-foreground">{item.capacity}%</TableCell>
                        <TableCell>
                          <Badge variant={item.status === "Active" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center border-t pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => toggleShowMore('waterflow')}
                  className="gap-2"
                >
                  {showMoreStates['waterflow'] ? (
                    <>
                      <ChevronUp className="size-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      Show More (2 more items)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="condition">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Overall Condition Ratings</CardTitle>
                  <CardDescription className="mt-1">
                    Define overall culvert condition assessment ratings
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Rating
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Score Range</TableHead>
                      <TableHead>Action Required</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "1", code: "CR-01", rating: "Excellent", description: "Optimal performance, no defects", range: "90-100", action: "Routine inspection", status: "Active" },
                      { id: "2", code: "CR-02", rating: "Good", description: "Minor issues, functioning well", range: "75-89", action: "Routine maintenance", status: "Active" },
                      { id: "3", code: "CR-03", rating: "Fair", description: "Some defects, monitoring needed", range: "60-74", action: "Preventive maintenance", status: "Active" },
                      { id: "4", code: "CR-04", rating: "Poor", description: "Significant defects present", range: "40-59", action: "Corrective action needed", status: "Active" },
                      { id: "5", code: "CR-05", rating: "Critical", description: "Severe deterioration", range: "0-39", action: "Immediate intervention", status: "Active" },
                    ].slice(0, showMoreStates['condition'] ? undefined : 3).map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{item.code}</TableCell>
                        <TableCell className="font-medium">{item.rating}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="text-muted-foreground">{item.range}</TableCell>
                        <TableCell className="text-muted-foreground">{item.action}</TableCell>
                        <TableCell>
                          <Badge variant={item.status === "Active" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center border-t pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => toggleShowMore('condition')}
                  className="gap-2"
                >
                  {showMoreStates['condition'] ? (
                    <>
                      <ChevronUp className="size-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      Show More (2 more items)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="headwall-type">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Headwall Types</CardTitle>
                  <CardDescription className="mt-1">
                    Define culvert headwall type classifications
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Headwall Type
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "1", code: "HW-01", type: "Straight", description: "Straight vertical headwall", status: "Active" },
                      { id: "2", code: "HW-02", type: "Wingwall", description: "Headwall with wing walls", status: "Active" },
                      { id: "3", code: "HW-03", type: "U-Shape", description: "U-shaped headwall configuration", status: "Active" },
                      { id: "4", code: "HW-04", type: "Sloped", description: "Sloped headwall design", status: "Active" },
                      { id: "5", code: "HW-05", type: "Mitered", description: "Mitered end section", status: "Active" },
                      { id: "6", code: "HW-06", type: "Projecting", description: "Projecting pipe end", status: "Active" },
                    ].slice(0, showMoreStates['headwall-type'] ? undefined : 3).map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{item.code}</TableCell>
                        <TableCell className="font-medium">{item.type}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell>
                          <Badge variant={item.status === "Active" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center border-t pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => toggleShowMore('headwall-type')}
                  className="gap-2"
                >
                  {showMoreStates['headwall-type'] ? (
                    <>
                      <ChevronUp className="size-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      Show More (3 more items)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wingwall-type">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Wingwall Types</CardTitle>
                  <CardDescription className="mt-1">
                    Define wingwall configuration types
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Wingwall Type
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Angle Range</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "1", code: "WW-01", type: "Straight", description: "Straight wingwall parallel to flow", angle: "0°", status: "Active" },
                      { id: "2", code: "WW-02", type: "Flared", description: "Flared wingwall design", angle: "15-45°", status: "Active" },
                      { id: "3", code: "WW-03", type: "U-Wing", description: "U-shaped wing configuration", angle: "90°", status: "Active" },
                      { id: "4", code: "WW-04", type: "Warped", description: "Warped wingwall transition", angle: "Variable", status: "Active" },
                      { id: "5", code: "WW-05", type: "Stepped", description: "Stepped wingwall design", angle: "Variable", status: "Active" },
                    ].slice(0, showMoreStates['wingwall-type'] ? undefined : 3).map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{item.code}</TableCell>
                        <TableCell className="font-medium">{item.type}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="text-muted-foreground">{item.angle}</TableCell>
                        <TableCell>
                          <Badge variant={item.status === "Active" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center border-t pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => toggleShowMore('wingwall-type')}
                  className="gap-2"
                >
                  {showMoreStates['wingwall-type'] ? (
                    <>
                      <ChevronUp className="size-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      Show More (2 more items)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="severity-level">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Severity Levels</CardTitle>
                  <CardDescription className="mt-1">
                    Define defect severity level classifications
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Severity Level
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Level</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Response Time</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "1", code: "SV-01", level: "Minor", description: "Minor defect, no immediate action required", priority: "Low", response: "90 days", status: "Active" },
                      { id: "2", code: "SV-02", level: "Moderate", description: "Moderate defect requiring monitoring", priority: "Medium", response: "60 days", status: "Active" },
                      { id: "3", code: "SV-03", level: "Major", description: "Major defect requiring planned intervention", priority: "High", response: "30 days", status: "Active" },
                      { id: "4", code: "SV-04", level: "Severe", description: "Severe defect requiring urgent action", priority: "Critical", response: "7 days", status: "Active" },
                      { id: "5", code: "SV-05", level: "Critical", description: "Critical failure, immediate action required", priority: "Emergency", response: "24 hours", status: "Active" },
                    ].slice(0, showMoreStates['severity-level'] ? undefined : 3).map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{item.code}</TableCell>
                        <TableCell className="font-medium">{item.level}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              item.priority === "Emergency" || item.priority === "Critical" ? "destructive" :
                              item.priority === "High" ? "default" :
                              "secondary"
                            }
                          >
                            {item.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{item.response}</TableCell>
                        <TableCell>
                          <Badge variant={item.status === "Active" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center border-t pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => toggleShowMore('severity-level')}
                  className="gap-2"
                >
                  {showMoreStates['severity-level'] ? (
                    <>
                      <ChevronUp className="size-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      Show More (2 more items)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
    );
  };

  const renderDrains = () => (
    <div className="space-y-6">
      <Tabs value={drainsActiveTab} onValueChange={setDrainsActiveTab} className="space-y-4">
        <TabsList className="bg-white border">
          <TabsTrigger value="type" className="gap-2">
            <Tag className="size-4" />
            Type
          </TabsTrigger>
          <TabsTrigger value="material" className="gap-2">
            <HardDrive className="size-4" />
            Material
          </TabsTrigger>
          <TabsTrigger value="defects" className="gap-2">
            <AlertTriangle className="size-4" />
            Defects
          </TabsTrigger>
          <TabsTrigger value="element" className="gap-2">
            <Database className="size-4" />
            Element
          </TabsTrigger>
        </TabsList>

        {/* Breadcrumbs */}
        {getBreadcrumbItems().length > 0 && (
          <GlobalBreadcrumb
            items={getBreadcrumbItems()}
            onItemClick={handleBreadcrumbItemClick}
            onClear={handleBreadcrumbClear}
            getLabel={getBreadcrumbLabel}
            variant="blue"
          />
        )}

        <TabsContent value="type">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Drain Types</CardTitle>
                  <CardDescription className="mt-1">
                    Define drain type classifications
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Type
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {drainTypes.map((type) => (
                      <TableRow key={type.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{type.code}</TableCell>
                        <TableCell className="font-medium">{type.name}</TableCell>
                        <TableCell>{type.description}</TableCell>
                        <TableCell>
                          <Badge variant={type.status === "Active" ? "default" : "secondary"}>
                            {type.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="material">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Drain Materials</CardTitle>
                  <CardDescription className="mt-1">
                    Define drain construction materials
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Material
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Unit Cost ($/unit)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {drainMaterials.map((material) => (
                      <TableRow key={material.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{material.code}</TableCell>
                        <TableCell className="font-medium">{material.name}</TableCell>
                        <TableCell>{material.description}</TableCell>
                        <TableCell className="text-right">${material.unitCost.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge variant={material.status === "Active" ? "default" : "secondary"}>
                            {material.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="defects">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Drain Defects</CardTitle>
                  <CardDescription className="mt-1">
                    Define drain defect types
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Defect
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {drainDefects.map((defect) => (
                      <TableRow key={defect.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{defect.code}</TableCell>
                        <TableCell className="font-medium">{defect.name}</TableCell>
                        <TableCell>{defect.description}</TableCell>
                        <TableCell>
                          <Badge variant={defect.severity === "Critical" ? "destructive" : "outline"}>
                            {defect.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={defect.status === "Active" ? "default" : "secondary"}>
                            {defect.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="element">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Drain Elements</CardTitle>
                  <CardDescription className="mt-1">
                    Define drain structural elements
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Element
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {drainElements.map((element) => (
                      <TableRow key={element.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{element.code}</TableCell>
                        <TableCell className="font-medium">{element.name}</TableCell>
                        <TableCell>{element.description}</TableCell>
                        <TableCell>
                          <Badge variant={element.status === "Active" ? "default" : "secondary"}>
                            {element.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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
      </Tabs>
    </div>
  );

  const renderBridges = () => (
    <div className="space-y-6">
      <Tabs value={bridgesActiveTab} onValueChange={setBridgesActiveTab} className="space-y-4">
        <TabsList className="bg-white border">
          <TabsTrigger value="type" className="gap-2">
            <Tag className="size-4" />
            Type
          </TabsTrigger>
          <TabsTrigger value="material" className="gap-2">
            <HardDrive className="size-4" />
            Material
          </TabsTrigger>
          <TabsTrigger value="defects" className="gap-2">
            <AlertTriangle className="size-4" />
            Defects
          </TabsTrigger>
          <TabsTrigger value="element" className="gap-2">
            <Database className="size-4" />
            Element
          </TabsTrigger>
        </TabsList>

        {/* Breadcrumbs */}
        {getBreadcrumbItems().length > 0 && (
          <GlobalBreadcrumb
            items={getBreadcrumbItems()}
            onItemClick={handleBreadcrumbItemClick}
            onClear={handleBreadcrumbClear}
            getLabel={getBreadcrumbLabel}
            variant="blue"
          />
        )}

        <TabsContent value="type">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Bridge Types</CardTitle>
                  <CardDescription className="mt-1">
                    Define bridge type classifications
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Type
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bridgeTypes.map((type) => (
                      <TableRow key={type.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{type.code}</TableCell>
                        <TableCell className="font-medium">{type.name}</TableCell>
                        <TableCell>{type.description}</TableCell>
                        <TableCell>
                          <Badge variant={type.status === "Active" ? "default" : "secondary"}>
                            {type.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="material">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Bridge Materials</CardTitle>
                  <CardDescription className="mt-1">
                    Define bridge construction materials
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Material
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Unit Cost ($/unit)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bridgeMaterials.map((material) => (
                      <TableRow key={material.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{material.code}</TableCell>
                        <TableCell className="font-medium">{material.name}</TableCell>
                        <TableCell>{material.description}</TableCell>
                        <TableCell className="text-right">${material.unitCost.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge variant={material.status === "Active" ? "default" : "secondary"}>
                            {material.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="defects">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Bridge Defects</CardTitle>
                  <CardDescription className="mt-1">
                    Define bridge defect types
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Defect
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bridgeDefects.map((defect) => (
                      <TableRow key={defect.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{defect.code}</TableCell>
                        <TableCell className="font-medium">{defect.name}</TableCell>
                        <TableCell>{defect.description}</TableCell>
                        <TableCell>
                          <Badge variant={defect.severity === "Critical" ? "destructive" : "outline"}>
                            {defect.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={defect.status === "Active" ? "default" : "secondary"}>
                            {defect.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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

        <TabsContent value="element">
          <Card className="border-blue-200">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Bridge Elements</CardTitle>
                  <CardDescription className="mt-1">
                    Define bridge structural elements
                  </CardDescription>
                </div>
                <Button className="bg-[#525468] hover:bg-[#424356] gap-2">
                  <Plus className="size-4" />
                  Add Element
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50/50">
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bridgeElements.map((element) => (
                      <TableRow key={element.id} className="hover:bg-blue-50/30">
                        <TableCell className="font-mono font-medium">{element.code}</TableCell>
                        <TableCell className="font-medium">{element.name}</TableCell>
                        <TableCell>{element.description}</TableCell>
                        <TableCell>
                          <Badge variant={element.status === "Active" ? "default" : "secondary"}>
                            {element.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="ghost">
                              <Edit className="size-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="size-4" />
                            </Button>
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
      </Tabs>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      <GlobalSidebar
        appName="System Setup"
        appNameShort="SS"
        items={sidebarItems}
        activeItem={currentSection}
        onItemChange={setCurrentSection}
        onExit={() => onNavigate("landing")}
        exitLabel="Back to Home"
      />

      <main className="flex-1 overflow-auto">
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
                  <Settings className="size-8 text-white" />
                </div>
                <div>
                  <div className="text-blue-700">System Setup</div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Configure system parameters and organizational structure
                  </p>
                </div>
              </h1>
            </div>
          </div>

          {/* Main Content */}
          {currentSection === "general" && renderGeneralSettings()}
          {currentSection === "geographic" && renderGeographicSetup()}
          {currentSection === "road-attributes" && renderRoadAttributes()}
          {currentSection === "culvert" && renderCulvert()}
          {currentSection === "drains" && renderDrains()}
          {currentSection === "bridges" && renderBridges()}
          {currentSection === "system-config" && renderSystemConfiguration()}
        </div>
      </main>

      {/* Region Dialog */}
      <Dialog open={regionDialogOpen} onOpenChange={setRegionDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingRegion ? "Edit Region" : "Add New Region"}</DialogTitle>
            <DialogDescription>
              {editingRegion ? "Update region information" : "Create a new administrative region"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Region Code</Label>
                <Input placeholder="e.g., GA" defaultValue={editingRegion?.code} />
              </div>
              <div className="space-y-2">
                <Label>Region Name</Label>
                <Input placeholder="e.g., Greater Accra" defaultValue={editingRegion?.name} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Capital City</Label>
              <Input placeholder="e.g., Accra" defaultValue={editingRegion?.capital} />
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Region description" defaultValue={editingRegion?.description} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Number of Districts</Label>
                <Input type="number" placeholder="0" defaultValue={editingRegion?.districts} />
              </div>
              <div className="space-y-2">
                <Label>Total Road Length (km)</Label>
                <Input type="number" placeholder="0" defaultValue={editingRegion?.roadLength} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select defaultValue={editingRegion?.status || "Active"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setRegionDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveRegion} disabled={isLoading} className="bg-[#525468] hover:bg-[#424356]">
              {isLoading ? "Saving..." : "Save Region"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* District Dialog */}
      <Dialog open={districtDialogOpen} onOpenChange={setDistrictDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingDistrict ? "Edit District" : "Add New District"}</DialogTitle>
            <DialogDescription>
              {editingDistrict ? "Update district information" : "Create a new administrative district"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>District Code</Label>
                <Input placeholder="e.g., GA-ACC" defaultValue={editingDistrict?.code} />
              </div>
              <div className="space-y-2">
                <Label>District Name</Label>
                <Input placeholder="e.g., Accra Metropolitan" defaultValue={editingDistrict?.name} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Region</Label>
              <Select defaultValue={editingDistrict?.region}>
                <SelectTrigger>
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map(region => (
                    <SelectItem key={region.id} value={region.name}>{region.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="District description" defaultValue={editingDistrict?.description} />
            </div>

            <div className="space-y-2">
              <Label>Road Length (km)</Label>
              <Input type="number" placeholder="0" defaultValue={editingDistrict?.roadLength} />
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select defaultValue={editingDistrict?.status || "Active"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDistrictDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveDistrict} disabled={isLoading} className="bg-[#525468] hover:bg-[#424356]">
              {isLoading ? "Saving..." : "Save District"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Municipal Assembly Dialog */}
      <Dialog open={municipalAssemblyDialogOpen} onOpenChange={setMunicipalAssemblyDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingMunicipalAssembly ? "Edit Municipal Assembly" : "Add New Municipal Assembly"}</DialogTitle>
            <DialogDescription>
              {editingMunicipalAssembly ? "Update municipal assembly information" : "Create a new municipal assembly"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Assembly Code</Label>
                <Input placeholder="e.g., GA-ACC-MET" defaultValue={editingMunicipalAssembly?.code} />
              </div>
              <div className="space-y-2">
                <Label>Assembly Name</Label>
                <Input placeholder="e.g., Accra Metropolitan Assembly" defaultValue={editingMunicipalAssembly?.name} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Assembly Type</Label>
              <Select defaultValue={editingMunicipalAssembly?.type || "District"}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Metropolitan">Metropolitan</SelectItem>
                  <SelectItem value="Municipal">Municipal</SelectItem>
                  <SelectItem value="District">District</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Region</Label>
                <Select defaultValue={editingMunicipalAssembly?.region}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map(region => (
                      <SelectItem key={region.id} value={region.name}>{region.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>District</Label>
                <Select defaultValue={editingMunicipalAssembly?.district}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select district" />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map(district => (
                      <SelectItem key={district.id} value={district.name}>{district.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Assembly description" defaultValue={editingMunicipalAssembly?.description} />
            </div>

            <div className="space-y-2">
              <Label>Road Length (km)</Label>
              <Input type="number" placeholder="0" defaultValue={editingMunicipalAssembly?.roadLength} />
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select defaultValue={editingMunicipalAssembly?.status || "Active"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setMunicipalAssemblyDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveMunicipalAssembly} disabled={isLoading} className="bg-[#525468] hover:bg-[#424356]">
              {isLoading ? "Saving..." : "Save Municipal Assembly"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Road Class Dialog */}
      <Dialog open={roadClassDialogOpen} onOpenChange={setRoadClassDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingRoadClass ? "Edit Road Class" : "Add New Road Class"}</DialogTitle>
            <DialogDescription>
              {editingRoadClass ? "Update road classification" : "Create a new road functional class"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Class Code</Label>
                <Input placeholder="e.g., NH" defaultValue={editingRoadClass?.code} />
              </div>
              <div className="space-y-2">
                <Label>Class Name</Label>
                <Input placeholder="e.g., National Highway" defaultValue={editingRoadClass?.name} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Class description" defaultValue={editingRoadClass?.description} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Map Color</Label>
                <Input type="color" defaultValue={editingRoadClass?.color || "#2196F3"} />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select defaultValue={editingRoadClass?.status || "Active"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setRoadClassDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveRoadClass} disabled={isLoading} className="bg-[#525468] hover:bg-[#424356]">
              {isLoading ? "Saving..." : "Save Road Class"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Surface Type Dialog */}
      <Dialog open={surfaceTypeDialogOpen} onOpenChange={setSurfaceTypeDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingSurfaceType ? "Edit Surface Type" : "Add New Surface Type"}</DialogTitle>
            <DialogDescription>
              {editingSurfaceType ? "Update surface type information" : "Create a new pavement surface type"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type Code</Label>
                <Input placeholder="e.g., AC" defaultValue={editingSurfaceType?.code} />
              </div>
              <div className="space-y-2">
                <Label>Type Name</Label>
                <Input placeholder="e.g., Asphalt Concrete" defaultValue={editingSurfaceType?.name} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Surface type description" defaultValue={editingSurfaceType?.description} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Unit Cost ($/m²)</Label>
                <Input type="number" step="0.01" placeholder="0.00" defaultValue={editingSurfaceType?.unitCost} />
              </div>
              <div className="space-y-2">
                <Label>Expected Lifespan (years)</Label>
                <Input type="number" placeholder="0" defaultValue={editingSurfaceType?.lifespan} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select defaultValue={editingSurfaceType?.status || "Active"}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setSurfaceTypeDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveSurfaceType} disabled={isLoading} className="bg-[#525468] hover:bg-[#424356]">
              {isLoading ? "Saving..." : "Save Surface Type"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* System Parameter Dialog */}
      <Dialog open={parameterDialogOpen} onOpenChange={setParameterDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit System Parameter</DialogTitle>
            <DialogDescription>
              Update system configuration parameter
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Input value={editingParameter?.category} disabled />
            </div>

            <div className="space-y-2">
              <Label>Parameter</Label>
              <Input value={editingParameter?.parameter} disabled />
            </div>

            <div className="space-y-2">
              <Label>Value</Label>
              <Input 
                placeholder="Enter value" 
                defaultValue={editingParameter?.value}
                type={editingParameter?.dataType === "Number" ? "number" : "text"}
              />
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={editingParameter?.description} disabled />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setParameterDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveParameter} disabled={isLoading} className="bg-[#525468] hover:bg-[#424356]">
              {isLoading ? "Saving..." : "Save Parameter"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
