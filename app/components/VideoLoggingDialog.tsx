import { useState } from "react";
import { BiggerModal, BiggerModalContent, BiggerModalHeader, BiggerModalTitle, BiggerModalDescription } from "./ui/bigger-modals";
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
  AlertTriangle,
  Camera,
  Video,
  Play,
  Pause,
  FileVideo,
  Database,
  Settings
} from "lucide-react";
import { toast } from "sonner";

interface VideoSession {
  id: string;
  sessionId: string;
  road: string;
  section: string;
  surveyYear: string;
  captureDate: string;
  videoFile: string;
  [key: string]: any;
}

interface VideoLoggingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  session: VideoSession | null;
}

export function VideoLoggingDialog({ open, onOpenChange, session }: VideoLoggingDialogProps) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    surveyYear: session?.surveyYear || "",
    road: session?.road || "",
    section: session?.section || "",
    captureDate: session?.captureDate || "",
    chainageStart: "",
    chainageEnd: "",
    team: "",
    device: "",
    weather: "",
    videoQuality: "1080p",
    frameRate: "30",
    subsectionInterval: "1000m",
    aiProcessing: true,
    detectCracks: true,
    detectPotholes: true,
    detectRutting: true,
    detectBleeding: true,
    confidenceThreshold: "75"
  });

  const isNewSession = !session;

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      toast.success(`Video file selected: ${file.name}`);
    }
  };

  const handleSave = () => {
    if (!formData.road) {
      toast.error("Road is required");
      return;
    }
    if (!formData.captureDate) {
      toast.error("Capture date is required");
      return;
    }
    if (!videoFile && isNewSession) {
      toast.error("Please upload a video file");
      return;
    }

    toast.success(isNewSession ? "Video session created and processing started!" : "Video session updated successfully!");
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
          <BiggerModalTitle>
            {isNewSession ? "Upload New Video Logging Session" : `Video Session: ${session?.sessionId}`}
          </BiggerModalTitle>
          <BiggerModalDescription>
            {isNewSession
              ? "Upload road survey video for AI-powered defect detection"
              : "View and manage video session details"}
          </BiggerModalDescription>
        </BiggerModalHeader>

        {/* Main Form */}
        <div className="space-y-6">
          {/* Video Upload Section */}
          <Card className="border-purple-200 rounded-3xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-700 text-base">
                <Video className="size-5" />
                Video Upload
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-purple-300 rounded-xl p-4 text-center">
                <Upload className="size-8 mx-auto text-purple-600 mb-2" />
                <h3 className="text-base font-semibold mb-1">Upload Survey Video</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Supported formats: MP4, AVI, MOV (Max size: 10GB)
                </p>
                <Input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="max-w-md mx-auto"
                />
                {videoFile && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg">
                    <FileVideo className="size-4" />
                    <span className="text-sm font-medium">{videoFile.name}</span>
                    <span className="text-xs text-muted-foreground">
                      ({(videoFile.size / (1024 * 1024 * 1024)).toFixed(2)} GB)
                    </span>
                  </div>
                )}
              </div>

              {videoFile && (
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-xs text-blue-900">Video Ready for Processing</h4>
                      <p className="text-xs text-blue-700 mt-0.5">
                        The AI system will extract frames and detect road defects automatically.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Survey Information */}
          <Card className="border-green-200 rounded-3xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700 text-base">
                <Database className="size-5" />
                Survey Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">
                      Survey Year
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Select value={formData.surveyYear} onValueChange={(v) => setFormData({ ...formData, surveyYear: v })}>
                      <SelectTrigger className="h-9 flex-1">
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">
                      Road
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Select value={formData.road} onValueChange={(v) => setFormData({ ...formData, road: v })}>
                      <SelectTrigger className="h-9 flex-1">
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
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">
                      Section
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Select value={formData.section} onValueChange={(v) => setFormData({ ...formData, section: v })}>
                      <SelectTrigger className="h-9 flex-1">
                        <SelectValue placeholder="Select section" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Accra-Kumasi">Accra-Kumasi</SelectItem>
                        <SelectItem value="Tema-Aflao">Tema-Aflao</SelectItem>
                        <SelectItem value="Cape Coast-Takoradi">Cape Coast-Takoradi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">
                      Capture Date
                      <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Input
                      type="date"
                      value={formData.captureDate}
                      onChange={(e) => setFormData({ ...formData, captureDate: e.target.value })}
                      className="h-9 flex-1"
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">Chainage Start (km)</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 0.0"
                      value={formData.chainageStart}
                      onChange={(e) => setFormData({ ...formData, chainageStart: e.target.value })}
                      className="h-9 flex-1"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">Chainage End (km)</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 35.5"
                      value={formData.chainageEnd}
                      onChange={(e) => setFormData({ ...formData, chainageEnd: e.target.value })}
                      className="h-9 flex-1"
                    />
                  </div>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">Survey Team</Label>
                    <Select value={formData.team} onValueChange={(v) => setFormData({ ...formData, team: v })}>
                      <SelectTrigger className="h-9 flex-1">
                        <SelectValue placeholder="Select team" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Survey Team A">Survey Team A</SelectItem>
                        <SelectItem value="Survey Team B">Survey Team B</SelectItem>
                        <SelectItem value="Survey Team C">Survey Team C</SelectItem>
                        <SelectItem value="External Consultant">External Consultant</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">Recording Device</Label>
                    <Select value={formData.device} onValueChange={(v) => setFormData({ ...formData, device: v })}>
                      <SelectTrigger className="h-9 flex-1">
                        <SelectValue placeholder="Select device" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Dashcam 4K">Dashcam 4K</SelectItem>
                        <SelectItem value="GoPro Hero 11">GoPro Hero 11</SelectItem>
                        <SelectItem value="Smartphone">Smartphone</SelectItem>
                        <SelectItem value="Professional Camera">Professional Camera</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Row 5 */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">Weather Condition</Label>
                    <Select value={formData.weather} onValueChange={(v) => setFormData({ ...formData, weather: v })}>
                      <SelectTrigger className="h-9 flex-1">
                        <SelectValue placeholder="Select weather" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sunny">Sunny</SelectItem>
                        <SelectItem value="Cloudy">Cloudy</SelectItem>
                        <SelectItem value="Rainy">Rainy</SelectItem>
                        <SelectItem value="Foggy">Foggy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">Video Quality</Label>
                    <Select value={formData.videoQuality} onValueChange={(v) => setFormData({ ...formData, videoQuality: v })}>
                      <SelectTrigger className="h-9 flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="720p">720p HD</SelectItem>
                        <SelectItem value="1080p">1080p Full HD</SelectItem>
                        <SelectItem value="4k">4K Ultra HD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Row 6 */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">Frame Rate</Label>
                    <Select value={formData.frameRate} onValueChange={(v) => setFormData({ ...formData, frameRate: v })}>
                      <SelectTrigger className="h-9 flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="24">24 fps</SelectItem>
                        <SelectItem value="30">30 fps</SelectItem>
                        <SelectItem value="60">60 fps</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <Label className="text-sm w-32 flex-shrink-0">Subsection interval</Label>
                    <Select value={formData.subsectionInterval} onValueChange={(v) => setFormData({ ...formData, subsectionInterval: v })}>
                      <SelectTrigger className="h-9 flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="500m">500m</SelectItem>
                        <SelectItem value="1000m">1000m</SelectItem>
                        <SelectItem value="5000m">5000m</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Processing Settings */}
          <Card className="border-blue-200 rounded-3xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700 text-base">
                <Settings className="size-5" />
                AI Processing Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.aiProcessing}
                    onChange={(e) => setFormData({ ...formData, aiProcessing: e.target.checked })}
                  />
                  <div>
                    <div className="font-medium text-sm">Enable AI Processing</div>
                    <div className="text-xs text-muted-foreground">Automatically detect defects using AI models</div>
                  </div>
                </label>

                {formData.aiProcessing && (
                  <>
                    <div className="ml-6 space-y-2 border-l-2 border-blue-200 pl-4">
                      <h4 className="font-semibold text-sm mb-2">Detection Types</h4>
                      
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={formData.detectCracks}
                          onChange={(e) => setFormData({ ...formData, detectCracks: e.target.checked })}
                        />
                        <span className="text-sm">Cracks & Cracking</span>
                      </label>

                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={formData.detectPotholes}
                          onChange={(e) => setFormData({ ...formData, detectPotholes: e.target.checked })}
                        />
                        <span className="text-sm">Potholes</span>
                      </label>

                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={formData.detectRutting}
                          onChange={(e) => setFormData({ ...formData, detectRutting: e.target.checked })}
                        />
                        <span className="text-sm">Rutting</span>
                      </label>

                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={formData.detectBleeding}
                          onChange={(e) => setFormData({ ...formData, detectBleeding: e.target.checked })}
                        />
                        <span className="text-sm">Bleeding & Raveling</span>
                      </label>

                      <div className="mt-4">
                        <FormField label="Confidence Threshold">
                          <div className="flex items-center gap-4">
                            <input
                              type="range"
                              min="50"
                              max="95"
                              step="5"
                              value={formData.confidenceThreshold}
                              onChange={(e) => setFormData({ ...formData, confidenceThreshold: e.target.value })}
                              className="flex-1"
                            />
                            <span className="text-sm font-medium w-12">{formData.confidenceThreshold}%</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Only detections above this confidence level will be recorded
                          </p>
                        </FormField>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Processing Timeline */}
          <Card className="border-orange-200 rounded-3xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-700 text-base">
                <Camera className="size-5" />
                Expected Processing Steps
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-green-700">1</span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">Video Upload & Validation</div>
                    <div className="text-xs text-muted-foreground">Check file integrity and format</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-blue-700">2</span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">Frame Extraction</div>
                    <div className="text-xs text-muted-foreground">Extract frames at regular intervals</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-purple-700">3</span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">AI Defect Detection</div>
                    <div className="text-xs text-muted-foreground">Run AI models on extracted frames</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-yellow-700">4</span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">GPS Correlation</div>
                    <div className="text-xs text-muted-foreground">Map detections to GPS coordinates</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-orange-700">5</span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">Report Generation</div>
                    <div className="text-xs text-muted-foreground">Create summary and detailed reports</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-between items-center px-6 pb-6 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <div className="flex gap-2">
            <Button
              onClick={handleSave}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <Save className="size-4 mr-2" />
              {isNewSession ? "Upload & Start Processing" : "Update Session"}
            </Button>
          </div>
        </div>
      </BiggerModalContent>
    </BiggerModal>
  );
}
