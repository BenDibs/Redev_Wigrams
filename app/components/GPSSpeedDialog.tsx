import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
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
  Settings,
  MapPin,
  TrendingUp
} from "lucide-react";
import { toast } from "sonner";

interface GPSSpeedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GPSSpeedDialog({ open, onOpenChange }: GPSSpeedDialogProps) {
  const [dataFile, setDataFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    road: "",
    section: "",
    surveyDate: "",
    surveyTime: "",
    vehicleType: "",
    driver: "",
    weather: "",
    dayType: "",
    chainageStart: "",
    chainageEnd: "",
    computeLOS: true,
    computeCongestion: true,
    generateSpeedProfile: true,
    freeFlowSpeed: "80",
    segmentLength: "1"
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDataFile(file);
      toast.success(`GPS data file selected: ${file.name}`);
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
      toast.error("Please upload a GPS speed data file");
      return;
    }

    toast.success("GPS speed data collected and processing started!");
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
          <DialogTitle className="text-2xl">New GPS Speed Survey</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Upload and analyze GPS-based speed and operational performance data
          </p>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto">
        <ScrollArea className="h-[calc(95vh-280px)] pr-4">
          <div className="space-y-6">
            {/* File Upload Section */}
            <Card className="border-orange-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-700 text-base">
                  <Upload className="size-5" />
                  GPS Speed Data Upload
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-orange-300 rounded-xl p-8 text-center">
                  <Gauge className="size-12 mx-auto text-orange-600 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Upload GPS Speed Data</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    CSV file from GPS logger or floating car survey
                  </p>
                  <Input
                    type="file"
                    accept=".csv,.xlsx,.xls,.gpx"
                    onChange={handleFileUpload}
                    className="max-w-md mx-auto"
                  />
                  {dataFile && (
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-700 rounded-lg">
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
                      <span>Columns: Timestamp, Latitude, Longitude, Speed (km/h), Chainage (km)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-3" />
                      <span>GPS coordinates in decimal format</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-3" />
                      <span>Time intervals: 1-5 seconds recommended</span>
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

                  <FormField label="Survey Start Time">
                    <Input
                      type="time"
                      value={formData.surveyTime}
                      onChange={(e) => setFormData({ ...formData, surveyTime: e.target.value })}
                      className="h-9"
                    />
                  </FormField>

                  <FormField label="Vehicle Type">
                    <Select value={formData.vehicleType} onValueChange={(v) => setFormData({ ...formData, vehicleType: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select vehicle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sedan">Sedan (Car)</SelectItem>
                        <SelectItem value="SUV">SUV</SelectItem>
                        <SelectItem value="Pickup">Pickup Truck</SelectItem>
                        <SelectItem value="Motorcycle">Motorcycle</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Driver/Operator">
                    <Input
                      placeholder="Driver name"
                      value={formData.driver}
                      onChange={(e) => setFormData({ ...formData, driver: e.target.value })}
                      className="h-9"
                    />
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
                        <SelectItem value="Foggy">Foggy</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Day Type">
                    <Select value={formData.dayType} onValueChange={(v) => setFormData({ ...formData, dayType: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select day type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Weekday">Weekday</SelectItem>
                        <SelectItem value="Weekend">Weekend</SelectItem>
                        <SelectItem value="Holiday">Holiday</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Free Flow Speed (km/h)">
                    <Input
                      type="number"
                      placeholder="e.g., 80"
                      value={formData.freeFlowSpeed}
                      onChange={(e) => setFormData({ ...formData, freeFlowSpeed: e.target.value })}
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
                      placeholder="e.g., 35.5"
                      value={formData.chainageEnd}
                      onChange={(e) => setFormData({ ...formData, chainageEnd: e.target.value })}
                      className="h-9"
                    />
                  </FormField>
                </div>
              </CardContent>
            </Card>

            {/* Analysis Settings */}
            <Card className="border-blue-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700 text-base">
                  <Settings className="size-5" />
                  Analysis Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.computeLOS}
                      onChange={(e) => setFormData({ ...formData, computeLOS: e.target.checked })}
                    />
                    <div>
                      <div className="font-medium text-sm">Compute Level of Service (LOS)</div>
                      <div className="text-xs text-muted-foreground">
                        Calculate LOS rating (A-F) based on speed and traffic flow
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.computeCongestion}
                      onChange={(e) => setFormData({ ...formData, computeCongestion: e.target.checked })}
                    />
                    <div>
                      <div className="font-medium text-sm">Compute Congestion Index</div>
                      <div className="text-xs text-muted-foreground">
                        Calculate congestion levels and delay times
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.generateSpeedProfile}
                      onChange={(e) => setFormData({ ...formData, generateSpeedProfile: e.target.checked })}
                    />
                    <div>
                      <div className="font-medium text-sm">Generate Speed Profile Graph</div>
                      <div className="text-xs text-muted-foreground">
                        Create visual speed variation chart along the route
                      </div>
                    </div>
                  </label>

                  <div className="p-3 border rounded-lg bg-gray-50">
                    <FormField label="Segment Length for Analysis (km)">
                      <Select
                        value={formData.segmentLength}
                        onValueChange={(v) => setFormData({ ...formData, segmentLength: v })}
                      >
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0.5">0.5 km</SelectItem>
                          <SelectItem value="1">1 km</SelectItem>
                          <SelectItem value="2">2 km</SelectItem>
                          <SelectItem value="5">5 km</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground mt-1">
                        Divide route into segments for detailed analysis
                      </p>
                    </FormField>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Metrics Computed */}
            <Card className="border-purple-200 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700 text-base">
                  <TrendingUp className="size-5" />
                  Metrics to be Computed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-sm text-blue-900 mb-2">Speed Metrics</h4>
                    <ul className="text-xs text-blue-700 space-y-1">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Average Speed</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>85th Percentile Speed</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Speed Variance</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Free Flow Speed Ratio</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-sm text-green-900 mb-2">Performance Metrics</h4>
                    <ul className="text-xs text-green-700 space-y-1">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Travel Time</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Stop Delay</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Congestion Index</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Level of Service (LOS)</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h4 className="font-semibold text-sm text-yellow-900 mb-2">Economic Metrics</h4>
                    <ul className="text-xs text-yellow-700 space-y-1">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Vehicle Operating Cost Impact</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Time Delay Cost</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Fuel Consumption Estimate</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-sm text-purple-900 mb-2">Visual Outputs</h4>
                    <ul className="text-xs text-purple-700 space-y-1">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Speed Profile Chart</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>GPS Route Map</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="size-3" />
                        <span>Congestion Heat Map</span>
                      </li>
                    </ul>
                  </div>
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
            Upload & Analyze Data
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
