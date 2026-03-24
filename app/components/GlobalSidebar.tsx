import { LucideIcon, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "./ui/utils";
import { Button } from "./ui/button";
import { useState } from "react";

export interface GlobalSidebarItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
}

interface GlobalSidebarProps {
  appName: string;
  appNameShort?: string;
  items: GlobalSidebarItem[];
  activeItem: string;
  onItemChange: (itemId: string) => void;
  onExit?: () => void;
  exitLabel?: string;
}

export function GlobalSidebar({
  appName,
  appNameShort,
  items,
  activeItem,
  onItemChange,
  onExit,
  exitLabel = "Exit",
}: GlobalSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={cn(
        "bg-[#525468] text-white flex flex-col h-full shadow-xl transition-all duration-300",
        isCollapsed ? "w-[70px]" : "w-[240px]"
      )}
    >
      {/* Header with App Name and Collapse Button */}
      <div className="p-6 flex items-center justify-between border-b border-white/10">
        <div className="flex-1">
          <h2 className="text-white font-semibold text-base whitespace-nowrap">
            {isCollapsed ? (appNameShort || appName) : appName}
          </h2>
        </div>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
          title={isCollapsed ? "Expand" : "Collapse"}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onItemChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-normal transition-all duration-200 relative group",
                isActive
                  ? "bg-[#6B7280] text-white"
                  : "text-white/90 hover:bg-white/5 hover:text-white",
                isCollapsed && "justify-center"
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {isCollapsed && item.badge && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Exit Button */}
      {onExit && (
        <div className="p-3 border-t border-white/10">
          <button
            onClick={onExit}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-normal bg-white/5 text-white hover:bg-white/10 transition-all duration-200",
              isCollapsed && "justify-center"
            )}
            title={isCollapsed ? exitLabel : undefined}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span className="flex-1 text-left">{exitLabel}</span>}
          </button>
        </div>
      )}
    </div>
  );
}
