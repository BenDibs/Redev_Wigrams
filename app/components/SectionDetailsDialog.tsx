import { useState, useEffect } from "react";
import { BiggerModal, BiggerModalContent, BiggerModalHeader, BiggerModalTitle, BiggerModalDescription } from "./ui/bigger-modals";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Edit, Save, X, Plus, Trash2, Upload, Eye } from "lucide-react";
import { toast } from "sonner";

interface SectionData {
  sectionCode: string;
  routeName: string;
  [key: string]: any;
}

interface SectionDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  section: SectionData | null;
  mode?: "view" | "add";
}

interface Structure {
  id: string;
  type: string;
  count: number;
  poorConditionPct: number;
}

interface Photo {
  id: string;
  url: string;
  dateTaken: string;
  notes: string;
}

export function SectionDetailsDialog({ open, onOpenChange, section, mode = "view" }: SectionDetailsDialogProps) {
  const [isEditing, setIsEditing] = useState(mode === "add");
  const [formData, setFormData] = useState<any>({});
  const [structures, setStructures] = useState<Structure[]>([
    { id: "1", type: "Bridge", count: 2, poorConditionPct: 0 },
    { id: "2", type: "Culvert", count: 8, poorConditionPct: 12.5 },
    { id: "3", type: "Sidedrain", count: 1500, poorConditionPct: 5 }
  ]);
  const [photos, setPhotos] = useState<Photo[]>([
    { id: "1", url: "photo1.jpg", dateTaken: "2024-01-15", notes: "Section start point" },
    { id: "2", url: "photo2.jpg", dateTaken: "2024-01-15", notes: "Pavement condition" }
  ]);

  // Initialize form data when dialog opens in add mode or when section changes
  useEffect(() => {
    if (mode === "add" && open) {
      // Initialize with empty/default values for add mode
      setFormData({
        // General
        sectionCode: "",
        sectionName: "",
        status: "Active",
        
        // Location
        startChainage: "",
        endChainage: "",
        sectionLength: "",
        gpsFrom: "",
        gpsTo: "",
        
        // Carriageway
        carriageType: "Single",
        lanes: "",
        carriageWidth: "",
        roadWidth: "",
        shoulderWidth: "",
        trafficDirection: "Bidirectional",
        
        // Surface & Pavement
        surfaceClass: "Paved",
        surfaceType: "Asphalt (Bituminous / Flexible pavement)",
        pavementType: "Flexible",
        camberType: "Crown",
        yearConstructed: "",
        yearLastRehab: "",
        
        // Median
        medianType: "No Median",
        medianWidth: "0",
        annualRainfall: "Medium",
        
        // Traffic
        aadtYear: new Date().getFullYear().toString(),
        motorisedAadt: "",
        nonMotorisedAadt: "",
        trafficClass: "High Traffic",
        
        // Traffic & Safety
        speedFlow: "Free Flow",
        flowDirection: "Two Way Traffic",
        trafficFlowPattern: "Uniform",
        accidentClass: "Near Miss",
        
        // Environment
        climateZone: "Coastal Wet Humid",
        
        // HDM4 Others
        relativeCompaction: "0.95",
        elanes: "2.0",
        
        // Terrain
        terrainType: "Rolling",
        altitude: "",
        
        // Geometry
        riseFall: "",
        noRiseFalls: "",
        superelevation: "",
        avgHorizCurvature: "",
        adral: "",
        speedLimit: "",
        speedLimitEnforcement: "Moderate",
        
        // Speed Reduction
        xnmt: "1.0",
        roadSideFriction: "0.85",
        xmt: "1.0",
        
        // Foundation Layer
        subgradeMaterial: "Sandy Clay",
        subgradeCbr: "",
        snpDry: "",
        resilientModulus: "",
        
        // Subbase Layer
        subbaseType: "Crushed Gravel",
        subbaseThickness: "",
        compactMethod: "",
        lastRegravelYear: "",
        
        // Base Layer
        baseType: "Granular",
        baseThickness: "",
        
        // Surface Layer
        recentSurfaceThickness: "",
        oldSurfaceThickness: "",
        structuralNumber: "",
        
        // Construction History
        lastConstYear: "",
        lastResurfYear: "",
        lastPrvntYear: "",
        lastRehabYear: "",
        
        // Paved Road Survey Info
        conditionSurveyYear: new Date().getFullYear().toString(),
        surveyMethod: "Visual",
        
        // Ride Quality
        roughnessIri: "",
        rideQualityRating: "Fair",
        noRailroadCrossing: "0",
        
        // Cracking
        cracksPct: "",
        structuralCracksPct: "",
        alligatorCracksPct: "",
        thermalCracksPct: "",
        longitudinalCracksPct: "",
        transverseCracksPct: "",
        
        // Surface Defects
        ravelledAreaPct: "",
        bleedingPct: "",
        patchingPct: "",
        edgeBreaksArea: "",
        potholes: "",
        
        // Deformation
        rutDepthMean: "",
        rutDepthStd: "",
        shovingPct: "",
        depressionsPct: "",
        
        // Skid & Texture (Paved)
        textureDepthPaved: "",
        skidResistancePaved: "",
        
        // Drainage (Paved)
        drainPresencePaved: "Both-Side",
        drainageConditionPaved: "Good",
        
        // Unpaved Survey
        yearConditionConducted: new Date().getFullYear().toString(),
        
        // Unpaved Surface Material
        gravelThickness: "",
        ravelledAreaPctUnpaved: "",
        edgeBreaksAreaUnpaved: "",
        
        // Unpaved Ride Quality
        roughnessUnpaved: "",
        meanRutDepthUnpaved: "",
        rutDepthStdUnpaved: "",
        
        // Unpaved Surface Defects
        cracksPctUnpaved: "",
        wideStructuralCracksPct: "",
        thermalCracksPctUnpaved: "",
        potholesUnpaved: "",
        
        // Unpaved Skid & Texture
        textureDepthUnpaved: "",
        skidResistanceUnpaved: "",
        
        // Unpaved Drainage
        drainPresenceUnpaved: "Both-Side",
        drainageConditionUnpaved: "Good",
        
        // Socioeconomic
        populationServed: "Small Town",
        economicActivityType: "Commercial Agriculture",
        accessToServicesLevel: "Multi-Service Access",
        socioEconomicPriorityWeight: "80%",
        socioEconomicImportance: "Community Access"
      });
      setIsEditing(true);
    }
  }, [mode, open]);

  const handleEdit = () => {
    setFormData({
      // General
      sectionCode: section?.sectionCode || "",
      sectionName: section?.routeName || "",
      status: "Active",
      
      // Location
      startChainage: section?.startChainage || "",
      endChainage: section?.endChainage || "",
      sectionLength: section?.length || "",
      gpsFrom: "5.6037, -0.1870",
      gpsTo: "5.6500, -0.1800",
      
      // Carriageway
      carriageType: "Single",
      lanes: section?.lanes || "",
      carriageWidth: section?.width || "",
      roadWidth: section?.width ? (section.width + 2) : "",
      shoulderWidth: "1.5",
      trafficDirection: "Bidirectional",
      
      // Surface & Pavement
      surfaceClass: "Paved",
      surfaceType: section?.surfaceType || "Asphalt (Bituminous / Flexible pavement)",
      pavementType: "Flexible",
      camberType: "Crown",
      yearConstructed: section?.constructionYear || "",
      yearLastRehab: section?.lastRehab || "",
      
      // Median
      medianType: "No Median",
      medianWidth: "0",
      annualRainfall: "Medium",
      
      // Traffic
      aadtYear: "2024",
      motorisedAadt: section?.aal || "",
      nonMotorisedAadt: "200",
      trafficClass: "High Traffic",
      
      // Traffic & Safety
      speedFlow: "Free Flow",
      flowDirection: "Two Way Traffic",
      trafficFlowPattern: "Uniform",
      accidentClass: "Near Miss",
      
      // Environment
      climateZone: "Coastal Wet Humid",
      
      // HDM4 Others
      relativeCompaction: "0.95",
      elanes: "2.0",
      
      // Terrain
      terrainType: "Rolling",
      altitude: "150",
      
      // Geometry
      riseFall: "5.0",
      noRiseFalls: "3",
      superelevation: "4.0",
      avgHorizCurvature: "25.0",
      adral: "1.2",
      speedLimit: "80",
      speedLimitEnforcement: "Moderate",
      
      // Speed Reduction
      xnmt: "1.0",
      roadSideFriction: "0.85",
      xmt: "1.0",
      
      // Foundation Layer
      subgradeMaterial: "Sandy Clay",
      subgradeCbr: "8",
      snpDry: "3.5",
      resilientModulus: "150",
      
      // Subbase Layer
      subbaseType: "Crushed Gravel",
      subbaseThickness: "150",
      compactMethod: "Vibratory Roller",
      lastRegravelYear: "2019",
      
      // Base Layer
      baseType: "Granular",
      baseThickness: "200",
      
      // Surface Layer
      recentSurfaceThickness: "50",
      oldSurfaceThickness: "45",
      structuralNumber: "4.5",
      
      // Construction History
      lastConstYear: section?.constructionYear || "",
      lastResurfYear: "2020",
      lastPrvntYear: "2022",
      lastRehabYear: section?.lastRehab && section?.lastRehab !== "N/A" ? section?.lastRehab?.split("-")?.[0] || "" : "",
      
      // Paved Road Survey Info
      conditionSurveyYear: "2024",
      surveyMethod: "Visual",
      
      // Ride Quality
      roughnessIri: section?.iri || "",
      rideQualityRating: "Fair",
      noRailroadCrossing: "0",
      
      // Cracking
      cracksPct: section?.cracking || "",
      structuralCracksPct: "2.0",
      alligatorCracksPct: "1.5",
      thermalCracksPct: "1.5",
      longitudinalCracksPct: "3.0",
      transverseCracksPct: "2.5",
      
      // Surface Defects
      ravelledAreaPct: "3.0",
      bleedingPct: "0.5",
      patchingPct: "5.0",
      edgeBreaksArea: "10.5",
      potholes: section?.potholes || "",
      
      // Deformation
      rutDepthMean: section?.ruttingDepth || "",
      rutDepthStd: "2.5",
      shovingPct: "1.0",
      depressionsPct: "2.0",
      
      // Skid & Texture (Paved)
      textureDepthPaved: "1.2",
      skidResistancePaved: "45.0",
      
      // Drainage (Paved)
      drainPresencePaved: "Both-Side",
      drainageConditionPaved: "Good",
      
      // Unpaved Survey
      yearConditionConducted: "2024",
      
      // Unpaved Surface Material
      gravelThickness: "100",
      ravelledAreaPctUnpaved: "5.0",
      edgeBreaksAreaUnpaved: "15.0",
      
      // Unpaved Ride Quality
      roughnessUnpaved: section?.iri || "",
      meanRutDepthUnpaved: section?.ruttingDepth || "",
      rutDepthStdUnpaved: "2.5",
      
      // Unpaved Surface Defects
      cracksPctUnpaved: section?.cracking || "",
      wideStructuralCracksPct: "2.0",
      thermalCracksPctUnpaved: "1.5",
      potholesUnpaved: section?.potholes || "",
      
      // Unpaved Skid & Texture
      textureDepthUnpaved: "1.2",
      skidResistanceUnpaved: "45.0",
      
      // Unpaved Drainage
      drainPresenceUnpaved: "Both-Side",
      drainageConditionUnpaved: "Good",
      
      // Socioeconomic
      populationServed: "Small Town",
      economicActivityType: "Commercial Agriculture",
      accessToServicesLevel: "Multi-Service Access",
      socioEconomicPriorityWeight: "80%",
      socioEconomicImportance: "Community Access"
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    // Validate required fields
    if (!formData.sectionCode || !formData.sectionName) {
      toast.error("Please fill in required fields: Section Code and Section Name");
      return;
    }

    // Save logic here
    if (mode === "add") {
      toast.success("New section inventory added successfully!");
    } else {
      toast.success("Section inventory updated successfully!");
    }
    setIsEditing(false);
    setFormData({});
    onOpenChange(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({});
  };

  const addStructure = () => {
    const newStructure: Structure = {
      id: Date.now().toString(),
      type: "Bridge",
      count: 0,
      poorConditionPct: 0
    };
    setStructures([...structures, newStructure]);
  };

  const removeStructure = (id: string) => {
    setStructures(structures.filter(s => s.id !== id));
  };

  const updateStructure = (id: string, field: string, value: any) => {
    setStructures(structures.map(s => s.id === id ? { ...s, [field]: value } : s));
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

  const FormField = ({ label, name, type = "text", options = [] }: any) => (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      {options.length > 0 ? (
        <Select
          value={formData[name] || ""}
          onValueChange={(value) => setFormData({ ...formData, [name]: value })}
          disabled={!isEditing}
        >
          <SelectTrigger className="h-10 bg-white border-gray-300 disabled:opacity-100 disabled:bg-gray-50">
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
          placeholder=""
          className="h-10 bg-white border-gray-300 disabled:opacity-100 disabled:bg-gray-50"
        />
      )}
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

  const SubHeader = ({ title }: { title: string }) => (
    <h4 className="font-semibold text-sm text-green-600 mt-4 mb-2 border-b border-green-100 pb-1">
      {title}
    </h4>
  );

  return (
    <BiggerModal open={open} onOpenChange={onOpenChange}>
      <BiggerModalContent className="max-w-[95vw] max-h-[95vh] flex flex-col">
        <BiggerModalHeader>
          <BiggerModalTitle className="text-2xl">
            {mode === "add" ? "Add New Section Inventory" : `Section Inventory: ${section?.sectionCode || "N/A"}`}
          </BiggerModalTitle>
          <BiggerModalDescription className="text-sm text-muted-foreground">
            {mode === "add" 
              ? "Fill in the details to create a new section inventory record." 
              : "Update the details of the section inventory."}
          </BiggerModalDescription>
        </BiggerModalHeader>

        {!section && mode === "view" ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center text-muted-foreground">
              <p>No section data available.</p>
            </div>
          </div>
        ) : (
        <>
        <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="condition">Condition Assessment</TabsTrigger>
            <TabsTrigger value="structures">Structures</TabsTrigger>
            <TabsTrigger value="photos">Photos</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[calc(95vh-200px)] mt-4">
            <TabsContent value="details" className="space-y-4 pr-4">
              {/* General */}
              <SectionCard title="General">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Section Code" name="sectionCode" />
                    <FormField label="Section Name" name="sectionName" />
                    <FormField 
                      label="Status" 
                      name="status" 
                      options={["Active", "Under Construction", "Closed", "Decommissioned"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Section Code" value={section?.sectionCode} />
                    <ViewField label="Section Name" value={section?.routeName} />
                    <ViewField label="Status" value="Active" />
                  </>
                )}
              </SectionCard>

              {/* Location Details */}
              <SectionCard title="Location Details">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Start Chainage (km)" name="startChainage" type="number" />
                    <FormField label="End Chainage (km)" name="endChainage" type="number" />
                    <FormField label="Section Length (km)" name="sectionLength" type="number" />
                    <FormField label="GPS From" name="gpsFrom" />
                    <FormField label="GPS To" name="gpsTo" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Start Chainage (km)" value={section?.startChainage} />
                    <ViewField label="End Chainage (km)" value={section?.endChainage} />
                    <ViewField label="Section Length (km)" value={section?.length?.toFixed(2)} />
                    <ViewField label="GPS From" value="5.6037, -0.1870" />
                    <ViewField label="GPS To" value="5.6500, -0.1800" />
                  </>
                )}
              </SectionCard>

              {/* Carriageway Details */}
              <SectionCard title="Carriageway Details">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Carriageway Type" 
                      name="carriageType" 
                      options={["Single", "Dual", "Service Road"]}
                    />
                    <FormField label="Number of Lanes" name="lanes" type="number" />
                    <FormField label="Carriageway Width (m)" name="carriageWidth" type="number" />
                    <FormField label="Road Width (m)" name="roadWidth" type="number" />
                    <FormField label="Shoulder Width (m)" name="shoulderWidth" type="number" />
                    <FormField 
                      label="Traffic Direction" 
                      name="trafficDirection" 
                      options={["East-bound", "West-bound", "North-bound", "South-bound", "Bidirectional"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Carriageway Type" value="Single" />
                    <ViewField label="Number of Lanes" value={section?.lanes} />
                    <ViewField label="Carriageway Width (m)" value={section?.width?.toFixed(1)} />
                    <ViewField label="Road Width (m)" value={section?.width ? (section.width + 2)?.toFixed(1) : "N/A"} />
                    <ViewField label="Shoulder Width (m)" value="1.5" />
                    <ViewField label="Traffic Direction" value="Bidirectional" />
                  </>
                )}
              </SectionCard>

              {/* Surface & Pavement Structure */}
              <SectionCard title="Surface & Pavement Structure">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Surface Class" 
                      name="surfaceClass" 
                      options={["Paved", "Unpaved"]}
                    />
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
                    <FormField 
                      label="Camber Type" 
                      name="camberType" 
                      options={["Flat", "Slope-left", "Slope-right", "Crown", "Super Elevated"]}
                    />
                    <FormField label="Year Constructed" name="yearConstructed" type="number" />
                    <FormField label="Year Last Rehab" name="yearLastRehab" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Surface Class" value="Paved" />
                    <ViewField label="Surface Type" value={section?.surfaceType} />
                    <ViewField label="Pavement Type" value="Flexible" />
                    <ViewField label="Camber Type" value="Crown" />
                    <ViewField label="Year Constructed" value={section?.constructionYear} />
                    <ViewField label="Year Last Rehab" value={section?.lastRehab} />
                  </>
                )}
              </SectionCard>

              {/* Median Details */}
              <SectionCard title="Median Details">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Median Type" 
                      name="medianType" 
                      options={["No Median", "Earth Median", "Vegetation", "Jersey Barrier", "Wire Rope Barrier", "Raised Concrete Median"]}
                    />
                    <FormField label="Median Width (m)" name="medianWidth" type="number" />
                    <FormField 
                      label="Annual Rainfall" 
                      name="annualRainfall" 
                      options={["Low", "Medium", "High", "Very High"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Median Type" value="No Median" />
                    <ViewField label="Median Width (m)" value="0" />
                    <ViewField label="Annual Rainfall" value="Medium" />
                  </>
                )}
              </SectionCard>

              {/* Traffic */}
              <SectionCard title="Traffic">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="AADT Year" name="aadtYear" type="number" />
                    <FormField label="Motorised Traffic AADT" name="motorisedAadt" type="number" />
                    <FormField label="Non-Motorised Traffic AADT" name="nonMotorisedAadt" type="number" />
                    <FormField 
                      label="Traffic Class" 
                      name="trafficClass" 
                      options={["Very Low Traffic", "Light Traffic", "High Traffic", "Expressway"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="AADT Year" value="2024" />
                    <ViewField label="Motorised Traffic AADT" value={section?.aal?.toLocaleString()} />
                    <ViewField label="Non-Motorised Traffic AADT" value="200" />
                    <ViewField label="Traffic Class" value="High Traffic" />
                  </>
                )}
              </SectionCard>

              {/* Traffic & Safety */}
              <SectionCard title="Traffic & Safety">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Speed Flow" 
                      name="speedFlow" 
                      options={["Free Flow", "Stable Flow", "Controlled Flow", "Unstable", "Congested"]}
                    />
                    <FormField 
                      label="Flow Direction" 
                      name="flowDirection" 
                      options={["Two Way Traffic", "One Way", "Dual Carriageway"]}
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
                  </div>
                ) : (
                  <>
                    <ViewField label="Speed Flow" value="Free Flow" />
                    <ViewField label="Flow Direction" value="Two Way Traffic" />
                    <ViewField label="Traffic Flow Pattern" value="Uniform" />
                    <ViewField label="Accident Class" value="Near Miss" />
                  </>
                )}
              </SectionCard>

              {/* Environment */}
              <SectionCard title="Environment">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Climate Zone" 
                      name="climateZone" 
                      options={["Coastal Wet Humid", "Forest Humid", "Savannah Dry", "Flood Prone Area", "Unknown"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Climate Zone" value="Coastal Wet Humid" />
                  </>
                )}
              </SectionCard>

              {/* Others (HDM4) */}
              <SectionCard title="Others (HDM4)">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Relative Compaction" name="relativeCompaction" type="number" />
                    <FormField label="Elanes" name="elanes" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Relative Compaction" value="0.95" />
                    <ViewField label="Elanes" value="2.0" />
                  </>
                )}
              </SectionCard>

              {/* Terrain */}
              <SectionCard title="Terrain">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Terrain Type" 
                      name="terrainType" 
                      options={["Flat", "Rolling", "Mountainous"]}
                    />
                    <FormField label="Altitude (m)" name="altitude" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Terrain Type" value="Rolling" />
                    <ViewField label="Altitude (m)" value="150" />
                  </>
                )}
              </SectionCard>

              {/* Geometry */}
              <SectionCard title="Geometry">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Rise Fall (m/km)" name="riseFall" type="number" />
                    <FormField label="No. of Rise Falls" name="noRiseFalls" type="number" />
                    <FormField label="Superelevation (%)" name="superelevation" type="number" />
                    <FormField label="Avg Horizontal Curvature (deg/km)" name="avgHorizCurvature" type="number" />
                    <FormField label="ADRAL" name="adral" type="number" />
                    <FormField label="Speed Limit (km/h)" name="speedLimit" type="number" />
                    <FormField 
                      label="Speed Limit Enforcement" 
                      name="speedLimitEnforcement" 
                      options={["None", "Low", "Moderate", "High", "Very High"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Rise Fall (m/km)" value="5.0" />
                    <ViewField label="No. of Rise Falls" value="3" />
                    <ViewField label="Superelevation (%)" value="4.0" />
                    <ViewField label="Avg Horizontal Curvature (deg/km)" value="25.0" />
                    <ViewField label="ADRAL" value="1.2" />
                    <ViewField label="Speed Limit (km/h)" value="80" />
                    <ViewField label="Speed Limit Enforcement" value="Moderate" />
                  </>
                )}
              </SectionCard>

              {/* Speed Reduction Factor */}
              <SectionCard title="Speed Reduction Factor">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="XNMT" name="xnmt" type="number" />
                    <FormField label="Road Side Friction" name="roadSideFriction" type="number" />
                    <FormField label="XMT" name="xmt" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="XNMT" value="1.0" />
                    <ViewField label="Road Side Friction" value="0.85" />
                    <ViewField label="XMT" value="1.0" />
                  </>
                )}
              </SectionCard>

              {/* Pavement Structural Composition */}
              <SectionCard title="Pavement Structural Composition & Design Parameters">
                <SubHeader title="Foundation Layer" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Subgrade Material" 
                      name="subgradeMaterial" 
                      options={["Rock", "Gravel", "Sand", "Sandy Clay", "Lateritic Soil", "Stabilized Soil", "Filled Material"]}
                    />
                    <FormField label="Subgrade CBR (%)" name="subgradeCbr" type="number" />
                    <FormField label="SNP Dry" name="snpDry" type="number" />
                    <FormField label="Resilient Modulus (MPa)" name="resilientModulus" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Subgrade Material" value="Sandy Clay" />
                    <ViewField label="Subgrade CBR (%)" value="8" />
                    <ViewField label="SNP Dry" value="3.5" />
                    <ViewField label="Resilient Modulus (MPa)" value="150" />
                  </>
                )}

                <SubHeader title="Subbase Layer" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Subbase Type" 
                      name="subbaseType" 
                      options={["No Subbase", "Natural Gravel", "Crushed Gravel", "Lateritic Subbase", "Stone Fill", "Granular Subbase (GSB)", "Lime Stabilized", "Bitumen Stabilized"]}
                    />
                    <FormField label="Subbase Thickness (mm)" name="subbaseThickness" type="number" />
                    <FormField label="Compaction Method" name="compactMethod" />
                    <FormField label="Last Regravel Year" name="lastRegravelYear" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Subbase Type" value="Crushed Gravel" />
                    <ViewField label="Subbase Thickness (mm)" value="150" />
                    <ViewField label="Compaction Method" value="Vibratory Roller" />
                    <ViewField label="Last Regravel Year" value="2019" />
                  </>
                )}

                <SubHeader title="Base Layer" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Base Type" name="baseType" />
                    <FormField label="Base Thickness (mm)" name="baseThickness" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Base Type" value="Granular" />
                    <ViewField label="Base Thickness (mm)" value="200" />
                  </>
                )}

                <SubHeader title="Surface Layer" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Recent Surface Thickness (mm)" name="recentSurfaceThickness" type="number" />
                    <FormField label="Old Surface Thickness (mm)" name="oldSurfaceThickness" type="number" />
                    <FormField label="Structural Number" name="structuralNumber" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Recent Surface Thickness (mm)" value="50" />
                    <ViewField label="Old Surface Thickness (mm)" value="45" />
                    <ViewField label="Structural Number" value="4.5" />
                  </>
                )}

                <SubHeader title="Construction Maintenance History" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Last Construction Year" name="lastConstYear" type="number" />
                    <FormField label="Last Resurfacing Year" name="lastResurfYear" type="number" />
                    <FormField label="Last Preventive Year" name="lastPrvntYear" type="number" />
                    <FormField label="Last Rehab Year" name="lastRehabYear" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Last Construction Year" value={section?.constructionYear} />
                    <ViewField label="Last Resurfacing Year" value="2020" />
                    <ViewField label="Last Preventive Year" value="2022" />
                    <ViewField label="Last Rehab Year" value={section?.lastRehab !== "N/A" ? section?.lastRehab?.split("-")[0] : "N/A"} />
                  </>
                )}
              </SectionCard>

              {/* Socioeconomic Importance */}
              <SectionCard title="Socioeconomic Importance">
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Population Served" 
                      name="populationServed" 
                      options={["Isolated Users", "Hamlet Access", "Village", "Small Town", "Town", "Urban Area", "Major Urban Corridor", "Not estimated"]}
                    />
                    <FormField 
                      label="Economic Activity Type" 
                      name="economicActivityType" 
                      options={["No Economic Activity", "Subsistence Farming", "Commercial Agriculture", "Livestock & Grazing", "Timber/Forestry", "Small-Scale Port or Harbour Access", "Mining", "Large-Scale Mining", "Mixed Economic Use"]}
                    />
                    <FormField 
                      label="Access to Services Level" 
                      name="accessToServicesLevel" 
                      options={["Education Access", "Health Access", "Market Access", "Multi-Service Access", "Essential Services Corridor"]}
                    />
                    <FormField 
                      label="Socio Economic Priority Weight" 
                      name="socioEconomicPriorityWeight" 
                      options={["20%", "40%", "60%", "80%", "100%"]}
                    />
                    <FormField 
                      label="Socio Economic Importance" 
                      name="socioEconomicImportance" 
                      options={["Very Low", "Low", "Minor Community", "Community Access", "Critical Lifeline", "National Importance", "Regional Importance"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Population Served" value="Small Town" />
                    <ViewField label="Economic Activity Type" value="Commercial Agriculture" />
                    <ViewField label="Access to Services Level" value="Multi-Service Access" />
                    <ViewField label="Socio Economic Priority Weight" value="80%" />
                    <ViewField label="Socio Economic Importance" value="Community Access" />
                  </>
                )}
              </SectionCard>
            </TabsContent>

            <TabsContent value="condition" className="space-y-4 pr-4">
              {/* Paved Road Surface Condition Assessment */}
              <SectionCard title="Paved Road Surface Condition Assessment">
                <SubHeader title="Survey Information" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Condition Survey Year" name="conditionSurveyYear" type="number" />
                    <FormField 
                      label="Survey Method" 
                      name="surveyMethod" 
                      options={["Visual", "Automated", "Laser"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Condition Survey Year" value="2024" />
                    <ViewField label="Survey Method" value="Visual" />
                  </>
                )}

                <SubHeader title="Ride Quality" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Roughness (IRI m/km)" name="roughnessIri" type="number" />
                    <FormField 
                      label="Ride Quality Rating" 
                      name="rideQualityRating" 
                      options={["Good", "Fair", "Poor"]}
                    />
                    <FormField label="No. of Railroad Crossing" name="noRailroadCrossing" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Roughness (IRI m/km)" value={section?.iri?.toFixed(1)} />
                    <ViewField label="Ride Quality Rating" value="Fair" />
                    <ViewField label="No. of Railroad Crossing" value="0" />
                  </>
                )}

                <SubHeader title="Cracking" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Cracks (%)" name="cracksPct" type="number" />
                    <FormField label="Structural Cracks (%)" name="structuralCracksPct" type="number" />
                    <FormField label="Alligator Cracks (%)" name="alligatorCracksPct" type="number" />
                    <FormField label="Thermal Cracks (%)" name="thermalCracksPct" type="number" />
                    <FormField label="Longitudinal Cracks (%)" name="longitudinalCracksPct" type="number" />
                    <FormField label="Transverse Cracks (%)" name="transverseCracksPct" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Cracks (%)" value={section?.cracking} />
                    <ViewField label="Structural Cracks (%)" value="2.0" />
                    <ViewField label="Alligator Cracks (%)" value="1.5" />
                    <ViewField label="Thermal Cracks (%)" value="1.5" />
                    <ViewField label="Longitudinal Cracks (%)" value="3.0" />
                    <ViewField label="Transverse Cracks (%)" value="2.5" />
                  </>
                )}

                <SubHeader title="Surface Defects" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Ravelled Area (%)" name="ravelledAreaPct" type="number" />
                    <FormField label="Bleeding/Flushing (%)" name="bleedingPct" type="number" />
                    <FormField label="Patching (%)" name="patchingPct" type="number" />
                    <FormField label="Edge Breaks Area (m²)" name="edgeBreaksArea" type="number" />
                    <FormField label="Potholes (number or m²)" name="potholes" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Ravelled Area (%)" value="3.0" />
                    <ViewField label="Bleeding/Flushing (%)" value="0.5" />
                    <ViewField label="Patching (%)" value="5.0" />
                    <ViewField label="Edge Breaks Area (m²)" value="10.5" />
                    <ViewField label="Potholes (number or m²)" value={section?.potholes} />
                  </>
                )}

                <SubHeader title="Deformation" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Rut Depth Mean (mm)" name="rutDepthMean" type="number" />
                    <FormField label="Rut Depth Std Deviation (mm)" name="rutDepthStd" type="number" />
                    <FormField label="Shoving/Corrugation (%)" name="shovingPct" type="number" />
                    <FormField label="Depressions (%)" name="depressionsPct" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Rut Depth Mean (mm)" value={section?.ruttingDepth?.toFixed(1)} />
                    <ViewField label="Rut Depth Std Deviation (mm)" value="2.5" />
                    <ViewField label="Shoving/Corrugation (%)" value="1.0" />
                    <ViewField label="Depressions (%)" value="2.0" />
                  </>
                )}

                <SubHeader title="Skid & Texture" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Texture Depth (mm)" name="textureDepthPaved" type="number" />
                    <FormField label="Skid Resistance" name="skidResistancePaved" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Texture Depth (mm)" value="1.2" />
                    <ViewField label="Skid Resistance" value="45.0" />
                  </>
                )}

                <SubHeader title="Drainage" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Drain Presence" 
                      name="drainPresencePaved" 
                      options={["None", "One-Side", "Both-Side"]}
                    />
                    <FormField 
                      label="Drainage Condition" 
                      name="drainageConditionPaved" 
                      options={["Good", "Fair", "Poor", "Very Poor"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Drain Presence" value="Both-Side" />
                    <ViewField label="Drainage Condition" value="Good" />
                  </>
                )}
              </SectionCard>

              {/* Unpaved Road Surface Condition Assessment */}
              <SectionCard title="Unpaved Road Surface Condition Assessment">
                <SubHeader title="Survey Information" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Year Condition Conducted" name="yearConditionConducted" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Year Condition Conducted" value="2024" />
                  </>
                )}

                <SubHeader title="Surface Material State" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Gravel Thickness (mm)" name="gravelThickness" type="number" />
                    <FormField label="Ravelled Area (%)" name="ravelledAreaPctUnpaved" type="number" />
                    <FormField label="Edge Breaks Area (m²)" name="edgeBreaksAreaUnpaved" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Gravel Thickness (mm)" value="100" />
                    <ViewField label="Ravelled Area (%)" value="5.0" />
                    <ViewField label="Edge Breaks Area (m²)" value="15.0" />
                  </>
                )}

                <SubHeader title="Ride Quality & Shape" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Roughness (IRI)" name="roughnessUnpaved" type="number" />
                    <FormField label="Mean Rut Depth (mm)" name="meanRutDepthUnpaved" type="number" />
                    <FormField label="Rut Depth Standard Deviation (mm)" name="rutDepthStdUnpaved" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Roughness (IRI)" value={section?.iri?.toFixed(1)} />
                    <ViewField label="Mean Rut Depth (mm)" value={section?.ruttingDepth?.toFixed(1)} />
                    <ViewField label="Rut Depth Standard Deviation (mm)" value="2.5" />
                  </>
                )}

                <SubHeader title="Surface Defects" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Cracks (%)" name="cracksPctUnpaved" type="number" />
                    <FormField label="Wide Structural Cracks (%)" name="wideStructuralCracksPct" type="number" />
                    <FormField label="Thermal Cracks (%)" name="thermalCracksPctUnpaved" type="number" />
                    <FormField label="Number of Potholes" name="potholesUnpaved" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Cracks (%)" value={section?.cracking} />
                    <ViewField label="Wide Structural Cracks (%)" value="2.0" />
                    <ViewField label="Thermal Cracks (%)" value="1.5" />
                    <ViewField label="Number of Potholes" value={section?.potholes} />
                  </>
                )}

                <SubHeader title="Skid & Texture" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField label="Texture Depth (mm)" name="textureDepthUnpaved" type="number" />
                    <FormField label="Skid Resistance" name="skidResistanceUnpaved" type="number" />
                  </div>
                ) : (
                  <>
                    <ViewField label="Texture Depth (mm)" value="1.2" />
                    <ViewField label="Skid Resistance" value="45.0" />
                  </>
                )}

                <SubHeader title="Drainage" />
                {isEditing ? (
                  <div className="grid grid-cols-4 gap-4">
                    <FormField 
                      label="Drain Presence" 
                      name="drainPresenceUnpaved" 
                      options={["None", "One-Side", "Both-Side"]}
                    />
                    <FormField 
                      label="Drainage Condition" 
                      name="drainageConditionUnpaved" 
                      options={["Good", "Fair", "Poor", "Very Poor"]}
                    />
                  </div>
                ) : (
                  <>
                    <ViewField label="Drain Presence" value="Both-Side" />
                    <ViewField label="Drainage Condition" value="Good" />
                  </>
                )}
              </SectionCard>
            </TabsContent>

            <TabsContent value="structures" className="space-y-4 pr-4">
              <Card className="border-green-200">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-base text-green-700">Structures Summary Statistics</CardTitle>
                    {isEditing && (
                      <Button size="sm" onClick={addStructure} className="bg-green-600 hover:bg-green-700">
                        <Plus className="size-4 mr-1" />
                        Add Structure
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {isEditing ? (
                    <div className="space-y-3">
                      {structures.map((structure) => (
                        <div key={structure.id} className="border rounded-lg p-3">
                          <div className="grid grid-cols-4 gap-3">
                            <div className="space-y-1.5">
                              <Label className="text-xs">Structure Type</Label>
                              <Select
                                value={structure.type}
                                onValueChange={(value) => updateStructure(structure.id, 'type', value)}
                              >
                                <SelectTrigger className="h-9">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Bridge">Bridge</SelectItem>
                                  <SelectItem value="Culvert">Culvert</SelectItem>
                                  <SelectItem value="Sidedrain">Sidedrain</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-xs">No. of Structures</Label>
                              <Input
                                type="number"
                                value={structure.count}
                                onChange={(e) => updateStructure(structure.id, 'count', parseInt(e.target.value))}
                                className="h-9"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-xs">% in Poor Condition</Label>
                              <Input
                                type="number"
                                value={structure.poorConditionPct}
                                onChange={(e) => updateStructure(structure.id, 'poorConditionPct', parseFloat(e.target.value))}
                                className="h-9"
                              />
                            </div>
                            <div className="flex items-end">
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => removeStructure(structure.id)}
                                className="h-9"
                              >
                                <Trash2 className="size-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="border rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-muted/50">
                          <tr className="border-b">
                            <th className="px-4 py-3 text-left text-sm font-medium">Structure Type</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">No. of Structures</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">% in Poor Condition</th>
                          </tr>
                        </thead>
                        <tbody>
                          {structures.map((structure, index) => (
                            <tr key={structure.id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}>
                              <td className="px-4 py-3 text-sm font-medium">{structure.type}</td>
                              <td className="px-4 py-3 text-sm">{structure.count}</td>
                              <td className="px-4 py-3 text-sm">{structure.poorConditionPct}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="photos" className="space-y-4 pr-4">
              <Card className="border-green-200">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-base text-green-700">Pictures</CardTitle>
                    {isEditing && (
                      <Button size="sm" onClick={addPhoto} className="bg-green-600 hover:bg-green-700">
                        <Plus className="size-4 mr-1" />
                        Add Photo
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {isEditing ? (
                    <div className="space-y-3">
                      {photos.map((photo) => (
                        <div key={photo.id} className="border rounded-lg p-3">
                          <div className="space-y-3">
                            <div className="grid grid-cols-3 gap-3">
                              <div className="space-y-1.5">
                                <Label className="text-xs">Photo</Label>
                                <div className="flex gap-2">
                                  <Input
                                    type="text"
                                    value={photo.url}
                                    onChange={(e) => updatePhoto(photo.id, 'url', e.target.value)}
                                    className="h-9"
                                    placeholder="Photo filename"
                                  />
                                  <Button size="sm" variant="outline" className="h-9">
                                    <Upload className="size-4" />
                                  </Button>
                                </div>
                              </div>
                              <div className="space-y-1.5">
                                <Label className="text-xs">Photo Taken Date</Label>
                                <Input
                                  type="date"
                                  value={photo.dateTaken}
                                  onChange={(e) => updatePhoto(photo.id, 'dateTaken', e.target.value)}
                                  className="h-9"
                                />
                              </div>
                              <div className="flex items-end">
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => removePhoto(photo.id)}
                                  className="h-9"
                                >
                                  <Trash2 className="size-4" />
                                </Button>
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-xs">Photo Notes</Label>
                              <Input
                                type="text"
                                value={photo.notes}
                                onChange={(e) => updatePhoto(photo.id, 'notes', e.target.value)}
                                className="h-9"
                                placeholder="Add notes..."
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="border rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-muted/50">
                          <tr className="border-b">
                            <th className="px-4 py-3 text-left text-sm font-medium">Photo</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Photo Taken Date</th>
                            <th className="px-4 py-3 text-left text-sm font-medium">Photo Notes</th>
                            <th className="px-4 py-3 text-center text-sm font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {photos.map((photo, index) => (
                            <tr key={photo.id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-muted/20'}`}>
                              <td className="px-4 py-3 text-sm font-medium">{photo.url}</td>
                              <td className="px-4 py-3 text-sm">{photo.dateTaken}</td>
                              <td className="px-4 py-3 text-sm">{photo.notes}</td>
                              <td className="px-4 py-3 text-center">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                                  onClick={() => window.alert(`Preview: ${photo.url}\n\nIn a real implementation, this would open an image viewer.`)}
                                >
                                  <Eye className="size-4 mr-1" />
                                  Preview
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </ScrollArea>
        </Tabs>
        </div>

        {mode !== "view" || section ? (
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
        ) : null}
        </>
        )}
      </BiggerModalContent>
    </BiggerModal>
  );
}
