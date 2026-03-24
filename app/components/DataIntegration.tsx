import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Database,
  Search,
  Filter,
  Download,
  Play,
  RotateCcw,
  CheckCircle,
  Clock,
  AlertTriangle,
  XCircle,
  MoreVertical,
  Eye,
  FileText,
  Activity,
  Layers,
  ArrowRight,
  Pause,
  SkipForward,
  X,
} from "lucide-react";
import { toast } from "sonner";

interface IntegrationSession {
  id: string;
  sessionId: string;
  roadSection: string;
  integrationType: "Pavement Condition" | "Bridge Inspection" | "Asset Inventory" | "Drainage Survey" | "Road Furniture";
  recordCount: number;
  validationStatus: "passed" | "warning" | "failed";
  integrationStatus: "pending" | "ready" | "in-progress" | "completed" | "failed" | "rolled-back";
  scheduledDate: string;
  integrationDate?: string;
  rollbackEnabled: boolean;
  integratedBy?: string;
  targetDatabase: string;
  dataSize: string;
  affectedTables: string[];
  dependentSessions?: string[];
}

export function DataIntegration() {
  const [activeTab, setActiveTab] = useState<"pending" | "completed" | "history">("pending");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [showIntegrationModal, setShowIntegrationModal] = useState(false);
  const [showRollbackModal, setShowRollbackModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [showTablesModal, setShowTablesModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState<IntegrationSession | null>(null);

  // Mock data for integration sessions
  const integrationSessions: IntegrationSession[] = [
    {
      id: "int-001",
      sessionId: "MOB-2026-001",
      roadSection: "N1 Highway - Km 45-67",
      integrationType: "Pavement Condition",
      recordCount: 245,
      validationStatus: "passed",
      integrationStatus: "ready",
      scheduledDate: "2026-03-15 14:00",
      rollbackEnabled: true,
      targetDatabase: "RAMS_Pavement",
      dataSize: "12.4 MB",
      affectedTables: ["pavement_surveys", "distress_records", "survey_photos"],
    },
    {
      id: "int-002",
      sessionId: "MOB-2026-003",
      roadSection: "M2 Motorway - Km 89-102",
      integrationType: "Bridge Inspection",
      recordCount: 18,
      validationStatus: "passed",
      integrationStatus: "ready",
      scheduledDate: "2026-03-15 15:30",
      rollbackEnabled: true,
      targetDatabase: "RAMS_Bridges",
      dataSize: "8.2 MB",
      affectedTables: ["bridge_inspections", "bridge_components", "inspection_photos"],
    },
    {
      id: "int-003",
      sessionId: "MOB-2026-007",
      roadSection: "M5 Motorway - Km 45-62",
      integrationType: "Asset Inventory",
      recordCount: 156,
      validationStatus: "warning",
      integrationStatus: "pending",
      scheduledDate: "2026-03-16 09:00",
      rollbackEnabled: true,
      targetDatabase: "RAMS_Assets",
      dataSize: "15.7 MB",
      affectedTables: ["asset_inventory", "asset_conditions", "asset_locations"],
      dependentSessions: ["MOB-2026-005"],
    },
    {
      id: "int-004",
      sessionId: "MOB-2026-002",
      roadSection: "R24 Regional - Km 12-28",
      integrationType: "Pavement Condition",
      recordCount: 189,
      validationStatus: "passed",
      integrationStatus: "completed",
      scheduledDate: "2026-03-14 10:00",
      integrationDate: "2026-03-14 10:15",
      rollbackEnabled: true,
      integratedBy: "System Admin",
      targetDatabase: "RAMS_Pavement",
      dataSize: "9.8 MB",
      affectedTables: ["pavement_surveys", "distress_records", "survey_photos"],
    },
    {
      id: "int-005",
      sessionId: "MOB-2026-004",
      roadSection: "C15 County Road - Km 5-18",
      integrationType: "Drainage Survey",
      recordCount: 67,
      validationStatus: "passed",
      integrationStatus: "completed",
      scheduledDate: "2026-03-13 11:30",
      integrationDate: "2026-03-13 11:42",
      rollbackEnabled: true,
      integratedBy: "John Smith",
      targetDatabase: "RAMS_Drainage",
      dataSize: "5.3 MB",
      affectedTables: ["drainage_inventory", "drainage_conditions", "culvert_inspections"],
    },
    {
      id: "int-006",
      sessionId: "MOB-2026-009",
      roadSection: "C22 County Road - Km 8-15",
      integrationType: "Road Furniture",
      recordCount: 94,
      validationStatus: "passed",
      integrationStatus: "in-progress",
      scheduledDate: "2026-03-15 13:00",
      rollbackEnabled: false,
      targetDatabase: "RAMS_Furniture",
      dataSize: "7.1 MB",
      affectedTables: ["furniture_inventory", "furniture_conditions", "signage_records"],
    },
    {
      id: "int-007",
      sessionId: "MOB-2026-006",
      roadSection: "Industrial Park Extension",
      integrationType: "Asset Inventory",
      recordCount: 45,
      validationStatus: "passed",
      integrationStatus: "rolled-back",
      scheduledDate: "2026-03-12 14:00",
      integrationDate: "2026-03-12 14:18",
      rollbackEnabled: false,
      integratedBy: "Sarah Johnson",
      targetDatabase: "RAMS_Assets",
      dataSize: "3.9 MB",
      affectedTables: ["asset_inventory", "asset_conditions", "asset_locations"],
    },
  ];

  // Calculate statistics
  const stats = useMemo(() => {
    return {
      ready: integrationSessions.filter(s => s.integrationStatus === "ready").length,
      pending: integrationSessions.filter(s => s.integrationStatus === "pending").length,
      inProgress: integrationSessions.filter(s => s.integrationStatus === "in-progress").length,
      completed: integrationSessions.filter(s => s.integrationStatus === "completed").length,
      totalRecords: integrationSessions
        .filter(s => s.integrationStatus === "ready" || s.integrationStatus === "pending")
        .reduce((sum, s) => sum + s.recordCount, 0),
    };
  }, []);

  // Filter sessions based on active tab and search
  const filteredSessions = useMemo(() => {
    let sessions = integrationSessions;

    // Filter by tab
    if (activeTab === "pending") {
      sessions = sessions.filter(
        s => s.integrationStatus === "pending" || 
            s.integrationStatus === "ready" || 
            s.integrationStatus === "in-progress"
      );
    } else if (activeTab === "completed") {
      sessions = sessions.filter(s => s.integrationStatus === "completed");
    } else {
      // history - show all
      sessions = integrationSessions;
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      sessions = sessions.filter(
        s =>
          s.sessionId.toLowerCase().includes(query) ||
          s.roadSection.toLowerCase().includes(query) ||
          s.integrationType.toLowerCase().includes(query)
      );
    }

    return sessions;
  }, [activeTab, searchQuery]);

  const getValidationBadge = (status: string) => {
    switch (status) {
      case "passed":
        return <Badge className="bg-green-500 text-white">Passed</Badge>;
      case "warning":
        return <Badge className="bg-yellow-500 text-white">Warning</Badge>;
      case "failed":
        return <Badge className="bg-red-500 text-white">Failed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getIntegrationStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-gray-500 text-white">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
      case "ready":
        return (
          <Badge className="bg-blue-500 text-white">
            <CheckCircle className="w-3 h-3 mr-1" />
            Ready
          </Badge>
        );
      case "in-progress":
        return (
          <Badge className="bg-purple-500 text-white">
            <Activity className="w-3 h-3 mr-1 animate-pulse" />
            In Progress
          </Badge>
        );
      case "completed":
        return (
          <Badge className="bg-green-500 text-white">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </Badge>
        );
      case "failed":
        return (
          <Badge className="bg-red-500 text-white">
            <XCircle className="w-3 h-3 mr-1" />
            Failed
          </Badge>
        );
      case "rolled-back":
        return (
          <Badge className="bg-orange-500 text-white">
            <RotateCcw className="w-3 h-3 mr-1" />
            Rolled Back
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const handleIntegrate = (session: IntegrationSession) => {
    setSelectedSession(session);
    setShowIntegrationModal(true);
  };

  const handleRollback = (session: IntegrationSession) => {
    setSelectedSession(session);
    setShowRollbackModal(true);
  };

  const confirmIntegration = () => {
    // In a real app, this would trigger the integration process
    console.log("Starting integration for:", selectedSession?.sessionId);
    toast.success(`Integration for ${selectedSession?.sessionId} started successfully`);
    setShowIntegrationModal(false);
    setSelectedSession(null);
  };

  const confirmRollback = () => {
    // In a real app, this would trigger the rollback process
    console.log("Rolling back integration for:", selectedSession?.sessionId);
    toast.success(`Integration for ${selectedSession?.sessionId} rolled back successfully`);
    setShowRollbackModal(false);
    setSelectedSession(null);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8faf9' }}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col space-y-3">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Data Integration</h1>
            <p className="text-muted-foreground mt-1">
              Integrate validated survey data into the Core RAMS database
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ready to Integrate</p>
                  <p className="text-2xl font-bold mt-1">{stats.ready}</p>
                  <p className="text-xs text-muted-foreground mt-1">Sessions approved</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Validation</p>
                  <p className="text-2xl font-bold mt-1">{stats.pending}</p>
                  <p className="text-xs text-muted-foreground mt-1">Awaiting approval</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold mt-1">{stats.inProgress}</p>
                  <p className="text-xs text-muted-foreground mt-1">Currently integrating</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white animate-pulse" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Records</p>
                  <p className="text-2xl font-bold mt-1">{stats.totalRecords.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Ready for integration</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                  <Database className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Integration Queue</CardTitle>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowFilterModal(true)}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    toast.success("Integration log exported successfully");
                    console.log("Exporting integration log...");
                  }}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Log
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Tab Navigation */}
            <div className="flex border-b mb-4">
              <button
                onClick={() => setActiveTab("pending")}
                className={`px-4 py-2 font-medium text-sm transition-colors ${
                  activeTab === "pending"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Pending Integration ({stats.ready + stats.pending + stats.inProgress})
              </button>
              <button
                onClick={() => setActiveTab("completed")}
                className={`px-4 py-2 font-medium text-sm transition-colors ${
                  activeTab === "completed"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Completed ({stats.completed})
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`px-4 py-2 font-medium text-sm transition-colors ${
                  activeTab === "history"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Full History
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by session ID, road section, or integration type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Integration Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left p-3 font-medium text-sm">Session ID</th>
                    <th className="text-left p-3 font-medium text-sm">Road Section</th>
                    <th className="text-left p-3 font-medium text-sm">Integration Type</th>
                    <th className="text-left p-3 font-medium text-sm">Records</th>
                    <th className="text-left p-3 font-medium text-sm">Data Size</th>
                    <th className="text-left p-3 font-medium text-sm">Target DB</th>
                    <th className="text-left p-3 font-medium text-sm">Validation</th>
                    <th className="text-left p-3 font-medium text-sm">Status</th>
                    <th className="text-left p-3 font-medium text-sm">Scheduled</th>
                    <th className="text-left p-3 font-medium text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSessions.length > 0 ? (
                    filteredSessions.map((session) => (
                      <tr
                        key={session.id}
                        onClick={() => setSelectedRowId(session.id)}
                        className={`border-b cursor-pointer transition-colors ${
                          selectedRowId === session.id
                            ? 'bg-blue-50 border-l-4 border-l-blue-600'
                            : 'hover:bg-muted/30'
                        }`}
                      >
                        <td className="p-3 text-sm font-medium">{session.sessionId}</td>
                        <td className="p-3 text-sm">{session.roadSection}</td>
                        <td className="p-3 text-sm">
                          <div className="flex items-center gap-2">
                            <Layers className="w-4 h-4 text-blue-600" />
                            {session.integrationType}
                          </div>
                        </td>
                        <td className="p-3 text-sm font-medium">{session.recordCount.toLocaleString()}</td>
                        <td className="p-3 text-sm">{session.dataSize}</td>
                        <td className="p-3 text-sm text-muted-foreground">{session.targetDatabase}</td>
                        <td className="p-3 text-sm">{getValidationBadge(session.validationStatus)}</td>
                        <td className="p-3 text-sm">{getIntegrationStatusBadge(session.integrationStatus)}</td>
                        <td className="p-3 text-sm">{session.scheduledDate}</td>
                        <td className="p-3 text-sm">
                          <div className="flex items-center gap-2">
                            {session.integrationStatus === "ready" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleIntegrate(session);
                                }}
                                title="Start Integration"
                              >
                                <Play className="w-4 h-4 text-green-600" />
                              </Button>
                            )}
                            {session.integrationStatus === "completed" && session.rollbackEnabled && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRollback(session);
                                }}
                                title="Rollback Integration"
                              >
                                <RotateCcw className="w-4 h-4 text-orange-600" />
                              </Button>
                            )}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedSession(session);
                                    setShowDetailsModal(true);
                                  }}
                                >
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedSession(session);
                                    setShowLogModal(true);
                                  }}
                                >
                                  <FileText className="w-4 h-4 mr-2" />
                                  View Integration Log
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedSession(session);
                                    setShowTablesModal(true);
                                  }}
                                >
                                  <Database className="w-4 h-4 mr-2" />
                                  View Affected Tables
                                </DropdownMenuItem>
                                {session.integrationStatus === "pending" && (
                                  <DropdownMenuItem
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toast.success(`Session ${session.sessionId} has been skipped`);
                                      console.log("Skipping session:", session.sessionId);
                                    }}
                                  >
                                    <SkipForward className="w-4 h-4 mr-2" />
                                    Skip Session
                                  </DropdownMenuItem>
                                )}
                                {session.integrationStatus === "in-progress" && (
                                  <DropdownMenuItem
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toast.success(`Integration for ${session.sessionId} has been paused`);
                                      console.log("Pausing integration:", session.sessionId);
                                    }}
                                  >
                                    <Pause className="w-4 h-4 mr-2" />
                                    Pause Integration
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={10} className="p-8 text-center text-muted-foreground">
                        <Database className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No integration sessions found</p>
                        {searchQuery && (
                          <p className="text-sm mt-1">Try adjusting your search criteria</p>
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Info */}
            {filteredSessions.length > 0 && (
              <div className="mt-4 text-sm text-muted-foreground">
                Showing {filteredSessions.length} session{filteredSessions.length !== 1 && "s"}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Integration Confirmation Modal */}
      {showIntegrationModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5 text-green-600" />
                Confirm Data Integration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-medium text-blue-900 mb-2">
                  You are about to integrate the following session into the Core RAMS database:
                </p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Session ID:</span>
                    <p className="font-medium">{selectedSession.sessionId}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Road Section:</span>
                    <p className="font-medium">{selectedSession.roadSection}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Integration Type:</span>
                    <p className="font-medium">{selectedSession.integrationType}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Record Count:</span>
                    <p className="font-medium">{selectedSession.recordCount.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Target Database:</span>
                    <p className="font-medium">{selectedSession.targetDatabase}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Data Size:</span>
                    <p className="font-medium">{selectedSession.dataSize}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-medium text-sm">Affected Tables:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedSession.affectedTables.map((table, index) => (
                    <Badge key={index} variant="outline" className="font-mono text-xs">
                      {table}
                    </Badge>
                  ))}
                </div>
              </div>

              {selectedSession.dependentSessions && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-sm font-medium text-yellow-900 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Dependencies Detected
                  </p>
                  <p className="text-xs text-yellow-800 mt-1">
                    Sessions: {selectedSession.dependentSessions.join(", ")} must be integrated first
                  </p>
                </div>
              )}

              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm font-medium text-green-900 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Rollback Enabled
                </p>
                <p className="text-xs text-green-800 mt-1">
                  This integration can be rolled back if needed within 30 days
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowIntegrationModal(false);
                    setSelectedSession(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmIntegration}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Integration
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Rollback Confirmation Modal */}
      {showRollbackModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-orange-600" />
                Confirm Rollback
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <p className="text-sm font-medium text-orange-900 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Warning: This action will reverse the integration
                </p>
                <p className="text-sm text-orange-800">
                  All data integrated from this session will be removed from the RAMS database. This action cannot be undone.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Session ID:</span>
                  <p className="font-medium">{selectedSession.sessionId}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Integration Date:</span>
                  <p className="font-medium">{selectedSession.integrationDate}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Records to Remove:</span>
                  <p className="font-medium">{selectedSession.recordCount.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Integrated By:</span>
                  <p className="font-medium">{selectedSession.integratedBy}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-medium text-sm">Tables to be Modified:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedSession.affectedTables.map((table, index) => (
                    <Badge key={index} variant="outline" className="font-mono text-xs text-orange-600">
                      {table}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowRollbackModal(false);
                    setSelectedSession(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmRollback}
                  className="bg-gradient-to-r from-orange-600 to-orange-700 text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Confirm Rollback
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowDetailsModal(false)}>
          <Card className="w-full max-w-3xl mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  Integration Session Details
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowDetailsModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-muted-foreground">Session ID</Label>
                    <p className="font-medium mt-1">{selectedSession.sessionId}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Road Section</Label>
                    <p className="font-medium mt-1">{selectedSession.roadSection}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Integration Type</Label>
                    <p className="font-medium mt-1">{selectedSession.integrationType}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Record Count</Label>
                    <p className="font-medium mt-1">{selectedSession.recordCount.toLocaleString()}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Data Size</Label>
                    <p className="font-medium mt-1">{selectedSession.dataSize}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Target Database</Label>
                    <p className="font-medium mt-1">{selectedSession.targetDatabase}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Scheduled Date</Label>
                    <p className="font-medium mt-1">{selectedSession.scheduledDate}</p>
                  </div>
                  {selectedSession.integrationDate && (
                    <div>
                      <Label className="text-muted-foreground">Integration Date</Label>
                      <p className="font-medium mt-1">{selectedSession.integrationDate}</p>
                    </div>
                  )}
                  <div>
                    <Label className="text-muted-foreground">Validation Status</Label>
                    <div className="mt-1">{getValidationBadge(selectedSession.validationStatus)}</div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Integration Status</Label>
                    <div className="mt-1">{getIntegrationStatusBadge(selectedSession.integrationStatus)}</div>
                  </div>
                  {selectedSession.integratedBy && (
                    <div>
                      <Label className="text-muted-foreground">Integrated By</Label>
                      <p className="font-medium mt-1">{selectedSession.integratedBy}</p>
                    </div>
                  )}
                  <div>
                    <Label className="text-muted-foreground">Rollback Enabled</Label>
                    <p className="font-medium mt-1">{selectedSession.rollbackEnabled ? 'Yes' : 'No'}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Affected Tables</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedSession.affectedTables.map((table, index) => (
                      <Badge key={index} variant="outline" className="font-mono text-xs">
                        {table}
                      </Badge>
                    ))}
                  </div>
                </div>
                {selectedSession.dependentSessions && (
                  <div>
                    <Label className="text-muted-foreground">Dependent Sessions</Label>
                    <p className="text-sm mt-1">{selectedSession.dependentSessions.join(", ")}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Integration Log Modal */}
      {showLogModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowLogModal(false)}>
          <Card className="w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Integration Log - {selectedSession.sessionId}
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowLogModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-xs space-y-1 max-h-96 overflow-y-auto">
                <div>[2026-03-15 10:00:00] INFO: Integration session initialized for {selectedSession.sessionId}</div>
                <div>[2026-03-15 10:00:01] INFO: Validating data integrity...</div>
                <div>[2026-03-15 10:00:02] SUCCESS: All validation checks passed</div>
                <div>[2026-03-15 10:00:03] INFO: Connecting to {selectedSession.targetDatabase}...</div>
                <div>[2026-03-15 10:00:04] SUCCESS: Database connection established</div>
                <div>[2026-03-15 10:00:05] INFO: Starting data transformation...</div>
                <div>[2026-03-15 10:00:10] INFO: Processing {selectedSession.recordCount} records...</div>
                <div>[2026-03-15 10:00:15] INFO: Records transformed successfully</div>
                <div>[2026-03-15 10:00:16] INFO: Beginning database transaction...</div>
                <div>[2026-03-15 10:00:20] INFO: Inserting data into {selectedSession.affectedTables[0]}...</div>
                <div>[2026-03-15 10:00:25] INFO: Inserted {Math.floor(selectedSession.recordCount * 0.4)} records</div>
                <div>[2026-03-15 10:00:30] INFO: Inserting data into {selectedSession.affectedTables[1]}...</div>
                <div>[2026-03-15 10:00:35] INFO: Inserted {Math.floor(selectedSession.recordCount * 0.35)} records</div>
                <div>[2026-03-15 10:00:40] INFO: Inserting data into {selectedSession.affectedTables[2]}...</div>
                <div>[2026-03-15 10:00:45] INFO: Inserted {Math.floor(selectedSession.recordCount * 0.25)} records</div>
                <div>[2026-03-15 10:00:46] INFO: Creating indexes...</div>
                <div>[2026-03-15 10:00:50] SUCCESS: Indexes created successfully</div>
                <div>[2026-03-15 10:00:51] INFO: Committing transaction...</div>
                <div>[2026-03-15 10:00:55] SUCCESS: Transaction committed</div>
                <div>[2026-03-15 10:00:56] INFO: Creating backup point for rollback...</div>
                <div>[2026-03-15 10:01:00] SUCCESS: Backup created</div>
                <div>[2026-03-15 10:01:01] SUCCESS: Integration completed successfully</div>
                <div>[2026-03-15 10:01:01] INFO: Total records integrated: {selectedSession.recordCount}</div>
                <div>[2026-03-15 10:01:01] INFO: Data size: {selectedSession.dataSize}</div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Affected Tables Modal */}
      {showTablesModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowTablesModal(false)}>
          <Card className="w-full max-w-2xl mx-4" onClick={(e) => e.stopPropagation()}>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-600" />
                  Affected Database Tables
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowTablesModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
                  <p className="font-medium text-blue-900">Database: {selectedSession.targetDatabase}</p>
                  <p className="text-blue-700 text-xs mt-1">Total Records: {selectedSession.recordCount.toLocaleString()}</p>
                </div>
                <div className="space-y-2">
                  {selectedSession.affectedTables.map((table, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Database className="w-4 h-4 text-blue-600" />
                          <span className="font-mono text-sm font-medium">{table}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {index === 0 ? Math.floor(selectedSession.recordCount * 0.4) : 
                           index === 1 ? Math.floor(selectedSession.recordCount * 0.35) : 
                           Math.floor(selectedSession.recordCount * 0.25)} records
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {index === 0 ? 'Primary survey data table' : 
                         index === 1 ? 'Secondary records table' : 
                         'Media and attachments table'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowFilterModal(false)}>
          <Card className="w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-blue-600" />
                  Filter Options
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowFilterModal(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Integration Type</Label>
                  <div className="mt-2 space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Pavement Condition</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Bridge Inspection</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Asset Inventory</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Drainage Survey</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Road Furniture</span>
                    </label>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Validation Status</Label>
                  <div className="mt-2 space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Passed</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">Warning</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Failed</span>
                    </label>
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button variant="outline" onClick={() => setShowFilterModal(false)}>
                    Cancel
                  </Button>
                  <Button 
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                    onClick={() => {
                      toast.success("Filters applied successfully");
                      setShowFilterModal(false);
                    }}
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
