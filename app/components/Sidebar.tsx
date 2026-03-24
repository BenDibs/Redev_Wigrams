import { useState } from "react";
import { cn } from "./ui/utils";
import { 
  LayoutDashboard, 
  FileText, 
  Construction,
  X,
  Wrench,
  Map,
  Route,
  Network,
  MapIcon,
  Layers,
  ChevronDown,
  ChevronRight,
  DollarSign,
  Target,
  Calendar,
  ClipboardList,
  Database,
  BarChart3,
  Camera,
  Gauge,
  Eye,
  Video,
  Settings,
  TrendingUp,
  TrendingDown,
  Lock,
  CalendarRange,
  AlertTriangle,
  CheckCircle,
  MapPin,
  GitBranch,
  LogOut,
  List,
  Search,
  Smartphone,
  Upload,
  ClipboardCheck,
  Image,
  Shield,
  Circle,
  ChevronLeft,
  Building2
} from "lucide-react";

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

interface NavigationItem {
  id: string;
  name: string;
  icon: any;
  description: string;
  subItems?: Array<{
    id: string;
    name: string;
    icon: any;
    subItems?: Array<{
      id: string;
      name: string;
      icon: any;
    }>;
  }>;
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const handleNavigationClick = (pageId: string, hasSubItems: boolean = false) => {
    if (!isExpanded) {
      setIsExpanded(true);
      if (hasSubItems) {
        setTimeout(() => toggleSubmenu(pageId), 150);
      } else {
        setTimeout(() => onPageChange(pageId), 150);
      }
    } else {
      if (hasSubItems) {
        toggleSubmenu(pageId);
      } else {
        onPageChange(pageId);
      }
    }
  };

  const toggleSubmenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const isMenuExpanded = (menuId: string) => expandedMenus.includes(menuId);
  
  const navigationItems: NavigationItem[] = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: LayoutDashboard,
      description: "Overview & monitoring"
    },
    {
      id: "globalsearch",
      name: "Global Search",
      icon: Search,
      description: "Search everything"
    },
    {
      id: "network",
      name: "Network Management",
      icon: Network,
      description: "Network & boundaries",
      subItems: [
        { id: "network-boundaries", name: "Boundaries", icon: Map },
        { id: "network-road-groups", name: "Road Area", icon: Layers },
        { id: "network-links", name: "Links", icon: GitBranch },
        { id: "network-sections", name: "Sections", icon: Route },
        { id: "network-subsections", name: "Subsections", icon: MapPin }
      ]
    },
    {
      id: "gis",
      name: "GIS Map",
      icon: MapIcon,
      description: "Geographic Information System"
    },
    {
      id: "assets",
      name: "Inventory Management",
      icon: Layers,
      description: "Asset inventories",
      subItems: [
        { id: "pavement", name: "Pavement Inventory", icon: Route },
        { id: "drainage", name: "Drainages Inventory", icon: Construction, subItems: [
          { id: "drainage-culverts", name: "Culverts", icon: Circle },
          { id: "drainage-sidedrains", name: "Side Drains", icon: Circle },
          { id: "drainage-bridges", name: "Bridges", icon: Circle }
        ]},
        { id: "furniture", name: "Road Furniture Inventory", icon: Wrench }
      ]
    },
    {
      id: "surveymanagement",
      name: "Survey Management",
      icon: Calendar,
      description: "Survey planning & scheduling",
      subItems: [
        { id: "roadgrouping", name: "Road Packaging", icon: GitBranch },
        { id: "roadnetworkverification", name: "Road Network Verification", icon: CheckCircle }
      ]
    },
    {
      id: "mobilestaging",
      name: "Mobile Staging",
      icon: Smartphone,
      description: "Mobile data validation & QC",
      subItems: [
        { id: "mobilestaging-dashboard", name: "Uploaded Surveys", icon: Upload },
        { id: "dataintegration", name: "Data Integration", icon: Database }
      ]
    },
    {
      id: "datacollection",
      name: "Condition Surveys",
      icon: ClipboardList,
      description: "Survey & data capture",
      subItems: [
        { id: "videologging", name: "Video Logging (AI)", icon: Video },
        { id: "iridatacollection", name: "IRI Data Collection", icon: Gauge },
        { id: "visualinspection", name: "Visual Inspection", icon: Eye },
        { id: "gpsspeed", name: "GPS Speed", icon: Route }
      ]
    },
    {
      id: "dataassessment",
      name: "Condition Assessment",
      icon: BarChart3,
      description: "Condition analysis",
      subItems: [
        { id: "conditionevaluation", name: "Condition Evaluation", icon: Gauge },
        { id: "conditionsummary", name: "Condition Summary", icon: Route },
        { id: "deteriorationevaluation", name: "Deterioration Evaluation", icon: TrendingDown }
      ]
    },
    {
      id: "maintenance",
      name: "Maintenance Programming",
      icon: Calendar,
      description: "Maintenance schedules",
      subItems: [
        { id: "standardslibrary", name: "Standards Library", icon: Database },
        { id: "programming", name: "Programming", icon: Calendar },
        { id: "maintenanceupdate", name: "Maintenance Update", icon: ClipboardList }
      ]
    },
    {
      id: "budgeting",
      name: "Budgeting",
      icon: DollarSign,
      description: "Budget management",
      subItems: [
        { id: "regionalsubmission", name: "Regional Budget Submission", icon: MapPin },
        { id: "budgetapproval", name: "Budget Approval & Consolidation", icon: CheckCircle },
        { id: "needsbudget", name: "Needs-Based Budget", icon: TrendingUp },
        { id: "constrainedbudget", name: "Constrained Budget", icon: Lock },
        { id: "multiyearbudget", name: "Multi-Year Budget", icon: CalendarRange },
        { id: "emergencybudget", name: "Emergency Budget", icon: AlertTriangle }
      ]
    },
    {
      id: "prioritization",
      name: "Prioritization",
      icon: Target,
      description: "Priority ranking"
    },
    {
      id: "reports",
      name: "Reports",
      icon: FileText,
      description: "Generate reports"
    }
  ];

  const isItemActive = (item: NavigationItem) => {
    if (item.subItems) {
      return item.subItems.some(sub => {
        if (sub.subItems) {
          return sub.subItems.some(nested => currentPage === nested.id) || currentPage === sub.id;
        }
        return currentPage === sub.id;
      });
    }
    return currentPage === item.id;
  };

  return (
    <div>
      <div 
        className={cn(
          "flex flex-col h-screen transition-all duration-300 ease-in-out bg-[#525468] text-white shadow-xl overflow-hidden",
          isExpanded ? "w-64" : "w-20"
        )}
      >
        {/* Header with Logo and Toggle */}
        <div className="p-6 flex items-center justify-between border-b border-white/10 flex-shrink-0">
          <div className="flex-1">
            <h2 className="text-white font-semibold text-base whitespace-nowrap">
              {isExpanded ? "PMS" : "PMS"}
            </h2>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
            title={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? (
              <ChevronLeft className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="px-6 flex-shrink-0">
          <div className="h-px bg-gradient-to-r from-transparent via-sidebar-border to-transparent"></div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto overflow-x-hidden">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = isItemActive(item);
              const hasSubItems = item.subItems && item.subItems.length > 0;
              const isSubmenuExpanded = isMenuExpanded(item.id);
              
              return (
                <div key={item.id}>
                  {/* Main Item */}
                  <div className="relative group">
                    <button
                      onClick={() => handleNavigationClick(item.id, hasSubItems)}
                      className={cn(
                        "transition-all duration-200 flex items-center relative overflow-hidden",
                        isExpanded 
                          ? "w-full px-3 py-2.5 justify-start rounded-md" 
                          : "w-12 h-12 justify-center mx-auto rounded-md",
                        isActive
                          ? "bg-[#6B7280] text-white"
                          : "text-white/90 hover:bg-white/5 hover:text-white"
                      )}
                      title={!isExpanded ? item.name : undefined}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      
                      {isExpanded && (
                        <div className="ml-3 overflow-hidden flex-1 flex items-center justify-between">
                          <span className="text-sm font-normal whitespace-nowrap">
                            {item.name}
                          </span>
                          {hasSubItems && (
                            <div className="ml-2">
                              {isSubmenuExpanded ? (
                                <ChevronDown className="w-4 h-4" />
                              ) : (
                                <ChevronRight className="w-4 h-4" />
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </button>
                  </div>

                  {/* Sub Items */}
                  {hasSubItems && isExpanded && isSubmenuExpanded && (
                    <div className="mt-1 ml-4 space-y-1">
                      {item.subItems!.map((subItem) => {
                        const SubIcon = subItem.icon;
                        const isSubActive = currentPage === subItem.id;
                        const hasNestedSubItems = subItem.subItems && subItem.subItems.length > 0;
                        const isNestedSubmenuExpanded = isMenuExpanded(subItem.id);
                        
                        return (
                          <div key={subItem.id}>
                            <button
                              onClick={() => hasNestedSubItems ? handleNavigationClick(subItem.id, true) : onPageChange(subItem.id)}
                              className={cn(
                                "w-full px-3 py-2 rounded-lg flex items-center transition-all duration-200",
                                "hover:translate-x-1",
                                isSubActive
                                  ? "bg-sidebar-primary/20 border-l-2 border-sidebar-primary"
                                  : "hover:bg-sidebar-accent/50"
                              )}
                            >
                              <SubIcon className={cn(
                                "w-4 h-4 mr-2 flex-shrink-0",
                                isSubActive 
                                  ? "text-sidebar-primary" 
                                  : "text-sidebar-accent-foreground"
                              )} />
                              <span className={cn(
                                "text-xs font-medium whitespace-nowrap flex-1 text-left",
                                isSubActive 
                                  ? "text-sidebar-primary" 
                                  : "text-sidebar-accent-foreground"
                              )}>
                                {subItem.name}
                              </span>
                              {hasNestedSubItems && (
                                <div className="ml-2">
                                  {isNestedSubmenuExpanded ? (
                                    <ChevronDown className={cn(
                                      "w-3 h-3",
                                      isSubActive ? "text-sidebar-primary" : "text-sidebar-accent-foreground"
                                    )} />
                                  ) : (
                                    <ChevronRight className={cn(
                                      "w-3 h-3",
                                      isSubActive ? "text-sidebar-primary" : "text-sidebar-accent-foreground"
                                    )} />
                                  )}
                                </div>
                              )}
                            </button>
                            
                            {/* Nested Sub Items */}
                            {hasNestedSubItems && isNestedSubmenuExpanded && (
                              <div className="mt-1 ml-4 space-y-1">
                                {subItem.subItems!.map((nestedSubItem) => {
                                  const NestedIcon = nestedSubItem.icon;
                                  const isNestedActive = currentPage === nestedSubItem.id;
                                  
                                  return (
                                    <button
                                      key={nestedSubItem.id}
                                      onClick={() => onPageChange(nestedSubItem.id)}
                                      className={cn(
                                        "w-full px-2 py-1.5 rounded-lg flex items-center transition-all duration-200",
                                        "hover:translate-x-1",
                                        isNestedActive
                                          ? "bg-sidebar-primary/20 border-l-2 border-sidebar-primary"
                                          : "hover:bg-sidebar-accent/50"
                                      )}
                                    >
                                      <NestedIcon className={cn(
                                        "w-3 h-3 mr-2 flex-shrink-0",
                                        isNestedActive 
                                          ? "text-sidebar-primary" 
                                          : "text-sidebar-accent-foreground"
                                      )} />
                                      <span className={cn(
                                        "text-xs font-medium whitespace-nowrap",
                                        isNestedActive 
                                          ? "text-sidebar-primary" 
                                          : "text-sidebar-accent-foreground"
                                      )}>
                                        {nestedSubItem.name}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {/* Divider before footer */}
        <div className="px-6 flex-shrink-0">
          <div className="h-px bg-gradient-to-r from-transparent via-sidebar-border to-transparent"></div>
        </div>

        {/* Exit Button */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => onPageChange("landing")}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-normal bg-white/5 text-white hover:bg-white/10 transition-all duration-200",
              !isExpanded && "justify-center"
            )}
            title={!isExpanded ? "Exit to Home" : undefined}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {isExpanded && <span className="flex-1 text-left">Exit to Home</span>}
          </button>
        </div>
      </div>
    </div>
  );
}
