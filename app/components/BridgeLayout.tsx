import { useState } from "react";
import { BridgeSidebar } from "./BridgeSidebar";
import { BridgeDashboard } from "./bridge/BridgeDashboard";
import { BridgeInventoryPage } from "./bridge/BridgeInventoryPage";

interface BridgeLayoutProps {
  onNavigate: (page: string) => void;
}

export function BridgeLayout({ onNavigate }: BridgeLayoutProps) {
  const [currentPage, setCurrentPage] = useState("bridge-dashboard");

  const handlePageChange = (page: string) => {
    if (page === "landing") {
      onNavigate("landing");
    } else {
      setCurrentPage(page);
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case "bridge-dashboard":
        return <BridgeDashboard />;
      case "bridge-inventory":
        return <BridgeInventoryPage />;
      default:
        return <BridgeDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <BridgeSidebar currentPage={currentPage} onPageChange={handlePageChange} />
      <div className="flex-1 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
}
