import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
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
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  Video,
  Upload,
  Play,
  Pause,
  CheckCircle2,
  AlertTriangle,
  Camera
} from "lucide-react";
import { VideoLoggingDialog } from "./VideoLoggingDialog";

interface VideoSession {
  id: string;
  sessionId: string;
  road: string;
  section: string;
  surveyYear: string;
  captureDate: string;
  videoFile: string;
  duration: string;
  fileSize: string;
  chainageStart: string;
  chainageEnd: string;
  status: "Processing" | "Completed" | "Failed" | "Pending";
  aiDetections: number;
  processingProgress: number;
  uploadedBy: string;
}

export function VideoLogging() {
  const [selectedSession, setSelectedSession] = useState<VideoSession | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Sample data
  const [sessions] = useState<VideoSession[]>([
    {
      id: "1",
      sessionId: "VID-2024-001",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      surveyYear: "2024",
      captureDate: "2024-02-20",
      videoFile: "n1_survey_20240220.mp4",
      duration: "2:15:30",
      fileSize: "4.2 GB",
      chainageStart: "0.0",
      chainageEnd: "35.5",
      status: "Completed",
      aiDetections: 245,
      processingProgress: 100,
      uploadedBy: "Survey Team A"
    },
    {
      id: "2",
      sessionId: "VID-2024-002",
      road: "N2 Highway",
      section: "Tema-Aflao",
      surveyYear: "2024",
      captureDate: "2024-02-21",
      videoFile: "n2_survey_20240221.mp4",
      duration: "1:45:15",
      fileSize: "3.1 GB",
      chainageStart: "0.0",
      chainageEnd: "28.3",
      status: "Processing",
      aiDetections: 167,
      processingProgress: 65,
      uploadedBy: "Survey Team B"
    },
    {
      id: "3",
      sessionId: "VID-2024-003",
      road: "N6 Highway",
      section: "Tema-Akosombo",
      surveyYear: "2024",
      captureDate: "2024-02-22",
      videoFile: "n6_survey_20240222.mp4",
      duration: "0:58:42",
      fileSize: "1.8 GB",
      chainageStart: "0.0",
      chainageEnd: "15.2",
      status: "Pending",
      aiDetections: 0,
      processingProgress: 0,
      uploadedBy: "External Consultant"
    },
    {
      id: "4",
      sessionId: "VID-2024-004",
      road: "N1 Highway",
      section: "Kumasi-Tamale",
      surveyYear: "2024",
      captureDate: "2024-02-23",
      videoFile: "n1_survey_20240223.mp4",
      duration: "3:20:10",
      fileSize: "5.8 GB",
      chainageStart: "120.0",
      chainageEnd: "175.5",
      status: "Failed",
      aiDetections: 0,
      processingProgress: 35,
      uploadedBy: "Survey Team A"
    },
    {
      id: "5",
      sessionId: "VID-2024-005",
      road: "N4 Highway",
      section: "Cape Coast-Takoradi",
      surveyYear: "2024",
      captureDate: "2024-02-24",
      videoFile: "n4_survey_20240224.mp4",
      duration: "2:05:20",
      fileSize: "3.9 GB",
      chainageStart: "0.0",
      chainageEnd: "32.8",
      status: "Completed",
      aiDetections: 312,
      processingProgress: 100,
      uploadedBy: "Survey Team C"
    }
  ]);

  // Filter and search logic
  const filteredSessions = sessions.filter((session) => {
    const matchesSearch =
      session.sessionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.road.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.section.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === "all" || session.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredSessions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSessions = filteredSessions.slice(startIndex, startIndex + itemsPerPage);

  const handleViewDetails = (session: VideoSession) => {
    setSelectedSession(session);
    setIsDetailsOpen(true);
  };

  const handleAddNew = () => {
    setSelectedSession(null);
    setIsAddDialogOpen(true);
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "Processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Failed":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Summary statistics
  const totalSessions = sessions.length;
  const completedSessions = sessions.filter(s => s.status === "Completed").length;
  const processingSessions = sessions.filter(s => s.status === "Processing").length;
  const totalDetections = sessions.reduce((sum, s) => sum + s.aiDetections, 0);

  return (
    <div className="p-8 ml-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
          Video Logging (AI Support)
        </h1>
        <p className="text-muted-foreground">
          Upload and process road survey videos with AI-powered defect detection
        </p>
      </div>

      {/* Filters and Actions */}
      <Card className="mb-6 border-green-200 rounded-3xl">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4">
            {/* Search and Action Buttons */}
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Search by session ID, road, or section..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button
                onClick={handleAddNew}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Plus className="size-4 mr-2" />
                Upload New Video
              </Button>
              <Button variant="outline" className="border-green-200">
                <Download className="size-4 mr-2" />
                Export
              </Button>
            </div>

            {/* Filter Controls */}
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <Label className="text-xs mb-1.5 block">Status</Label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Processing">Processing</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                variant="outline"
                onClick={() => {
                  setFilterStatus("all");
                  setSearchTerm("");
                }}
                className="border-green-200"
              >
                <Filter className="size-4 mr-2" />
                Clear Filters
              </Button>
            </div>

            {/* Results Count */}
            <div className="text-sm text-muted-foreground">
              Showing {paginatedSessions.length} of {filteredSessions.length} sessions
              {filteredSessions.length !== totalSessions && ` (filtered from ${totalSessions} total)`}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Video Sessions Table */}
      <Card className="border-green-200 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Session ID</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Road</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Section</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Survey Year</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Capture Date</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Video File</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Duration</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Chainage</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Status</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">AI Detections</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-green-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {paginatedSessions.map((session) => (
                  <tr key={session.id} className="hover:bg-green-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Video className="size-4 text-purple-600" />
                        <span className="font-medium text-sm">{session.sessionId}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm">{session.road}</td>
                    <td className="py-4 px-6 text-sm text-muted-foreground">{session.section}</td>
                    <td className="py-4 px-6 text-sm">{session.surveyYear}</td>
                    <td className="py-4 px-6 text-sm">
                      {new Date(session.captureDate).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm font-medium">{session.videoFile}</div>
                      <div className="text-xs text-muted-foreground">{session.fileSize}</div>
                    </td>
                    <td className="py-4 px-6 text-sm font-mono">{session.duration}</td>
                    <td className="py-4 px-6 text-sm">
                      {session.chainageStart} - {session.chainageEnd} km
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col gap-1">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeColor(
                            session.status
                          )}`}
                        >
                          {session.status}
                        </span>
                        {session.status === "Processing" && (
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                              style={{ width: `${session.processingProgress}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {session.aiDetections > 0 ? (
                        <div className="flex items-center gap-1">
                          <Camera className="size-4 text-purple-600" />
                          <span className="text-sm font-medium text-purple-600">
                            {session.aiDetections}
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(session)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Eye className="size-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50">
              <div className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="size-4 mr-1" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="size-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Details Dialog */}
      <VideoLoggingDialog
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        session={selectedSession}
      />

      {/* Add New Dialog */}
      <VideoLoggingDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        session={null}
      />
    </div>
  );
}
