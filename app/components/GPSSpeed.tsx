import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Plus,
  Search,
  Download,
  Eye,
  Gauge
} from "lucide-react";
import { GPSSpeedDialog } from "./GPSSpeedDialog";

export function GPSSpeed() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const speedSurveys = [
    {
      id: "1",
      surveyId: "SPD-2024-001",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      surveyDate: "2024-02-20",
      avgSpeed: "65",
      freeFlowSpeed: "80",
      records: 189,
      los: "C",
      status: "Completed"
    },
    {
      id: "2",
      surveyId: "SPD-2024-002",
      road: "N2 Highway",
      section: "Tema-Aflao",
      surveyDate: "2024-02-21",
      avgSpeed: "58",
      freeFlowSpeed: "80",
      records: 245,
      los: "D",
      status: "Processing"
    }
  ];

  return (
    <div className="p-8 ml-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
          GPS Speed Data Collection
        </h1>
        <p className="text-muted-foreground">
          Collect and analyze GPS-based speed and operational performance data
        </p>
      </div>

      <Card className="mb-6 border-green-200 rounded-3xl">
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search speed surveys..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700" onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="size-4 mr-2" />
              New Speed Survey
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-green-200 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Survey ID</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Road</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Section</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Survey Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Avg Speed</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Free Flow</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Records</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">LOS</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Status</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-green-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {speedSurveys.map((survey) => (
                <tr key={survey.id} className="hover:bg-green-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Gauge className="size-4 text-orange-600" />
                      <span className="font-medium text-sm">{survey.surveyId}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm">{survey.road}</td>
                  <td className="py-4 px-6 text-sm text-muted-foreground">{survey.section}</td>
                  <td className="py-4 px-6 text-sm">{new Date(survey.surveyDate).toLocaleDateString()}</td>
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm font-semibold">{survey.avgSpeed} km/h</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm">{survey.freeFlowSpeed} km/h</span>
                  </td>
                  <td className="py-4 px-6 text-sm">{survey.records}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                      survey.los === "C" 
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-orange-100 text-orange-800"
                    }`}>
                      {survey.los}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      survey.status === "Completed"
                        ? "bg-green-100 text-green-800 border-green-200"
                        : "bg-blue-100 text-blue-800 border-blue-200"
                    }`}>
                      {survey.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-center">
                      <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700 hover:bg-green-50">
                        <Eye className="size-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <GPSSpeedDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </div>
  );
}
