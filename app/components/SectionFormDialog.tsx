import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Save, Upload, X, Image } from "lucide-react";
import { toast } from "sonner";

interface SectionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSectionAdded?: () => void;
}

export function SectionFormDialog({ open, onOpenChange, onSectionAdded }: SectionFormDialogProps) {
  const [formData, setFormData] = useState<any>({
    // Definition
    name: "",
    id: "",
    linkName: "",
    linkId: "",
    length: "",
    cwayWidth: "",
    speedFlowType: "Free Flow",
    trafficFlowPattern: "Uniform",
    accidentClass: "Near Miss",
    climateZone: "Coastal Wet Humid",
    roadClass: "Primary",
    calibrationSet: "Default",
    
    // Other default values
    surfaceType: "Asphalt (Bituminous / Flexible pavement)",
    pavementType: "Flexible",
    status: "Active"
  });

  const [uploadedPhotos, setUploadedPhotos] = useState<Array<{
    id: string;
    name: string;
    category: string;
    description: string;
    date: string;
    url: string;
  }>>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const newPhoto = {
            id: Math.random().toString(36).substr(2, 9),
            name: file.name,
            category: "General",
            description: "",
            date: new Date().toISOString().split('T')[0],
            url: reader.result as string
          };
          setUploadedPhotos(prev => [...prev, newPhoto]);
        };
        reader.readAsDataURL(file);
      });
      toast.success(`${files.length} photo(s) uploaded successfully`);
    }
  };

  const handleRemovePhoto = (id: string) => {
    setUploadedPhotos(prev => prev.filter(photo => photo.id !== id));
    toast.success("Photo removed");
  };

  const updatePhotoDetails = (id: string, field: string, value: string) => {
    setUploadedPhotos(prev => 
      prev.map(photo => 
        photo.id === id ? { ...photo, [field]: value } : photo
      )
    );
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.id) {
      toast.error("Please fill in required fields: Name and ID");
      return;
    }

    toast.success("Section created successfully!");
    if (onSectionAdded) {
      onSectionAdded();
    }
    onOpenChange(false);
    // Reset form
    setFormData({
      name: "",
      id: "",
      linkName: "",
      linkId: "",
      length: "",
      cwayWidth: "",
      speedFlowType: "Free Flow",
      trafficFlowPattern: "Uniform",
      accidentClass: "Near Miss",
      climateZone: "Coastal Wet Humid",
      roadClass: "Primary",
      calibrationSet: "Default",
      surfaceType: "Asphalt (Bituminous / Flexible pavement)",
      pavementType: "Flexible",
      status: "Active"
    });
  };

  const FormField = ({ label, name, type = "text", options = [] }: any) => (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      {options.length > 0 ? (
        <Select
          value={formData[name] || ""}
          onValueChange={(value) => setFormData({ ...formData, [name]: value })}
        >
          <SelectTrigger className="h-9">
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
          className="h-9"
        />
      )}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90vw] w-[90vw] max-h-[85vh] h-[85vh] flex flex-col p-0">
        <DialogHeader className="px-8 pt-6 pb-4 border-b">
          <DialogTitle className="text-2xl">Add New Section</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Create a new road section with comprehensive details
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden px-8">
          <Tabs defaultValue="definition" className="w-full h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-9 mb-4">
              <TabsTrigger value="definition">Definition</TabsTrigger>
              <TabsTrigger value="geometry">Geometry</TabsTrigger>
              <TabsTrigger value="pavement">Pavement</TabsTrigger>
              <TabsTrigger value="condition">Condition</TabsTrigger>
              <TabsTrigger value="other">Other</TabsTrigger>
              <TabsTrigger value="motorised">Motorised Traffic</TabsTrigger>
              <TabsTrigger value="nonmotorised">Non-motorised Traffic</TabsTrigger>
              <TabsTrigger value="valuation">Asset Valuation</TabsTrigger>
              <TabsTrigger value="photos">Photos</TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto pr-2">
              <TabsContent value="definition" className="space-y-4 mt-0">
                <div className="grid grid-cols-5 gap-6">
                  <FormField label="Name" name="name" />
                  <FormField label="ID" name="id" />
                  <FormField label="Link Name" name="linkName" />
                  <FormField label="Link ID" name="linkId" />
                  <FormField label="Length (km)" name="length" type="number" />
                  <FormField label="C/way Width (m)" name="cwayWidth" type="number" />
                  <FormField
                    label="Speed Flow Type"
                    name="speedFlowType"
                    options={["Free Flow", "Stable Flow", "Controlled Flow", "Unstable", "Congested"]}
                  />
                  <FormField
                    label="Traffic Flow Pattern"
                    name="trafficFlowPattern"
                    options={["Uniform", "Seasonal", "School Peak", "Market Day Surge", "Event Based"]}
                  />
                  <FormField
                    label="Accident Class"
                    name="accidentClass"
                    options={["Fatal Crash", "Serious Injury", "Near Miss", "Unknown"]}
                  />
                  <FormField
                    label="Climate Zone"
                    name="climateZone"
                    options={["Coastal Wet Humid", "Forest Humid", "Savannah Dry", "Flood Prone Area", "Unknown"]}
                  />
                  <FormField
                    label="Road Class"
                    name="roadClass"
                    options={["Primary", "Secondary", "Tertiary", "Local"]}
                  />
                  <FormField label="Calibration Set" name="calibrationSet" />
                </div>
              </TabsContent>

              <TabsContent value="geometry" className="space-y-4 mt-0">
                <div className="grid grid-cols-5 gap-6">
                  <FormField label="Rise/Fall (%)" name="riseFall" type="number" />
                  <FormField label="No. of Rise/Falls" name="noRiseFalls" type="number" />
                  <FormField label="Superelevation (%)" name="superelevation" type="number" />
                  <FormField label="Avg. Horizontal Curvature (deg/km)" name="avgHorizCurvature" type="number" />
                  <FormField label="Speed Limit (km/h)" name="speedLimit" type="number" />
                  <FormField
                    label="Speed Limit Enforcement"
                    name="speedLimitEnforcement"
                    options={["Strict", "Moderate", "Minimal", "None"]}
                  />
                </div>
              </TabsContent>

              <TabsContent value="pavement" className="space-y-4 mt-0">
                <div className="grid grid-cols-5 gap-6">
                  <FormField
                    label="Surface Type"
                    name="surfaceType"
                    options={["Asphalt (Bituminous / Flexible pavement)", "Concrete (Rigid pavement)"]}
                  />
                  <FormField
                    label="Pavement Type"
                    name="pavementType"
                    options={["Flexible", "Rigid", "Composite", "Unpaved"]}
                  />
                  <FormField label="Year Constructed" name="yearConstructed" type="number" />
                  <FormField label="Year Last Rehab" name="yearLastRehab" type="number" />
                  <FormField label="Base Thickness (mm)" name="baseThickness" type="number" />
                  <FormField label="Surface Thickness (mm)" name="surfaceThickness" type="number" />
                </div>
              </TabsContent>

              <TabsContent value="condition" className="space-y-4 mt-0">
                <div className="grid grid-cols-5 gap-6">
                  <FormField label="IRI (m/km)" name="iri" type="number" />
                  <FormField label="Cracking (%)" name="cracking" type="number" />
                  <FormField label="Rutting Depth (mm)" name="ruttingDepth" type="number" />
                  <FormField label="Potholes (count)" name="potholes" type="number" />
                  <FormField
                    label="Overall Condition"
                    name="overallCondition"
                    options={["Excellent", "Good", "Fair", "Poor", "Failed"]}
                  />
                </div>
              </TabsContent>

              <TabsContent value="other" className="space-y-4 mt-0">
                <div className="grid grid-cols-5 gap-6">
                  <FormField
                    label="Terrain Type"
                    name="terrainType"
                    options={["Flat", "Rolling", "Hilly", "Mountainous"]}
                  />
                  <FormField label="Altitude (m)" name="altitude" type="number" />
                  <FormField
                    label="Drainage Condition"
                    name="drainageCondition"
                    options={["Good", "Fair", "Poor", "None"]}
                  />
                  <FormField
                    label="Status"
                    name="status"
                    options={["Active", "Under Construction", "Closed", "Decommissioned"]}
                  />
                </div>
              </TabsContent>

              <TabsContent value="motorised" className="space-y-4 mt-0">
                <div className="grid grid-cols-5 gap-6">
                  <FormField label="AADT (vehicles/day)" name="aadt" type="number" />
                  <FormField label="AADT Year" name="aadtYear" type="number" />
                  <FormField label="Heavy Vehicles (%)" name="heavyVehiclesPct" type="number" />
                  <FormField
                    label="Traffic Growth Rate (%)"
                    name="trafficGrowthRate"
                    type="number"
                  />
                </div>
              </TabsContent>

              <TabsContent value="nonmotorised" className="space-y-4 mt-0">
                <div className="grid grid-cols-5 gap-6">
                  <FormField label="Pedestrian Count (per day)" name="pedestrianCount" type="number" />
                  <FormField label="Bicycle Count (per day)" name="bicycleCount" type="number" />
                  <FormField label="Animal-drawn Cart Count (per day)" name="animalCartCount" type="number" />
                  <FormField
                    label="Non-motorised Infrastructure"
                    name="nonMotorisedInfra"
                    options={["None", "Shoulder", "Separated Lane", "Sidewalk"]}
                  />
                </div>
              </TabsContent>

              <TabsContent value="valuation" className="space-y-4 mt-0">
                <div className="grid grid-cols-5 gap-6">
                  <FormField label="Replacement Cost (per km)" name="replacementCost" type="number" />
                  <FormField label="Depreciation Rate (%)" name="depreciationRate" type="number" />
                  <FormField label="Current Asset Value" name="currentAssetValue" type="number" />
                  <FormField label="Valuation Date" name="valuationDate" type="date" />
                </div>
              </TabsContent>

              <TabsContent value="photos" className="space-y-4 mt-0">
                {/* Upload Area */}
                <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center bg-blue-50/30 hover:bg-blue-50/50 transition-colors">
                  <input
                    type="file"
                    id="photo-upload"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="photo-upload"
                    className="cursor-pointer flex flex-col items-center gap-3"
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                      <Upload className="size-8 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Click to upload photos</p>
                      <p className="text-sm text-gray-500 mt-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-400">PNG, JPG, GIF up to 10MB</p>
                  </label>
                </div>

                {/* Uploaded Photos Grid */}
                {uploadedPhotos.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">Uploaded Photos ({uploadedPhotos.length})</h3>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      {uploadedPhotos.map((photo) => (
                        <div key={photo.id} className="border border-gray-200 rounded-lg p-3 space-y-2 bg-white hover:shadow-md transition-shadow">
                          <div className="relative aspect-video rounded overflow-hidden bg-gray-100">
                            <img
                              src={photo.url}
                              alt={photo.name}
                              className="w-full h-full object-cover"
                            />
                            <button
                              onClick={() => handleRemovePhoto(photo.id)}
                              className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-lg transition-colors"
                            >
                              <X className="size-3" />
                            </button>
                          </div>
                          <div className="space-y-1.5">
                            <div className="space-y-0.5">
                              <Label className="text-xs text-gray-600">Category</Label>
                              <Select
                                value={photo.category}
                                onValueChange={(value) => updatePhotoDetails(photo.id, "category", value)}
                              >
                                <SelectTrigger className="h-8 text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="General">General</SelectItem>
                                  <SelectItem value="Pavement">Pavement</SelectItem>
                                  <SelectItem value="Drainage">Drainage</SelectItem>
                                  <SelectItem value="Bridge">Bridge</SelectItem>
                                  <SelectItem value="Defect">Defect</SelectItem>
                                  <SelectItem value="Traffic">Traffic</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-0.5">
                              <Label className="text-xs text-gray-600">Description</Label>
                              <Input
                                type="text"
                                value={photo.description}
                                onChange={(e) => updatePhotoDetails(photo.id, "description", e.target.value)}
                                placeholder="Add description..."
                                className="h-8 text-xs"
                              />
                            </div>
                            <div className="space-y-0.5">
                              <Label className="text-xs text-gray-600">Date</Label>
                              <Input
                                type="date"
                                value={photo.date}
                                onChange={(e) => updatePhotoDetails(photo.id, "date", e.target.value)}
                                className="h-8 text-xs"
                              />
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
                              <Image className="size-3" />
                              <span className="truncate">{photo.name}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </Tabs>
        </div>

        <div className="flex justify-end gap-2 px-6 pb-6 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            <Save className="size-4 mr-2" />
            Create Section
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
