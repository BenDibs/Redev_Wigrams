import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { 
  Smartphone, 
  Upload, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Search,
  Download,
  Eye,
  MoreVertical,
  Filter,
  FileEdit,
  Edit,
  FileText
} from "lucide-react";
import { SessionReviewModal } from "./SessionReviewModal";

interface MobileSession {
  id: string;
  sessionId: string;
  teamName: string;
  surveyor: string;
  device: string;
  uploadDate: string;
  uploadTime: string;
  recordCount: number;
  roadSection: string;
  surveyType: string;
  networkStatus: "In Network" | "Not in Network";
  status: "uploaded" | "pending" | "error" | "approved";
  errorCount?: number;
  reviewedBy?: string;
  approvedDate?: string;
}

export function MobileStagingDashboard() {
  const [activeTab, setActiveTab] = useState<"uploaded" | "pending" | "error" | "approved">("uploaded");
  const [searchQuery, setSearchQuery] = useState("");
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<MobileSession | null>(null);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);

  // Mock data for mobile sessions
  const mobileSessions: MobileSession[] = [
    {
      id: "ms-001",
      sessionId: "MOB-2026-001",
      teamName: "Northern Survey Team",
      surveyor: "Alice Johnson",
      device: "iPhone 15",
      uploadDate: "2026-03-12",
      uploadTime: "09:15 AM",
      recordCount: 156,
      roadSection: "N1 Highway - Km 45-67",
      surveyType: "Pavement Condition",
      networkStatus: "In Network",
      status: "uploaded",
    },
    {
      id: "ms-002",
      sessionId: "MOB-2026-002",
      teamName: "Eastern Survey Team",
      surveyor: "Bob Smith",
      device: "Samsung Galaxy S23",
      uploadDate: "2026-03-12",
      uploadTime: "10:30 AM",
      recordCount: 203,
      roadSection: "R24 Regional - Km 12-28",
      surveyType: "Asset Inventory",
      networkStatus: "In Network",
      status: "uploaded",
    },
    {
      id: "ms-003",
      sessionId: "MOB-2026-003",
      teamName: "Southern Survey Team",
      surveyor: "Charlie Brown",
      device: "Google Pixel 7",
      uploadDate: "2026-03-11",
      uploadTime: "02:45 PM",
      recordCount: 189,
      roadSection: "M2 Motorway - Km 89-102",
      surveyType: "Bridge Inspection",
      networkStatus: "In Network",
      status: "pending",
    },
    {
      id: "ms-004",
      sessionId: "MOB-2026-004",
      teamName: "Western Survey Team",
      surveyor: "David Wilson",
      device: "iPhone 14",
      uploadDate: "2026-03-11",
      uploadTime: "11:20 AM",
      recordCount: 145,
      roadSection: "C15 County Road - Km 5-18",
      surveyType: "Drainage Survey",
      networkStatus: "In Network",
      status: "pending",
    },
    {
      id: "ms-005",
      sessionId: "MOB-2026-005",
      teamName: "Central Survey Team",
      surveyor: "Eve Davis",
      device: "Samsung Galaxy S22",
      uploadDate: "2026-03-10",
      uploadTime: "03:30 PM",
      recordCount: 98,
      roadSection: "N3 Highway - Km 120-135",
      surveyType: "Pavement Condition",
      networkStatus: "In Network",
      status: "error",
      errorCount: 12,
    },
    {
      id: "ms-006",
      sessionId: "MOB-2026-006",
      teamName: "Northern Survey Team",
      surveyor: "Frank Lee",
      device: "Google Pixel 6",
      uploadDate: "2026-03-10",
      uploadTime: "01:15 PM",
      recordCount: 167,
      roadSection: "R45 Regional - Km 32-48",
      surveyType: "Asset Inventory",
      networkStatus: "In Network",
      status: "error",
      errorCount: 8,
    },
    {
      id: "ms-007",
      sessionId: "MOB-2026-007",
      teamName: "Eastern Survey Team",
      surveyor: "Grace White",
      device: "iPhone 15",
      uploadDate: "2026-03-09",
      uploadTime: "10:00 AM",
      recordCount: 224,
      roadSection: "M5 Motorway - Km 45-62",
      surveyType: "Pavement Condition",
      networkStatus: "In Network",
      status: "approved",
      reviewedBy: "John Smith",
      approvedDate: "2026-03-10",
    },
    {
      id: "ms-008",
      sessionId: "MOB-2026-008",
      teamName: "Southern Survey Team",
      surveyor: "Hannah Green",
      device: "Samsung Galaxy S23",
      uploadDate: "2026-03-09",
      uploadTime: "09:30 AM",
      recordCount: 178,
      roadSection: "N7 Highway - Km 78-95",
      surveyType: "Bridge Inspection",
      networkStatus: "In Network",
      status: "approved",
      reviewedBy: "Sarah Johnson",
      approvedDate: "2026-03-10",
    },
    {
      id: "ms-009",
      sessionId: "MOB-2026-009",
      teamName: "Western Survey Team",
      surveyor: "Ian Black",
      device: "Google Pixel 7",
      uploadDate: "2026-03-12",
      uploadTime: "08:45 AM",
      recordCount: 134,
      roadSection: "C22 County Road - Km 8-15",
      surveyType: "Drainage Survey",
      networkStatus: "In Network",
      status: "uploaded",
    },
    {
      id: "ms-010",
      sessionId: "MOB-2026-010",
      teamName: "Central Survey Team",
      surveyor: "Jack Brown",
      device: "iPhone 14",
      uploadDate: "2026-03-11",
      uploadTime: "04:00 PM",
      recordCount: 192,
      roadSection: "R18 Regional - Km 55-72",
      surveyType: "Asset Inventory",
      networkStatus: "In Network",
      status: "pending",
    },
    {
      id: "ms-011",
      sessionId: "MOB-2026-011",
      teamName: "Northern Survey Team",
      surveyor: "Karen White",
      device: "Samsung Galaxy S22",
      uploadDate: "2026-03-08",
      uploadTime: "11:45 AM",
      recordCount: 201,
      roadSection: "N4 Highway - Km 102-118",
      surveyType: "Pavement Condition",
      networkStatus: "In Network",
      status: "approved",
      reviewedBy: "Michael Chen",
      approvedDate: "2026-03-09",
    },
    {
      id: "ms-012",
      sessionId: "MOB-2026-012",
      teamName: "Eastern Survey Team",
      surveyor: "Liam Green",
      device: "Google Pixel 6",
      uploadDate: "2026-03-10",
      uploadTime: "02:20 PM",
      recordCount: 87,
      roadSection: "M8 Motorway - Km 34-42",
      surveyType: "Bridge Inspection",
      networkStatus: "In Network",
      status: "error",
      errorCount: 15,
    },
  ];

  // Calculate summary statistics
  const stats = useMemo(() => {
    return {
      uploaded: mobileSessions.filter(s => s.status === "uploaded").length,
      pending: mobileSessions.filter(s => s.status === "pending").length,
      errors: mobileSessions.filter(s => s.status === "error").length,
      approved: mobileSessions.filter(s => s.status === "approved").length,
      totalRecords: mobileSessions.reduce((sum, s) => sum + s.recordCount, 0),
      totalErrors: mobileSessions.filter(s => s.status === "error").reduce((sum, s) => sum + (s.errorCount || 0), 0),
    };
  }, []);

  // Filter sessions based on active tab and search query
  const filteredSessions = useMemo(() => {
    return mobileSessions
      .filter(session => session.status === activeTab)
      .filter(session => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
          session.sessionId.toLowerCase().includes(query) ||
          session.teamName.toLowerCase().includes(query) ||
          session.roadSection.toLowerCase().includes(query) ||
          session.surveyType.toLowerCase().includes(query)
        );
      });
  }, [activeTab, searchQuery]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "uploaded":
        return <Badge className="bg-blue-500 text-white">Uploaded</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500 text-white">Pending Review</Badge>;
      case "error":
        return <Badge className="bg-red-500 text-white">Error</Badge>;
      case "approved":
        return <Badge className="bg-green-500 text-white">Approved</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8faf9' }}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col space-y-3">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Mobile Staging Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Monitor and validate data uploaded from mobile survey applications
            </p>
          </div>
        </div>

        {/* Tabs and Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Mobile Survey Sessions</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Tab Navigation */}
            <div className="flex border-b mb-4">
              <button
                onClick={() => setActiveTab("uploaded")}
                className={`px-4 py-2 font-medium text-sm transition-colors ${
                  activeTab === "uploaded"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Uploaded Sessions ({stats.uploaded})
              </button>
              <button
                onClick={() => setActiveTab("pending")}
                className={`px-4 py-2 font-medium text-sm transition-colors ${
                  activeTab === "pending"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Pending Review ({stats.pending})
              </button>
              <button
                onClick={() => setActiveTab("error")}
                className={`px-4 py-2 font-medium text-sm transition-colors ${
                  activeTab === "error"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Errors ({stats.errors})
              </button>
              <button
                onClick={() => setActiveTab("approved")}
                className={`px-4 py-2 font-medium text-sm transition-colors ${
                  activeTab === "approved"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Approved ({stats.approved})
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by session ID, team name, road section, or survey type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left p-3 font-medium text-sm">Session ID</th>
                    <th className="text-left p-3 font-medium text-sm">Team Name</th>
                    <th className="text-left p-3 font-medium text-sm">Surveyor</th>
                    <th className="text-left p-3 font-medium text-sm">Device</th>
                    <th className="text-left p-3 font-medium text-sm">Upload Date</th>
                    <th className="text-left p-3 font-medium text-sm">Upload Time</th>
                    <th className="text-left p-3 font-medium text-sm">Road Link</th>
                    <th className="text-left p-3 font-medium text-sm">Survey Type</th>
                    <th className="text-left p-3 font-medium text-sm">Sections</th>
                    {activeTab === "error" && (
                      <th className="text-left p-3 font-medium text-sm">Errors</th>
                    )}
                    {activeTab === "approved" && (
                      <>
                        <th className="text-left p-3 font-medium text-sm">Reviewed By</th>
                        <th className="text-left p-3 font-medium text-sm">Approved Date</th>
                      </>
                    )}
                    <th className="text-left p-3 font-medium text-sm">Network Status</th>
                    <th className="text-left p-3 font-medium text-sm">Status</th>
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
                        <td className="p-3 text-sm">{session.teamName}</td>
                        <td className="p-3 text-sm">{session.surveyor}</td>
                        <td className="p-3 text-sm">{session.device}</td>
                        <td className="p-3 text-sm">{session.uploadDate}</td>
                        <td className="p-3 text-sm">{session.uploadTime}</td>
                        <td className="p-3 text-sm">{session.roadSection}</td>
                        <td className="p-3 text-sm">{session.surveyType}</td>
                        <td className="p-3 text-sm">{session.recordCount}</td>
                        {activeTab === "error" && (
                          <td className="p-3 text-sm">
                            <span className="text-red-600 font-medium">{session.errorCount}</span>
                          </td>
                        )}
                        {activeTab === "approved" && (
                          <>
                            <td className="p-3 text-sm">{session.reviewedBy}</td>
                            <td className="p-3 text-sm">{session.approvedDate}</td>
                          </>
                        )}
                        <td className="p-3 text-sm">
                          <span className="text-sm text-gray-900">
                            {session.networkStatus}
                          </span>
                        </td>
                        <td className="p-3 text-sm">{getStatusBadge(session.status)}</td>
                        <td className="p-3 text-sm">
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
                              {activeTab === "uploaded" && (
                                <DropdownMenuItem
                                  onClick={() => {
                                    setSelectedSession(session);
                                    setReviewModalOpen(true);
                                  }}
                                >
                                  <FileEdit className="w-4 h-4 mr-2" />
                                  Session Review
                                </DropdownMenuItem>
                              )}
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
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={activeTab === "approved" ? 14 : activeTab === "error" ? 13 : 12} className="p-8 text-center text-muted-foreground">
                        <Smartphone className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No sessions found</p>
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
                Showing {filteredSessions.length} session{filteredSessions.length !== 1 ? 's' : ''}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <SessionReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        session={selectedSession ? {
          sessionId: selectedSession.sessionId,
          surveyType: selectedSession.surveyType,
          roadSection: selectedSession.roadSection
        } : null}
      />
    </div>
  );
}
