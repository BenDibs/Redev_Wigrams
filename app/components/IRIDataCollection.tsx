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
  Gauge,
  Upload,
  CheckCircle2
} from "lucide-react";
import { IRIDataCollectionDialog } from "./IRIDataCollectionDialog";

export function IRIDataCollection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const surveys = [
    {
      id: "1",
      surveyId: "IRI-2024-001",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      surveyDate: "2024-02-20",
      chainageStart: "0.0",
      chainageEnd: "15.6",
      avgIRI: "4.2",
      records: 156,
      status: "Completed"
    },
    {
      id: "2",
      surveyId: "IRI-2024-002",
      road: "N2 Highway",
      section: "Tema-Aflao",
      surveyDate: "2024-02-21",
      chainageStart: "0.0",
      chainageEnd: "28.3",
      avgIRI: "3.8",
      records: 283,
      status: "Completed"
    },
    {
      id: "3",
      surveyId: "IRI-2024-003",
      road: "N6 Highway",
      section: "Tema-Akosombo",
      surveyDate: "2024-02-22",
      chainageStart: "0.0",
      chainageEnd: "15.2",
      avgIRI: "5.1",
      records: 152,
      status: "Processing"
    }
  ];

  const getStatusColor = (status: string) => {
    return status === "Completed" 
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-blue-100 text-blue-800 border-blue-200";
  };

  const filteredSurveys = surveys.filter((s) =>
    s.surveyId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.road.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 ml-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
          IRI Data Collection
        </h1>
        <p className="text-muted-foreground">
          Collect and process International Roughness Index measurements
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-6 border-green-200 rounded-3xl">
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search by survey ID or road..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700" onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="size-4 mr-2" />
              New IRI Survey
            </Button>
            <Button variant="outline" className="border-green-200">
              <Download className="size-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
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
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Chainage (km)</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Avg IRI</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Records</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Status</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-green-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredSurveys.map((survey) => (
                  <tr key={survey.id} className="hover:bg-green-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Gauge className="size-4 text-blue-600" />
                        <span className="font-medium text-sm">{survey.surveyId}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm">{survey.road}</td>
                    <td className="py-4 px-6 text-sm text-muted-foreground">{survey.section}</td>
                    <td className="py-4 px-6 text-sm">{new Date(survey.surveyDate).toLocaleDateString()}</td>
                    <td className="py-4 px-6 text-sm">{survey.chainageStart} - {survey.chainageEnd}</td>
                    <td className="py-4 px-6">
                      <span className="font-mono text-sm font-semibold">{survey.avgIRI} m/km</span>
                    </td>
                    <td className="py-4 px-6 text-sm">{survey.records}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(survey.status)}`}>
                        {survey.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center">
                        <Button
                          variant="ghost"
                          size="sm"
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
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <IRIDataCollectionDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </div>
  );
}
