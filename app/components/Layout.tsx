import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Dashboard } from "./Dashboard";
import { NetworkManagement } from "./NetworkManagement";
import { GIS } from "./GIS";
import { PavementInventory } from "./PavementInventory";
import { DrainageInventory } from "./DrainageInventory";
import { RoadFurnitureInventory } from "./RoadFurnitureInventory";
import { RawDataCapture } from "./RawDataCapture";
import { VideoLogging } from "./VideoLogging";
import { IRIDataCollection } from "./IRIDataCollection";
import { VisualInspection } from "./VisualInspection";
import { GPSSpeed } from "./GPSSpeed";
import { NeedsBasedBudget } from "./NeedsBasedBudget";
import { ConstrainedBudget } from "./ConstrainedBudget";
import { MultiYearBudget } from "./MultiYearBudget";
import { EmergencyBudget } from "./EmergencyBudget";
import { BudgetWorkflow } from "./BudgetWorkflow";
import { ConditionSummary } from "./ConditionSummary";
import { ConditionEvaluation } from "./ConditionEvaluation";
import { DeteriorationEvaluation } from "./DeteriorationEvaluation";
import { MaintenanceStandardsLibrary } from "./MaintenanceStandardsLibrary";
import { Programming } from "./Programming";
import { MaintenanceUpdate } from "./MaintenanceUpdate";
import { BudgetApproval } from "./BudgetApproval";
import { RegionalBudgetSubmission } from "./RegionalBudgetSubmission";
import { RoadGrouping } from "./RoadGrouping";
import { RoadNetworkVerification } from "./RoadNetworkVerification";
import { Reports } from "./Reports";
import { Prioritization } from "./Prioritization";
import { GlobalSearchPage } from "./GlobalSearchPage";
import { MobileStagingDashboard } from "./MobileStagingDashboard";
import { LandingPage } from "./LandingPage";
import { BridgeLayout } from "./BridgeLayout";
import { DataIntegration } from "./DataIntegration";
import { UserManagement } from "./UserManagement";
import { SystemSetup } from "./SystemSetup";
import { Toaster } from "./ui/sonner";

// Layout component manages application state-based navigation
export function Layout() {
  const [currentPage, setCurrentPage] = useState("landing");

  const renderContent = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage onNavigate={setCurrentPage} />;
      case "bridge-system":
        return <BridgeLayout onNavigate={setCurrentPage} />;
      case "home-form":
        // This renders the main application (sidebar + dashboard)
        return (
          <div className="flex h-screen bg-background">
            <div className="flex-shrink-0">
              <Sidebar currentPage="dashboard" onPageChange={setCurrentPage} />
            </div>
            <main className="flex-1 overflow-auto">
              <Dashboard onNavigate={setCurrentPage} />
            </main>
          </div>
        );
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} />;
      case "network":
        return <NetworkManagement onNavigate={setCurrentPage} />;
      case "network-boundaries":
        return <NetworkManagement activeTab="boundaries" onNavigate={setCurrentPage} />;
      case "network-road-groups":
        return <NetworkManagement activeTab="road-groups" onNavigate={setCurrentPage} />;
      case "network-links":
        return <NetworkManagement activeTab="links" onNavigate={setCurrentPage} />;
      case "network-sections":
        return <NetworkManagement activeTab="sections" onNavigate={setCurrentPage} />;
      case "network-subsections":
        return <NetworkManagement activeTab="subsections" onNavigate={setCurrentPage} />;
      case "gis":
        return <GIS />;
      case "pavement":
        return <PavementInventory />;
      case "drainage":
        return <DrainageInventory />;
      case "drainage-culverts":
        return <DrainageInventory activeTab="culverts" />;
      case "drainage-sidedrains":
        return <DrainageInventory activeTab="sidedrains" />;
      case "drainage-bridges":
        return <DrainageInventory activeTab="bridges" />;
      case "furniture":
        return <RoadFurnitureInventory />;
      case "rawdatacapture":
        return <RawDataCapture />;
      case "videologging":
        return <VideoLogging />;
      case "iridatacollection":
        return <IRIDataCollection />;
      case "visualinspection":
        return <VisualInspection />;
      case "gpsspeed":
        return <GPSSpeed />;
      case "needsbudget":
        return <NeedsBasedBudget />;
      case "constrainedbudget":
        return <ConstrainedBudget />;
      case "multiyearbudget":
        return <MultiYearBudget />;
      case "emergencybudget":
        return <EmergencyBudget />;
      case "budgetworkflow":
        return <BudgetWorkflow />;
      case "conditionsummary":
        return <ConditionSummary />;
      case "conditionevaluation":
        return <ConditionEvaluation />;
      case "deteriorationevaluation":
        return <DeteriorationEvaluation />;
      case "standardslibrary":
        return <MaintenanceStandardsLibrary />;
      case "programming":
        return <Programming />;
      case "maintenanceupdate":
        return <MaintenanceUpdate />;
      case "budgetapproval":
        return <BudgetApproval />;
      case "regionalbudgetsubmission":
      case "regionalsubmission":
        return <RegionalBudgetSubmission />;
      case "roadgrouping":
        return <RoadGrouping />;
      case "roadnetworkverification":
        return <RoadNetworkVerification />;
      case "reports":
        return <Reports />;
      case "prioritization":
        return <Prioritization />;
      case "globalsearch":
        return <GlobalSearchPage />;
      case "mobilestaging-dashboard":
        return <MobileStagingDashboard />;
      case "dataintegration":
        return <DataIntegration />;
      case "user-management":
      case "usermanagement":
        return <UserManagement onNavigate={setCurrentPage} />;
      case "system-setup":
      case "systemsetup":
        return <SystemSetup onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  // If we're on landing page or home-form, render full screen
  if (currentPage === "landing" || currentPage === "home-form" || currentPage === "bridge-system" || currentPage === "user-management" || currentPage === "usermanagement" || currentPage === "systemsetup" || currentPage === "system-setup") {
    return (
      <>
        {renderContent()}
        <Toaster />
      </>
    );
  }

  // Otherwise render with sidebar
  return (
    <>
      <div className="flex h-screen bg-background">
        <div className="flex-shrink-0">
          <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        </div>
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
      <Toaster />
    </>
  );
}
