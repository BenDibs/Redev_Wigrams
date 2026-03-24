import { useState } from "react";
import { 
  BiggerModal, 
  BiggerModalContent, 
  BiggerModalDescription, 
  BiggerModalHeader, 
  BiggerModalTitle 
} from "./ui/bigger-modals";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Upload,
  Save,
  CheckCircle2,
  Gauge,
  FileSpreadsheet,
  Play,
  Settings,
  MapPin
} from "lucide-react";
import { toast } from "sonner";

interface IRIDataCollectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function IRIDataCollectionDialog({ open, onOpenChange }: IRIDataCollectionDialogProps) {
  const [dataFile, setDataFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    road: "",
    section: "",
    surveyDate: "",
    carriageway: "",
    lane: "",
    team: "",
    device: "",
    weather: "",
    vehicleSpeed: "",
    chainageStart: "",
    chainageEnd: "",
    subsectionInterval: "1000m",
    segmentLength: "100",
    removeSpikes: true,
    smoothData: true,
    autoSegment: true,
    flagAbnormal: true,
    abnormalThreshold: "15"
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDataFile(file);
      toast.success(`IRI data file selected: ${file.name}`);
    }
  };

  const handleSave = () => {
    if (!formData.road) {
      toast.error("Road is required");
      return;
    }
    if (!formData.surveyDate) {
      toast.error("Survey date is required");
      return;
    }
    if (!dataFile) {
      toast.error("Please upload an IRI data file");
      return;
    }

    toast.success("IRI data collected and processing started!");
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
    <BiggerModal open={open} onOpenChange={onOpenChange}>
      <BiggerModalContent className="max-h-[90vh] overflow-y-auto">
        <BiggerModalHeader>
          <BiggerModalTitle>New IRI Data Collection</BiggerModalTitle>
          <BiggerModalDescription>
            Upload and process International Roughness Index measurements
          </BiggerModalDescription>
        </BiggerModalHeader>

        {/* Main Form */}
        <div className="space-y-6">
          <div className="space-y-6">
            {/* File Upload Section */}
            <Card className="border-blue-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700 text-base">
                  <Upload className="size-5" />
                  IRI Data File Upload
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center">
                  <Gauge className="size-12 mx-auto text-blue-600 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Upload IRI Data File</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    CSV, Excel, or Laser profiler export files accepted
                  </p>
                  <Input
                    type="file"
                    accept=".csv,.xlsx,.xls,.txt"
                    onChange={handleFileUpload}
                    className="max-w-md mx-auto"
                  />
                  {dataFile && (
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg">
                      <FileSpreadsheet className="size-4" />
                      <span className="text-sm font-medium">{dataFile.name}</span>
                      <span className="text-xs text-muted-foreground">
                        ({(dataFile.size / 1024).toFixed(2)} KB)
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-sm text-green-900 mb-2">Expected File Format:</h4>
                  <div className="text-xs text-green-700 space-y-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-3" />
                      <span>Columns: Chainage (m), IRI (m/km), Speed (km/h), Latitude, Longitude</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-3" />
                      <span>Headers in first row</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-3" />
                      <span>Decimal separator: period (.)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Survey Information */}
            <Card className="border-green-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700 text-base">
                  <MapPin className="size-5" />
                  Survey Information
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
                        <SelectItem value="Tema-Akosombo">Tema-Akosombo</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Survey Date" required>
                    <Input
                      type="date"
                      value={formData.surveyDate}
                      onChange={(e) => setFormData({ ...formData, surveyDate: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Carriageway" required>
                    <Select value={formData.carriageway} onValueChange={(v) => setFormData({ ...formData, carriageway: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Left">Left</SelectItem>
                        <SelectItem value="Right">Right</SelectItem>
                        <SelectItem value="Both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Lane">
                    <Input
                      type="number"
                      placeholder="Lane number"
                      value={formData.lane}
                      onChange={(e) => setFormData({ ...formData, lane: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Survey Team" required>
                    <Select value={formData.team} onValueChange={(v) => setFormData({ ...formData, team: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select team" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Survey Team A">Survey Team A</SelectItem>
                        <SelectItem value="Survey Team B">Survey Team B</SelectItem>
                        <SelectItem value="Survey Team C">Survey Team C</SelectItem>
                        <SelectItem value="External Consultant">External Consultant</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Measurement Device">
                    <Select value={formData.device} onValueChange={(v) => setFormData({ ...formData, device: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select device" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Laser Profiler">Laser Profiler</SelectItem>
                        <SelectItem value="Response-Type System">Response-Type System</SelectItem>
                        <SelectItem value="Smartphone App">Smartphone App (RoadLab)</SelectItem>
                        <SelectItem value="Dipstick">Dipstick</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Weather Condition">
                    <Select value={formData.weather} onValueChange={(v) => setFormData({ ...formData, weather: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select weather" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Dry">Dry</SelectItem>
                        <SelectItem value="Wet">Wet</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Vehicle Speed (km/h)">
                    <Input
                      type="number"
                      placeholder="e.g., 50"
                      value={formData.vehicleSpeed}
                      onChange={(e) => setFormData({ ...formData, vehicleSpeed: e.target.value })}
                      className="h-9"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <FormField label="Chainage Start (km)">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g., 0.0"
                      value={formData.chainageStart}
                      onChange={(e) => setFormData({ ...formData, chainageStart: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Chainage End (km)">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g., 15.6"
                      value={formData.chainageEnd}
                      onChange={(e) => setFormData({ ...formData, chainageEnd: e.target.value })}
                      className="h-9"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <FormField label="Subsection interval">
                    <Select value={formData.subsectionInterval} onValueChange={(v) => setFormData({ ...formData, subsectionInterval: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="500m">500m</SelectItem>
                        <SelectItem value="1000m">1000m</SelectItem>
                        <SelectItem value="5000m">5000m</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>
                </div>
              </CardContent>
            </Card>

            {/* Processing Settings */}
            <Card className="border-purple-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700 text-base">
                  <Settings className="size-5" />
                  Data Processing Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.removeSpikes}
                      onChange={(e) => setFormData({ ...formData, removeSpikes: e.target.checked })}
                    />
                    <div>
                      <div className="font-medium text-sm">Remove Spikes</div>
                      <div className="text-xs text-muted-foreground">Eliminate erroneous high/low readings</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.smoothData}
                      onChange={(e) => setFormData({ ...formData, smoothData: e.target.checked })}
                    />
                    <div>
                      <div className="font-medium text-sm">Smooth Data</div>
                      <div className="text-xs text-muted-foreground">Apply moving average filter</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.autoSegment}
                      onChange={(e) => setFormData({ ...formData, autoSegment: e.target.checked })}
                    />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Auto-Segment Road</div>
                      <div className="text-xs text-muted-foreground">Divide into uniform segments</div>
                    </div>
                    {formData.autoSegment && (
                      <Select
                        value={formData.segmentLength}
                        onValueChange={(v) => setFormData({ ...formData, segmentLength: v })}
                      >
                        <SelectTrigger className="w-28 h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">10 m</SelectItem>
                          <SelectItem value="50">50 m</SelectItem>
                          <SelectItem value="100">100 m</SelectItem>
                          <SelectItem value="200">200 m</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </label>

                  <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.flagAbnormal}
                      onChange={(e) => setFormData({ ...formData, flagAbnormal: e.target.checked })}
                    />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Flag Abnormal Readings</div>
                      <div className="text-xs text-muted-foreground">Mark readings exceeding threshold</div>
                    </div>
                    {formData.flagAbnormal && (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">IRI &gt;</span>
                        <Input
                          type="number"
                          value={formData.abnormalThreshold}
                          onChange={(e) => setFormData({ ...formData, abnormalThreshold: e.target.value })}
                          className="w-20 h-8"
                        />
                        <span className="text-xs text-muted-foreground">m/km</span>
                      </div>
                    )}
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Processing Steps Preview */}
            <Card className="border-orange-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-700 text-base">
                  <Play className="size-5" />
                  Processing Steps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-blue-700">1</span>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Data Import & Validation</div>
                      <div className="text-xs text-muted-foreground">Check file format and data integrity</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-purple-700">2</span>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Remove Spikes & Smooth</div>
                      <div className="text-xs text-muted-foreground">Clean erroneous data points</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-green-700">3</span>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Road Segmentation</div>
                      <div className="text-xs text-muted-foreground">Divide into {formData.segmentLength}m segments</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-yellow-700">4</span>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Calculate Statistics</div>
                      <div className="text-xs text-muted-foreground">Compute average, min, max IRI per segment</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-orange-700">5</span>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Generate Report</div>
                      <div className="text-xs text-muted-foreground">Create summary and export results</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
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
            Upload & Process Data
          </Button>
        </div>
      </BiggerModalContent>
    </BiggerModal>
  );
}
