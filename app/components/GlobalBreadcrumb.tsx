import { ChevronRight, X } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "./ui/utils";

export interface BreadcrumbItem {
  id: string;
  name: string;
  type: string;
  icon?: React.ReactNode;
}

interface GlobalBreadcrumbProps {
  /** Array of breadcrumb items representing the navigation path */
  items: BreadcrumbItem[];
  /** Callback function when a breadcrumb item is clicked */
  onItemClick?: (index: number, item: BreadcrumbItem) => void;
  /** Callback function when the clear button is clicked */
  onClear?: () => void;
  /** Function to get the display label for each item type */
  getLabel?: (type: string) => string;
  /** Custom class name for the container */
  className?: string;
  /** Custom variant for the breadcrumb styling */
  variant?: "default" | "green" | "blue";
  /** Show/hide the clear button */
  showClear?: boolean;
}

export function GlobalBreadcrumb({
  items,
  onItemClick,
  onClear,
  getLabel,
  className,
  variant = "default",
  showClear = true,
}: GlobalBreadcrumbProps) {
  if (items.length === 0) {
    return null;
  }

  // Get variant-specific styles
  const getVariantStyles = () => {
    switch (variant) {
      case "green":
        return {
          container: "bg-primary/10 border-primary/30",
          text: "text-primary",
          subtext: "text-primary/70",
          button: "text-primary hover:text-primary/80 hover:bg-primary/20",
          clearButton: "text-primary/70 hover:text-primary",
          icon: "text-primary/70",
        };
      case "blue":
        return {
          container: "bg-primary/10 border-primary/30",
          text: "text-primary",
          subtext: "text-primary/70",
          button: "text-primary hover:text-primary/80 hover:bg-primary/20",
          clearButton: "text-primary/70 hover:text-primary",
          icon: "text-primary/70",
        };
      default:
        return {
          container: "bg-primary/10 border-primary/30",
          text: "text-primary",
          subtext: "text-primary/70",
          button: "text-primary hover:text-primary/80 hover:bg-primary/20",
          clearButton: "text-primary/70 hover:text-primary",
          icon: "text-primary/70",
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <div className={cn("flex items-center gap-2 p-3 rounded-lg border", styles.container, className)}>
      <div className="flex items-center gap-2 flex-wrap flex-1">
        {items.map((item, index) => (
          <div key={`${item.id}-${index}`} className="flex items-center gap-2">
            <Button
              variant="ghost"
              className={cn("h-auto px-2 py-1 text-sm font-medium gap-1.5", styles.button)}
              onClick={() => onItemClick?.(index, item)}
            >
              {item.icon && <span className={styles.icon}>{item.icon}</span>}
              {getLabel && (
                <span className={cn("text-xs", styles.subtext)}>
                  {getLabel(item.type)}:
                </span>
              )}
              <span className={styles.text}>{item.name}</span>
            </Button>
            {index < items.length - 1 && (
              <ChevronRight className={cn("w-4 h-4", styles.icon)} />
            )}
          </div>
        ))}
      </div>
      {showClear && onClear && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className={cn("gap-1.5", styles.clearButton)}
        >
          <X className="w-4 h-4" />
          Clear
        </Button>
      )}
    </div>
  );
}
