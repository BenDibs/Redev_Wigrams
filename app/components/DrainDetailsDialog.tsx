import { useState, useEffect } from "react";
import { BiggerModal, BiggerModalContent, BiggerModalHeader, BiggerModalTitle, BiggerModalDescription } from "./ui/bigger-modals";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Edit, Save, X, Plus, Trash2, Upload, Eye } from "lucide-react";
import { toast } from "sonner";

interface DrainData {
  id: string;
  drainId: string;
  drainCode: string;
  road: string;
  link: string;
  section: string;
  [key: string]: any;
}

interface DrainDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  drain: DrainData | null;
  mode?: "view" | "add";
}

interface Photo {
  id: string;
  url: string;
  dateTaken: string;
  notes: string;
}

interface CellDetail {
  id: string;
  cellNumber: number;
  cellPart: string;
  cellCondition: string;
}

interface PhysicalDefect {
  id: string;
  structureElement: string;
  defectType: string;
  defectCategory: string;
  maintenanceRequirement: string;
}

export function DrainDetailsDialog({ open, onOpenChange, drain, mode = "view" }: DrainDetailsDialogProps) {
  const [isEditing, setIsEditing] = useState(mode === "add");
  const [formData, setFormData] = useState<any>({});
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [cells, setCells] = useState<CellDetail[]>([
    { id: "1", cellNumber: 1, cellPart: "Inlet", cellCondition: "Clear" },
    { id: "2", cellNumber: 1, cellPart: "Pipe", cellCondition: "Clear" },
    { id: "3", cellNumber: 1, cellPart: "Outlet", cellCondition: "Partly Broken" }
  ]);
  const [defects, setDefects] = useState<PhysicalDefect[]>([
    { id: "1", structureElement: "Headwall", defectType: "Cracks", defectCategory: "Structural integrity", maintenanceRequirement: "Patching" },
    { id: "2", structureElement: "Apron", defectType: "Erosion", defectCategory: "Surface defect", maintenanceRequirement: "Repair" }
  ]);
  const [photos, setPhotos] = useState<Photo[]>([
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1591188185682-41f5c74781f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2Fkc2lkZSUyMGRyYWluYWdlJTIwY3VsdmVydCUyMGNvbmNyZXRlfGVufDF8fHx8MTc3MjAzNzQxMHww&ixlib=rb-4.1.0&q=80&w=1080",
      dateTaken: "2024-01-15",
      notes: "Culvert inlet condition - shows good structural integrity"
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1758244016375-a669be263c06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FkJTIwZHJhaW4lMjB3YXRlciUyMGZsb3d8ZW58MXx8fHwxNzcyMDM3NDEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      dateTaken: "2024-01-15",
      notes: "Water flow assessment during inspection"
    },
    {
      id: "3",
      url: "https://images.unsplash.com/photo-1770827569418-4d54b07a5f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFpbmFnZSUyMHN5c3RlbSUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc3MTk0ODU4OHww&ixlib=rb-4.1.0&q=80&w=1080",
      dateTaken: "2024-01-20",
      notes: "Drainage system overview along section"
    },
    {
      id: "4",
      url: "https://images.unsplash.com/photo-1729517764961-97cce4c6fdc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jcmV0ZSUyMGN1bHZlcnQlMjBzdHJ1Y3R1cmV8ZW58MXx8fHwxNzcyMDM3NDExfDA&ixlib=rb-4.1.0&q=80&w=1080",
      dateTaken: "2024-02-01",
      notes: "Outlet structure and headwall condition"
    }
  ]);

  // Initialize form data when dialog opens in add mode or when drain changes
  useEffect(() => {
    if (mode === "add" && open) {
      // Initialize with empty/default values for add mode
      setFormData({
        // Location & Identification
        drainId: "",
        road: "",
        link: "",
        section: "",
        gpsLocation: "",
        fromCoordinate: "",
        toCoordinate: "",
        startChainage: "",
        endChainage: "",
        pointChainage: "",
        drainCode: "",

        // Drain Characteristics
        drainType: "Side Drain",
        drainShape: "Trapezoidal",
        drainSide: "Both",
        material: "Concrete",
        assetForm: "Line",
        standardSize: "",
        height: "",
        width: "",
        depth: "",
        length: "",
        numberOfCells: "1",
        orientation: "Straight",
        outletType: "Open",
        constructionYear: "",

        // Condition
        condition: "Good",
        lastInspectionYear: new Date().getFullYear().toString(),

        // Hydraulic Performance
        waterFlowCondition: "Free Flow"
      });
      setIsEditing(true);
    } else if (drain && open) {
      // Initialize with existing drain data for view/edit mode
      setFormData({
        // Location & Identification
        drainId: drain.drainId || "",
        road: drain.road || "",
        link: drain.link || "",
        section: drain.section || "",
        gpsLocation: drain.gpsLocation || "",
        fromCoordinate: "5.6037, -0.1870",
        toCoordinate: "5.6500, -0.1800",
        startChainage: drain.startChainage || "",
        endChainage: drain.endChainage || "",
        pointChainage: "",
        drainCode: drain.drainCode || "",

        // Drain Characteristics
        drainType: drain.drainType || "Side Drain",
        drainShape: drain.drainShape || "Trapezoidal",
        drainSide: drain.drainSide || "Both",
        material: drain.material || "Concrete",
        assetForm: drain.drainType === "Culvert" ? "Point" : "Line",
        standardSize: "",
        height: "",
        width: "",
        depth: "",
        length: drain.length || "",
        numberOfCells: "1",
        orientation: "Straight",
        outletType: "Open",
        constructionYear: drain.constructionYear || "",

        // Condition
        condition: drain.condition || "Good",
        lastInspectionYear: drain.lastInspectionYear || "",

        // Hydraulic Performance
        waterFlowCondition: drain.waterFlow || "Free Flow"
      });
      setIsEditing(false);
    }
  }, [mode, open, drain]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    toast.success("Drain inventory updated successfully!");
    setIsEditing(false);
    onOpenChange(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({});
  };

  const addPhoto = () => {
    const newPhoto: Photo = {
      id: Date.now().toString(),
      url: "",
      dateTaken: new Date().toISOString().split('T')[0],
      notes: ""
    };
    setPhotos([...photos, newPhoto]);
  };

  const removePhoto = (id: string) => {
    setPhotos(photos.filter(p => p.id !== id));
  };

  const updatePhoto = (id: string, field: string, value: any) => {
    setPhotos(photos.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const addCell = () => {
    const newCell: CellDetail = {
      id: Date.now().toString(),
      cellNumber: cells.length + 1,
      cellPart: "Pipe",
      cellCondition: "Clear"
    };
    setCells([...cells, newCell]);
  };

  const removeCell = (id: string) => {
    setCells(cells.filter(c => c.id !== id));
  };

  const updateCell = (id: string, field: string, value: any) => {
    setCells(cells.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const addDefect = () => {
    const newDefect: PhysicalDefect = {
      id: Date.now().toString(),
      structureElement: "",
      defectType: "",
      defectCategory: "",
      maintenanceRequirement: ""
    };
    setDefects([...defects, newDefect]);
  };

  const removeDefect = (id: string) => {
    setDefects(defects.filter(d => d.id !== id));
  };

  const updateDefect = (id: string, field: string, value: any) => {
    setDefects(defects.map(d => d.id === id ? { ...d, [field]: value } : d));
  };

  const FormField = ({ label, name, type = "text", options = [] }: any) => (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-gray-700">{label}</Label>
      {options.length > 0 ? (
        <Select
          value={formData[name] || ""}
          onValueChange={(value) => setFormData({ ...formData, [name]: value })}
          disabled={!isEditing}
        >
          <SelectTrigger className="h-10 border-gray-300 bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((opt: string) => (
              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <Input
          type={type}
          value={formData[name] || ""}
          onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
          disabled={!isEditing}
          className="h-10 border-gray-300 bg-white"
        />
      )}
    </div>
  );

  const ViewField = ({ label, value }: { label: string; value: any }) => (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}:</Label>
      <div className="border border-gray-300 rounded-md px-3 py-2 bg-white min-h-[38px] flex items-center">
        <span className="text-sm">{value || "N/A"}</span>
      </div>
    </div>
  );

  const SectionCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <Card className="border-green-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-base text-green-700">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {children}
      </CardContent>
    </Card>
  );

  return (
    <>
      <BiggerModal open={open} onOpenChange={onOpenChange}>
        <BiggerModalContent className="max-w-none overflow-y-auto max-h-[90vh] flex flex-col p-0">
          <BiggerModalHeader className="px-6 pt-6 pb-4">
            <BiggerModalTitle className="text-2xl">
              {drain?.drainCode ? `Drain Inventory: ${drain.drainCode}` : 'Add New Drain'}
            </BiggerModalTitle>
            <BiggerModalDescription className="text-sm text-muted-foreground">
              {isEditing ? 'Edit and update the details of the drain inventory.' : 'View detailed information about this drain asset.'}
            </BiggerModalDescription>
          </BiggerModalHeader>

          <div className="flex-1 overflow-hidden px-6">
          <Tabs defaultValue="details" className="w-full h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="condition">Condition</TabsTrigger>
              <TabsTrigger value="cells">Cell Details</TabsTrigger>
              <TabsTrigger value="defects">Physical Defects</TabsTrigger>
              <TabsTrigger value="photos">Photos</TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto mt-4 pr-2 max-h-[calc(90vh-280px)]">
              <TabsContent value="details" className="space-y-4 mt-0">
                {/* Location & Identification */}
                <SectionCard title="Location & Identification">
                  {isEditing ? (
                    <div className="grid grid-cols-4 gap-4">
                      <FormField label="Drain ID" name="drainId" />
                      <FormField label="Road" name="road" />
                      <FormField label="Link" name="link" />
                      <FormField label="Section" name="section" />
                      <FormField label="GPS Location" name="gpsLocation" />
                      <FormField label="From Coordinate" name="fromCoordinate" />
                      <FormField label="To Coordinate" name="toCoordinate" />
                      <FormField label="Start Chainage (m)" name="startChainage" type="number" />
                      <FormField label="End Chainage (m)" name="endChainage" type="number" />
                      <FormField label="Point Chainage (m)" name="pointChainage" type="number" />
                      <FormField label="Drain Code" name="drainCode" />
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-4">
                      <ViewField label="Drain ID" value={drain?.drainId} />
                      <ViewField label="Road" value={drain?.road} />
                      <ViewField label="Section" value={drain?.section} />
                      <ViewField label="Link" value={drain?.link} />
                      <ViewField label="From Coordinate" value="5.6037, -0.1870" />
                      <ViewField label="Point Chainage (m)" value={drain?.drainType === "Culvert" ? drain?.startChainage : "N/A"} />
                      <ViewField label="GPS Location" value={drain?.gpsLocation} />
                      <ViewField label="To Coordinate" value="5.6500, -0.1800" />
                      <ViewField label="End Chainage (m)" value={drain?.endChainage} />
                    </div>
                  )}
                </SectionCard>

                {/* Drain Characteristics */}
                <SectionCard title="Drain Characteristics">
                  {isEditing ? (
                    <div className="grid grid-cols-4 gap-4">
                      <FormField
                        label="Drain Type"
                        name="drainType"
                        options={["Side Drain", "Cross Drain", "Culvert"]}
                      />
                      <FormField
                        label="Drain Shape"
                        name="drainShape"
                        options={["V-Drain", "U-Drain", "Trapezoidal", "Rectangular", "Pipe", "Box"]}
                      />
                      <FormField
                        label="Drain Side"
                        name="drainSide"
                        options={["Left", "Right", "Both", "Median"]}
                      />
                      <FormField
                        label="Material"
                        name="material"
                        options={["Earth", "Stone Pitched", "Concrete", "Corrugated steel"]}
                      />
                      <FormField
                        label="Asset Form"
                        name="assetForm"
                        options={["Point", "Line"]}
                      />
                      <FormField label="Standard Size" name="standardSize" />
                      <FormField label="Height (m)" name="height" type="number" />
                      <FormField label="Width (m)" name="width" type="number" />
                      <FormField label="Depth (m)" name="depth" type="number" />
                      <FormField label="Length (m)" name="length" type="number" />
                      <FormField label="Number of Cells" name="numberOfCells" type="number" />
                      <FormField
                        label="Orientation"
                        name="orientation"
                        options={["Straight", "Skewed", "Angled", "Junction"]}
                      />
                      <FormField
                        label="Outlet Type"
                        name="outletType"
                        options={["Open", "Pipe", "Natural watercourse"]}
                      />
                      <FormField label="Construction Year" name="constructionYear" type="number" />
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-4">
                      <ViewField label="Drain Type" value={drain?.drainType} />
                      <ViewField label="Drain Shape" value={drain?.drainShape} />
                      <ViewField label="Drain Side" value={drain?.drainSide} />
                      <ViewField label="Material" value={drain?.material} />
                      <ViewField label="Asset Form" value={drain?.drainType === "Culvert" ? "Point" : "Line"} />
                      <ViewField label="Standard Size" value="N/A" />
                      <ViewField label="Height (m)" value="0.8" />
                      <ViewField label="Width (m)" value="0.6" />
                      <ViewField label="Depth (m)" value="0.5" />
                      <ViewField label="Length (m)" value={drain?.length} />
                      <ViewField label="Number of Cells" value="1" />
                      <ViewField label="Orientation" value="Straight" />
                      <ViewField label="Outlet Type" value="Open" />
                      <ViewField label="Construction Year" value={drain?.constructionYear} />
                    </div>
                  )}
                </SectionCard>
              </TabsContent>

              <TabsContent value="condition" className="space-y-4 pr-4">
                {/* Condition */}
                <SectionCard title="Condition">
                  {isEditing ? (
                    <div className="grid grid-cols-4 gap-4">
                      <FormField
                        label="Condition Rating"
                        name="condition"
                        options={["Good", "Fair", "Poor", "Failed"]}
                      />
                      <FormField label="Last Inspection Year" name="lastInspectionYear" type="number" />
                    </div>
                  ) : (
                    <>
                      <ViewField label="Condition Rating" value={drain?.condition} />
                      <ViewField label="Last Inspection Year" value={drain?.lastInspectionYear} />
                    </>
                  )}
                </SectionCard>

                {/* Hydraulic Performance */}
                <SectionCard title="Hydraulic Performance">
                  {isEditing ? (
                    <div className="grid grid-cols-4 gap-4">
                      <FormField
                        label="Water Flow Condition"
                        name="waterFlowCondition"
                        options={["Free Flow", "Slow Flow", "Ponding"]}
                      />
                    </div>
                  ) : (
                    <>
                      <ViewField label="Water Flow Condition" value={drain?.waterFlow} />
                    </>
                  )}
                </SectionCard>

                {/* Inspection Notes */}
                <SectionCard title="Inspection Notes">
                  <div className="space-y-3">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-semibold">2024 Annual Inspection</span>
                            <span className="text-xs text-muted-foreground">Jan 15, 2024</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            General condition satisfactory. Minor sediment buildup observed at inlet.
                            Water flowing freely. No structural damage detected. Recommended routine
                            cleaning before rainy season.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-semibold">2023 Annual Inspection</span>
                            <span className="text-xs text-muted-foreground">Feb 10, 2023</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Vegetation growth on headwall noted. Drain functioning properly but
                            requires vegetation removal. Flow capacity adequate for current drainage
                            needs.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </SectionCard>
              </TabsContent>

              <TabsContent value="cells" className="space-y-4 pr-4">
                <Card className="border-green-200">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base text-green-700">Cell Details</CardTitle>
                      {isEditing && (
                        <Button size="sm" onClick={addCell} className="bg-green-600 hover:bg-green-700">
                          <Plus className="size-4 mr-1" />
                          Add Cell
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b bg-green-50">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-green-700">Cell Number</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-green-700">Cell Part</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-green-700">Cell Condition</th>
                            {isEditing && <th className="text-center py-3 px-4 text-sm font-semibold text-green-700 w-20">Actions</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {cells.map((cell) => (
                            <tr key={cell.id} className="border-b hover:bg-gray-50">
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <Input
                                    type="number"
                                    value={cell.cellNumber}
                                    onChange={(e) => updateCell(cell.id, 'cellNumber', parseInt(e.target.value))}
                                    className="h-9"
                                  />
                                ) : (
                                  <span className="text-sm">{cell.cellNumber}</span>
                                )}
                              </td>
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <Select
                                    value={cell.cellPart}
                                    onValueChange={(value) => updateCell(cell.id, 'cellPart', value)}
                                  >
                                    <SelectTrigger className="h-9">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Pipe">Pipe</SelectItem>
                                      <SelectItem value="Inlet">Inlet</SelectItem>
                                      <SelectItem value="Outlet">Outlet</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  <span className="text-sm">{cell.cellPart}</span>
                                )}
                              </td>
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <Select
                                    value={cell.cellCondition}
                                    onValueChange={(value) => updateCell(cell.id, 'cellCondition', value)}
                                  >
                                    <SelectTrigger className="h-9">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Broken">Broken</SelectItem>
                                      <SelectItem value="Partly Broken">Partly Broken</SelectItem>
                                      <SelectItem value="Silted">Silted</SelectItem>
                                      <SelectItem value="Blocked">Blocked</SelectItem>
                                      <SelectItem value="Clear">Clear</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    cell.cellCondition === 'Clear' ? 'bg-green-100 text-green-800' :
                                    cell.cellCondition === 'Broken' ? 'bg-red-100 text-red-800' :
                                    cell.cellCondition === 'Partly Broken' ? 'bg-orange-100 text-orange-800' :
                                    cell.cellCondition === 'Silted' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                                  }`}>
                                    {cell.cellCondition}
                                  </span>
                                )}
                              </td>
                              {isEditing && (
                                <td className="py-3 px-4 text-center">
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => removeCell(cell.id)}
                                    className="h-9"
                                  >
                                    <Trash2 className="size-4" />
                                  </Button>
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="defects" className="space-y-4 pr-4">
                <Card className="border-green-200">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base text-green-700">Physical Defects</CardTitle>
                      {isEditing && (
                        <Button size="sm" onClick={addDefect} className="bg-green-600 hover:bg-green-700">
                          <Plus className="size-4 mr-1" />
                          Add Defect
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b bg-green-50">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-green-700">Structure Element</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-green-700">Defect Type</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-green-700">Defect Category</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-green-700">Recommended Treatment</th>
                            {isEditing && <th className="text-center py-3 px-4 text-sm font-semibold text-green-700 w-20">Actions</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {defects.map((defect) => (
                            <tr key={defect.id} className="border-b hover:bg-gray-50">
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <Select
                                    value={defect.structureElement}
                                    onValueChange={(value) => updateDefect(defect.id, 'structureElement', value)}
                                  >
                                    <SelectTrigger className="h-9">
                                      <SelectValue placeholder="Select element" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Headwall">Headwall</SelectItem>
                                      <SelectItem value="Apron">Apron</SelectItem>
                                      <SelectItem value="Wingwall">Wingwall</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  <span className="text-sm">{defect.structureElement}</span>
                                )}
                              </td>
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <Select
                                    value={defect.defectType}
                                    onValueChange={(value) => updateDefect(defect.id, 'defectType', value)}
                                  >
                                    <SelectTrigger className="h-9">
                                      <SelectValue placeholder="Select defect" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Cracks">Cracks</SelectItem>
                                      <SelectItem value="Spalling">Spalling</SelectItem>
                                      <SelectItem value="Erosion">Erosion</SelectItem>
                                      <SelectItem value="Settlement">Settlement</SelectItem>
                                      <SelectItem value="Scour">Scour</SelectItem>
                                      <SelectItem value="Vegetation">Vegetation</SelectItem>
                                      <SelectItem value="Blockage">Blockage</SelectItem>
                                      <SelectItem value="Corrosion">Corrosion</SelectItem>
                                      <SelectItem value="Joint Separation">Joint Separation</SelectItem>
                                      <SelectItem value="Missing Section">Missing Section</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  <span className="text-sm">{defect.defectType}</span>
                                )}
                              </td>
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <Select
                                    value={defect.defectCategory}
                                    onValueChange={(value) => updateDefect(defect.id, 'defectCategory', value)}
                                  >
                                    <SelectTrigger className="h-9">
                                      <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Surface defect">Surface defect</SelectItem>
                                      <SelectItem value="Structural integrity">Structural integrity</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    defect.defectCategory === 'Surface defect' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-red-100 text-red-800'
                                  }`}>
                                    {defect.defectCategory}
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <Select
                                    value={defect.maintenanceRequirement}
                                    onValueChange={(value) => updateDefect(defect.id, 'maintenanceRequirement', value)}
                                  >
                                    <SelectTrigger className="h-9">
                                      <SelectValue placeholder="Select treatment" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Desilting">Desilting</SelectItem>
                                      <SelectItem value="Clearing">Clearing</SelectItem>
                                      <SelectItem value="Patching">Patching</SelectItem>
                                      <SelectItem value="Repair">Repair</SelectItem>
                                      <SelectItem value="Replace cover">Replace cover</SelectItem>
                                      <SelectItem value="Reconstruction">Reconstruction</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    defect.maintenanceRequirement === 'Clearing' || defect.maintenanceRequirement === 'Desilting' ? 'bg-blue-100 text-blue-800' :
                                    defect.maintenanceRequirement === 'Patching' || defect.maintenanceRequirement === 'Repair' ? 'bg-orange-100 text-orange-800' :
                                    defect.maintenanceRequirement === 'Reconstruction' || defect.maintenanceRequirement === 'Replace cover' ? 'bg-purple-100 text-purple-800' :
                                    'bg-gray-100 text-gray-800'
                                  }`}>
                                    {defect.maintenanceRequirement}
                                  </span>
                                )}
                              </td>
                              {isEditing && (
                                <td className="py-3 px-4 text-center">
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => removeDefect(defect.id)}
                                    className="h-9"
                                  >
                                    <Trash2 className="size-4" />
                                  </Button>
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="photos" className="space-y-4 pr-4">
                <Card className="border-green-200">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base text-green-700">Drain Photos</CardTitle>
                      {isEditing && (
                        <Button size="sm" onClick={addPhoto} className="bg-green-600 hover:bg-green-700">
                          <Plus className="size-4 mr-1" />
                          Add Photo
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {photos.map((photo) => (
                        <div key={photo.id} className="border rounded-lg overflow-hidden">
                          <div 
                            className="aspect-video bg-gray-100 relative cursor-pointer hover:opacity-90 transition-opacity"
                            onClick={() => !isEditing && setPreviewImage(photo.url)}
                          >
                            <img
                              src={photo.url}
                              alt={photo.notes}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-3 space-y-2">
                            {isEditing ? (
                              <>
                                <div className="space-y-1.5">
                                  <Label className="text-xs">Photo</Label>
                                  <div className="flex gap-2">
                                    <Input
                                      type="text"
                                      value={photo.url}
                                      onChange={(e) => updatePhoto(photo.id, 'url', e.target.value)}
                                      className="h-8 text-xs"
                                      placeholder="Photo URL"
                                    />
                                    <Button size="sm" variant="outline" className="h-8">
                                      <Upload className="size-3" />
                                    </Button>
                                  </div>
                                </div>
                                <div className="space-y-1.5">
                                  <Label className="text-xs">Date Taken</Label>
                                  <Input
                                    type="date"
                                    value={photo.dateTaken}
                                    onChange={(e) => updatePhoto(photo.id, 'dateTaken', e.target.value)}
                                    className="h-8 text-xs"
                                  />
                                </div>
                                <div className="space-y-1.5">
                                  <Label className="text-xs">Notes</Label>
                                  <Input
                                    type="text"
                                    value={photo.notes}
                                    onChange={(e) => updatePhoto(photo.id, 'notes', e.target.value)}
                                    className="h-8 text-xs"
                                    placeholder="Add notes..."
                                  />
                                </div>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => removePhoto(photo.id)}
                                  className="w-full h-8"
                                >
                                  <Trash2 className="size-3 mr-1" />
                                  Remove
                                </Button>
                              </>
                            ) : (
                              <>
                                <div className="text-xs text-muted-foreground">
                                  {new Date(photo.dateTaken).toLocaleDateString()}
                                </div>
                                <p className="text-sm">{photo.notes}</p>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
          </div>

          <div className="flex justify-between items-center px-6 pb-6 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="size-4 mr-2" />
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <Save className="size-4 mr-2" />
                    Save Changes
                  </Button>
                </>
              ) : (
                <Button
                  onClick={handleEdit}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <Edit className="size-4 mr-2" />
                  Update Inventory
                </Button>
              )}
            </div>
          </div>
        </BiggerModalContent>
      </BiggerModal>

      {/* Image Preview Dialog */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-7xl max-h-[95vh] p-8">
            <img
              src={previewImage}
              alt="Preview"
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <Button
              variant="outline"
              size="icon"
              className="absolute top-4 right-4 bg-white/90 hover:bg-white"
              onClick={() => setPreviewImage(null)}
            >
              <X className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
