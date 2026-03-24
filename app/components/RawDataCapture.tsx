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
  CheckCircle2,
  AlertTriangle,
  Database
} from "lucide-react";
import { RawDataCaptureDialog } from "./RawDataCaptureDialog";

interface SurveyRecord {
  id: string;
  surveyId: string;
  road: string;
  section: string;
  surveyDate: string;
  surveyMethod: string;
  team: string;
  carriageway: string;
  dataTypes: string[];
  recordCount: number;
  status: "Draft" | "Validated" | "Approved" | "Processing";
  validationIssues: number;
  chainageStart: string;
  chainageEnd: string;
  uploadedBy: string;
  uploadDate: string;
}

export function RawDataCapture() {
  const [selectedRecord, setSelectedRecord] = useState<SurveyRecord | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMethod, setFilterMethod] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Sample data
  const [records] = useState<SurveyRecord[]>([
    {
      id: "1",
      surveyId: "SRV-2024-001",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      surveyDate: "2024-02-15",
      surveyMethod: "IRI Vehicle",
      team: "Survey Team A",
      carriageway: "Both",
      dataTypes: ["IRI", "Speed"],
      recordCount: 156,
      status: "Approved",
      validationIssues: 0,
      chainageStart: "0.0",
      chainageEnd: "15.6",
      uploadedBy: "John Mensah",
      uploadDate: "2024-02-16"
    },
    {
      id: "2",
      surveyId: "SRV-2024-002",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      surveyDate: "2024-02-18",
      surveyMethod: "AI Camera",
      team: "Survey Team B",
      carriageway: "Right",
      dataTypes: ["AI Condition"],
      recordCount: 245,
      status: "Validated",
      validationIssues: 3,
      chainageStart: "15.6",
      chainageEnd: "40.1",
      uploadedBy: "Sarah Osei",
      uploadDate: "2024-02-19"
    },
    {
      id: "3",
      surveyId: "SRV-2024-003",
      road: "N6 Highway",
      section: "Tema-Akosombo",
      surveyDate: "2024-02-20",
      surveyMethod: "Visual Inspection",
      team: "External Consultant",
      carriageway: "Both",
      dataTypes: ["Visual"],
      recordCount: 45,
      status: "Draft",
      validationIssues: 8,
      chainageStart: "0.0",
      chainageEnd: "4.5",
      uploadedBy: "Kwame Addo",
      uploadDate: "2024-02-20"
    },
    {
      id: "4",
      surveyId: "SRV-2024-004",
      road: "N4 Highway",
      section: "Cape Coast-Takoradi",
      surveyDate: "2024-02-22",
      surveyMethod: "GPS Speed",
      team: "Survey Team C",
      carriageway: "Left",
      dataTypes: ["Speed"],
      recordCount: 189,
      status: "Processing",
      validationIssues: 0,
      chainageStart: "0.0",
      chainageEnd: "18.9",
      uploadedBy: "Ama Boateng",
      uploadDate: "2024-02-22"
    },
    {
      id: "5",
      surveyId: "SRV-2024-005",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      surveyDate: "2024-02-23",
      surveyMethod: "IRI Vehicle",
      team: "Survey Team A",
      carriageway: "Both",
      dataTypes: ["IRI", "Speed", "AI Condition"],
      recordCount: 312,
      status: "Validated",
      validationIssues: 5,
      chainageStart: "40.1",
      chainageEnd: "71.3",
      uploadedBy: "John Mensah",
      uploadDate: "2024-02-24"
    },
    {
      id: "6",
      surveyId: "SRV-2024-006",
      road: "N2 Highway",
      section: "Tema-Aflao",
      surveyDate: "2024-02-24",
      surveyMethod: "AI Camera",
      team: "Survey Team B",
      carriageway: "Right",
      dataTypes: ["AI Condition"],
      recordCount: 167,
      status: "Approved",
      validationIssues: 0,
      chainageStart: "0.0",
      chainageEnd: "16.7",
      uploadedBy: "Sarah Osei",
      uploadDate: "2024-02-25"
    },
    {
      id: "7",
      surveyId: "SRV-2024-007",
      road: "N8 Highway",
      section: "Kumasi-Tamale",
      surveyDate: "2024-02-25",
      surveyMethod: "Visual Inspection",
      team: "External Consultant",
      carriageway: "Both",
      dataTypes: ["Visual"],
      recordCount: 78,
      status: "Draft",
      validationIssues: 12,
      chainageStart: "0.0",
      chainageEnd: "7.8",
      uploadedBy: "Kwame Addo",
      uploadDate: "2024-02-25"
    }
  ]);

  // Filter and search logic
  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.surveyId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.road.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.team.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesMethod = filterMethod === "all" || record.surveyMethod === filterMethod;
    const matchesStatus = filterStatus === "all" || record.status === filterStatus;

    return matchesSearch && matchesMethod && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRecords = filteredRecords.slice(startIndex, startIndex + itemsPerPage);

  const handleViewDetails = (record: SurveyRecord) => {
    setSelectedRecord(record);
    setIsDetailsOpen(true);
  };

  const handleAddNew = () => {
    setSelectedRecord(null);
    setIsAddDialogOpen(true);
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800 border-green-200";
      case "Validated":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Processing":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Draft":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Summary statistics
  const totalSurveys = records.length;
  const approvedSurveys = records.filter(r => r.status === "Approved").length;
  const pendingValidation = records.filter(r => r.status === "Draft" || r.status === "Validated").length;
  const totalIssues = records.reduce((sum, r) => sum + r.validationIssues, 0);

  return (
    <div className="p-8 ml-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
          Raw Data Capture
        </h1>
        <p className="text-muted-foreground">
          Upload and process survey data from IRI vehicles, AI cameras, visual inspections, and GPS devices
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <Card className="border-green-200 rounded-3xl overflow-hidden">
          <CardHeader className="pb-3 bg-gradient-to-br from-green-50 to-emerald-50">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Surveys
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3">
            <div className="text-3xl font-bold text-green-600">{totalSurveys}</div>
            <p className="text-xs text-muted-foreground mt-1">All survey records</p>
          </CardContent>
        </Card>

        <Card className="border-blue-200 rounded-3xl overflow-hidden">
          <CardHeader className="pb-3 bg-gradient-to-br from-blue-50 to-cyan-50">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Approved
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3">
            <div className="text-3xl font-bold text-blue-600">{approvedSurveys}</div>
            <p className="text-xs text-muted-foreground mt-1">Ready for analysis</p>
          </CardContent>
        </Card>

        <Card className="border-yellow-200 rounded-3xl overflow-hidden">
          <CardHeader className="pb-3 bg-gradient-to-br from-yellow-50 to-orange-50">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Validation
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3">
            <div className="text-3xl font-bold text-yellow-600">{pendingValidation}</div>
            <p className="text-xs text-muted-foreground mt-1">Requires review</p>
          </CardContent>
        </Card>

        <Card className="border-red-200 rounded-3xl overflow-hidden">
          <CardHeader className="pb-3 bg-gradient-to-br from-red-50 to-pink-50">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Validation Issues
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3">
            <div className="text-3xl font-bold text-red-600">{totalIssues}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all surveys</p>
          </CardContent>
        </Card>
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
                  placeholder="Search by survey ID, road, section, or team..."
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
                Capture New Survey
              </Button>
              <Button variant="outline" className="border-green-200">
                <Download className="size-4 mr-2" />
                Export
              </Button>
            </div>

            {/* Filter Controls */}
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <Label className="text-xs mb-1.5 block">Survey Method</Label>
                <Select value={filterMethod} onValueChange={setFilterMethod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Methods</SelectItem>
                    <SelectItem value="IRI Vehicle">IRI Vehicle</SelectItem>
                    <SelectItem value="AI Camera">AI Camera</SelectItem>
                    <SelectItem value="Visual Inspection">Visual Inspection</SelectItem>
                    <SelectItem value="GPS Speed">GPS Speed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1">
                <Label className="text-xs mb-1.5 block">Status</Label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Validated">Validated</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="Processing">Processing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                variant="outline"
                onClick={() => {
                  setFilterMethod("all");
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
              Showing {paginatedRecords.length} of {filteredRecords.length} surveys
              {filteredRecords.length !== totalSurveys && ` (filtered from ${totalSurveys} total)`}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Survey Records Table */}
      <Card className="border-green-200 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Survey ID</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Road</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Section</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Survey Date</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Method</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Team</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Data Types</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Records</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Status</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Issues</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-green-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {paginatedRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-green-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <span className="font-medium text-sm">{record.surveyId}</span>
                    </td>
                    <td className="py-4 px-6 text-sm">{record.road}</td>
                    <td className="py-4 px-6 text-sm text-muted-foreground">{record.section}</td>
                    <td className="py-4 px-6 text-sm">
                      {new Date(record.surveyDate).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6 text-sm">{record.surveyMethod}</td>
                    <td className="py-4 px-6 text-sm text-muted-foreground">{record.team}</td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1">
                        {record.dataTypes.map((type, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm font-medium">{record.recordCount}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeColor(
                          record.status
                        )}`}
                      >
                        {record.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      {record.validationIssues > 0 ? (
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="size-4 text-red-600" />
                          <span className="text-sm font-medium text-red-600">
                            {record.validationIssues}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <CheckCircle2 className="size-4 text-green-600" />
                          <span className="text-sm text-muted-foreground">Clean</span>
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(record)}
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
      <RawDataCaptureDialog
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        record={selectedRecord}
      />

      {/* Add New Dialog */}
      <RawDataCaptureDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        record={null}
      />
    </div>
  );
}
