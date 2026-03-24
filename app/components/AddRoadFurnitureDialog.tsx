import { useState, useEffect } from "react";
import {
  BiggerModal,
  BiggerModalContent,
  BiggerModalHeader,
  BiggerModalTitle,
  BiggerModalDescription,
} from "./ui/bigger-modals";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { 
  Save, 
  X, 
  Camera,
  AlertCircle,
  FileText,
  Plus,
  Trash2
} from "lucide-react";
import { PhotoViewerModal } from "./PhotoViewerModal";

interface AddRoadFurnitureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddRoadFurnitureDialog({ open, onOpenChange }: AddRoadFurnitureDialogProps) {
  const [activeTab, setActiveTab] = useState("definition");

  // Form state
  const [formData, setFormData] = useState<any>({
    // Definition
    furnitureCode: "",
    furnitureType: "",
    furnitureSubtype: "",
    road: "",
    link: "",
    section: "",
    chainage: "",
    side: "",
    offset: "",
    gpsLocation: "",
    
    // Physical Characteristics
    material: "",
    size: "",
    height: "",
    width: "",
    length: "",
    color: "",
    retroreflectivity: "",
    manufacturer: "",
    model: "",
    serialNumber: "",
    installationDate: "",
    warrantyExpiry: "",
    
    // Condition
    conditionStatus: "",
    assetStatus: "",
    structuralIntegrity: "",
    visibility: "",
    retroreflectivePerformance: "",
    lastInspectionDate: "",
    inspectedBy: "",
    conditionNotes: "",
    
    // Physical Defects
    defectNotes: "",
  });

  // Furniture type to subtype mapping
  const furnitureSubtypes: Record<string, string[]> = {
    "Road Sign": ["Regulatory Sign", "Warning Sign", "Directional Sign", "Information Sign", "Guide Sign"],
    "Guardrail": ["W-Beam Guardrail", "Cable Barrier", "Concrete Barrier", "Box Beam Guardrail"],
    "Bollard": ["Flexible Bollard", "Rigid Bollard", "Removable Bollard", "Illuminated Bollard"],
    "Barrier": ["Concrete Barrier", "Water-Filled Barrier", "Jersey Barrier", "Temporary Barrier"],
    "Delineator": ["Chevron Marker", "Edge Delineator", "Curve Delineator", "Reflective Post"],
    "Traffic Signal Support": ["Signal Pole", "Mast Arm", "Span Wire Support", "Pedestal Mount"]
  };

  // Physical Defects state
  const [defectType, setDefectType] = useState("");
  const [defectSeverity, setDefectSeverity] = useState("");
  const [defectLocation, setDefectLocation] = useState("");
  const [defectsList, setDefectsList] = useState<Array<{ type: string; severity: string; location: string }>>([]);

  // Photos state
  const [photos, setPhotos] = useState<Array<{ id: string; file: File; preview: string; caption: string; date: string; gps: string }>>([]);
  const [viewingPhoto, setViewingPhoto] = useState<{ preview: string; caption: string; filename: string; date: string; gps: string } | null>(null);

  // ESC key handler for photo viewer
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && viewingPhoto) {
        setViewingPhoto(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [viewingPhoto]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const currentDate = new Date().toISOString().split('T')[0];
    const currentGPS = formData.gpsLocation || "";

    const newPhotos = Array.from(files).map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      preview: URL.createObjectURL(file),
      caption: "",
      date: currentDate,
      gps: currentGPS,
    }));

    setPhotos([...photos, ...newPhotos]);
    toast.success(`${newPhotos.length} photo(s) added`);
  };

  const updatePhotoCaption = (photoId: string, caption: string) => {
    setPhotos(photos.map(photo => 
      photo.id === photoId ? { ...photo, caption } : photo
    ));
  };

  const updatePhotoDate = (photoId: string, date: string) => {
    setPhotos(photos.map(photo => 
      photo.id === photoId ? { ...photo, date } : photo
    ));
  };

  const updatePhotoGPS = (photoId: string, gps: string) => {
    setPhotos(photos.map(photo => 
      photo.id === photoId ? { ...photo, gps } : photo
    ));
  };

  const removePhoto = (photoId: string) => {
    const photo = photos.find(p => p.id === photoId);
    if (photo) {
      URL.revokeObjectURL(photo.preview);
    }
    setPhotos(photos.filter(p => p.id !== photoId));
    toast.success("Photo removed");
  };

  const addDefect = () => {
    if (!defectType || !defectSeverity || !defectLocation) {
      toast.error("Please fill in all defect fields");
      return;
    }

    setDefectsList([...defectsList, { type: defectType, severity: defectSeverity, location: defectLocation }]);
    setDefectType("");
    setDefectSeverity("");
    setDefectLocation("");
    toast.success("Defect added to list");
  };

  const removeDefect = (index: number) => {
    const newDefects = defectsList.filter((_, i) => i !== index);
    setDefectsList(newDefects);
    toast.success("Defect removed from list");
  };

  // Severity options based on defect type
  const getSeverityOptions = () => {
    switch (defectType) {
      case "Damage":
        return ["Minor", "Moderate", "Severe", "Critical"];
      case "Fading":
        return ["Slight", "Moderate", "Severe", "Complete"];
      case "Corrosion":
        return ["Surface Rust", "Minor", "Moderate", "Severe"];
      case "Deformation":
        return ["Minor", "Moderate", "Severe", "Critical"];
      case "Missing/Vandalism":
        return ["Partial Damage", "Severe Damage", "Completely Missing"];
      case "Loose/Unstable":
        return ["Slightly Loose", "Moderately Loose", "Very Unstable", "Fallen"];
      default:
        return [];
    }
  };

  const handleSave = () => {
    // Validation
    if (!formData.furnitureCode || !formData.furnitureType || !formData.road) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Save logic here
    toast.success("Road furniture asset added successfully");
    handleClose();
  };

  const handleClose = () => {
    // Clean up photo previews
    photos.forEach(photo => URL.revokeObjectURL(photo.preview));
    
    // Reset all fields
    setFormData({
      furnitureCode: "",
      furnitureType: "",
      furnitureSubtype: "",
      road: "",
      link: "",
      section: "",
      chainage: "",
      side: "",
      offset: "",
      gpsLocation: "",
      material: "",
      size: "",
      height: "",
      width: "",
      length: "",
      color: "",
      retroreflectivity: "",
      manufacturer: "",
      model: "",
      serialNumber: "",
      installationDate: "",
      warrantyExpiry: "",
      conditionStatus: "",
      assetStatus: "",
      structuralIntegrity: "",
      visibility: "",
      retroreflectivePerformance: "",
      lastInspectionDate: "",
      inspectedBy: "",
      conditionNotes: "",
      defectNotes: "",
    });
    setDefectType("");
    setDefectSeverity("");
    setDefectLocation("");
    setDefectsList([]);
    setPhotos([]);
    setViewingPhoto(null);
    setActiveTab("definition");
    onOpenChange(false);
  };

  const FormField = ({ label, name, type = "text", options = [], placeholder = "", required = false }: any) => (
    <div className="space-y-1.5">
      <Label className="text-xs">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      {options.length > 0 ? (
        <Select
          value={formData[name] || ""}
          onValueChange={(value) => setFormData({ ...formData, [name]: value })}
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder={placeholder || "Select..."} />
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
          placeholder={placeholder}
        />
      )}
    </div>
  );

  return (
    <>
      <BiggerModal open={open} onOpenChange={onOpenChange}>
        <BiggerModalContent className="max-h-[90vh] overflow-y-auto">
          <BiggerModalHeader>
            <BiggerModalTitle>Add New Road Furniture Asset</BiggerModalTitle>
            <BiggerModalDescription>
              Create a new road furniture asset record with comprehensive details
            </BiggerModalDescription>
          </BiggerModalHeader>

          <div className="px-6 pb-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="definition" className="flex items-center gap-2">
                  <FileText className="size-4" />
                  Definition
                </TabsTrigger>
                <TabsTrigger value="condition" className="flex items-center gap-2">
                  <AlertCircle className="size-4" />
                  Condition
                </TabsTrigger>
                <TabsTrigger value="defects" className="flex items-center gap-2">
                  <AlertCircle className="size-4" />
                  Physical Defects
                </TabsTrigger>
                <TabsTrigger value="photos" className="flex items-center gap-2">
                  <Camera className="size-4" />
                  Photos
                </TabsTrigger>
              </TabsList>

              {/* Definition Tab */}
              <TabsContent value="definition" className="space-y-4">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Asset Identification</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Furniture Code" 
                      name="furnitureCode" 
                      placeholder="e.g., SGN-A12-0045"
                      required
                    />
                    <FormField 
                      label="Furniture Type" 
                      name="furnitureType" 
                      options={Object.keys(furnitureSubtypes)}
                      placeholder="Select type"
                      required
                    />
                    <FormField 
                      label="Furniture Subtype" 
                      name="furnitureSubtype" 
                      options={formData.furnitureType ? furnitureSubtypes[formData.furnitureType] : []}
                      placeholder="Select subtype"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Location Referencing</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Road" 
                      name="road" 
                      placeholder="e.g., N1 Highway"
                      required
                    />
                    <FormField 
                      label="Link" 
                      name="link" 
                      placeholder="e.g., LNK-001-005"
                    />
                    <FormField 
                      label="Section" 
                      name="section" 
                      placeholder="e.g., Accra-Kumasi"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Chainage (km)" 
                      name="chainage" 
                      type="number"
                      placeholder="e.g., 45.250"
                    />
                    <FormField 
                      label="Side" 
                      name="side" 
                      options={["Left", "Right", "Center", "Both"]}
                      placeholder="Select side"
                    />
                    <FormField 
                      label="Offset (m)" 
                      name="offset" 
                      type="number"
                      placeholder="e.g., 2.5"
                    />
                    <FormField 
                      label="GPS Location" 
                      name="gpsLocation" 
                      placeholder="e.g., 5.6037, -0.1870"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Physical Characteristics</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Material" 
                      name="material" 
                      options={["Aluminum", "Steel", "Concrete", "Plastic", "Wood", "Composite"]}
                      placeholder="Select material"
                    />
                    <FormField 
                      label="Size" 
                      name="size" 
                      placeholder="e.g., 900mm x 600mm"
                    />
                    <FormField 
                      label="Height (m)" 
                      name="height" 
                      type="number"
                      placeholder="e.g., 2.5"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Width (m)" 
                      name="width" 
                      type="number"
                      placeholder="e.g., 0.9"
                    />
                    <FormField 
                      label="Length (m)" 
                      name="length" 
                      type="number"
                      placeholder="e.g., 0.6"
                    />
                    <FormField 
                      label="Color" 
                      name="color" 
                      placeholder="e.g., Red and White"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Retroreflectivity" 
                      name="retroreflectivity" 
                      options={["Type I", "Type II", "Type III", "Type IV", "Type VII", "Type VIII", "N/A"]}
                      placeholder="Select type"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Installation Details</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Installation Date" 
                      name="installationDate" 
                      type="date"
                    />
                    <FormField 
                      label="Manufacturer" 
                      name="manufacturer" 
                      placeholder="e.g., 3M Traffic Safety"
                    />
                    <FormField 
                      label="Model" 
                      name="model" 
                      placeholder="e.g., HIP-RA"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Serial Number" 
                      name="serialNumber" 
                      placeholder="e.g., SN-123456789"
                    />
                    <FormField 
                      label="Warranty Expiry" 
                      name="warrantyExpiry" 
                      type="date"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Condition Tab */}
              <TabsContent value="condition" className="space-y-4">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Condition Assessment</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Condition Status" 
                      name="conditionStatus" 
                      options={["Excellent", "Good", "Fair", "Poor", "Critical"]}
                      placeholder="Select condition"
                    />
                    <FormField 
                      label="Asset Status" 
                      name="assetStatus" 
                      options={["Active", "Inactive", "Under Repair", "Scheduled for Replacement"]}
                      placeholder="Select status"
                    />
                    <FormField 
                      label="Structural Integrity" 
                      name="structuralIntegrity" 
                      options={["Sound", "Minor Damage", "Moderate Damage", "Severe Damage"]}
                      placeholder="Select integrity"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <FormField 
                      label="Visibility" 
                      name="visibility" 
                      options={["Excellent", "Good", "Fair", "Poor", "Obstructed"]}
                      placeholder="Select visibility"
                    />
                    <FormField 
                      label="Retroreflective Performance" 
                      name="retroreflectivePerformance" 
                      options={["Excellent", "Good", "Fair", "Poor", "N/A"]}
                      placeholder="Select performance"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Inspection Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <FormField 
                      label="Last Inspection Date" 
                      name="lastInspectionDate" 
                      type="date"
                    />
                    <FormField 
                      label="Inspected By" 
                      name="inspectedBy" 
                      placeholder="Inspector name"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Condition Notes</Label>
                    <Textarea
                      value={formData.conditionNotes || ""}
                      onChange={(e) => setFormData({ ...formData, conditionNotes: e.target.value })}
                      placeholder="Add detailed notes about the asset condition..."
                      className="min-h-[120px] mt-1.5"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Physical Defects Tab */}
              <TabsContent value="defects" className="space-y-4">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Add Defect</h3>
                  <div className="grid grid-cols-4 gap-4 items-end">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Defect Type</Label>
                      <Select value={defectType} onValueChange={setDefectType}>
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select defect type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Damage">Damage</SelectItem>
                          <SelectItem value="Fading">Fading</SelectItem>
                          <SelectItem value="Corrosion">Corrosion</SelectItem>
                          <SelectItem value="Deformation">Deformation</SelectItem>
                          <SelectItem value="Missing/Vandalism">Missing/Vandalism</SelectItem>
                          <SelectItem value="Loose/Unstable">Loose/Unstable</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs">Severity Level</Label>
                      <Select 
                        value={defectSeverity} 
                        onValueChange={setDefectSeverity}
                        disabled={!defectType}
                      >
                        <SelectTrigger className="h-9">
                          <SelectValue placeholder="Select severity" />
                        </SelectTrigger>
                        <SelectContent>
                          {getSeverityOptions().map((severity) => (
                            <SelectItem key={severity} value={severity}>
                              {severity}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs">Location</Label>
                      <Input
                        type="text"
                        value={defectLocation}
                        onChange={(e) => setDefectLocation(e.target.value)}
                        placeholder="e.g., Upper left corner"
                        className="h-9"
                      />
                    </div>

                    <Button 
                      onClick={addDefect}
                      className="bg-green-600 hover:bg-green-700 h-9"
                      disabled={!defectType || !defectSeverity || !defectLocation}
                    >
                      <Plus className="size-4 mr-2" />
                      Add to List
                    </Button>
                  </div>
                </div>

                {/* Defects List */}
                {defectsList.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-green-600 border-b pb-2">
                      Recorded Defects ({defectsList.length})
                    </h3>
                    <div className="border rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-green-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-green-700">
                              Defect Type
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-green-700">
                              Severity Level
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-green-700">
                              Location
                            </th>
                            <th className="px-4 py-3 text-center text-xs font-semibold text-green-700">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {defectsList.map((defect, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-sm">{defect.type}</td>
                              <td className="px-4 py-3 text-sm">{defect.severity}</td>
                              <td className="px-4 py-3 text-sm">{defect.location}</td>
                              <td className="px-4 py-3 text-center">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeDefect(index)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="size-4" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Additional Notes */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Additional Notes</h3>
                  <div>
                    <Label className="text-xs">Defect Notes</Label>
                    <Textarea
                      value={formData.defectNotes || ""}
                      onChange={(e) => setFormData({ ...formData, defectNotes: e.target.value })}
                      placeholder="Add detailed notes about defects, locations, or observations..."
                      className="min-h-[120px] mt-1.5"
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Photos Tab */}
              <TabsContent value="photos" className="space-y-4">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-600 border-b pb-2">Upload Photos</h3>
                  
                  {/* Compact Upload Area */}
                  <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <Camera className="size-8 text-gray-400 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-1">Upload Road Furniture Photos</p>
                      <p className="text-xs text-muted-foreground">
                        Add photos of asset condition and defects • JPG, PNG, GIF (Max 10MB)
                      </p>
                    </div>
                    <Input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      id="photo-upload"
                    />
                    <Button 
                      variant="outline" 
                      className="border-green-600 text-green-600 hover:bg-green-50 flex-shrink-0"
                      onClick={() => document.getElementById('photo-upload')?.click()}
                    >
                      <Camera className="size-4 mr-2" />
                      Browse Files
                    </Button>
                  </div>

                  {/* Photos Grid */}
                  {photos.length > 0 && (
                    <div className="space-y-3 mt-6">
                      <h3 className="text-sm font-semibold text-green-600 border-b pb-2">
                        Uploaded Photos ({photos.length})
                      </h3>
                      <div className="grid grid-cols-3 gap-4">
                        {photos.map((photo) => (
                          <div key={photo.id} className="relative group border rounded-lg overflow-hidden bg-white">
                            {/* Photo Preview */}
                            <div 
                              className="aspect-video relative cursor-pointer"
                              onDoubleClick={() => setViewingPhoto({ 
                                preview: photo.preview, 
                                caption: photo.caption,
                                filename: photo.file.name,
                                date: photo.date,
                                gps: photo.gps
                              })}
                              title="Double-click to view larger"
                            >
                              <img
                                src={photo.preview}
                                alt="Road furniture photo"
                                className="w-full h-full object-cover"
                              />
                              {/* Delete Button - Top Right Corner */}
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => removePhoto(photo.id)}
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-red-600 hover:bg-red-700 h-8 px-2"
                              >
                                <X className="size-4" />
                              </Button>
                            </div>
                            
                            {/* Photo Info */}
                            <div className="p-2 space-y-2">
                              <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span className="truncate">{photo.file.name}</span>
                                <span className="text-xs">
                                  {(photo.file.size / 1024).toFixed(0)} KB
                                </span>
                              </div>
                              
                              {/* Caption Input */}
                              <div className="space-y-1">
                                <Label className="text-xs">Caption</Label>
                                <Input
                                  type="text"
                                  placeholder="Add caption..."
                                  value={photo.caption}
                                  onChange={(e) => updatePhotoCaption(photo.id, e.target.value)}
                                  className="h-8 text-xs"
                                />
                              </div>

                              {/* Date Input */}
                              <div className="space-y-1">
                                <Label className="text-xs">Date</Label>
                                <Input
                                  type="date"
                                  value={photo.date}
                                  onChange={(e) => updatePhotoDate(photo.id, e.target.value)}
                                  className="h-8 text-xs"
                                />
                              </div>

                              {/* GPS Input */}
                              <div className="space-y-1">
                                <Label className="text-xs">GPS Coordinates</Label>
                                <Input
                                  type="text"
                                  placeholder="e.g., 5.6037, -0.1870"
                                  value={photo.gps}
                                  onChange={(e) => updatePhotoGPS(photo.id, e.target.value)}
                                  className="h-8 text-xs"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Empty State when no photos */}
                  {photos.length === 0 && (
                    <div className="text-center py-6">
                      <p className="text-sm text-muted-foreground">
                        No photos uploaded yet. Click "Browse Files" to add photos.
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>

            {/* Footer Buttons */}
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <Button 
                variant="outline" 
                onClick={handleClose}
                className="border-gray-300"
              >
                <X className="size-4 mr-2" />
                Cancel
              </Button>
              <Button 
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700"
              >
                <Save className="size-4 mr-2" />
                Save Road Furniture
              </Button>
            </div>
          </div>
        </BiggerModalContent>
      </BiggerModal>

      {/* Photo Viewer Modal */}
      <PhotoViewerModal 
        photo={viewingPhoto} 
        onClose={() => setViewingPhoto(null)} 
      />
    </>
  );
}
