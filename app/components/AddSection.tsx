import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Save, Link as LinkIcon } from "lucide-react";
import { toast } from "sonner";
import { 
  BiggerModal, 
  BiggerModalContent, 
  BiggerModalDescription, 
  BiggerModalHeader, 
  BiggerModalTitle 
} from "./ui/bigger-modals";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface AddSectionProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddSection({ open, onOpenChange }: AddSectionProps) {
  const [showLinkSelector, setShowLinkSelector] = useState(false);
  const [formData, setFormData] = useState<any>({
    // Definition
    name: "",
    id: "",
    linkName: "",
    linkId: "",
    startChainage: "",
    endChainage: "",
    startGpsX: "",
    startGpsY: "",
    endGpsX: "",
    endGpsY: "",
    length: "",
    cwayWidth: "",
    speedFlowType: "Free Flow",
    trafficFlowPattern: "Uniform",
    accidentClass: "Near Miss",
    climateZone: "Coastal Wet Humid",
    roadClass: "Primary",
    calibrationSet: "Default",
    note: "",
    lastSurveyDate: "",
    
    // Condition
    conditionYear: "",
    roughnessIri: "",
    allStructuralCracks: "",
    wideStructuralCracks: "",
    thermalCracks: "",
    ravelledArea: "",
    numberOfPotholes: "",
    edgeBreakArea: "",
    meanRutDepth: "",
    rutDepthStdDev: "",
    textureDepth: "",
    skidResistance: "",
    drainage: "Fair",
    
    // Other
    nmtLanes: "0",
    relativeCompaction: "95",
    shoulderType: "Non-concrete",
    wideningWidth: "0",
    previousStructuralCracking: "0",
    previousWideCracking: "0",
    previousThermalCracks: "0",
    drainType: "Shallow - soft",
    elanes: "1",
    
    // Motorised Traffic
    surveyYear: "2005",
    
    // Non-motorised Traffic
    nmtVehicleFleet: "MP Vehicles",
    nmtSurveyYear: "2005",
    
    // Asset Valuation
    replacementCost: "2.508e+007",
    valuationMethod: "condition",
    initialRoughness: "2.5",
    terminalRoughness: "12",
    assetComponentYear: "2005",
    
    // Socio Economic Importance
    populationServed: "Small Town",
    economicActivityType: "Commercial Agriculture",
    accessToServicesLevel: "Multi-Service Access",
    socioEconomicImportance: "Community Access",
    
    // Other default values
    surfaceType: "Asphalt (Bituminous / Flexible pavement)",
    pavementType: "Flexible",
    status: "Active"
  });

  const [trafficData, setTrafficData] = useState([
    { vehicle: "3 wheeler", count: "3.00" },
    { vehicle: "Bus", count: "19.00" },
    { vehicle: "Car", count: "25.00" },
    { vehicle: "Heavy Truck", count: "2.00" },
    { vehicle: "Jeep", count: "37.00" },
    { vehicle: "Light Truck", count: "7.00" },
    { vehicle: "M/cycle", count: "184.00" },
    { vehicle: "Medium Truck", count: "18.00" },
    { vehicle: "Minibus", count: "3.00" },
    { vehicle: "Tractor", count: "54.00" },
    { vehicle: "Truck/trailer", count: "7.00" },
  ]);
  
  const [nmtTrafficData, setNmtTrafficData] = useState([
    { vehicle: "Cart", count: "53.00" },
    { vehicle: "Cycle", count: "70.00" },
  ]);
  
  const [assetComponentData, setAssetComponentData] = useState([
    {
      component: "Road formation and sub-grade",
      replacementCostPercent: "5.00",
      residualValue: "0.00",
      usefulLife: "10,000.00",
      ageInYear: "50.00"
    },
    {
      component: "Road pavement layers",
      replacementCostPercent: "60.00",
      residualValue: "75.00",
      usefulLife: "",
      ageInYear: ""
    },
    {
      component: "Footways, footpaths and cycle-ways[NMT lanes]",
      replacementCostPercent: "0.00",
      residualValue: "0.00",
      usefulLife: "0.00",
      ageInYear: "0.00"
    },
    {
      component: "Bridges and structures",
      replacementCostPercent: "31.00",
      residualValue: "0.00",
      usefulLife: "50.00",
      ageInYear: "25.00"
    },
    {
      component: "Traffic facilities, signs and road furniture",
      replacementCostPercent: "4.00",
      residualValue: "0.00",
      usefulLife: "20.00",
      ageInYear: "10.00"
    }
  ]);
  
  const [showYearEdit, setShowYearEdit] = useState(false);
  const [showNmtYearEdit, setShowNmtYearEdit] = useState(false);

  const handleSubmit = () => {
    if (!formData.name || !formData.id) {
      toast.error("Please fill in required fields: Name and ID");
      return;
    }

    toast.success("Section created successfully!");
    // Close the modal
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  // Mock data for parent links
  const parentLinks = [
    { id: "LNK-001", name: "Main Highway A1", roadClass: "Primary" },
    { id: "LNK-002", name: "Coastal Road B2", roadClass: "Secondary" },
    { id: "LNK-003", name: "Industrial Access C3", roadClass: "Tertiary" },
    { id: "LNK-004", name: "Downtown Connector D4", roadClass: "Primary" },
    { id: "LNK-005", name: "Rural Route E5", roadClass: "Local" },
    { id: "LNK-006", name: "Airport Expressway F6", roadClass: "Primary" },
    { id: "LNK-007", name: "Port Access Road G7", roadClass: "Secondary" },
    { id: "LNK-008", name: "Mountain Pass H8", roadClass: "Tertiary" },
  ];

  const handleLinkSelect = (link: any) => {
    setFormData({
      ...formData,
      linkName: link.name,
      linkId: link.id,
    });
    setShowLinkSelector(false);
    toast.success(`Selected link: ${link.name}`);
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

  // Calculate Total AADT for NMT
  const calculateTotalAADT = () => {
    return nmtTrafficData.reduce((sum, item) => sum + parseFloat(item.count || "0"), 0).toFixed(2);
  };

  return (
    <BiggerModal open={open} onOpenChange={onOpenChange}>
      <BiggerModalContent className="max-h-[90vh] overflow-y-auto">
        <BiggerModalHeader>
          <BiggerModalTitle>Add New Section</BiggerModalTitle>
          <BiggerModalDescription>
            Create a new road section with comprehensive details
          </BiggerModalDescription>
        </BiggerModalHeader>

        {/* Main Form */}
        <div className="space-y-4">
          <Tabs defaultValue="definition" className="w-full">
            <TabsList className="grid w-full grid-cols-9 mb-6">
              <TabsTrigger value="definition">Definition</TabsTrigger>
              <TabsTrigger value="geometry">Geometry</TabsTrigger>
              <TabsTrigger value="pavement">Pavement</TabsTrigger>
              <TabsTrigger value="condition">Condition</TabsTrigger>
              <TabsTrigger value="other">Other</TabsTrigger>
              <TabsTrigger value="motorised">Motorised Traffic</TabsTrigger>
              <TabsTrigger value="nonmotorised">Non-motorised Traffic</TabsTrigger>
              <TabsTrigger value="valuation">Asset Valuation</TabsTrigger>
              <TabsTrigger value="socioeconomic">Socio Economic Importance</TabsTrigger>
            </TabsList>

            <TabsContent value="definition" className="space-y-4">
              {/* Basic Information */}
              <div className="grid grid-cols-4 gap-6">
                <FormField label="Name *" name="name" />
                <FormField label="ID *" name="id" />
                
                {/* Link Name with Select Button */}
                <div className="space-y-1.5">
                  <Label className="text-xs">Link Name</Label>
                  <div className="flex gap-2">
                    <Input
                      value={formData.linkName || ""}
                      onChange={(e) => setFormData({ ...formData, linkName: e.target.value })}
                      className="h-9"
                      readOnly
                      placeholder="Select a parent link"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-9 px-3"
                      onClick={() => setShowLinkSelector(true)}
                    >
                      <LinkIcon className="size-4" />
                    </Button>
                  </div>
                </div>
                
                <FormField label="Link ID" name="linkId" />
              </div>

              {/* Location Group */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-blue-600 border-b pb-2">Location</h3>
                <div className="grid grid-cols-4 gap-6">
                  <FormField label="Start Chainage (m)" name="startChainage" type="number" />
                  <FormField label="End Chainage (m)" name="endChainage" type="number" />
                </div>
                <div className="grid grid-cols-4 gap-6">
                  <FormField label="Start GPS (X)" name="startGpsX" type="number" />
                  <FormField label="Start GPS (Y)" name="startGpsY" type="number" />
                  <FormField label="End GPS (X)" name="endGpsX" type="number" />
                  <FormField label="End GPS (Y)" name="endGpsY" type="number" />
                </div>
              </div>

              {/* Details Group */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-blue-600 border-b pb-2">Details</h3>
                <div className="grid grid-cols-4 gap-6">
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
                  <FormField label="Calibration Set" name="calibrationSet" />
                  <FormField label="Last Survey Date" name="lastSurveyDate" type="date" />
                </div>
                <div className="grid grid-cols-4 gap-6">
                  <FormField label="Note" name="note" />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="geometry" className="space-y-4">
              <div className="grid grid-cols-4 gap-6">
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

            <TabsContent value="pavement" className="space-y-4">
              <div className="grid grid-cols-4 gap-6">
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

            <TabsContent value="condition" className="space-y-4">
              <div className="grid grid-cols-4 gap-6">
                <FormField label="Condition at end of year" name="conditionYear" type="number" />
                <FormField label="Roughness (IRI - m/km)" name="roughnessIri" type="number" />
                <FormField label="All Structural Cracks [%]" name="allStructuralCracks" type="number" />
                <FormField label="Wide Structural Cracks [%]" name="wideStructuralCracks" type="number" />
                <FormField label="Thermal Cracks [%]" name="thermalCracks" type="number" />
                <FormField label="Ravelled area [%]" name="ravelledArea" type="number" />
                <FormField label="Number of Potholes [No./km]" name="numberOfPotholes" type="number" />
                <FormField label="Edge break area [m²/km]" name="edgeBreakArea" type="number" />
                <FormField label="Mean rut depth [mm]" name="meanRutDepth" type="number" />
                <FormField label="Rut depth standard deviation [mm]" name="rutDepthStdDev" type="number" />
                <FormField label="Texture depth [mm]" name="textureDepth" type="number" />
                <FormField label="Skid resistance [SCRIM 50km/h]" name="skidResistance" type="number" />
                <FormField
                  label="Drainage"
                  name="drainage"
                  options={["Excellent", "Good", "Fair", "Poor", "Very Poor"]}
                />
              </div>
            </TabsContent>

            <TabsContent value="other" className="space-y-4">
              {/* Separate NMT lanes */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-blue-600 border-b pb-2">Separate NMT lanes</h3>
                <div className="grid grid-cols-4 gap-6">
                  <FormField label="Number of lanes:" name="nmtLanes" type="number" />
                </div>
              </div>

              {/* Compaction (Bituminous only) */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-blue-600 border-b pb-2">Compaction (Bituminous only)</h3>
                <div className="grid grid-cols-4 gap-6">
                  <FormField label="Relative compaction:" name="relativeCompaction" type="number" />
                </div>
              </div>

              {/* Shoulders (Concrete only) */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-blue-600 border-b pb-2">Shoulders (Concrete only)</h3>
                <div className="grid grid-cols-4 gap-6">
                  <FormField
                    label="Shoulder type:"
                    name="shoulderType"
                    options={["Non-concrete", "Concrete", "Asphalt", "Gravel"]}
                  />
                  <FormField label="Width of widening:" name="wideningWidth" type="number" />
                </div>
              </div>

              {/* Previous surface condition (Bituminous only) */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-blue-600 border-b pb-2">Previous surface condition (Bituminous only)</h3>
                <div className="grid grid-cols-4 gap-6">
                  <FormField label="Area of all structural cracking:" name="previousStructuralCracking" type="number" />
                  <FormField label="Area of wide cracking:" name="previousWideCracking" type="number" />
                  <FormField label="Transverse thermal cracks:" name="previousThermalCracks" type="number" />
                </div>
              </div>

              {/* Drainage */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-blue-600 border-b pb-2">Drainage</h3>
                <div className="grid grid-cols-4 gap-6">
                  <FormField
                    label="Drain type:"
                    name="drainType"
                    options={["Shallow - soft", "Shallow - hard", "Deep - soft", "Deep - hard", "None"]}
                  />
                </div>
              </div>

              {/* ELANES */}
              <div className="space-y-3">
                <div className="grid grid-cols-4 gap-6">
                  <FormField label="ELANES:" name="elanes" type="number" />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="motorised" className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <Label className="text-sm font-medium">Survey Year:</Label>
                  <Input
                    type="number"
                    value={formData.surveyYear}
                    onChange={(e) => setFormData({ ...formData, surveyYear: e.target.value })}
                    className="h-9 w-32"
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowYearEdit(true)}
                >
                  Edit Year...
                </Button>
              </div>

              {/* Editable Grid */}
              <div className="border rounded-lg overflow-hidden">
                <div className="max-h-[400px] overflow-y-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-b">Vehicle Type</th>
                        <th className="px-4 py-2 text-right text-sm font-medium text-gray-700 border-b">Count</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {trafficData.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-2 text-sm">{item.vehicle}</td>
                          <td className="px-4 py-2">
                            <Input
                              type="number"
                              value={item.count}
                              onChange={(e) => {
                                const newData = [...trafficData];
                                newData[index].count = e.target.value;
                                setTrafficData(newData);
                              }}
                              className="h-8 text-right"
                              step="0.01"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="nonmotorised" className="space-y-4">
              {/* Vehicle Fleet Selection */}
              <div className="mb-4">
                <Label className="text-sm font-medium mb-2 block">Vehicle Fleet used for this section/network:</Label>
                <Input
                  value={formData.nmtVehicleFleet}
                  onChange={(e) => setFormData({ ...formData, nmtVehicleFleet: e.target.value })}
                  className="h-9 max-w-md"
                />
              </div>

              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <Label className="text-sm font-medium">Survey Year:</Label>
                  <Input
                    type="number"
                    value={formData.nmtSurveyYear}
                    onChange={(e) => setFormData({ ...formData, nmtSurveyYear: e.target.value })}
                    className="h-9 w-32"
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowNmtYearEdit(true)}
                >
                  Edit Year...
                </Button>
              </div>

              {/* Editable Grid */}
              <div className="border rounded-lg overflow-hidden">
                <div className="max-h-[400px] overflow-y-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-b">Vehicle Type</th>
                        <th className="px-4 py-2 text-right text-sm font-medium text-gray-700 border-b">Count</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {nmtTrafficData.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-2 text-sm">{item.vehicle}</td>
                          <td className="px-4 py-2">
                            <Input
                              type="number"
                              value={item.count}
                              onChange={(e) => {
                                const newData = [...nmtTrafficData];
                                newData[index].count = e.target.value;
                                setNmtTrafficData(newData);
                              }}
                              className="h-8 text-right"
                              step="0.01"
                            />
                          </td>
                        </tr>
                      ))}
                      {/* Total AADT Row */}
                      <tr className="bg-gray-50 font-semibold">
                        <td className="px-4 py-2 text-sm">Total AADT:</td>
                        <td className="px-4 py-2 text-right text-sm">{calculateTotalAADT()}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="valuation" className="space-y-6">
              {/* Replacement Cost */}
              <div className="flex items-center gap-4">
                <Label className="text-sm font-medium whitespace-nowrap">Replacement cost:</Label>
                <Input
                  value={formData.replacementCost}
                  onChange={(e) => setFormData({ ...formData, replacementCost: e.target.value })}
                  className="h-9 max-w-xs"
                />
              </div>

              {/* Asset Valuation Method Section */}
              <div className="border rounded-lg p-4 space-y-4">
                <h3 className="text-sm font-semibold text-gray-700">Asset valuation method for Road Pavement Layers</h3>
                
                {/* Radio Buttons */}
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="valuationMethod"
                      value="condition"
                      checked={formData.valuationMethod === "condition"}
                      onChange={(e) => setFormData({ ...formData, valuationMethod: e.target.value })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">Condition based</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="valuationMethod"
                      value="production"
                      checked={formData.valuationMethod === "production"}
                      onChange={(e) => setFormData({ ...formData, valuationMethod: e.target.value })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">Production based</span>
                  </label>
                </div>

                {/* Roughness Fields */}
                <div className="grid grid-cols-2 gap-4 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <Label className="text-sm whitespace-nowrap">Initial roughness:</Label>
                    <Input
                      type="number"
                      value={formData.initialRoughness}
                      onChange={(e) => setFormData({ ...formData, initialRoughness: e.target.value })}
                      className="h-9 w-24"
                      step="0.1"
                    />
                    <span className="text-sm text-gray-600">IRI (m/km)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Label className="text-sm whitespace-nowrap">Terminal roughness:</Label>
                    <Input
                      type="number"
                      value={formData.terminalRoughness}
                      onChange={(e) => setFormData({ ...formData, terminalRoughness: e.target.value })}
                      className="h-9 w-24"
                    />
                    <span className="text-sm text-gray-600">IRI (m/km)</span>
                  </div>
                </div>
              </div>

              {/* Year Asset Component Age Defined For */}
              <div className="flex items-center gap-4">
                <Label className="text-sm font-medium whitespace-nowrap">Year asset component age defined for:</Label>
                <Input
                  type="number"
                  value={formData.assetComponentYear}
                  onChange={(e) => setFormData({ ...formData, assetComponentYear: e.target.value })}
                  className="h-9 w-32"
                />
                <span className="text-sm text-gray-600">year</span>
              </div>

              {/* Asset Component Table */}
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b">Asset Component</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border-b">Replacement<br />cost (%)</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border-b">Residual value<br />of asset<br />component (%)</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border-b">Useful life of asset<br />component</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border-b">Age of asset<br />component in<br />year {formData.assetComponentYear}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {assetComponentData.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm">{item.component}</td>
                        <td className="px-4 py-2">
                          <Input
                            type="number"
                            value={item.replacementCostPercent}
                            onChange={(e) => {
                              const newData = [...assetComponentData];
                              newData[index].replacementCostPercent = e.target.value;
                              setAssetComponentData(newData);
                            }}
                            className="h-8 text-center"
                            step="0.01"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <Input
                            type="number"
                            value={item.residualValue}
                            onChange={(e) => {
                              const newData = [...assetComponentData];
                              newData[index].residualValue = e.target.value;
                              setAssetComponentData(newData);
                            }}
                            className="h-8 text-center"
                            step="0.01"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-1">
                            <Input
                              type="number"
                              value={item.usefulLife}
                              onChange={(e) => {
                                const newData = [...assetComponentData];
                                newData[index].usefulLife = e.target.value;
                                setAssetComponentData(newData);
                              }}
                              className="h-8 text-center"
                              step="0.01"
                            />
                            <span className="text-xs text-gray-600 whitespace-nowrap">years</span>
                          </div>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-1">
                            <Input
                              type="number"
                              value={item.ageInYear}
                              onChange={(e) => {
                                const newData = [...assetComponentData];
                                newData[index].ageInYear = e.target.value;
                                setAssetComponentData(newData);
                              }}
                              className="h-8 text-center"
                              step="0.01"
                            />
                            <span className="text-xs text-gray-600 whitespace-nowrap">years</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="socioeconomic" className="space-y-4">
              <h3 className="text-sm font-semibold text-green-600 mb-6">Socioeconomic Importance</h3>
              
              <div className="grid grid-cols-4 gap-6">
                <FormField
                  label="Population Served"
                  name="populationServed"
                  options={["Small Town", "Large Town", "City", "Metropolitan", "Rural"]}
                />
                <FormField
                  label="Economic Activity Type"
                  name="economicActivityType"
                  options={["Commercial Agriculture", "Subsistence Agriculture", "Industrial", "Commercial", "Mixed Use", "Residential"]}
                />
                <FormField
                  label="Access to Services Level"
                  name="accessToServicesLevel"
                  options={["Multi-Service Access", "Limited Service Access", "Basic Service Access", "No Service Access"]}
                />
              </div>

              <div className="grid grid-cols-4 gap-6 mt-4">
                <FormField
                  label="Socio Economic Importance"
                  name="socioEconomicImportance"
                  options={["Community Access", "Economic Corridor", "Strategic Route", "Local Access", "Critical Infrastructure"]}
                />
              </div>
            </TabsContent>
          </Tabs>

          {/* Footer Buttons */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={handleCancel}>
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
        </div>
      </BiggerModalContent>

      {/* Link Selector Dialog */}
      <Dialog open={showLinkSelector} onOpenChange={setShowLinkSelector}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Select Parent Link</DialogTitle>
            <DialogDescription>
              Choose a parent link for this section
            </DialogDescription>
          </DialogHeader>
          
          <div className="mt-4">
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Link ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Link Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Road Class</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {parentLinks.map((link) => (
                    <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm">{link.id}</td>
                      <td className="px-4 py-3 text-sm font-medium">{link.name}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                          link.roadClass === 'Primary' ? 'bg-blue-100 text-blue-700' :
                          link.roadClass === 'Secondary' ? 'bg-green-100 text-green-700' :
                          link.roadClass === 'Tertiary' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {link.roadClass}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Button
                          size="sm"
                          onClick={() => handleLinkSelect(link)}
                          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                        >
                          Select
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </BiggerModal>
  );
}
