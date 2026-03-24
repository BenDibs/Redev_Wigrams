import { useState } from "react";
import { X, Save, Upload, FileText, Image as ImageIcon, Trash2, Download, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface BridgeAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (bridge: any) => void;
}

export function BridgeAddModal({ isOpen, onClose, onSave }: BridgeAddModalProps) {
  const [activeTab, setActiveTab] = useState("general");
  const [photos, setPhotos] = useState<Array<{ id: string; name: string; url: string; file: File }>>([]);
  const [documents, setDocuments] = useState<Array<{ id: string; name: string; type: string; url: string; file: File }>>([]);
  const [previewDocument, setPreviewDocument] = useState<{ url: string; name: string; type: string } | null>(null);
  
  const [formData, setFormData] = useState({
    // Basic Information
    structureType: "",
    structureName: "",
    structureNumber: "",
    bridgeType: "",
    roadName: "",
    nearestTownBefore: "",
    nearestTownAfter: "",
    
    // Physical Characteristics
    totalLength: "",
    width: "",
    carriagewayWidth: "",
    numberOfLanes: "",
    spanType: "Single",
    numberOfSpans: "",
    lengthOfSpan: "",
    verticalClearance: "",
    horizontalClearance: "",
    navigationalClearance: "",
    leftWalkwayWidth: "",
    rightWalkwayWidth: "",
    locationOfBridgeToRoad: "Correct",
    
    // Deck Characteristics
    deckType: "",
    deckSurfaceType: "",
    wearingCourseThickness: "",
    deckDrainageSystem: "",
    
    // Drainage
    hasDrainageSystem: false,
    drainageCondition: "",
    
    // Furniture
    drainageFacility: "No",
    waterproofCoating: "No",
    approachingSlab: "No",
    inspectionFacility: "No",
    expansionJointNumber: "",
    lightingFacility: "No",
    typeOfExpansionJoint: "",
    walkwayFootpathLeft: "No",
    walkwayFootpathLeftWidth: "",
    walkwayFootpathRight: "No",
    walkwayFootpathRightWidth: "",
    typeOfWearingSurface: "",
    typeOfRailing: "",
    retainingWall: "No",
    railingMaterial: "",
    railingLength: "",
    
    // Approaches
    approachEmbankment1Type: "",
    approachEmbankment2Type: "",
    pavementOnApproachRoad: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    onSave(formData);
    onClose();
  };

  const handleDownload = (doc: { url: string; name: string }) => {
    const link = document.createElement('a');
    link.href = doc.url;
    link.download = doc.name;
    link.click();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Add New Bridge</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              className={`px-4 py-2 text-sm font-medium ${activeTab === "general" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
              onClick={() => setActiveTab("general")}
            >
              General
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium ${activeTab === "furniture" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
              onClick={() => setActiveTab("furniture")}
            >
              Furniture
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium ${activeTab === "photos" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
              onClick={() => setActiveTab("photos")}
            >
              Photos
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium ${activeTab === "documents" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
              onClick={() => setActiveTab("documents")}
            >
              Documents
            </button>
          </div>

          {/* General Tab */}
          {activeTab === "general" && (
            <div>
              {/* Basic Information */}
              <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-gray-200">
                  Basic Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Structure Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.structureType}
                      onChange={(e) => handleInputChange("structureType", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Structure Type</option>
                      <option value="Bridge">Bridge</option>
                      <option value="Culvert">Culvert</option>
                      <option value="Overpass">Overpass</option>
                      <option value="Underpass">Underpass</option>
                      <option value="Flyover">Flyover</option>
                      <option value="Viaduct">Viaduct</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Structure Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={formData.structureName}
                      onChange={(e) => handleInputChange("structureName", e.target.value)}
                      placeholder="Enter structure name"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Structure Number/ID <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={formData.structureNumber}
                      onChange={(e) => handleInputChange("structureNumber", e.target.value)}
                      placeholder="e.g., BRG-001"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bridge Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.bridgeType}
                      onChange={(e) => handleInputChange("bridgeType", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Bridge Type</option>
                      <option value="Concrete Beam">Concrete Beam</option>
                      <option value="Steel Composite">Steel Composite</option>
                      <option value="Concrete Box Girder">Concrete Box Girder</option>
                      <option value="Steel Truss">Steel Truss</option>
                      <option value="Suspension">Suspension</option>
                      <option value="Cable-Stayed">Cable-Stayed</option>
                      <option value="Arch">Arch</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Road Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={formData.roadName}
                      onChange={(e) => handleInputChange("roadName", e.target.value)}
                      placeholder="Enter road name"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nearest Town Before
                    </label>
                    <Input
                      value={formData.nearestTownBefore}
                      onChange={(e) => handleInputChange("nearestTownBefore", e.target.value)}
                      placeholder="Enter nearest town before"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nearest Town After
                    </label>
                    <Input
                      value={formData.nearestTownAfter}
                      onChange={(e) => handleInputChange("nearestTownAfter", e.target.value)}
                      placeholder="Enter nearest town after"
                      className="border-gray-300"
                    />
                  </div>
                </div>
              </div>

              {/* Physical Characteristics */}
              <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-gray-200">
                  Physical Characteristics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Total Length (m) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.totalLength}
                      onChange={(e) => handleInputChange("totalLength", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Width (m) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.width}
                      onChange={(e) => handleInputChange("width", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Carriageway Width (m) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.carriagewayWidth}
                      onChange={(e) => handleInputChange("carriagewayWidth", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Number of Lanes <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      value={formData.numberOfLanes}
                      onChange={(e) => handleInputChange("numberOfLanes", e.target.value)}
                      placeholder="0"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Span Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.spanType}
                      onChange={(e) => handleInputChange("spanType", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Single">Single</option>
                      <option value="Multiple">Multiple</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Number of Spans
                    </label>
                    <Input
                      type="number"
                      value={formData.numberOfSpans}
                      onChange={(e) => handleInputChange("numberOfSpans", e.target.value)}
                      placeholder="0"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Length of Span (m)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.lengthOfSpan}
                      onChange={(e) => handleInputChange("lengthOfSpan", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Vertical Clearance (m)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.verticalClearance}
                      onChange={(e) => handleInputChange("verticalClearance", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Horizontal Clearance (m)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.horizontalClearance}
                      onChange={(e) => handleInputChange("horizontalClearance", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Navigational Clearance (m)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.navigationalClearance}
                      onChange={(e) => handleInputChange("navigationalClearance", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Left Walkway Width (m)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.leftWalkwayWidth}
                      onChange={(e) => handleInputChange("leftWalkwayWidth", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Right Walkway Width (m)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.rightWalkwayWidth}
                      onChange={(e) => handleInputChange("rightWalkwayWidth", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location of Bridge to Road <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.locationOfBridgeToRoad}
                      onChange={(e) => handleInputChange("locationOfBridgeToRoad", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Correct">Correct</option>
                      <option value="Dangerous">Dangerous</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Deck Characteristics */}
              <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-gray-200">
                  Deck Characteristics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Deck Type <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={formData.deckType}
                      onChange={(e) => handleInputChange("deckType", e.target.value)}
                      placeholder="e.g., Concrete, Steel, Composite"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Deck Surface Type <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={formData.deckSurfaceType}
                      onChange={(e) => handleInputChange("deckSurfaceType", e.target.value)}
                      placeholder="e.g., Bituminous, Concrete, Steel"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Wearing Course Thickness (mm) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.wearingCourseThickness}
                      onChange={(e) => handleInputChange("wearingCourseThickness", e.target.value)}
                      placeholder="0.00"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Deck Drainage System <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={formData.deckDrainageSystem}
                      onChange={(e) => handleInputChange("deckDrainageSystem", e.target.value)}
                      placeholder="e.g., Open, Closed"
                      className="border-gray-300"
                    />
                  </div>
                </div>
              </div>

              {/* Drainage */}
              <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-gray-200">
                  Drainage
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.hasDrainageSystem}
                        onChange={(e) => setFormData(prev => ({ ...prev, hasDrainageSystem: e.target.checked }))}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-700">Has Drainage System</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Drainage Condition
                      </label>
                      <select
                        value={formData.drainageCondition}
                        onChange={(e) => handleInputChange("drainageCondition", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        disabled={!formData.hasDrainageSystem}
                      >
                        <option value="">Select Condition</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                        <option value="Poor">Poor</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Approaches */}
              <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-gray-200">
                  Approaches
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Approach Embankment 1 Type
                    </label>
                    <Input
                      value={formData.approachEmbankment1Type}
                      onChange={(e) => handleInputChange("approachEmbankment1Type", e.target.value)}
                      placeholder="e.g., Earth, Rock"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Approach Embankment 2 Type
                    </label>
                    <Input
                      value={formData.approachEmbankment2Type}
                      onChange={(e) => handleInputChange("approachEmbankment2Type", e.target.value)}
                      placeholder="e.g., Earth, Rock"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Pavement on Approach Road
                    </label>
                    <Input
                      value={formData.pavementOnApproachRoad}
                      onChange={(e) => handleInputChange("pavementOnApproachRoad", e.target.value)}
                      placeholder="e.g., Bituminous, Concrete"
                      className="border-gray-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Furniture Tab */}
          {activeTab === "furniture" && (
            <div>
              <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-gray-200">
                Furniture
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Drainage Facility
                  </label>
                  <select
                    value={formData.drainageFacility}
                    onChange={(e) => handleInputChange("drainageFacility", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Waterproof Coating
                  </label>
                  <select
                    value={formData.waterproofCoating}
                    onChange={(e) => handleInputChange("waterproofCoating", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Approaching Slab
                  </label>
                  <select
                    value={formData.approachingSlab}
                    onChange={(e) => handleInputChange("approachingSlab", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Inspection Facility
                  </label>
                  <select
                    value={formData.inspectionFacility}
                    onChange={(e) => handleInputChange("inspectionFacility", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expansion Joint Number
                  </label>
                  <Input
                    type="number"
                    value={formData.expansionJointNumber}
                    onChange={(e) => handleInputChange("expansionJointNumber", e.target.value)}
                    placeholder="0"
                    className="border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Lighting Facility
                  </label>
                  <select
                    value={formData.lightingFacility}
                    onChange={(e) => handleInputChange("lightingFacility", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type of Expansion Joint
                  </label>
                  <Input
                    value={formData.typeOfExpansionJoint}
                    onChange={(e) => handleInputChange("typeOfExpansionJoint", e.target.value)}
                    placeholder="e.g., Steel, Rubber"
                    className="border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Walkway Footpath Left
                  </label>
                  <select
                    value={formData.walkwayFootpathLeft}
                    onChange={(e) => handleInputChange("walkwayFootpathLeft", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Walkway Footpath Left Width (m)
                  </label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.walkwayFootpathLeftWidth}
                    onChange={(e) => handleInputChange("walkwayFootpathLeftWidth", e.target.value)}
                    placeholder="0.00"
                    className="border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Walkway Footpath Right
                  </label>
                  <select
                    value={formData.walkwayFootpathRight}
                    onChange={(e) => handleInputChange("walkwayFootpathRight", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Walkway Footpath Right Width (m)
                  </label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.walkwayFootpathRightWidth}
                    onChange={(e) => handleInputChange("walkwayFootpathRightWidth", e.target.value)}
                    placeholder="0.00"
                    className="border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type of Wearing Surface
                  </label>
                  <Input
                    value={formData.typeOfWearingSurface}
                    onChange={(e) => handleInputChange("typeOfWearingSurface", e.target.value)}
                    placeholder="e.g., Bituminous, Concrete"
                    className="border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type of Railing
                  </label>
                  <Input
                    value={formData.typeOfRailing}
                    onChange={(e) => handleInputChange("typeOfRailing", e.target.value)}
                    placeholder="e.g., Steel, Concrete"
                    className="border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Retaining Wall
                  </label>
                  <select
                    value={formData.retainingWall}
                    onChange={(e) => handleInputChange("retainingWall", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Railing Material
                  </label>
                  <Input
                    value={formData.railingMaterial}
                    onChange={(e) => handleInputChange("railingMaterial", e.target.value)}
                    placeholder="e.g., Steel, Concrete"
                    className="border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Railing Length (m)
                  </label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.railingLength}
                    onChange={(e) => handleInputChange("railingLength", e.target.value)}
                    placeholder="0.00"
                    className="border-gray-300"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Photos Tab */}
          {activeTab === "photos" && (
            <div>
              <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-gray-200">
                Photos
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {photos.map(photo => (
                  <div key={photo.id} className="relative border border-gray-300 rounded-lg overflow-hidden bg-white group">
                    <img
                      src={photo.url}
                      alt={photo.name}
                      className="w-full h-40 object-cover cursor-pointer"
                      onClick={() => setPreviewDocument({ url: photo.url, name: photo.name, type: 'image/jpeg' })}
                    />
                    <div className="absolute top-2 right-2 flex gap-1">
                      <button
                        className="p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors shadow-lg"
                        onClick={() => setPreviewDocument({ url: photo.url, name: photo.name, type: 'image/jpeg' })}
                        title="Preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors shadow-lg"
                        onClick={() => handleDownload({ url: photo.url, name: photo.name })}
                        title="Download"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        className="p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors shadow-lg"
                        onClick={() => setPhotos(photos.filter(p => p.id !== photo.id))}
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-2 bg-white border-t border-gray-200">
                      <p className="text-xs text-gray-600 truncate">{photo.name}</p>
                    </div>
                  </div>
                ))}
                <div className="relative border-2 border-dashed border-gray-300 rounded-lg">
                  <input
                    type="file"
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          setPhotos([...photos, { id: Date.now().toString(), name: file.name, url: e.target?.result as string, file }]);
                        };
                        reader.readAsDataURL(file);
                      }
                      e.target.value = '';
                    }}
                  />
                  <div className="w-full h-40 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-500 font-medium">Upload Photo</span>
                    <span className="text-xs text-gray-400 mt-1">JPG, PNG, GIF</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === "documents" && (
            <div>
              <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-gray-200">
                Documents
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {documents.map(doc => (
                  <div key={doc.id} className="relative border border-gray-300 rounded-lg overflow-hidden bg-white group">
                    {doc.type.includes('image') ? (
                      <img
                        src={doc.url}
                        alt={doc.name}
                        className="w-full h-40 object-cover cursor-pointer"
                        onClick={() => setPreviewDocument({ url: doc.url, name: doc.name, type: doc.type })}
                      />
                    ) : (
                      <div 
                        className="w-full h-40 flex flex-col items-center justify-center bg-gray-100 p-4 cursor-pointer hover:bg-gray-200 transition-colors"
                        onClick={() => setPreviewDocument({ url: doc.url, name: doc.name, type: doc.type })}
                      >
                        <FileText className="w-12 h-12 text-blue-600 mb-2" />
                        <span className="text-xs text-gray-600 text-center truncate w-full px-2">{doc.name}</span>
                      </div>
                    )}
                    <div className="absolute top-2 right-2 flex gap-1">
                      <button
                        className="p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors shadow-lg"
                        onClick={() => setPreviewDocument({ url: doc.url, name: doc.name, type: doc.type })}
                        title="Preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors shadow-lg"
                        onClick={() => handleDownload(doc)}
                        title="Download"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        className="p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors shadow-lg"
                        onClick={() => setDocuments(documents.filter(d => d.id !== doc.id))}
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-2 bg-white border-t border-gray-200">
                      <p className="text-xs text-gray-600 truncate">{doc.name}</p>
                    </div>
                  </div>
                ))}
                <div className="relative border-2 border-dashed border-gray-300 rounded-lg">
                  <input
                    type="file"
                    accept="application/pdf,image/jpeg,image/jpg,image/png"
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          setDocuments([...documents, { id: Date.now().toString(), name: file.name, type: file.type, url: e.target?.result as string, file }]);
                        };
                        reader.readAsDataURL(file);
                      }
                      e.target.value = '';
                    }}
                  />
                  <div className="w-full h-40 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-500 font-medium">Upload Document</span>
                    <span className="text-xs text-gray-400 mt-1">PDF, JPEG, PNG</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Bridge
          </Button>
        </div>
      </div>

      {/* Document Preview Modal */}
      {previewDocument && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 truncate">{previewDocument.name}</h3>
              <div className="flex items-center gap-2">
                <button
                  className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  onClick={() => handleDownload(previewDocument)}
                  title="Download"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setPreviewDocument(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4 bg-gray-50">
              {previewDocument.type.includes('image') ? (
                <img
                  src={previewDocument.url}
                  alt={previewDocument.name}
                  className="max-w-full h-auto mx-auto"
                />
              ) : previewDocument.type === 'application/pdf' ? (
                <iframe
                  src={previewDocument.url}
                  className="w-full h-full min-h-[600px] border-0"
                  title={previewDocument.name}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <FileText className="w-16 h-16 mb-4" />
                  <p>Preview not available for this file type</p>
                  <button
                    className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    onClick={() => handleDownload(previewDocument)}
                  >
                    Download to View
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
