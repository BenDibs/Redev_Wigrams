import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Save,
  Eye,
  Camera,
  MapPin,
  Plus,
  Trash2,
  Upload
} from "lucide-react";
import { toast } from "sonner";

interface DefectRecord {
  id: string;
  segment: string;
  defectType: string;
  severity: string;
  extent: string;
  notes: string;
}

interface VisualInspectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VisualInspectionDialog({ open, onOpenChange }: VisualInspectionDialogProps) {
  const [photos, setPhotos] = useState<File[]>([]);
  const [defects, setDefects] = useState<DefectRecord[]>([]);
  const [formData, setFormData] = useState({
    road: "",
    section: "",
    inspectionDate: "",
    inspector: "",
    startChainage: "",
    endChainage: "",
    segmentLength: "100",
    weather: "",
    traffic: "",
    // Current segment data
    currentSegment: "",
    cracking: "",
    patching: "",
    potholes: "",
    rutting: "",
    drainageCondition: "",
    shoulderCondition: "",
    rideQuality: "",
    generalNotes: ""
  });

  const [currentDefect, setCurrentDefect] = useState({
    segment: "",
    defectType: "",
    severity: "",
    extent: "",
    notes: ""
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setPhotos([...photos, ...files]);
    toast.success(`${files.length} photo(s) added`);
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
    toast.success("Photo removed");
  };

  const addDefect = () => {
    if (!currentDefect.segment || !currentDefect.defectType) {
      toast.error("Segment and defect type are required");
      return;
    }

    const newDefect: DefectRecord = {
      id: Date.now().toString(),
      ...currentDefect
    };

    setDefects([...defects, newDefect]);
    setCurrentDefect({
      segment: "",
      defectType: "",
      severity: "",
      extent: "",
      notes: ""
    });
    toast.success("Defect recorded");
  };

  const removeDefect = (id: string) => {
    setDefects(defects.filter(d => d.id !== id));
    toast.success("Defect removed");
  };

  const handleSave = () => {
    if (!formData.road) {
      toast.error("Road is required");
      return;
    }
    if (!formData.inspectionDate) {
      toast.error("Inspection date is required");
      return;
    }
    if (!formData.inspector) {
      toast.error("Inspector name is required");
      return;
    }

    toast.success("Visual inspection data saved successfully!");
    onOpenChange(false);
  };

  const FormField = ({ label, required = false, children }: any) => (
    <div className="space-y-1.5">
      <Label className="text-xs">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      {children}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[86.4rem] max-w-[95vw] max-h-[95vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-2xl">New Visual Inspection</DialogTitle>
          <DialogDescription>
            Record manual visual inspection survey and defect observations
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto">
        <ScrollArea className="h-[calc(95vh-280px)] pr-4">
          <div className="space-y-6">
            {/* Survey Information */}
            <Card className="border-green-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700 text-base">
                  <MapPin className="size-5" />
                  Inspection Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <FormField label="Road" required>
                    <Select value={formData.road} onValueChange={(v) => setFormData({ ...formData, road: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select road" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="N1 Highway">N1 Highway</SelectItem>
                        <SelectItem value="N2 Highway">N2 Highway</SelectItem>
                        <SelectItem value="N4 Highway">N4 Highway</SelectItem>
                        <SelectItem value="N6 Highway">N6 Highway</SelectItem>
                        <SelectItem value="N8 Highway">N8 Highway</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Section" required>
                    <Select value={formData.section} onValueChange={(v) => setFormData({ ...formData, section: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select section" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Accra-Kumasi">Accra-Kumasi</SelectItem>
                        <SelectItem value="Tema-Aflao">Tema-Aflao</SelectItem>
                        <SelectItem value="Cape Coast-Takoradi">Cape Coast-Takoradi</SelectItem>
                        <SelectItem value="Kumasi-Tamale">Kumasi-Tamale</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Inspection Date" required>
                    <Input
                      type="date"
                      value={formData.inspectionDate}
                      onChange={(e) => setFormData({ ...formData, inspectionDate: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Inspector Name" required>
                    <Input
                      placeholder="Enter inspector name"
                      value={formData.inspector}
                      onChange={(e) => setFormData({ ...formData, inspector: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Start Chainage (km)">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g., 0.0"
                      value={formData.startChainage}
                      onChange={(e) => setFormData({ ...formData, startChainage: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="End Chainage (km)">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g., 5.0"
                      value={formData.endChainage}
                      onChange={(e) => setFormData({ ...formData, endChainage: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Segment Length (m)">
                    <Select value={formData.segmentLength} onValueChange={(v) => setFormData({ ...formData, segmentLength: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="50">50 m</SelectItem>
                        <SelectItem value="100">100 m</SelectItem>
                        <SelectItem value="200">200 m</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Weather Condition">
                    <Select value={formData.weather} onValueChange={(v) => setFormData({ ...formData, weather: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select weather" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Clear">Clear</SelectItem>
                        <SelectItem value="Cloudy">Cloudy</SelectItem>
                        <SelectItem value="Rainy">Rainy</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Traffic Volume">
                    <Select value={formData.traffic} onValueChange={(v) => setFormData({ ...formData, traffic: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select traffic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Light">Light</SelectItem>
                        <SelectItem value="Moderate">Moderate</SelectItem>
                        <SelectItem value="Heavy">Heavy</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>
                </div>
              </CardContent>
            </Card>

            {/* Segment Observation */}
            <Card className="border-blue-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700 text-base">
                  <Eye className="size-5" />
                  Segment Observation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <FormField label="Current Segment ID">
                    <Input
                      placeholder="e.g., SEG-001"
                      value={formData.currentSegment}
                      onChange={(e) => setFormData({ ...formData, currentSegment: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Cracking (%)">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g., 25.0"
                      value={formData.cracking}
                      onChange={(e) => setFormData({ ...formData, cracking: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Patching (%)">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g., 10.0"
                      value={formData.patching}
                      onChange={(e) => setFormData({ ...formData, patching: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Potholes (count)">
                    <Input
                      type="number"
                      placeholder="Number of potholes"
                      value={formData.potholes}
                      onChange={(e) => setFormData({ ...formData, potholes: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Rutting Severity">
                    <Select value={formData.rutting} onValueChange={(v) => setFormData({ ...formData, rutting: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="None">None</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Drainage Condition">
                    <Select value={formData.drainageCondition} onValueChange={(v) => setFormData({ ...formData, drainageCondition: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Good">Good</SelectItem>
                        <SelectItem value="Fair">Fair</SelectItem>
                        <SelectItem value="Poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Shoulder Condition">
                    <Select value={formData.shoulderCondition} onValueChange={(v) => setFormData({ ...formData, shoulderCondition: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Good">Good</SelectItem>
                        <SelectItem value="Fair">Fair</SelectItem>
                        <SelectItem value="Poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Ride Quality">
                    <Select value={formData.rideQuality} onValueChange={(v) => setFormData({ ...formData, rideQuality: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select quality" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Good">Good</SelectItem>
                        <SelectItem value="Fair">Fair</SelectItem>
                        <SelectItem value="Poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>
                </div>

                <div className="mt-4">
                  <FormField label="General Observations">
                    <Textarea
                      placeholder="Additional notes about this segment..."
                      value={formData.generalNotes}
                      onChange={(e) => setFormData({ ...formData, generalNotes: e.target.value })}
                      rows={3}
                    />
                  </FormField>
                </div>
              </CardContent>
            </Card>

            {/* Defect Recording */}
            <Card className="border-red-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700 text-base">
                  <Plus className="size-5" />
                  Record Specific Defects
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-5 gap-3">
                    <FormField label="Segment">
                      <Input
                        placeholder="SEG-001"
                        value={currentDefect.segment}
                        onChange={(e) => setCurrentDefect({ ...currentDefect, segment: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Defect Type">
                      <Select value={currentDefect.defectType} onValueChange={(v) => setCurrentDefect({ ...currentDefect, defectType: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Alligator Cracking">Alligator Cracking</SelectItem>
                          <SelectItem value="Longitudinal Cracking">Longitudinal Cracking</SelectItem>
                          <SelectItem value="Transverse Cracking">Transverse Cracking</SelectItem>
                          <SelectItem value="Pothole">Pothole</SelectItem>
                          <SelectItem value="Rutting">Rutting</SelectItem>
                          <SelectItem value="Bleeding">Bleeding</SelectItem>
                          <SelectItem value="Raveling">Raveling</SelectItem>
                          <SelectItem value="Edge Break">Edge Break</SelectItem>
                          <SelectItem value="Patching">Patching</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Severity">
                      <Select value={currentDefect.severity} onValueChange={(v) => setCurrentDefect({ ...currentDefect, severity: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Low">Low</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="High">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Extent">
                      <Input
                        placeholder="e.g., 15%"
                        value={currentDefect.extent}
                        onChange={(e) => setCurrentDefect({ ...currentDefect, extent: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Notes">
                      <Input
                        placeholder="Additional info"
                        value={currentDefect.notes}
                        onChange={(e) => setCurrentDefect({ ...currentDefect, notes: e.target.value })}
                        className="h-9"
                      />
                    </FormField>
                  </div>

                  <Button
                    onClick={addDefect}
                    size="sm"
                    className="bg-red-600 hover:bg-red-700"
                  >
                    <Plus className="size-4 mr-2" />
                    Add Defect
                  </Button>

                  {/* Defects List */}
                  {defects.length > 0 && (
                    <div className="mt-4 border rounded-lg overflow-hidden">
                      <table className="w-full text-xs">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left py-2 px-3 font-semibold">Segment</th>
                            <th className="text-left py-2 px-3 font-semibold">Defect Type</th>
                            <th className="text-left py-2 px-3 font-semibold">Severity</th>
                            <th className="text-left py-2 px-3 font-semibold">Extent</th>
                            <th className="text-left py-2 px-3 font-semibold">Notes</th>
                            <th className="text-center py-2 px-3 font-semibold">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {defects.map((defect) => (
                            <tr key={defect.id} className="hover:bg-gray-50">
                              <td className="py-2 px-3">{defect.segment}</td>
                              <td className="py-2 px-3">{defect.defectType}</td>
                              <td className="py-2 px-3">
                                <span className={`inline-flex px-2 py-0.5 rounded-full text-xs ${
                                  defect.severity === "High" ? "bg-red-100 text-red-700" :
                                  defect.severity === "Medium" ? "bg-yellow-100 text-yellow-700" :
                                  "bg-green-100 text-green-700"
                                }`}>
                                  {defect.severity}
                                </span>
                              </td>
                              <td className="py-2 px-3">{defect.extent}</td>
                              <td className="py-2 px-3 text-muted-foreground">{defect.notes || "-"}</td>
                              <td className="py-2 px-3 text-center">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeDefect(defect.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="size-3" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Photo Documentation */}
            <Card className="border-purple-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700 text-base">
                  <Camera className="size-5" />
                  Photo Documentation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-purple-300 rounded-xl p-6">
                  <div className="text-center mb-4">
                    <Camera className="size-10 mx-auto text-purple-600 mb-3" />
                    <h3 className="font-semibold mb-2">Attach Photos</h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      Upload photos of defects and road conditions
                    </p>
                    <Input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="max-w-md mx-auto"
                    />
                  </div>

                  {photos.length > 0 && (
                    <div className="grid grid-cols-6 gap-3 mt-4">
                      {photos.map((photo, idx) => (
                        <div key={idx} className="relative group">
                          <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border">
                            <Camera className="size-6 text-gray-400" />
                          </div>
                          <div className="absolute top-1 right-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removePhoto(idx)}
                              className="h-6 w-6 p-0 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="size-3" />
                            </Button>
                          </div>
                          <p className="text-xs text-center mt-1 truncate" title={photo.name}>
                            {photo.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {photos.length > 0 && (
                    <p className="text-xs text-muted-foreground text-center mt-3">
                      {photos.length} photo(s) attached
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
        </div>

        <div className="flex justify-between items-center px-6 pb-6 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            <Save className="size-4 mr-2" />
            Save Inspection
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
