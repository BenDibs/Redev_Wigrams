import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Plus,
  Search,
  Download,
  Eye,
  Camera
} from "lucide-react";
import { VisualInspectionDialog } from "./VisualInspectionDialog";

export function VisualInspection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const inspections = [
    {
      id: "1",
      inspectionId: "VIS-2024-001",
      road: "N1 Highway",
      section: "Accra-Kumasi",
      inspectionDate: "2024-02-20",
      inspector: "John Mensah",
      segments: 45,
      defects: 28,
      photos: 67,
      status: "Completed"
    },
    {
      id: "2",
      inspectionId: "VIS-2024-002",
      road: "N6 Highway",
      section: "Tema-Akosombo",
      inspectionDate: "2024-02-22",
      inspector: "Kwame Addo",
      segments: 32,
      defects: 19,
      photos: 48,
      status: "In Progress"
    }
  ];

  return (
    <div className="p-8 ml-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
          Visual Inspection
        </h1>
        <p className="text-muted-foreground">
          Manual visual inspection surveys and defect recording
        </p>
      </div>

      <Card className="mb-6 border-green-200 rounded-3xl">
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search inspections..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              onClick={() => setIsAddDialogOpen(true)}
            >
              <Plus className="size-4 mr-2" />
              New Inspection
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-green-200 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Inspection ID</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Road</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Section</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Inspector</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Segments</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Defects</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Photos</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-green-700">Status</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-green-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {inspections.map((inspection) => (
                <tr key={inspection.id} className="hover:bg-green-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Camera className="size-4 text-green-600" />
                      <span className="font-medium text-sm">{inspection.inspectionId}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm">{inspection.road}</td>
                  <td className="py-4 px-6 text-sm text-muted-foreground">{inspection.section}</td>
                  <td className="py-4 px-6 text-sm">{new Date(inspection.inspectionDate).toLocaleDateString()}</td>
                  <td className="py-4 px-6 text-sm">{inspection.inspector}</td>
                  <td className="py-4 px-6 text-sm">{inspection.segments}</td>
                  <td className="py-4 px-6 text-sm font-semibold text-red-600">{inspection.defects}</td>
                  <td className="py-4 px-6 text-sm">{inspection.photos}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      inspection.status === "Completed" 
                        ? "bg-green-100 text-green-800 border-green-200"
                        : "bg-yellow-100 text-yellow-800 border-yellow-200"
                    }`}>
                      {inspection.status}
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

      <VisualInspectionDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      />
    </div>
  );
}
