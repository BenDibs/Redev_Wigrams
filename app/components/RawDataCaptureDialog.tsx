import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Upload,
  Save,
  CheckCircle2,
  AlertTriangle,
  Database,
  Camera,
  Gauge,
  FileSpreadsheet,
  RefreshCw,
  Play,
  FileText,
  Download,
  Eye,
  Trash2,
  X
} from "lucide-react";
import { toast } from "sonner";

interface SurveyRecord {
  id: string;
  surveyId: string;
  road: string;
  section: string;
  surveyDate: string;
  surveyMethod: string;
  team: string;
  carriageway: string;
  [key: string]: any;
}

interface RawDataCaptureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: SurveyRecord | null;
}

interface ValidationIssue {
  type: "error" | "warning";
  category: string;
  message: string;
  count?: number;
}

export function RawDataCaptureDialog({ open, onOpenChange, record }: RawDataCaptureDialogProps) {
  const [isEditing, setIsEditing] = useState(!record);
  const [activeTab, setActiveTab] = useState("header");
  
  const [surveyHeader, setSurveyHeader] = useState({
    road: record?.road || "",
    section: record?.section || "",
    carriageway: record?.carriageway || "",
    lane: record?.lane || "",
    surveyDate: record?.surveyDate || "",
    surveyMethod: record?.surveyMethod || "",
    team: record?.team || "",
    device: record?.device || "",
    weather: record?.weather || ""
  });

  const [iriData, setIriData] = useState({
    uploadedFile: null as File | null,
    fileName: "",
    recordCount: 0,
    chainageStart: "",
    chainageEnd: "",
    iriAverage: "",
    speed: "",
    gpsLat: "",
    gpsLong: ""
  });

  const [aiData, setAiData] = useState({
    uploadedFile: null as File | null,
    fileName: "",
    inputMethod: "upload",
    chainage: "",
    crackArea: "",
    potholeCount: "",
    rutDepth: "",
    raveling: "",
    bleeding: "",
    edgeBreak: "",
    waterPresence: "",
    laneMarkingVisibility: ""
  });

  const [visualData, setVisualData] = useState({
    segmentLength: "100",
    crackingPercent: "",
    patchingPercent: "",
    potholes: "",
    rutting: "",
    drainageCondition: "",
    shoulderCondition: "",
    rideQuality: "",
    photos: [] as File[]
  });

  const [speedData, setSpeedData] = useState({
    uploadedFile: null as File | null,
    fileName: "",
    chainageStart: "",
    chainageEnd: "",
    avgSpeed: "",
    freeFlowSpeed: "",
    travelTime: "",
    stopDelay: "",
    timestamp: ""
  });

  const [processingOptions, setProcessingOptions] = useState({
    saveRawOnly: false,
    standardizeSegments: true,
    computeConditionIndex: true,
    mergeMultiSource: false,
    segmentSize: "100"
  });

  const [validationIssues] = useState<ValidationIssue[]>([
    { type: "warning", category: "Missing segments", message: "Gaps detected between km 45.2 - 45.8", count: 3 },
    { type: "error", category: "Outliers", message: "IRI > 20 m/km flagged", count: 2 },
    { type: "warning", category: "GPS mismatch", message: "5 points off road corridor", count: 5 }
  ]);

  const [dataUploaded, setDataUploaded] = useState(false);
  const [validationApproved, setValidationApproved] = useState(false);

  const isNewRecord = !record;

  // Determine which data tab should be active based on survey method
  const getDataTabForMethod = (method: string) => {
    switch (method) {
      case "iri-vehicle":
      case "IRI Vehicle":
        return "iri";
      case "ai-camera":
      case "AI Camera":
        return "ai";
      case "visual":
      case "Visual Inspection":
        return "visual";
      case "gps-speed":
      case "GPS Speed":
        return "speed";
      default:
        return null;
    }
  };

  const activeDataTab = getDataTabForMethod(surveyHeader.surveyMethod);

  // Check if a tab should be enabled
  const isTabEnabled = (tabName: string) => {
    if (tabName === "header" || tabName === "validation") {
      return true;
    }
    return tabName === activeDataTab;
  };

  // Auto-switch to data tab when survey method is selected
  useEffect(() => {
    if (surveyHeader.surveyMethod && activeDataTab && activeTab === "header") {
      // Don't auto-switch, let user click Continue
    }
  }, [surveyHeader.surveyMethod]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, dataType: string) => {
    const file = e.target.files?.[0];
    if (file) {
      switch (dataType) {
        case "iri":
          setIriData({ ...iriData, uploadedFile: file, fileName: file.name, recordCount: 156 });
          break;
        case "ai":
          setAiData({ ...aiData, uploadedFile: file, fileName: file.name });
          break;
        case "speed":
          setSpeedData({ ...speedData, uploadedFile: file, fileName: file.name });
          break;
      }
      setDataUploaded(true);
      toast.success(`File uploaded: ${file.name}`);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setVisualData({ ...visualData, photos: [...visualData.photos, ...files] });
    toast.success(`${files.length} photo(s) added`);
  };

  const processIRIData = () => {
    toast.loading("Processing IRI data...", { duration: 2000 });
    setTimeout(() => {
      toast.success("IRI data processed successfully!\n✓ Spikes removed\n✓ Data smoothed\n✓ Road segmented\n✓ Abnormal readings flagged");
    }, 2000);
  };

  const processAIData = () => {
    toast.loading("Converting AI data to distress catalog...", { duration: 2000 });
    setTimeout(() => {
      toast.success("AI data processed!\n✓ Distress density computed\n✓ Mapped to standard catalog\n✓ Severity assigned");
    }, 2000);
  };

  const processSpeedData = () => {
    toast.loading("Computing speed performance metrics...", { duration: 2000 });
    setTimeout(() => {
      toast.success("Speed data processed!\n✓ Level of Service computed\n✓ Congestion index calculated\n✓ Speed profile generated");
    }, 2000);
  };

  const handleSave = () => {
    // Validation
    if (!surveyHeader.road) {
      toast.error("Road is required");
      return;
    }
    if (!surveyHeader.surveyDate) {
      toast.error("Survey date is required");
      return;
    }
    if (!surveyHeader.surveyMethod) {
      toast.error("Survey method is required");
      return;
    }

    toast.success(isNewRecord ? "Survey data captured successfully!" : "Survey data updated successfully!");
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const handleContinue = () => {
    if (!surveyHeader.surveyMethod) {
      toast.error("Please select a survey method first");
      return;
    }
    if (activeDataTab) {
      setActiveTab(activeDataTab);
    }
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

  const getMethodLabel = () => {
    switch (activeDataTab) {
      case "iri":
        return "IRI Data";
      case "ai":
        return "AI Data";
      case "visual":
        return "Visual Inspection";
      case "speed":
        return "Speed Data";
      default:
        return "Data Upload";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[86.4rem] max-w-[95vw] max-h-[95vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {isNewRecord ? "Capture New Survey Data" : `Survey: ${record?.surveyId}`}
          </DialogTitle>
          <DialogDescription>
            {isNewRecord
              ? "Upload and process raw survey data from field collection"
              : "View and manage survey data details"}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6">
        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${surveyHeader.road && surveyHeader.surveyMethod ? 'bg-green-600' : 'bg-gray-300'}`}>
              {surveyHeader.road && surveyHeader.surveyMethod ? <CheckCircle2 className="size-4 text-white" /> : <span className="text-white text-xs">1</span>}
            </div>
            <span className="text-xs font-medium">Survey Header</span>
          </div>
          <div className="flex-1 h-1 bg-gray-200 mx-2 rounded" />

          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${dataUploaded ? 'bg-green-600' : 'bg-gray-300'}`}>
              {dataUploaded ? <CheckCircle2 className="size-4 text-white" /> : <span className="text-white text-xs">2</span>}
            </div>
            <span className="text-xs font-medium">{getMethodLabel()}</span>
          </div>
          <div className="flex-1 h-1 bg-gray-200 mx-2 rounded" />

          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${validationApproved ? 'bg-green-600' : 'bg-gray-300'}`}>
              {validationApproved ? <CheckCircle2 className="size-4 text-white" /> : <span className="text-white text-xs">3</span>}
            </div>
            <span className="text-xs font-medium">Validation</span>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="header">1. Survey Header</TabsTrigger>
            <TabsTrigger value={activeDataTab || "iri"} disabled={!activeDataTab}>
              2. {getMethodLabel()}
            </TabsTrigger>
            <TabsTrigger value="validation" disabled={!dataUploaded}>3. Validation</TabsTrigger>
            <TabsTrigger value="validation" disabled className="invisible">-</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[calc(95vh-340px)] mt-4">
            {/* Tab 1: Survey Header */}
            <TabsContent value="header" className="space-y-4 pr-4">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700 text-base">
                    <FileText className="size-5" />
                    Survey Header - General Information
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Select the survey method to determine which data collection approach to use
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField label="Road" required>
                      <Select value={surveyHeader.road} onValueChange={(v) => setSurveyHeader({ ...surveyHeader, road: v })}>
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
                      <Select value={surveyHeader.section} onValueChange={(v) => setSurveyHeader({ ...surveyHeader, section: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select section" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Accra-Kumasi">Accra-Kumasi</SelectItem>
                          <SelectItem value="Tema-Aflao">Tema-Aflao</SelectItem>
                          <SelectItem value="Cape Coast-Takoradi">Cape Coast-Takoradi</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Carriageway" required>
                      <Select value={surveyHeader.carriageway} onValueChange={(v) => setSurveyHeader({ ...surveyHeader, carriageway: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select carriageway" />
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
                        value={surveyHeader.lane}
                        onChange={(e) => setSurveyHeader({ ...surveyHeader, lane: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Survey Date" required>
                      <Input
                        type="date"
                        value={surveyHeader.surveyDate}
                        onChange={(e) => setSurveyHeader({ ...surveyHeader, surveyDate: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Survey Method" required>
                      <Select value={surveyHeader.surveyMethod} onValueChange={(v) => setSurveyHeader({ ...surveyHeader, surveyMethod: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="IRI Vehicle">IRI Vehicle</SelectItem>
                          <SelectItem value="AI Camera">AI Camera</SelectItem>
                          <SelectItem value="Visual Inspection">Visual Inspection</SelectItem>
                          <SelectItem value="GPS Speed">GPS Speed</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Team" required>
                      <Select value={surveyHeader.team} onValueChange={(v) => setSurveyHeader({ ...surveyHeader, team: v })}>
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

                    <FormField label="Device / Equipment">
                      <Select value={surveyHeader.device} onValueChange={(v) => setSurveyHeader({ ...surveyHeader, device: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select device" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Smartphone">Smartphone</SelectItem>
                          <SelectItem value="Tablet">Tablet</SelectItem>
                          <SelectItem value="Dashcam">Dashcam</SelectItem>
                          <SelectItem value="Laser Profiler">Laser Profiler</SelectItem>
                          <SelectItem value="GPS Device">GPS Device</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Weather">
                      <Select value={surveyHeader.weather} onValueChange={(v) => setSurveyHeader({ ...surveyHeader, weather: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select weather" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Dry">Dry</SelectItem>
                          <SelectItem value="Wet">Wet</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>
                  </div>

                  {surveyHeader.surveyMethod && (
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="size-5 text-blue-600 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm text-blue-900">Selected Method: {surveyHeader.surveyMethod}</h4>
                          <p className="text-xs text-blue-700 mt-1">
                            You will capture {getMethodLabel()} only. Click Continue to proceed to the data upload section.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex justify-end">
                    <Button
                      onClick={handleContinue}
                      disabled={!surveyHeader.surveyMethod}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      Continue to {getMethodLabel()}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 2: IRI Raw Data */}
            <TabsContent value="iri" className="space-y-4 pr-4">
              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700 text-base">
                    <Gauge className="size-5" />
                    IRI Raw Data Upload
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    From roughness profiler or smartphone
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* File Upload */}
                  <div className="border-2 border-dashed border-blue-300 rounded-xl p-6 text-center">
                    <Upload className="size-10 mx-auto text-blue-600 mb-3" />
                    <h3 className="font-semibold mb-2">Upload IRI Data File</h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      CSV / Excel / Laser profiler export
                    </p>
                    <Input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      onChange={(e) => handleFileUpload(e, "iri")}
                      className="max-w-md mx-auto"
                    />
                    {iriData.fileName && (
                      <div className="mt-3 inline-flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg">
                        <FileSpreadsheet className="size-4" />
                        <span className="text-sm font-medium">{iriData.fileName}</span>
                        <span className="text-xs text-muted-foreground">({iriData.recordCount} records)</span>
                      </div>
                    )}
                  </div>

                  {/* Data Fields */}
                  <div className="grid grid-cols-3 gap-3">
                    <FormField label="Chainage Start (m)">
                      <Input
                        type="number"
                        placeholder="e.g., 0"
                        value={iriData.chainageStart}
                        onChange={(e) => setIriData({ ...iriData, chainageStart: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Chainage End (m)">
                      <Input
                        type="number"
                        placeholder="e.g., 15600"
                        value={iriData.chainageEnd}
                        onChange={(e) => setIriData({ ...iriData, chainageEnd: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="IRI Average (m/km)">
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="e.g., 4.5"
                        value={iriData.iriAverage}
                        onChange={(e) => setIriData({ ...iriData, iriAverage: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Speed During Measurement (km/h)">
                      <Input
                        type="number"
                        placeholder="e.g., 50"
                        value={iriData.speed}
                        onChange={(e) => setIriData({ ...iriData, speed: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="GPS Latitude">
                      <Input
                        type="number"
                        step="0.000001"
                        placeholder="e.g., 5.6037"
                        value={iriData.gpsLat}
                        onChange={(e) => setIriData({ ...iriData, gpsLat: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="GPS Longitude">
                      <Input
                        type="number"
                        step="0.000001"
                        placeholder="e.g., -0.1870"
                        value={iriData.gpsLong}
                        onChange={(e) => setIriData({ ...iriData, gpsLong: e.target.value })}
                        className="h-9"
                      />
                    </FormField>
                  </div>

                  {/* Processing Steps */}
                  <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-blue-700">System Processing (Automatic)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-blue-600" />
                          <span>1. Removing spikes</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-blue-600" />
                          <span>2. Smooth data</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-blue-600" />
                          <span>3. Segment road to 10m / 50m / 100m</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-blue-600" />
                          <span>4. Flag abnormal readings</span>
                        </div>
                      </div>
                      <Button
                        onClick={processIRIData}
                        disabled={!iriData.fileName}
                        size="sm"
                        className="mt-3 w-full bg-blue-600 hover:bg-blue-700"
                      >
                        <Play className="size-4 mr-2" />
                        Process IRI Data
                      </Button>
                    </CardContent>
                  </Card>

                  <div className="flex justify-end">
                    <Button
                      onClick={() => setActiveTab("validation")}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      Continue to Validation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 3: AI Condition Data */}
            <TabsContent value="ai" className="space-y-4 pr-4">
              <Card className="border-purple-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-700 text-base">
                    <Camera className="size-5" />
                    AI Condition Data
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Camera / video processing results
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Input Method */}
                  <FormField label="Input Method">
                    <Select value={aiData.inputMethod} onValueChange={(v) => setAiData({ ...aiData, inputMethod: v })}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="upload">Upload AI results file</SelectItem>
                        <SelectItem value="api">Connect to AI processing API</SelectItem>
                        <SelectItem value="csv">Upload processed CSV</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  {/* File Upload */}
                  {aiData.inputMethod === "upload" || aiData.inputMethod === "csv" ? (
                    <div className="border-2 border-dashed border-purple-300 rounded-xl p-6 text-center">
                      <Camera className="size-10 mx-auto text-purple-600 mb-3" />
                      <h3 className="font-semibold mb-2">Upload AI Detection Results</h3>
                      <p className="text-xs text-muted-foreground mb-3">
                        CSV file with distress detections
                      </p>
                      <Input
                        type="file"
                        accept=".csv,.json"
                        onChange={(e) => handleFileUpload(e, "ai")}
                        className="max-w-md mx-auto"
                      />
                      {aiData.fileName && (
                        <div className="mt-3 inline-flex items-center gap-2 px-3 py-2 bg-purple-50 text-purple-700 rounded-lg">
                          <FileSpreadsheet className="size-4" />
                          <span className="text-sm font-medium">{aiData.fileName}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="border border-blue-300 rounded-xl p-4 bg-blue-50">
                      <h3 className="font-semibold mb-2 text-sm">API Connection</h3>
                      <Input placeholder="API Endpoint URL" className="mb-2 h-9" />
                      <Input placeholder="API Key" type="password" className="mb-3 h-9" />
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => {
                        setDataUploaded(true);
                        toast.success("Connected to AI API successfully!");
                      }}>
                        <Database className="size-4 mr-2" />
                        Connect to API
                      </Button>
                    </div>
                  )}

                  {/* AI Data Fields */}
                  <div className="grid grid-cols-3 gap-3">
                    <FormField label="Chainage">
                      <Input
                        type="number"
                        placeholder="km position"
                        value={aiData.chainage}
                        onChange={(e) => setAiData({ ...aiData, chainage: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Crack Area %">
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="e.g., 15.5"
                        value={aiData.crackArea}
                        onChange={(e) => setAiData({ ...aiData, crackArea: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Pothole Count">
                      <Input
                        type="number"
                        placeholder="Number of potholes"
                        value={aiData.potholeCount}
                        onChange={(e) => setAiData({ ...aiData, potholeCount: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Rut Depth (mm)">
                      <Input
                        type="number"
                        placeholder="e.g., 12"
                        value={aiData.rutDepth}
                        onChange={(e) => setAiData({ ...aiData, rutDepth: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Raveling %">
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="e.g., 8.3"
                        value={aiData.raveling}
                        onChange={(e) => setAiData({ ...aiData, raveling: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Bleeding %">
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="e.g., 3.2"
                        value={aiData.bleeding}
                        onChange={(e) => setAiData({ ...aiData, bleeding: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Edge Break %">
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="e.g., 5.0"
                        value={aiData.edgeBreak}
                        onChange={(e) => setAiData({ ...aiData, edgeBreak: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Water Presence">
                      <Select value={aiData.waterPresence} onValueChange={(v) => setAiData({ ...aiData, waterPresence: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="yes">Yes</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Lane Marking Visibility">
                      <Select value={aiData.laneMarkingVisibility} onValueChange={(v) => setAiData({ ...aiData, laneMarkingVisibility: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="fair">Fair</SelectItem>
                          <SelectItem value="poor">Poor</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>
                  </div>

                  {/* Processing Steps */}
                  <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-purple-700">System Conversion (Automatic)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-purple-600" />
                          <span>Convert to distress density</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-purple-600" />
                          <span>Map to standard distress catalog</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-purple-600" />
                          <span>Assign severity automatically</span>
                        </div>
                      </div>
                      <Button
                        onClick={processAIData}
                        disabled={!aiData.fileName}
                        size="sm"
                        className="mt-3 w-full bg-purple-600 hover:bg-purple-700"
                      >
                        <Play className="size-4 mr-2" />
                        Convert AI Data
                      </Button>
                    </CardContent>
                  </Card>

                  <div className="flex justify-end">
                    <Button
                      onClick={() => setActiveTab("validation")}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      Continue to Validation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 4: Visual Inspection */}
            <TabsContent value="visual" className="space-y-4 pr-4">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700 text-base">
                    <Eye className="size-5" />
                    Visual Inspection Data
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Manual engineer survey - Inspector records defects per section
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <FormField label="Segment Length (m)">
                      <Select value={visualData.segmentLength} onValueChange={(v) => setVisualData({ ...visualData, segmentLength: v })}>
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

                    <FormField label="Cracking %">
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="e.g., 25.0"
                        value={visualData.crackingPercent}
                        onChange={(e) => setVisualData({ ...visualData, crackingPercent: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Patching %">
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="e.g., 10.0"
                        value={visualData.patchingPercent}
                        onChange={(e) => setVisualData({ ...visualData, patchingPercent: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Potholes (count)">
                      <Input
                        type="number"
                        placeholder="Number of potholes"
                        value={visualData.potholes}
                        onChange={(e) => setVisualData({ ...visualData, potholes: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Rutting">
                      <Select value={visualData.rutting} onValueChange={(v) => setVisualData({ ...visualData, rutting: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select severity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Drainage Condition">
                      <Select value={visualData.drainageCondition} onValueChange={(v) => setVisualData({ ...visualData, drainageCondition: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="fair">Fair</SelectItem>
                          <SelectItem value="poor">Poor</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Shoulder Condition">
                      <Select value={visualData.shoulderCondition} onValueChange={(v) => setVisualData({ ...visualData, shoulderCondition: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="fair">Fair</SelectItem>
                          <SelectItem value="poor">Poor</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Ride Quality">
                      <Select value={visualData.rideQuality} onValueChange={(v) => setVisualData({ ...visualData, rideQuality: v })}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="fair">Fair</SelectItem>
                          <SelectItem value="poor">Poor</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>
                  </div>

                  {/* Photos Section */}
                  <div className="border-2 border-dashed border-green-300 rounded-xl p-4">
                    <h3 className="font-semibold mb-3 text-sm">Attach Photos Per Section</h3>
                    <Input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="mb-3"
                    />
                    {visualData.photos.length > 0 && (
                      <div className="grid grid-cols-4 gap-2">
                        {visualData.photos.map((photo, idx) => (
                          <div key={idx} className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center border text-xs text-muted-foreground">
                            Photo {idx + 1}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={() => {
                        setDataUploaded(true);
                        setActiveTab("validation");
                      }}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      Continue to Validation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 5: Speed Data */}
            <TabsContent value="speed" className="space-y-4 pr-4">
              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-700 text-base">
                    <Gauge className="size-5" />
                    Speed Data - Operational Performance
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Collected from GPS or floating car
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* File Upload */}
                  <div className="border-2 border-dashed border-orange-300 rounded-xl p-6 text-center">
                    <Upload className="size-10 mx-auto text-orange-600 mb-3" />
                    <h3 className="font-semibold mb-2">Upload GPS Speed Data</h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      CSV file from GPS logger or floating car survey
                    </p>
                    <Input
                      type="file"
                      accept=".csv,.xlsx"
                      onChange={(e) => handleFileUpload(e, "speed")}
                      className="max-w-md mx-auto"
                    />
                    {speedData.fileName && (
                      <div className="mt-3 inline-flex items-center gap-2 px-3 py-2 bg-orange-50 text-orange-700 rounded-lg">
                        <FileSpreadsheet className="size-4" />
                        <span className="text-sm font-medium">{speedData.fileName}</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <FormField label="Chainage Start">
                      <Input
                        type="number"
                        placeholder="km"
                        value={speedData.chainageStart}
                        onChange={(e) => setSpeedData({ ...speedData, chainageStart: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Chainage End">
                      <Input
                        type="number"
                        placeholder="km"
                        value={speedData.chainageEnd}
                        onChange={(e) => setSpeedData({ ...speedData, chainageEnd: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Average Speed (km/h)">
                      <Input
                        type="number"
                        placeholder="e.g., 65"
                        value={speedData.avgSpeed}
                        onChange={(e) => setSpeedData({ ...speedData, avgSpeed: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Free Flow Speed (km/h)">
                      <Input
                        type="number"
                        placeholder="e.g., 80"
                        value={speedData.freeFlowSpeed}
                        onChange={(e) => setSpeedData({ ...speedData, freeFlowSpeed: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Travel Time (minutes)">
                      <Input
                        type="number"
                        placeholder="e.g., 45"
                        value={speedData.travelTime}
                        onChange={(e) => setSpeedData({ ...speedData, travelTime: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Stop Delay (minutes)">
                      <Input
                        type="number"
                        placeholder="e.g., 8"
                        value={speedData.stopDelay}
                        onChange={(e) => setSpeedData({ ...speedData, stopDelay: e.target.value })}
                        className="h-9"
                      />
                    </FormField>

                    <FormField label="Timestamp">
                      <Input
                        type="datetime-local"
                        value={speedData.timestamp}
                        onChange={(e) => setSpeedData({ ...speedData, timestamp: e.target.value })}
                        className="h-9"
                      />
                    </FormField>
                  </div>

                  {/* Processing Steps */}
                  <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-orange-700">System Computations (Automatic)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-orange-600" />
                          <span>Computes Level of Service</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-orange-600" />
                          <span>Congestion index</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="size-4 text-orange-600" />
                          <span>Speed profile graph</span>
                        </div>
                      </div>
                      <Button
                        onClick={processSpeedData}
                        disabled={!speedData.fileName}
                        size="sm"
                        className="mt-3 w-full bg-orange-600 hover:bg-orange-700"
                      >
                        <Play className="size-4 mr-2" />
                        Process Speed Data
                      </Button>
                    </CardContent>
                  </Card>

                  <div className="flex justify-end">
                    <Button
                      onClick={() => setActiveTab("validation")}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      Continue to Validation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 6: Validation */}
            <TabsContent value="validation" className="space-y-4 pr-4">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700 text-base">
                    <AlertTriangle className="size-5" />
                    Data Validation Panel (Automatic)
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Review issues detected by the system before saving
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {validationIssues.map((issue, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg border-l-4 ${
                          issue.type === "error"
                            ? "bg-red-50 border-red-500"
                            : "bg-yellow-50 border-yellow-500"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            {issue.type === "error" ? (
                              <AlertTriangle className="size-4 text-red-600 mt-0.5" />
                            ) : (
                              <AlertTriangle className="size-4 text-yellow-600 mt-0.5" />
                            )}
                            <div>
                              <h4 className="font-semibold text-sm">{issue.category}</h4>
                              <p className="text-xs text-muted-foreground mt-1">{issue.message}</p>
                            </div>
                          </div>
                          {issue.count && (
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                issue.type === "error"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {issue.count}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="approve"
                        checked={validationApproved}
                        onChange={(e) => setValidationApproved(e.target.checked)}
                        className="mt-1"
                      />
                      <label htmlFor="approve" className="text-xs">
                        <strong>I acknowledge the validation issues above</strong>
                        <p className="text-muted-foreground mt-1">
                          By checking this box, you confirm that you have reviewed all validation issues
                          and approve the data for saving.
                        </p>
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Processing Options */}
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700 text-base">
                    <RefreshCw className="size-5" />
                    Processing Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={processingOptions.saveRawOnly}
                        onChange={(e) => setProcessingOptions({ ...processingOptions, saveRawOnly: e.target.checked })}
                      />
                      <div>
                        <div className="font-medium text-xs">Save Raw Data Only</div>
                        <div className="text-xs text-muted-foreground">Store without processing</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={processingOptions.standardizeSegments}
                        onChange={(e) => setProcessingOptions({ ...processingOptions, standardizeSegments: e.target.checked })}
                      />
                      <div className="flex-1">
                        <div className="font-medium text-xs">Standardize Segments</div>
                        <div className="text-xs text-muted-foreground">Aggregate to uniform length</div>
                      </div>
                      {processingOptions.standardizeSegments && (
                        <Select
                          value={processingOptions.segmentSize}
                          onValueChange={(v) => setProcessingOptions({ ...processingOptions, segmentSize: v })}
                        >
                          <SelectTrigger className="w-24 h-8">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10">10 m</SelectItem>
                            <SelectItem value="50">50 m</SelectItem>
                            <SelectItem value="100">100 m</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </label>

                    <label className="flex items-center gap-3 p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={processingOptions.computeConditionIndex}
                        onChange={(e) => setProcessingOptions({ ...processingOptions, computeConditionIndex: e.target.checked })}
                      />
                      <div>
                        <div className="font-medium text-xs">Compute Condition Index</div>
                        <div className="text-xs text-muted-foreground">Calculate PCI, IRI rating</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={processingOptions.mergeMultiSource}
                        onChange={(e) => setProcessingOptions({ ...processingOptions, mergeMultiSource: e.target.checked })}
                      />
                      <div>
                        <div className="font-medium text-xs">Merge Multi-Source Data</div>
                        <div className="text-xs text-muted-foreground">Combine IRI, AI, and visual data</div>
                      </div>
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Output Tables */}
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700 text-base">
                    <Database className="size-5" />
                    Output Generated (Later Modules Use)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b bg-green-50">
                          <th className="text-left py-2 px-3 font-semibold text-green-700">Output</th>
                          <th className="text-left py-2 px-3 font-semibold text-green-700">Used By</th>
                          <th className="text-center py-2 px-3 font-semibold text-green-700">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b hover:bg-gray-50">
                          <td className="py-2 px-3 font-medium">Clean IRI</td>
                          <td className="py-2 px-3 text-muted-foreground">Roughness model</td>
                          <td className="py-2 px-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              Ready
                            </span>
                          </td>
                        </tr>
                        <tr className="border-b hover:bg-gray-50">
                          <td className="py-2 px-3 font-medium">Distress densities</td>
                          <td className="py-2 px-3 text-muted-foreground">PCI</td>
                          <td className="py-2 px-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              Ready
                            </span>
                          </td>
                        </tr>
                        <tr className="border-b hover:bg-gray-50">
                          <td className="py-2 px-3 font-medium">Ride quality</td>
                          <td className="py-2 px-3 text-muted-foreground">User comfort</td>
                          <td className="py-2 px-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              Ready
                            </span>
                          </td>
                        </tr>
                        <tr className="border-b hover:bg-gray-50">
                          <td className="py-2 px-3 font-medium">Speed performance</td>
                          <td className="py-2 px-3 text-muted-foreground">Economic analysis</td>
                          <td className="py-2 px-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              Ready
                            </span>
                          </td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="py-2 px-3 font-medium">Combined condition</td>
                          <td className="py-2 px-3 text-muted-foreground">Maintenance planning</td>
                          <td className="py-2 px-3 text-center">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              Ready
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </ScrollArea>
        </Tabs>
        </div>

        <div className="flex justify-between items-center px-6 pb-6 pt-4 border-t">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <div className="flex gap-2">
            <Button
              onClick={handleSave}
              disabled={activeTab === "validation" && !validationApproved}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <Save className="size-4 mr-2" />
              {isNewRecord ? "Save Survey Data" : "Update Survey"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
