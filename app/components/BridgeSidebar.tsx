import { useState } from "react";
import { cn } from "./ui/utils";
import { 
  LayoutDashboard, 
  Construction,
  X,
  Map,
  Route,
  Network,
  MapIcon,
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
  GitBranch,
  LogOut,
  Shield,
  Activity
} from "lucide-react";

interface BridgeSidebarProps {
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
  }>;
}

export function BridgeSidebar({ currentPage, onPageChange }: BridgeSidebarProps) {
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
      id: "bridge-dashboard",
      name: "Dashboard",
      icon: LayoutDashboard,
      description: "Overview & monitoring"
    },
    {
      id: "bridge-inventory",
      name: "Bridge Inventory",
      icon: Database,
      description: "Bridge asset inventory"
    }
  ];

  const isItemActive = (item: NavigationItem): boolean => {
    if (item.id === currentPage) return true;
    if (item.subItems) {
      return item.subItems.some(subItem => subItem.id === currentPage);
    }
    return false;
  };

  return (
    <div>
      <div 
        className={cn(
          "flex flex-col h-screen transition-all duration-300 ease-in-out",
          "bg-gradient-to-b from-bridge-sidebar via-bridge-sidebar to-bridge-sidebar-accent shadow-2xl border-r border-bridge-sidebar-border/20 overflow-hidden",
          isExpanded ? "w-64" : "w-20"
        )}
      >
        {/* Header with Logo */}
        <div className="p-6 flex flex-col items-center relative flex-shrink-0">
          {/* Close button when expanded */}
          {isExpanded && (
            <button
              onClick={() => setIsExpanded(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-bridge-sidebar-accent/50 hover:bg-bridge-sidebar-accent rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <X className="w-4 h-4 text-bridge-sidebar-foreground" />
            </button>
          )}
          
          {isExpanded && (
            <div className="text-center">
              <h2 className="text-bridge-sidebar-foreground font-semibold text-base whitespace-nowrap">
                Bridge Management System
              </h2>
              <p className="text-bridge-sidebar-foreground/70 text-xs whitespace-nowrap mt-1">
                Infrastructure Management
              </p>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="px-6 flex-shrink-0">
          <div className="h-px bg-gradient-to-r from-transparent via-bridge-sidebar-border to-transparent"></div>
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
                        "transition-all duration-300 flex items-center relative overflow-hidden",
                        "hover:scale-105 hover:shadow-lg",
                        isExpanded 
                          ? "w-full px-4 py-3 justify-start rounded-xl" 
                          : "w-12 h-12 justify-center mx-auto rounded-full",
                        isActive
                          ? "bg-gradient-to-br from-bridge-sidebar-primary to-bridge-sidebar-primary/80 shadow-lg shadow-bridge-sidebar-primary/30 scale-105"
                          : "bg-gradient-to-br from-bridge-sidebar-accent to-bridge-sidebar-accent/80 hover:from-bridge-sidebar-primary/80 hover:to-bridge-sidebar-primary/60"
                      )}
                    >
                      <Icon className={cn(
                        "transition-colors duration-300 flex-shrink-0",
                        "w-5 h-5",
                        isActive 
                          ? "text-bridge-sidebar-primary-foreground" 
                          : "text-bridge-sidebar-accent-foreground group-hover:text-bridge-sidebar-primary-foreground"
                      )} />
                      
                      {isExpanded && (
                        <div className="ml-3 overflow-hidden flex-1 flex items-center justify-between">
                          <div className="overflow-hidden">
                            <div className={cn(
                              "font-medium text-sm whitespace-nowrap transition-colors duration-300",
                              isActive 
                                ? "text-bridge-sidebar-primary-foreground" 
                                : "text-bridge-sidebar-accent-foreground group-hover:text-bridge-sidebar-primary-foreground"
                            )}>
                              {item.name}
                            </div>
                          </div>
                          {hasSubItems && (
                            <div className="ml-2">
                              {isSubmenuExpanded ? (
                                <ChevronDown className={cn(
                                  "w-4 h-4 transition-colors",
                                  isActive 
                                    ? "text-bridge-sidebar-primary-foreground" 
                                    : "text-bridge-sidebar-accent-foreground group-hover:text-bridge-sidebar-primary-foreground"
                                )} />
                              ) : (
                                <ChevronRight className={cn(
                                  "w-4 h-4 transition-colors",
                                  isActive 
                                    ? "text-bridge-sidebar-primary-foreground" 
                                    : "text-bridge-sidebar-accent-foreground group-hover:text-bridge-sidebar-primary-foreground"
                                )} />
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </button>

                    {/* Tooltip for collapsed state */}
                    {!isExpanded && (
                      <div className="absolute left-full ml-4 px-4 py-2 bg-gradient-to-br from-bridge-sidebar-primary to-bridge-sidebar-primary/90 text-bridge-sidebar-primary-foreground rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-lg transform translate-x-2 group-hover:translate-x-0">
                        <div className="font-medium text-sm">{item.name}</div>
                        <div className="text-xs opacity-75 mt-1">{item.description}</div>
                        {/* Tooltip arrow */}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-bridge-sidebar-primary rotate-45" />
                      </div>
                    )}
                  </div>

                  {/* Sub Items */}
                  {hasSubItems && isExpanded && isSubmenuExpanded && (
                    <div className="mt-1 ml-4 space-y-1">
                      {item.subItems!.map((subItem) => {
                        const SubIcon = subItem.icon;
                        const isSubActive = currentPage === subItem.id;
                        
                        return (
                          <button
                            key={subItem.id}
                            onClick={() => onPageChange(subItem.id)}
                            className={cn(
                              "w-full px-3 py-2 rounded-lg flex items-center transition-all duration-200",
                              "hover:translate-x-1",
                              isSubActive
                                ? "bg-bridge-sidebar-primary/20 border-l-2 border-bridge-sidebar-primary"
                                : "hover:bg-bridge-sidebar-accent/50"
                            )}
                          >
                            <SubIcon className={cn(
                              "w-4 h-4 mr-2 flex-shrink-0",
                              isSubActive 
                                ? "text-bridge-sidebar-primary" 
                                : "text-bridge-sidebar-accent-foreground"
                            )} />
                            <span className={cn(
                              "text-xs font-medium whitespace-nowrap",
                              isSubActive 
                                ? "text-bridge-sidebar-primary" 
                                : "text-bridge-sidebar-accent-foreground"
                            )}>
                              {subItem.name}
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
        </nav>

        {/* Divider before footer */}
        <div className="px-6 flex-shrink-0">
          <div className="h-px bg-gradient-to-r from-transparent via-bridge-sidebar-border to-transparent"></div>
        </div>

        {/* Exit Button */}
        <div className="p-4 flex justify-center flex-shrink-0">
          <div className="relative group">
            <button
              onClick={() => onPageChange("landing")}
              className={cn(
                "transition-all duration-300 flex items-center justify-center shadow-lg hover:scale-110",
                isExpanded 
                  ? "w-full px-4 py-3 rounded-xl bg-gradient-to-br from-bridge-sidebar-accent to-bridge-sidebar-accent/80 hover:from-bridge-sidebar-primary/80 hover:to-bridge-sidebar-primary/60" 
                  : "w-12 h-12 rounded-full bg-gradient-to-br from-bridge-sidebar-accent to-bridge-sidebar-accent/80 hover:from-bridge-sidebar-primary/80 hover:to-bridge-sidebar-primary/60"
              )}
            >
              <LogOut className="w-5 h-5 text-bridge-sidebar-accent-foreground group-hover:text-bridge-sidebar-primary-foreground flex-shrink-0" />
              {isExpanded && (
                <span className="ml-3 text-bridge-sidebar-accent-foreground group-hover:text-bridge-sidebar-primary-foreground font-medium text-sm whitespace-nowrap">
                  Exit to Home
                </span>
              )}
            </button>
            
            {/* Exit tooltip for collapsed state */}
            {!isExpanded && (
              <div className="absolute left-full ml-4 px-3 py-2 bg-gradient-to-br from-bridge-sidebar-primary to-bridge-sidebar-primary/90 text-bridge-sidebar-primary-foreground rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-lg transform translate-x-2 group-hover:translate-x-0">
                <div className="font-medium text-sm">Exit to Home</div>
                <div className="text-xs opacity-75 mt-1">Return to landing page</div>
                {/* Tooltip arrow */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-bridge-sidebar-primary rotate-45" />
              </div>
            )}
          </div>
        </div>

        {/* User Profile Section */}
        <div className="p-4 flex justify-center flex-shrink-0">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-bridge-sidebar-foreground/70 hover:text-bridge-sidebar-foreground text-xs font-medium transition-colors"
          >
            {isExpanded ? "Benjamin Boakye - System Administrator" : "BB"}
          </button>
        </div>
      </div>
    </div>
  );
}
