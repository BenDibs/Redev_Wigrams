import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Plus, 
  Search, 
  Edit, 
  Eye, 
  FileText,
  Upload,
  Download,
  Trash2,
  Calendar,
  User,
  DollarSign,
  CheckCircle,
  Clock,
  Image as ImageIcon,
  Wrench
} from 'lucide-react';
import { toast } from 'sonner';

// Mock data interfaces
interface MaintenanceRecord {
  id: string;
  subsectionCode: string;
  routeName: string;
  section: string;
  workType: string;
  scheduledDate: string;
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled";
  contractor: string;
  estimatedCost: number;
}

interface CompletedWork {
  id: string;
  workOrderId: string;
  subsectionCode: string;
  workDescription: string;
  completionDate: string;
  actualCost: number;
  contractor: string;
  supervisor: string;
  qualityRating: "Excellent" | "Good" | "Fair" | "Poor";
}

interface TreatmentApplied {
  id: string;
  subsectionCode: string;
  treatmentType: string;
  applicationDate: string;
  areaApplied: string;
  material: string;
  quantity: string;
  contractor: string;
  expectedLifespan: string;
}

interface MaintenanceHistory {
  id: string;
  subsectionCode: string;
  workDate: string;
  workType: string;
  description: string;
  cost: number;
  contractor: string;
  outcome: string;
}

interface ContractorUpdate {
  id: string;
  contractor: string;
  updateDate: string;
  workOrderId: string;
  progressPercentage: number;
  status: string;
  issues: string;
  nextMilestone: string;
}

interface BeforeAfterPhoto {
  id: string;
  subsectionCode: string;
  location: string;
  uploadDate: string;
  workType: string;
  beforeImage: string;
  afterImage: string;
  notes: string;
}

interface WorkReport {
  id: string;
  reportTitle: string;
  subsectionCode: string;
  reportDate: string;
  reportType: string;
  uploadedBy: string;
  fileSize: string;
  status: "Draft" | "Submitted" | "Approved" | "Rejected";
}

export function MaintenanceUpdate() {
  const [tabValue, setTabValue] = useState("records");
  const [searchQuery, setSearchQuery] = useState("");
  const [addRecordOpen, setAddRecordOpen] = useState(false);

  // Mock data
  const maintenanceRecords: MaintenanceRecord[] = [
    {
      id: "MR-001",
      subsectionCode: "NH-101-L01-S01-SS01",
      routeName: "National Highway 101",
      section: "NH-101-L01-S01",
      workType: "Crack Sealing",
      scheduledDate: "2025-03-20",
      status: "Scheduled",
      contractor: "AccraRoads Construction Ltd",
      estimatedCost: 45000
    },
    {
      id: "MR-002",
      subsectionCode: "NH-101-L01-S01-SS02",
      routeName: "National Highway 101",
      section: "NH-101-L01-S01",
      workType: "Surface Patching",
      scheduledDate: "2025-03-15",
      status: "In Progress",
      contractor: "Ghana Highway Maintenance",
      estimatedCost: 38000
    },
    {
      id: "MR-003",
      subsectionCode: "NH-101-L02-S01-SS01",
      routeName: "National Highway 101",
      section: "NH-101-L02-S01",
      workType: "Major Rehabilitation",
      scheduledDate: "2025-03-25",
      status: "Scheduled",
      contractor: "National Road Construction Company",
      estimatedCost: 285000
    },
    {
      id: "MR-004",
      subsectionCode: "SH-205-L01-A-S01-SS01",
      routeName: "State Highway 205",
      section: "SH-205-L01-A-S01",
      workType: "Joint Sealing",
      scheduledDate: "2025-03-18",
      status: "Completed",
      contractor: "Concrete Specialists Ltd",
      estimatedCost: 52000
    }
  ];

  const completedWorks: CompletedWork[] = [
    {
      id: "CW-001",
      workOrderId: "MR-004",
      subsectionCode: "SH-205-L01-A-S01-SS01",
      workDescription: "Joint sealing and spall repair at expansion joints",
      completionDate: "2025-03-13",
      actualCost: 51500,
      contractor: "Concrete Specialists Ltd",
      supervisor: "David Osei",
      qualityRating: "Excellent"
    },
    {
      id: "CW-002",
      workOrderId: "MR-012",
      subsectionCode: "NH-101-L01-S02-SS01",
      workDescription: "Routine surface maintenance and crack sealing",
      completionDate: "2025-03-10",
      actualCost: 32000,
      contractor: "AccraRoads Construction Ltd",
      supervisor: "Michael Asante",
      qualityRating: "Good"
    },
    {
      id: "CW-003",
      workOrderId: "MR-015",
      subsectionCode: "NH-101-L01-S03-SS01",
      workDescription: "Concrete joint maintenance and surface cleaning",
      completionDate: "2025-03-08",
      actualCost: 41000,
      contractor: "Ghana Highway Maintenance",
      supervisor: "Sarah Mensah",
      qualityRating: "Excellent"
    }
  ];

  const treatmentsApplied: TreatmentApplied[] = [
    {
      id: "TA-001",
      subsectionCode: "NH-101-L01-S01-SS01",
      treatmentType: "Chip Seal",
      applicationDate: "2025-03-12",
      areaApplied: "4,200 m²",
      material: "Polymer-Modified Asphalt",
      quantity: "8.5 tons",
      contractor: "Surface Treatment Specialists",
      expectedLifespan: "5-7 years"
    },
    {
      id: "TA-002",
      subsectionCode: "NH-101-L01-S02-SS02",
      treatmentType: "Slurry Seal",
      applicationDate: "2025-03-10",
      areaApplied: "4,600 m²",
      material: "Asphalt Emulsion Slurry",
      quantity: "12.3 tons",
      contractor: "AccraRoads Construction Ltd",
      expectedLifespan: "3-5 years"
    },
    {
      id: "TA-003",
      subsectionCode: "SH-205-L01-A-S01-SS01",
      treatmentType: "Joint Sealant",
      applicationDate: "2025-03-13",
      areaApplied: "450 linear meters",
      material: "Silicone Joint Sealant",
      quantity: "125 kg",
      contractor: "Concrete Specialists Ltd",
      expectedLifespan: "8-10 years"
    },
    {
      id: "TA-004",
      subsectionCode: "NH-101-L02-S01-SS01",
      treatmentType: "Crack Filler",
      applicationDate: "2025-03-09",
      areaApplied: "850 linear meters",
      material: "Hot Rubberized Crack Filler",
      quantity: "2.8 tons",
      contractor: "Preventive Maintenance Solutions",
      expectedLifespan: "2-3 years"
    }
  ];

  const maintenanceHistory: MaintenanceHistory[] = [
    {
      id: "MH-001",
      subsectionCode: "NH-101-L01-S01-SS01",
      workDate: "2024-12-05",
      workType: "Routine Surface Maintenance",
      description: "Crack sealing, surface patching, and pavement marking renewal",
      cost: 45000,
      contractor: "AccraRoads Construction Ltd",
      outcome: "Road condition improved significantly"
    },
    {
      id: "MH-002",
      subsectionCode: "NH-101-L01-S01-SS01",
      workDate: "2024-08-15",
      workType: "Preventive Surface Treatment",
      description: "Chip seal application to extend pavement life",
      cost: 38000,
      contractor: "Ghana Highway Maintenance",
      outcome: "Extended pavement life by 3-5 years"
    },
    {
      id: "MH-003",
      subsectionCode: "NH-101-L01-S01-SS02",
      workDate: "2024-12-05",
      workType: "Surface Repair and Marking",
      description: "Minor pothole patching and road marking restoration",
      cost: 32000,
      contractor: "AccraRoads Construction Ltd",
      outcome: "Surface integrity restored"
    },
    {
      id: "MH-004",
      subsectionCode: "NH-101-L02-S01-SS01",
      workDate: "2024-12-05",
      workType: "Emergency Pothole Repair",
      description: "Emergency patching of multiple potholes and surface defects",
      cost: 68000,
      contractor: "Rapid Response Road Services",
      outcome: "Safety hazards addressed, full rehabilitation recommended"
    },
    {
      id: "MH-005",
      subsectionCode: "SH-205-L01-A-S01-SS01",
      workDate: "2024-12-05",
      workType: "Concrete Joint Maintenance",
      description: "Joint sealing and spall repair at expansion joints",
      cost: 44000,
      contractor: "Ghana Highway Maintenance",
      outcome: "Joint integrity maintained"
    }
  ];

  const contractorUpdates: ContractorUpdate[] = [
    {
      id: "CU-001",
      contractor: "National Road Construction Company",
      updateDate: "2025-03-13",
      workOrderId: "MR-003",
      progressPercentage: 25,
      status: "On Schedule",
      issues: "None reported",
      nextMilestone: "Complete milling operations by March 18"
    },
    {
      id: "CU-002",
      contractor: "Ghana Highway Maintenance",
      updateDate: "2025-03-13",
      workOrderId: "MR-002",
      progressPercentage: 60,
      status: "On Schedule",
      issues: "Minor material delivery delay (1 day)",
      nextMilestone: "Complete surface patching by March 16"
    },
    {
      id: "CU-003",
      contractor: "AccraRoads Construction Ltd",
      updateDate: "2025-03-12",
      workOrderId: "MR-001",
      progressPercentage: 0,
      status: "Pending Start",
      issues: "Awaiting equipment mobilization",
      nextMilestone: "Begin crack sealing operations on March 20"
    },
    {
      id: "CU-004",
      contractor: "Concrete Specialists Ltd",
      updateDate: "2025-03-13",
      workOrderId: "MR-004",
      progressPercentage: 100,
      status: "Completed",
      issues: "None",
      nextMilestone: "Final inspection scheduled for March 15"
    }
  ];

  const beforeAfterPhotos: BeforeAfterPhoto[] = [
    {
      id: "BA-001",
      subsectionCode: "NH-101-L01-S01-SS01",
      location: "Chainage 0+000 to 2+100",
      uploadDate: "2025-03-12",
      workType: "Chip Seal Application",
      beforeImage: "placeholder-before-1.jpg",
      afterImage: "placeholder-after-1.jpg",
      notes: "Surface treatment successfully applied. Road condition significantly improved."
    },
    {
      id: "BA-002",
      subsectionCode: "SH-205-L01-A-S01-SS01",
      location: "Chainage 0+000 to 2+125",
      uploadDate: "2025-03-13",
      workType: "Joint Sealing",
      beforeImage: "placeholder-before-2.jpg",
      afterImage: "placeholder-after-2.jpg",
      notes: "Joint spalling repaired and sealed. All expansion joints now properly maintained."
    },
    {
      id: "BA-003",
      subsectionCode: "NH-101-L02-S01-SS01",
      location: "Chainage 15+500 to 17+100",
      uploadDate: "2025-03-09",
      workType: "Pothole Repair",
      beforeImage: "placeholder-before-3.jpg",
      afterImage: "placeholder-after-3.jpg",
      notes: "Emergency pothole repairs completed. Multiple defects addressed for safety."
    }
  ];

  const workReports: WorkReport[] = [
    {
      id: "WR-001",
      reportTitle: "Chip Seal Application - NH-101-L01-S01-SS01",
      subsectionCode: "NH-101-L01-S01-SS01",
      reportDate: "2025-03-12",
      reportType: "Completion Report",
      uploadedBy: "David Osei",
      fileSize: "2.4 MB",
      status: "Submitted"
    },
    {
      id: "WR-002",
      reportTitle: "Joint Sealing Work - SH-205-L01-A",
      subsectionCode: "SH-205-L01-A-S01-SS01",
      reportDate: "2025-03-13",
      reportType: "Completion Report",
      uploadedBy: "Sarah Mensah",
      fileSize: "1.8 MB",
      status: "Approved"
    },
    {
      id: "WR-003",
      reportTitle: "Emergency Repairs - NH-101-L02-S01",
      subsectionCode: "NH-101-L02-S01-SS01",
      reportDate: "2025-03-09",
      reportType: "Emergency Work Report",
      uploadedBy: "Michael Asante",
      fileSize: "3.1 MB",
      status: "Approved"
    },
    {
      id: "WR-004",
      reportTitle: "Major Rehabilitation Progress - Week 1",
      subsectionCode: "NH-101-L02-S01-SS01",
      reportDate: "2025-03-13",
      reportType: "Progress Report",
      uploadedBy: "Emmanuel Adjei",
      fileSize: "4.5 MB",
      status: "Draft"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
      case "Approved":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "In Progress":
      case "Submitted":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      case "Scheduled":
      case "Draft":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Cancelled":
      case "Rejected":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const getQualityColor = (rating: string) => {
    switch (rating) {
      case "Excellent":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "Good":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      case "Fair":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Poor":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  return (
    <div className="flex-1 p-8 space-y-6 bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Maintenance Update
          </h1>
          <p className="text-muted-foreground mt-1">
            Track and update maintenance activities and work completion
          </p>
        </div>
      </div>

      {/* Main Content */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Maintenance Updates</CardTitle>
          <CardDescription>Manage maintenance records, completed works, and contractor updates</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={tabValue} onValueChange={setTabValue} className="space-y-4">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="records">Maintenance Records</TabsTrigger>
              <TabsTrigger value="completed">Completed Works</TabsTrigger>
              <TabsTrigger value="treatments">Treatment Applied</TabsTrigger>
              <TabsTrigger value="history">Maintenance History</TabsTrigger>
              <TabsTrigger value="contractor">Contractor Updates</TabsTrigger>
              <TabsTrigger value="photos">Before/After Photos</TabsTrigger>
              <TabsTrigger value="reports">Work Reports</TabsTrigger>
            </TabsList>

            {/* Maintenance Records Tab */}
            <TabsContent value="records" className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search maintenance records..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Dialog open={addRecordOpen} onOpenChange={setAddRecordOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2">
                      <Plus className="w-4 h-4" />
                      Add Record
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Maintenance Record</DialogTitle>
                      <DialogDescription>Create a new maintenance record</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Subsection Code</Label>
                        <Input placeholder="e.g., NH-101-L01-S01-SS01" />
                      </div>
                      <div>
                        <Label>Work Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select work type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="crack-sealing">Crack Sealing</SelectItem>
                            <SelectItem value="surface-patching">Surface Patching</SelectItem>
                            <SelectItem value="joint-sealing">Joint Sealing</SelectItem>
                            <SelectItem value="rehabilitation">Major Rehabilitation</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Scheduled Date</Label>
                        <Input type="date" />
                      </div>
                      <div>
                        <Label>Contractor</Label>
                        <Input placeholder="Enter contractor name" />
                      </div>
                      <div>
                        <Label>Estimated Cost ($)</Label>
                        <Input type="number" placeholder="0.00" />
                      </div>
                      <Button className="w-full" onClick={() => {
                        toast.success("Maintenance record added successfully");
                        setAddRecordOpen(false);
                      }}>
                        Add Record
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Record ID</TableHead>
                    <TableHead>Subsection Code</TableHead>
                    <TableHead>Route Name</TableHead>
                    <TableHead>Work Type</TableHead>
                    <TableHead>Scheduled Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Contractor</TableHead>
                    <TableHead>Est. Cost</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {maintenanceRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.id}</TableCell>
                      <TableCell>{record.subsectionCode}</TableCell>
                      <TableCell>{record.routeName}</TableCell>
                      <TableCell>{record.workType}</TableCell>
                      <TableCell>{record.scheduledDate}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(record.status)}>
                          {record.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{record.contractor}</TableCell>
                      <TableCell>${record.estimatedCost.toLocaleString()}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Completed Works Tab */}
            <TabsContent value="completed" className="space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search completed works..."
                  className="pl-10"
                />
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Work ID</TableHead>
                    <TableHead>Work Order ID</TableHead>
                    <TableHead>Subsection Code</TableHead>
                    <TableHead>Work Description</TableHead>
                    <TableHead>Completion Date</TableHead>
                    <TableHead>Actual Cost</TableHead>
                    <TableHead>Contractor</TableHead>
                    <TableHead>Supervisor</TableHead>
                    <TableHead>Quality Rating</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedWorks.map((work) => (
                    <TableRow key={work.id}>
                      <TableCell className="font-medium">{work.id}</TableCell>
                      <TableCell>{work.workOrderId}</TableCell>
                      <TableCell>{work.subsectionCode}</TableCell>
                      <TableCell className="max-w-xs truncate">{work.workDescription}</TableCell>
                      <TableCell>{work.completionDate}</TableCell>
                      <TableCell>${work.actualCost.toLocaleString()}</TableCell>
                      <TableCell>{work.contractor}</TableCell>
                      <TableCell>{work.supervisor}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getQualityColor(work.qualityRating)}>
                          {work.qualityRating}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <FileText className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Treatment Applied Tab */}
            <TabsContent value="treatments" className="space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search treatments..."
                  className="pl-10"
                />
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Treatment ID</TableHead>
                    <TableHead>Subsection Code</TableHead>
                    <TableHead>Treatment Type</TableHead>
                    <TableHead>Application Date</TableHead>
                    <TableHead>Area Applied</TableHead>
                    <TableHead>Material</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Contractor</TableHead>
                    <TableHead>Expected Lifespan</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {treatmentsApplied.map((treatment) => (
                    <TableRow key={treatment.id}>
                      <TableCell className="font-medium">{treatment.id}</TableCell>
                      <TableCell>{treatment.subsectionCode}</TableCell>
                      <TableCell>{treatment.treatmentType}</TableCell>
                      <TableCell>{treatment.applicationDate}</TableCell>
                      <TableCell>{treatment.areaApplied}</TableCell>
                      <TableCell>{treatment.material}</TableCell>
                      <TableCell>{treatment.quantity}</TableCell>
                      <TableCell>{treatment.contractor}</TableCell>
                      <TableCell>{treatment.expectedLifespan}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Maintenance History Tab */}
            <TabsContent value="history" className="space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search maintenance history..."
                  className="pl-10"
                />
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>History ID</TableHead>
                    <TableHead>Subsection Code</TableHead>
                    <TableHead>Work Date</TableHead>
                    <TableHead>Work Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Contractor</TableHead>
                    <TableHead>Outcome</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {maintenanceHistory.map((history) => (
                    <TableRow key={history.id}>
                      <TableCell className="font-medium">{history.id}</TableCell>
                      <TableCell>{history.subsectionCode}</TableCell>
                      <TableCell>{history.workDate}</TableCell>
                      <TableCell>{history.workType}</TableCell>
                      <TableCell className="max-w-xs truncate">{history.description}</TableCell>
                      <TableCell>${history.cost.toLocaleString()}</TableCell>
                      <TableCell>{history.contractor}</TableCell>
                      <TableCell className="max-w-xs truncate">{history.outcome}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Contractor Updates Tab */}
            <TabsContent value="contractor" className="space-y-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search contractor updates..."
                  className="pl-10"
                />
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Update ID</TableHead>
                    <TableHead>Contractor</TableHead>
                    <TableHead>Update Date</TableHead>
                    <TableHead>Work Order ID</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Issues</TableHead>
                    <TableHead>Next Milestone</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contractorUpdates.map((update) => (
                    <TableRow key={update.id}>
                      <TableCell className="font-medium">{update.id}</TableCell>
                      <TableCell>{update.contractor}</TableCell>
                      <TableCell>{update.updateDate}</TableCell>
                      <TableCell>{update.workOrderId}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-2 max-w-[100px]">
                            <div 
                              className="bg-primary h-2 rounded-full transition-all"
                              style={{ width: `${update.progressPercentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{update.progressPercentage}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(update.status)}>
                          {update.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{update.issues}</TableCell>
                      <TableCell className="max-w-xs truncate">{update.nextMilestone}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Before/After Photos Tab */}
            <TabsContent value="photos" className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search photos..."
                    className="pl-10"
                  />
                </div>
                <Button className="gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Photos
                </Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Photo ID</TableHead>
                    <TableHead>Subsection Code</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Upload Date</TableHead>
                    <TableHead>Work Type</TableHead>
                    <TableHead>Before Image</TableHead>
                    <TableHead>After Image</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {beforeAfterPhotos.map((photo) => (
                    <TableRow key={photo.id}>
                      <TableCell className="font-medium">{photo.id}</TableCell>
                      <TableCell>{photo.subsectionCode}</TableCell>
                      <TableCell>{photo.location}</TableCell>
                      <TableCell>{photo.uploadDate}</TableCell>
                      <TableCell>{photo.workType}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <ImageIcon className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{photo.beforeImage}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <ImageIcon className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{photo.afterImage}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{photo.notes}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Work Completion Reports Tab */}
            <TabsContent value="reports" className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search reports..."
                    className="pl-10"
                  />
                </div>
                <Button className="gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Report
                </Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report ID</TableHead>
                    <TableHead>Report Title</TableHead>
                    <TableHead>Subsection Code</TableHead>
                    <TableHead>Report Date</TableHead>
                    <TableHead>Report Type</TableHead>
                    <TableHead>Uploaded By</TableHead>
                    <TableHead>File Size</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.id}</TableCell>
                      <TableCell className="max-w-xs truncate">{report.reportTitle}</TableCell>
                      <TableCell>{report.subsectionCode}</TableCell>
                      <TableCell>{report.reportDate}</TableCell>
                      <TableCell>{report.reportType}</TableCell>
                      <TableCell>{report.uploadedBy}</TableCell>
                      <TableCell>{report.fileSize}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(report.status)}>
                          {report.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
