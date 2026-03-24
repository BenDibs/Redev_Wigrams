import React, { useState, useEffect } from "react";
import { BiggerModal, BiggerModalContent, BiggerModalHeader, BiggerModalTitle, BiggerModalDescription } from "./ui/bigger-modals";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Edit, Save, X, Plus, Trash2, Upload, MapPin, Calendar } from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface RoadFurnitureAsset {
  id: string;
  furnitureId: string;
  furnitureCode: string;
  furnitureType: string;
  furnitureSubtype: string;
  road: string;
  section: string;
  link: string;
  conditionStatus: string;
  assetStatus: string;
  ownerAgency: string;
  responsibleUnit: string;
  [key: string]: any;
}

interface RoadFurnitureDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  asset: RoadFurnitureAsset | null;
}

interface Photo {
  id: string;
  url: string;
  dateTaken: string;
  notes: string;
}

interface MaintenanceRecord {
  id: string;
  date: string;
  type: string;
  description: string;
  cost: string;
  contractor: string;
}

export function RoadFurnitureDetailsDialog({ open, onOpenChange, asset }: RoadFurnitureDetailsDialogProps) {
  const [isEditing, setIsEditing] = useState(!asset);
  const [formData, setFormData] = useState<any>({});
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  const isNewAsset = !asset;
  
  // Initialize photos - empty for new assets, sample data for existing assets
  const [photos, setPhotos] = useState<Photo[]>(!asset ? [] : [
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1569144157589-99c331c5c3e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      dateTaken: "2024-01-15",
      notes: "Road sign frontal view - good visibility"
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1534237710431-e2fc698436d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      dateTaken: "2024-01-15",
      notes: "Sign mounting condition"
    }
  ]);
  
  // Initialize maintenance records - empty for new assets, sample data for existing assets
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>(!asset ? [] : [
    {
      id: "1",
      date: "2023-11-10",
      type: "Cleaning",
      description: "Sign face cleaned, reflective surface restored",
      cost: "150.00",
      contractor: "Road Maintenance Crew A"
    },
    {
      id: "2",
      date: "2023-06-20",
      type: "Repair",
      description: "Post straightened and re-secured",
      cost: "450.00",
      contractor: "Sign & Safety Ltd"
    }
  ]);

  // Furniture type to subtype mapping
  const furnitureSubtypes: Record<string, string[]> = {
    "Road Sign": ["Regulatory Sign", "Warning Sign", "Directional Sign", "Information Sign", "Guide Sign"],
    "Guardrail": ["W-Beam Guardrail", "Cable Barrier", "Concrete Barrier", "Box Beam Guardrail"],
    "Bollard": ["Flexible Bollard", "Rigid Bollard", "Removable Bollard", "Illuminated Bollard"],
    "Barrier": ["Concrete Barrier", "Water-Filled Barrier", "Jersey Barrier", "Temporary Barrier"],
    "Delineator": ["Chevron Marker", "Edge Delineator", "Curve Delineator", "Reflective Post"],
    "Traffic Signal Support": ["Signal Pole", "Mast Arm", "Span Wire Support", "Pedestal Mount"]
  };

  const handleEdit = () => {
    setFormData({
      // Asset Identification
      furnitureId: asset?.furnitureId || "",
      furnitureCode: asset?.furnitureCode || "",
      
      // Asset Classification
      furnitureType: asset?.furnitureType || "",
      furnitureSubtype: asset?.furnitureSubtype || "",
      
      // Location Referencing
      road: asset?.road || "",
      section: asset?.section || "",
      link: asset?.link || "",
      chainage: asset?.chainage || "",
      latitude: asset?.latitude || "",
      longitude: asset?.longitude || "",
      side: asset?.side || "Right",
      offset: asset?.offset || "",
      
      // Physical Characteristics
      material: asset?.material || "",
      size: asset?.size || "",
      height: asset?.height || "",
      width: asset?.width || "",
      length: asset?.length || "",
      color: asset?.color || "",
      retroreflectivity: asset?.retroreflectivity || "",
      
      // Installation Details
      installationDate: asset?.installationDate || "",
      manufacturer: asset?.manufacturer || "",
      model: asset?.model || "",
      serialNumber: asset?.serialNumber || "",
      warrantyExpiry: asset?.warrantyExpiry || "",
      
      // Condition & Responsibility
      conditionStatus: asset?.conditionStatus || "Good",
      assetStatus: asset?.assetStatus || "Active",
      ownerAgency: asset?.ownerAgency || "Ghana Highway Authority",
      responsibleUnit: asset?.responsibleUnit || "",
      
      // Inspection
      lastInspectionDate: asset?.lastInspectionDate || "",
      nextInspectionDate: asset?.nextInspectionDate || "",
      inspectionFrequency: asset?.inspectionFrequency || "Annual",
      
      // Notes
      notes: asset?.notes || ""
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    // Validation
    if (!formData.furnitureCode) {
      toast.error("Asset code is required");
      return;
    }
    if (!formData.furnitureType) {
      toast.error("Furniture type is required");
      return;
    }
    if (!formData.furnitureSubtype) {
      toast.error("Furniture subtype is required");
      return;
    }
    if (!formData.road) {
      toast.error("Road must be selected");
      return;
    }

    toast.success(isNewAsset ? "Road furniture asset successfully saved!" : "Asset updated successfully!");
    setIsEditing(false);
    onOpenChange(false);
  };

  const handleSaveAndAddAnother = () => {
    if (!formData.furnitureCode || !formData.furnitureType || !formData.furnitureSubtype || !formData.road) {
      toast.error("Please fill all required fields");
      return;
    }

    toast.success("Asset saved! Ready for next entry.");
    setFormData({
      ...formData,
      furnitureId: "",
      furnitureCode: "",
      furnitureSubtype: "",
      chainage: "",
      latitude: "",
      longitude: "",
      serialNumber: ""
    });
  };

  const handleCancel = () => {
    if (isNewAsset) {
      onOpenChange(false);
    } else {
      setIsEditing(false);
      setFormData({});
    }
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

  const addMaintenanceRecord = () => {
    const newRecord: MaintenanceRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      type: "",
      description: "",
      cost: "",
      contractor: ""
    };
    setMaintenanceRecords([...maintenanceRecords, newRecord]);
  };

  const removeMaintenanceRecord = (id: string) => {
    setMaintenanceRecords(maintenanceRecords.filter(r => r.id !== id));
  };

  const updateMaintenanceRecord = (id: string, field: string, value: any) => {
    setMaintenanceRecords(maintenanceRecords.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const FormField = ({ label, name, type = "text", options = [], required = false, disabled = false, helperText = "", placeholder = "" }: any) => (
    <div className="space-y-1.5">
      <Label className="text-xs">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      {options.length > 0 ? (
        <Select
          value={formData[name] || ""}
          onValueChange={(value) => {
            const newData = { ...formData, [name]: value };
            // Reset subtype when type changes
            if (name === "furnitureType") {
              newData.furnitureSubtype = "";
            }
            setFormData(newData);
          }}
          disabled={!isEditing || disabled}
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder={placeholder} />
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
          disabled={!isEditing || disabled}
          className="h-9"
          placeholder={placeholder}
        />
      )}
      {helperText && <p className="text-xs text-muted-foreground">{helperText}</p>}
    </div>
  );

  const ViewField = ({ label, value }: { label: string; value: any }) => (
    <div className="flex justify-between py-2 border-b last:border-b-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value || "N/A"}</span>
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
      {isNewAsset ? (
        // Regular modal for new assets
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-2xl">
                Add New Road Furniture Asset
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Register a new roadside furniture asset
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto">
              <Tabs defaultValue="details" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="photos">Photos</TabsTrigger>
                </TabsList>

                <ScrollArea className="h-[calc(90vh-240px)] mt-4">
                  <TabsContent value="details" className="space-y-4 pr-4">
                    {/* Location Group */}
                    <SectionCard title="Location">
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          label="Road"
                          name="road"
                          required={true}
                          options={["N1 Highway", "N2 Highway", "N4 Highway", "N6 Highway", "N8 Highway"]}
                          placeholder="Select road"
                        />
                        <FormField
                          label="Section"
                          name="section"
                          options={["Accra-Kumasi", "Tema-Aflao", "Cape Coast-Takoradi", "Tema-Akosombo", "Kumasi-Tamale"]}
                          placeholder="Select section"
                        />
                        <FormField
                          label="Start Chainage (km)"
                          name="startChainage"
                          type="number"
                          placeholder="e.g., 45.250"
                        />
                        <FormField
                          label="End Chainage (km)"
                          name="endChainage"
                          type="number"
                          placeholder="e.g., 45.750"
                        />
                        <FormField
                          label="GPS Start"
                          name="gpsStart"
                          placeholder="e.g., 5.6037, -0.1870"
                        />
                        <FormField
                          label="GPS End"
                          name="gpsEnd"
                          placeholder="e.g., 5.6042, -0.1875"
                        />
                      </div>
                    </SectionCard>

                    {/* General Group */}
                    <SectionCard title="General">
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          label="Furniture Code"
                          name="furnitureCode"
                          required={true}
                          placeholder="e.g., SGN-A12-0045"
                        />
                        <FormField
                          label="Type"
                          name="furnitureType"
                          required={true}
                          options={Object.keys(furnitureSubtypes)}
                          placeholder="Select type"
                        />
                        <FormField
                          label="SubType"
                          name="furnitureSubtype"
                          required={true}
                          options={formData.furnitureType ? furnitureSubtypes[formData.furnitureType] : []}
                          placeholder="Select subtype"
                          disabled={!formData.furnitureType}
                        />
                        <FormField
                          label="Quantity"
                          name="quantity"
                          type="number"
                          placeholder="e.g., 1"
                        />
                        <div className="col-span-2">
                          <Label className="text-xs mb-2 block">Condition Distribution</Label>
                          <div className="grid grid-cols-3 gap-4">
                            <FormField
                              label="% Good"
                              name="conditionGood"
                              type="number"
                              placeholder="0-100"
                            />
                            <FormField
                              label="% Fair"
                              name="conditionFair"
                              type="number"
                              placeholder="0-100"
                            />
                            <FormField
                              label="% Poor"
                              name="conditionPoor"
                              type="number"
                              placeholder="0-100"
                            />
                          </div>
                        </div>
                      </div>
                    </SectionCard>
                  </TabsContent>

                  <TabsContent value="photos" className="space-y-4 pr-4">
                    <Card className="border-green-200">
                      <CardHeader>
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-base text-green-700">Asset Photos</CardTitle>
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
                                <ImageWithFallback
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
                </ScrollArea>
              </Tabs>
            </div>

            <div className="flex justify-between items-center px-6 pb-6 pt-4 border-t">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <div className="flex gap-2">
                <Button
                  onClick={handleSaveAndAddAnother}
                  variant="outline"
                  className="border-green-200 text-green-700 hover:bg-green-50"
                >
                  Save & Add Another
                </Button>
                <Button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <Save className="size-4 mr-2" />
                  Save Asset
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ) : (
        // BiggerModal for existing assets
      <BiggerModal open={open} onOpenChange={onOpenChange}>
        <BiggerModalContent className="w-[86.4rem] max-w-[95vw] max-h-[95vh] flex flex-col">
          <BiggerModalHeader>
            <BiggerModalTitle className="text-2xl">
              Asset: {asset?.furnitureCode}
            </BiggerModalTitle>
            <BiggerModalDescription className="text-sm text-muted-foreground">
              View and manage road furniture asset details
            </BiggerModalDescription>
          </BiggerModalHeader>

          <div className="flex-1 overflow-y-auto">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="photos">Photos</TabsTrigger>
            </TabsList>

            <ScrollArea className="h-[calc(90vh-240px)] mt-4">
              <TabsContent value="details" className="space-y-4 pr-4">
                {/* Location Group */}
                <SectionCard title="Location">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      label="Road"
                      name="road"
                      required={true}
                      options={["N1 Highway", "N2 Highway", "N4 Highway", "N6 Highway", "N8 Highway"]}
                      placeholder="Select road"
                    />
                    <FormField
                      label="Section"
                      name="section"
                      options={["Accra-Kumasi", "Tema-Aflao", "Cape Coast-Takoradi", "Tema-Akosombo", "Kumasi-Tamale"]}
                      placeholder="Select section"
                    />
                    <FormField
                      label="Start Chainage (km)"
                      name="startChainage"
                      type="number"
                      placeholder="e.g., 45.250"
                    />
                    <FormField
                      label="End Chainage (km)"
                      name="endChainage"
                      type="number"
                      placeholder="e.g., 45.750"
                    />
                    <FormField
                      label="GPS Start"
                      name="gpsStart"
                      placeholder="e.g., 5.6037, -0.1870"
                    />
                    <FormField
                      label="GPS End"
                      name="gpsEnd"
                      placeholder="e.g., 5.6042, -0.1875"
                    />
                  </div>
                </SectionCard>

                {/* General Group */}
                <SectionCard title="General">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      label="Furniture Code"
                      name="furnitureCode"
                      required={true}
                      placeholder="e.g., SGN-A12-0045"
                    />
                    <FormField
                      label="Type"
                      name="furnitureType"
                      required={true}
                      options={Object.keys(furnitureSubtypes)}
                      placeholder="Select type"
                    />
                    <FormField
                      label="SubType"
                      name="furnitureSubtype"
                      required={true}
                      options={formData.furnitureType ? furnitureSubtypes[formData.furnitureType] : []}
                      placeholder="Select subtype"
                      disabled={!formData.furnitureType}
                    />
                    <FormField
                      label="Quantity"
                      name="quantity"
                      type="number"
                      placeholder="e.g., 1"
                    />
                    <div className="col-span-2">
                      <Label className="text-xs mb-2 block">Condition Distribution</Label>
                      <div className="grid grid-cols-3 gap-4">
                        <FormField
                          label="% Good"
                          name="conditionGood"
                          type="number"
                          placeholder="0-100"
                        />
                        <FormField
                          label="% Fair"
                          name="conditionFair"
                          type="number"
                          placeholder="0-100"
                        />
                        <FormField
                          label="% Poor"
                          name="conditionPoor"
                          type="number"
                          placeholder="0-100"
                        />
                      </div>
                    </div>
                  </div>
                </SectionCard>
              </TabsContent>

              <TabsContent value="photos" className="space-y-4 pr-4">
                <Card className="border-green-200">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base text-green-700">Asset Photos</CardTitle>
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
                            <ImageWithFallback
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
            </ScrollArea>
          </Tabs>
          </div>

          <div className="flex justify-between items-center px-6 pb-6 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {isEditing ? "Cancel" : "Close"}
            </Button>
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  {!isNewAsset && (
                    <Button variant="outline" onClick={handleCancel}>
                      <X className="size-4 mr-2" />
                      Cancel
                    </Button>
                  )}
                  {isNewAsset && (
                    <Button
                      onClick={handleSaveAndAddAnother}
                      variant="outline"
                      className="border-green-200 text-green-700 hover:bg-green-50"
                    >
                      Save & Add Another
                    </Button>
                  )}
                  <Button
                    onClick={handleSave}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <Save className="size-4 mr-2" />
                    {isNewAsset ? "Save Asset" : "Save Changes"}
                  </Button>
                </>
              ) : (
                <Button
                  onClick={handleEdit}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <Edit className="size-4 mr-2" />
                  Update Asset
                </Button>
              )}
            </div>
          </div>
        </BiggerModalContent>
      </BiggerModal>
      )}

      {/* Image Preview Dialog */}
      {previewImage && (
        <Dialog open={!!previewImage} onOpenChange={() => setPreviewImage(null)}>
          <DialogContent className="max-w-4xl" aria-describedby="image-preview-description">
            <DialogHeader>
              <DialogTitle>Photo Preview</DialogTitle>
              <DialogDescription id="image-preview-description" className="sr-only">
                Full size preview of the selected asset photo
              </DialogDescription>
            </DialogHeader>
            <div className="w-full">
              <ImageWithFallback
                src={previewImage}
                alt="Preview"
                className="w-full h-auto"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
