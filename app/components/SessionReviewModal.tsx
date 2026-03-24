import { useState } from "react";
import { X, CheckCircle, XCircle, AlertCircle, ChevronRight, Search, Image as ImageIcon, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

interface SessionData {
  id: string;
  sessionNumber: string;
  name: string;
  chainage: string;
  length: number;
  pavementType: string;
  roadClassification: "In Network" | "Not in Network";
  status: "complete" | "incomplete" | "pending";
  notInNetworkInfo?: {
    proposedRoadName: string;
    startCoordinates: string;
    endCoordinates: string;
    approximateLength: string;
    roadType: string;
    surfaceType: string;
    accessType: string;
    landUse: string;
    proposedClassification: string;
    justification: string;
    recommendation: string;
  };
  generalInfo?: {
    roadName: string;
    district: string;
    zone: string;
    surveyDate: string;
    surveyTeam: string;
    weatherCondition: string;
    trafficCondition: string;
    remarks: string;
  };
  geometry?: {
    carriagwayWidth: string;
    numberOfLanes: string;
    shoulderWidth: string;
    medianWidth: string;
    rightOfWay: string;
    designSpeed: string;
  };
  roadCondition?: Array<{
    id: string;
    chainage: string;
    subsectionCode: string;
    defectType: string;
    severity: "Low" | "Medium" | "High";
    extent: string;
    remarks: string;
    photos: string[];
  }>;
  culverts?: Array<{
    id: string;
    chainage: string;
    type: string;
    diameter: string;
    material: string;
    condition: string;
    remarks: string;
    photos: string[];
  }>;
  drains?: Array<{
    id: string;
    chainage: string;
    type: string;
    width: string;
    depth: string;
    condition: string;
    remarks: string;
    photos: string[];
  }>;
}

interface SessionReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: {
    sessionId: string;
    surveyType: string;
    roadSection: string;
  } | null;
}

export function SessionReviewModal({ isOpen, onClose, session }: SessionReviewModalProps) {
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"notInNetwork" | "general" | "geometry" | "roadCondition" | "culverts" | "drains">("general");
  const [actionType, setActionType] = useState<"approve" | "reject" | "revision" | null>(null);
  const [actionComments, setActionComments] = useState("");
  const [sessionSearchQuery, setSessionSearchQuery] = useState("");
  const [photoPreviewOpen, setPhotoPreviewOpen] = useState(false);
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Mock data for sessions based on survey type
  const sessions: SessionData[] = [
    {
      id: "s1",
      sessionNumber: "001",
      name: "N1 Highway Segment 1",
      chainage: "0+000 - 2+500",
      length: 2.5,
      pavementType: "Flexible Pavement",
      roadClassification: "In Network",
      status: "complete",
      generalInfo: {
        roadName: "N1 Highway - Northern Section",
        district: "Northern District",
        zone: "Zone A",
        surveyDate: "2026-03-12",
        surveyTeam: "Northern Survey Team",
        weatherCondition: "Clear",
        trafficCondition: "Moderate",
        remarks: "Survey completed during off-peak hours",
      },
      geometry: {
        carriagwayWidth: "7.3m",
        numberOfLanes: "2",
        shoulderWidth: "2.5m",
        medianWidth: "N/A",
        rightOfWay: "30m",
        designSpeed: "80 km/h",
      },
      roadCondition: [
        {
          id: "rc1",
          chainage: "0+100",
          subsectionCode: "A1",
          defectType: "Longitudinal Cracking",
          severity: "Medium",
          extent: "15m x 0.5m",
          remarks: "Longitudinal crack in outer wheelpath",
          photos: ["photo1.jpg", "photo2.jpg"],
        },
        {
          id: "rc2",
          chainage: "0+350",
          subsectionCode: "A2",
          defectType: "Pothole",
          severity: "High",
          extent: "0.8m x 0.6m x 75mm",
          remarks: "Deep pothole in left lane, requires immediate repair",
          photos: ["photo3.jpg"],
        },
        {
          id: "rc3",
          chainage: "0+780",
          subsectionCode: "A3",
          defectType: "Alligator Cracking",
          severity: "High",
          extent: "12m²",
          remarks: "Severe alligator cracking pattern",
          photos: ["photo4.jpg"],
        },
        {
          id: "rc4",
          chainage: "1+200",
          subsectionCode: "A4",
          defectType: "Edge Break",
          severity: "Medium",
          extent: "8m x 0.4m",
          remarks: "Edge deterioration along shoulder",
          photos: ["photo5.jpg"],
        },
        {
          id: "rc5",
          chainage: "1+650",
          subsectionCode: "A5",
          defectType: "Rutting",
          severity: "Low",
          extent: "25m (15mm depth)",
          remarks: "Minor rutting in wheelpath",
          photos: ["photo6.jpg"],
        },
        {
          id: "rc6",
          chainage: "2+100",
          subsectionCode: "A6",
          defectType: "Patching",
          severity: "Low",
          extent: "3m x 2m",
          remarks: "Previous patch in good condition",
          photos: ["photo7.jpg"],
        },
      ],
      culverts: [
        {
          id: "c1",
          chainage: "0+450",
          type: "Box Culvert",
          diameter: "1.5m x 1.5m",
          material: "Concrete",
          condition: "Good",
          remarks: "No signs of deterioration",
          photos: ["culvert1.jpg"],
        },
        {
          id: "c2",
          chainage: "1+200",
          type: "Pipe Culvert",
          diameter: "900mm",
          material: "Concrete",
          condition: "Fair",
          remarks: "Minor cracks observed",
          photos: ["culvert2.jpg"],
        },
      ],
      drains: [
        {
          id: "d1",
          chainage: "0+100",
          type: "V-Drain",
          width: "0.5m",
          depth: "0.6m",
          condition: "Good",
          remarks: "Clear of debris",
          photos: ["drain1.jpg"],
        },
        {
          id: "d2",
          chainage: "0+800",
          type: "U-Drain",
          width: "0.6m",
          depth: "0.8m",
          condition: "Fair",
          remarks: "Partial blockage",
          photos: ["drain2.jpg"],
        },
        {
          id: "d3",
          chainage: "1+500",
          type: "V-Drain",
          width: "0.5m",
          depth: "0.6m",
          condition: "Poor",
          remarks: "Heavy siltation",
          photos: ["drain3.jpg"],
        },
      ],
    },
    {
      id: "s2",
      sessionNumber: "002",
      name: "N1 Highway Segment 2",
      chainage: "2+500 - 5+000",
      length: 2.5,
      pavementType: "Flexible Pavement",
      roadClassification: "In Network",
      status: "complete",
      generalInfo: {
        roadName: "N1 Highway - Northern Section",
        district: "Northern District",
        zone: "Zone A",
        surveyDate: "2026-03-12",
        surveyTeam: "Northern Survey Team",
        weatherCondition: "Clear",
        trafficCondition: "Light",
        remarks: "Good survey conditions",
      },
      geometry: {
        carriagwayWidth: "7.3m",
        numberOfLanes: "2",
        shoulderWidth: "2.5m",
        medianWidth: "N/A",
        rightOfWay: "30m",
        designSpeed: "80 km/h",
      },
      culverts: [
        {
          id: "c3",
          chainage: "3+100",
          type: "Box Culvert",
          diameter: "2.0m x 2.0m",
          material: "Concrete",
          condition: "Good",
          remarks: "Recently rehabilitated",
          photos: ["culvert3.jpg"],
        },
      ],
      drains: [
        {
          id: "d4",
          chainage: "2+700",
          type: "U-Drain",
          width: "0.6m",
          depth: "0.8m",
          condition: "Good",
          remarks: "Well maintained",
          photos: ["drain4.jpg"],
        },
        {
          id: "d5",
          chainage: "3+500",
          type: "V-Drain",
          width: "0.5m",
          depth: "0.6m",
          condition: "Good",
          remarks: "No issues",
          photos: ["drain5.jpg"],
        },
      ],
    },
    {
      id: "s3",
      sessionNumber: "003",
      name: "N1 Highway Segment 3",
      chainage: "5+000 - 7+500",
      length: 2.5,
      pavementType: "Flexible Pavement",
      roadClassification: "In Network",
      status: "incomplete",
      generalInfo: {
        roadName: "N1 Highway - Northern Section",
        district: "Northern District",
        zone: "Zone A",
        surveyDate: "2026-03-12",
        surveyTeam: "Northern Survey Team",
        weatherCondition: "Overcast",
        trafficCondition: "Heavy",
        remarks: "Survey interrupted due to traffic",
      },
      geometry: {
        carriagwayWidth: "7.3m",
        numberOfLanes: "2",
        shoulderWidth: "2.5m",
        medianWidth: "N/A",
        rightOfWay: "30m",
        designSpeed: "80 km/h",
      },
      culverts: [],
      drains: [],
    },
    {
      id: "s4",
      sessionNumber: "004",
      name: "Local Access Road",
      chainage: "0+000 - 1+200",
      length: 1.2,
      pavementType: "Flexible Pavement",
      roadClassification: "Not in Network",
      status: "complete",
      notInNetworkInfo: {
        proposedRoadName: "Township Access Road",
        startCoordinates: "0+000",
        endCoordinates: "1+200",
        approximateLength: "1.2 km",
        roadType: "Local Access Road",
        surfaceType: "Flexible Pavement",
        accessType: "Private",
        landUse: "Residential",
        proposedClassification: "Not in Network",
        justification: "New road identified during survey - not in existing network database",
        recommendation: "Add to network database for future reference",
      },
      geometry: {
        carriagwayWidth: "5.5m",
        numberOfLanes: "1",
        shoulderWidth: "1.0m",
        medianWidth: "N/A",
        rightOfWay: "15m",
        designSpeed: "40 km/h",
      },
      roadCondition: [
        {
          id: "rc7",
          chainage: "0+200",
          subsectionCode: "B1",
          defectType: "Transverse Cracking",
          severity: "Low",
          extent: "6m x 0.3m",
          remarks: "Minor transverse crack",
          photos: ["photo8.jpg"],
        },
        {
          id: "rc8",
          chainage: "0+650",
          subsectionCode: "B2",
          defectType: "Bleeding",
          severity: "Medium",
          extent: "10m²",
          remarks: "Asphalt bleeding in localized area",
          photos: ["photo9.jpg"],
        },
      ],
      culverts: [
        {
          id: "c4",
          chainage: "0+500",
          type: "Pipe Culvert",
          diameter: "600mm",
          material: "Concrete",
          condition: "Good",
          remarks: "New installation",
          photos: ["culvert4.jpg"],
        },
      ],
      drains: [
        {
          id: "d6",
          chainage: "0+300",
          type: "V-Drain",
          width: "0.4m",
          depth: "0.5m",
          condition: "Good",
          remarks: "Recently constructed",
          photos: ["drain6.jpg"],
        },
      ],
    },
  ];

  const currentSession = sessions.find((s) => s.id === selectedSession);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "complete":
        return <Badge className="bg-green-500 text-white">Complete</Badge>;
      case "incomplete":
        return <Badge className="bg-yellow-500 text-white">Incomplete</Badge>;
      case "pending":
        return <Badge className="bg-gray-500 text-white">Pending</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const handleAction = (action: "approve" | "reject" | "revision") => {
    setActionType(action);
  };

  const handleSubmitAction = () => {
    // Handle the submission logic here
    console.log(`Action: ${actionType}, Comments: ${actionComments}`);
    setActionType(null);
    setActionComments("");
    onClose();
  };

  const handleCancelAction = () => {
    setActionType(null);
    setActionComments("");
  };

  const handlePhotoPreview = (photos: string[], index: number) => {
    setSelectedPhotos(photos);
    setCurrentPhotoIndex(index);
    setPhotoPreviewOpen(true);
  };

  const handleNextPhoto = () => {
    if (currentPhotoIndex < selectedPhotos.length - 1) {
      setCurrentPhotoIndex(currentPhotoIndex + 1);
    }
  };

  const handlePrevPhoto = () => {
    if (currentPhotoIndex > 0) {
      setCurrentPhotoIndex(currentPhotoIndex - 1);
    }
  };

  const handleClosePhotoPreview = () => {
    setPhotoPreviewOpen(false);
    setSelectedPhotos([]);
    setCurrentPhotoIndex(0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-7xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700">
          <div>
            <h2 className="text-xl font-semibold text-white">Session Review - {session?.surveyType}</h2>
            <p className="text-sm text-blue-100 mt-1">
              Session ID: {session?.sessionId} | Road Link: {session?.roadSection}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-800 rounded-full p-1 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* Left Panel - Session List */}
          <div className="w-2/5 border-r bg-gray-50 overflow-y-auto">
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Survey Sessions</h3>
              <div className="space-y-2">
                <div className="relative mb-3">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <Input
                    placeholder="Search sessions..."
                    value={sessionSearchQuery}
                    onChange={(e) => setSessionSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                {sessions
                  .filter((session) => {
                    const searchLower = sessionSearchQuery.toLowerCase();
                    return (
                      session.name.toLowerCase().includes(searchLower) ||
                      session.sessionNumber.toLowerCase().includes(searchLower) ||
                      session.chainage.toLowerCase().includes(searchLower) ||
                      session.pavementType.toLowerCase().includes(searchLower) ||
                      session.roadClassification.toLowerCase().includes(searchLower) ||
                      session.status.toLowerCase().includes(searchLower)
                    );
                  })
                  .map((session) => (
                    <div
                      key={session.id}
                      onClick={() => setSelectedSession(session.id)}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedSession === session.id
                          ? "bg-blue-50 border-blue-300 shadow-sm"
                          : "bg-white border-gray-200 hover:border-blue-200 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-gray-900">Session {session.sessionNumber}</p>
                          <p className="text-sm text-gray-600 mt-1">{session.name}</p>
                        </div>
                        <ChevronRight
                          className={`w-5 h-5 transition-transform ${
                            selectedSession === session.id ? "text-blue-600" : "text-gray-400"
                          }`}
                        />
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Chainage:</span>
                          <span className="text-gray-900 font-medium">{session.chainage}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Length:</span>
                          <span className="text-gray-900 font-medium">{session.length} km</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Pavement:</span>
                          <span className="text-gray-900 font-medium">{session.pavementType}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Road Classification:</span>
                          <Badge
                            variant="outline"
                            className={
                              session.roadClassification === "In Network"
                                ? "bg-blue-500/10 text-blue-700 border-blue-500/20"
                                : "bg-red-500/10 text-red-700 border-red-500/20"
                            }
                          >
                            {session.roadClassification}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-gray-600">Status:</span>
                          {getStatusBadge(session.status)}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Session Details */}
          <div className="flex-1 overflow-y-auto">
            {currentSession ? (
              <div className="p-6">
                {/* Session Header */}
                <div className="mb-6 pb-4 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Session {currentSession.sessionNumber} - {currentSession.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Review and validate survey data before approval
                  </p>
                </div>

                {/* Tabs */}
                <div className="flex border-b mb-6">
                  {currentSession.roadClassification === "Not in Network" && (
                    <button
                      onClick={() => setActiveTab("notInNetwork")}
                      className={`px-4 py-2 font-medium text-sm transition-colors ${
                        activeTab === "notInNetwork"
                          ? "border-b-2 border-blue-600 text-blue-600"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      Not in Network Information
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab("general")}
                    className={`px-4 py-2 font-medium text-sm transition-colors ${
                      activeTab === "general"
                        ? "border-b-2 border-blue-600 text-blue-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    General Information
                  </button>
                  <button
                    onClick={() => setActiveTab("geometry")}
                    className={`px-4 py-2 font-medium text-sm transition-colors ${
                      activeTab === "geometry"
                        ? "border-b-2 border-blue-600 text-blue-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Geometry
                  </button>
                  <button
                    onClick={() => setActiveTab("roadCondition")}
                    className={`px-4 py-2 font-medium text-sm transition-colors ${
                      activeTab === "roadCondition"
                        ? "border-b-2 border-blue-600 text-blue-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Surface Defects ({currentSession.roadCondition?.length || 0})
                  </button>
                  <button
                    onClick={() => setActiveTab("culverts")}
                    className={`px-4 py-2 font-medium text-sm transition-colors ${
                      activeTab === "culverts"
                        ? "border-b-2 border-blue-600 text-blue-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Culverts ({currentSession.culverts?.length || 0})
                  </button>
                  <button
                    onClick={() => setActiveTab("drains")}
                    className={`px-4 py-2 font-medium text-sm transition-colors ${
                      activeTab === "drains"
                        ? "border-b-2 border-blue-600 text-blue-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Drains ({currentSession.drains?.length || 0})
                  </button>
                </div>

                {/* Tab Content */}
                <div className="space-y-4">
                  {/* Not in Network Information Tab */}
                  {activeTab === "notInNetwork" && currentSession.notInNetworkInfo && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Proposed Road Name</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.proposedRoadName}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Start Coordinates</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.startCoordinates}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">End Coordinates</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.endCoordinates}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Approximate Length</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.approximateLength}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Road Type</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.roadType}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Surface Type</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.surfaceType}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Access Type</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.accessType}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Land Use</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.landUse}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-gray-700">Proposed Classification</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.proposedClassification}
                          </p>
                        </div>
                        <div className="col-span-2">
                          <Label className="text-sm font-medium text-gray-700">Justification</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.justification}
                          </p>
                        </div>
                        <div className="col-span-2">
                          <Label className="text-sm font-medium text-gray-700">Recommendation</Label>
                          <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                            {currentSession.notInNetworkInfo.recommendation}
                          </p>
                        </div>
                      </div>
                      
                      {/* View on Map Button */}
                      <div className="flex justify-center pt-4 border-t">
                        <Button
                          onClick={() => {
                            // In a real app, this would open the GIS map with the road location
                            console.log("Opening map for:", currentSession.notInNetworkInfo?.proposedRoadName);
                          }}
                          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800"
                        >
                          <MapPin className="w-4 h-4 mr-2" />
                          View on Map
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* General Information Tab */}
                  {activeTab === "general" && currentSession.generalInfo && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Road Name</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.generalInfo.roadName}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">District</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.generalInfo.district}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Zone</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.generalInfo.zone}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Survey Date</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.generalInfo.surveyDate}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Survey Team</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.generalInfo.surveyTeam}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Weather Condition</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.generalInfo.weatherCondition}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Traffic Condition</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.generalInfo.trafficCondition}
                        </p>
                      </div>
                      <div className="col-span-2">
                        <Label className="text-sm font-medium text-gray-700">Remarks</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.generalInfo.remarks}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Geometry Tab */}
                  {activeTab === "geometry" && currentSession.geometry && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Carriageway Width</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.geometry.carriagwayWidth}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Number of Lanes</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.geometry.numberOfLanes}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Shoulder Width</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.geometry.shoulderWidth}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Median Width</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.geometry.medianWidth}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Right of Way</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.geometry.rightOfWay}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Design Speed</Label>
                        <p className="mt-1 text-sm text-gray-900 p-2 bg-gray-50 rounded border">
                          {currentSession.geometry.designSpeed}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Road Condition Tab */}
                  {activeTab === "roadCondition" && (
                    <div>
                      {currentSession.roadCondition && currentSession.roadCondition.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b bg-gray-50">
                                <th className="text-left p-3 font-medium text-sm">Subsection</th>
                                <th className="text-left p-3 font-medium text-sm">Chainage</th>
                                <th className="text-left p-3 font-medium text-sm">Defect Type</th>
                                <th className="text-left p-3 font-medium text-sm">Severity</th>
                                <th className="text-left p-3 font-medium text-sm">Extent</th>
                                <th className="text-left p-3 font-medium text-sm">Photos</th>
                                <th className="text-left p-3 font-medium text-sm">Remarks</th>
                              </tr>
                            </thead>
                            <tbody>
                              {currentSession.roadCondition.map((condition) => (
                                <tr key={condition.id} className="border-b hover:bg-gray-50">
                                  <td className="p-3 text-sm font-medium text-blue-600">{condition.subsectionCode}</td>
                                  <td className="p-3 text-sm">{condition.chainage}</td>
                                  <td className="p-3 text-sm">{condition.defectType}</td>
                                  <td className="p-3 text-sm">
                                    <Badge
                                      className={
                                        condition.severity === "Low"
                                          ? "bg-green-500 text-white"
                                          : condition.severity === "Medium"
                                          ? "bg-yellow-500 text-white"
                                          : "bg-red-500 text-white"
                                      }
                                    >
                                      {condition.severity}
                                    </Badge>
                                  </td>
                                  <td className="p-3 text-sm">{condition.extent}</td>
                                  <td className="p-3 text-sm">
                                    <button
                                      onClick={() => handlePhotoPreview(condition.photos, 0)}
                                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                                    >
                                      <ImageIcon className="w-4 h-4" />
                                      <span>({condition.photos.length})</span>
                                    </button>
                                  </td>
                                  <td className="p-3 text-sm">{condition.remarks}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <p>No road conditions recorded for this session</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Culverts Tab */}
                  {activeTab === "culverts" && (
                    <div>
                      {currentSession.culverts && currentSession.culverts.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b bg-gray-50">
                                <th className="text-left p-3 font-medium text-sm">Chainage</th>
                                <th className="text-left p-3 font-medium text-sm">Type</th>
                                <th className="text-left p-3 font-medium text-sm">Diameter/Size</th>
                                <th className="text-left p-3 font-medium text-sm">Material</th>
                                <th className="text-left p-3 font-medium text-sm">Condition</th>
                                <th className="text-left p-3 font-medium text-sm">Photos</th>
                                <th className="text-left p-3 font-medium text-sm">Remarks</th>
                              </tr>
                            </thead>
                            <tbody>
                              {currentSession.culverts.map((culvert) => (
                                <tr key={culvert.id} className="border-b hover:bg-gray-50">
                                  <td className="p-3 text-sm">{culvert.chainage}</td>
                                  <td className="p-3 text-sm">{culvert.type}</td>
                                  <td className="p-3 text-sm">{culvert.diameter}</td>
                                  <td className="p-3 text-sm">{culvert.material}</td>
                                  <td className="p-3 text-sm">
                                    <Badge
                                      className={
                                        culvert.condition === "Good"
                                          ? "bg-green-500 text-white"
                                          : culvert.condition === "Fair"
                                          ? "bg-yellow-500 text-white"
                                          : "bg-red-500 text-white"
                                      }
                                    >
                                      {culvert.condition}
                                    </Badge>
                                  </td>
                                  <td className="p-3 text-sm">
                                    <button
                                      onClick={() => handlePhotoPreview(culvert.photos, 0)}
                                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                                    >
                                      <ImageIcon className="w-4 h-4" />
                                      <span>({culvert.photos.length})</span>
                                    </button>
                                  </td>
                                  <td className="p-3 text-sm">{culvert.remarks}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <p>No culverts recorded for this session</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Drains Tab */}
                  {activeTab === "drains" && (
                    <div>
                      {currentSession.drains && currentSession.drains.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b bg-gray-50">
                                <th className="text-left p-3 font-medium text-sm">Chainage</th>
                                <th className="text-left p-3 font-medium text-sm">Type</th>
                                <th className="text-left p-3 font-medium text-sm">Width</th>
                                <th className="text-left p-3 font-medium text-sm">Depth</th>
                                <th className="text-left p-3 font-medium text-sm">Condition</th>
                                <th className="text-left p-3 font-medium text-sm">Photos</th>
                                <th className="text-left p-3 font-medium text-sm">Remarks</th>
                              </tr>
                            </thead>
                            <tbody>
                              {currentSession.drains.map((drain) => (
                                <tr key={drain.id} className="border-b hover:bg-gray-50">
                                  <td className="p-3 text-sm">{drain.chainage}</td>
                                  <td className="p-3 text-sm">{drain.type}</td>
                                  <td className="p-3 text-sm">{drain.width}</td>
                                  <td className="p-3 text-sm">{drain.depth}</td>
                                  <td className="p-3 text-sm">
                                    <Badge
                                      className={
                                        drain.condition === "Good"
                                          ? "bg-green-500 text-white"
                                          : drain.condition === "Fair"
                                          ? "bg-yellow-500 text-white"
                                          : "bg-red-500 text-white"
                                      }
                                    >
                                      {drain.condition}
                                    </Badge>
                                  </td>
                                  <td className="p-3 text-sm">
                                    <button
                                      onClick={() => handlePhotoPreview(drain.photos, 0)}
                                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                                    >
                                      <ImageIcon className="w-4 h-4" />
                                      <span>({drain.photos.length})</span>
                                    </button>
                                  </td>
                                  <td className="p-3 text-sm">{drain.remarks}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <p>No drains recorded for this session</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <ChevronRight className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Select a session from the list to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Modal */}
        {actionType && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-md p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {actionType === "approve" && "Approve Session"}
                  {actionType === "reject" && "Reject Session"}
                  {actionType === "revision" && "Request Revision"}
                </h3>
                <button
                  onClick={handleCancelAction}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mb-4">
                <Label className="text-sm font-medium text-gray-700">Comments</Label>
                <Textarea
                  placeholder={
                    actionType === "approve"
                      ? "Add any approval notes (optional)"
                      : actionType === "reject"
                      ? "Please provide reason for rejection"
                      : "Specify required revisions"
                  }
                  value={actionComments}
                  onChange={(e) => setActionComments(e.target.value)}
                  className="mt-2"
                  rows={4}
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={handleCancelAction}>
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmitAction}
                  className={
                    actionType === "approve"
                      ? "bg-green-600 hover:bg-green-700"
                      : actionType === "reject"
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-yellow-600 hover:bg-yellow-700"
                  }
                >
                  {actionType === "approve" && "Approve"}
                  {actionType === "reject" && "Reject"}
                  {actionType === "revision" && "Request Revision"}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Footer - Action Buttons */}
        {currentSession && !actionType && (
          <div className="px-6 py-4 border-t bg-gray-50 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Reviewing Session {currentSession.sessionNumber} of {sessions.length}
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => handleAction("revision")}
                className="border-yellow-600 text-yellow-600 hover:bg-yellow-50"
              >
                <AlertCircle className="w-4 h-4 mr-2" />
                Request Revision
              </Button>
              <Button
                variant="outline"
                onClick={() => handleAction("reject")}
                className="border-red-600 text-red-600 hover:bg-red-50"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </Button>
              <Button
                onClick={() => handleAction("approve")}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Photo Preview Modal */}
      {photoPreviewOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60] p-4">
          <div className="relative w-full max-w-4xl">
            {/* Close button */}
            <button
              onClick={handleClosePhotoPreview}
              className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full p-2 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation buttons */}
            {selectedPhotos.length > 1 && (
              <>
                <button
                  onClick={handlePrevPhoto}
                  disabled={currentPhotoIndex === 0}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed rounded-full p-3 transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white transform rotate-180" />
                </button>
                <button
                  onClick={handleNextPhoto}
                  disabled={currentPhotoIndex === selectedPhotos.length - 1}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed rounded-full p-3 transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}

            {/* Photo display */}
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center justify-center min-h-[400px] max-h-[70vh]">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Placeholder for photo - using a gray box with photo info */}
                  <div className="bg-gray-800 rounded-lg w-full h-[500px] flex flex-col items-center justify-center">
                    <ImageIcon className="w-24 h-24 text-gray-600 mb-4" />
                    <p className="text-white text-lg mb-2">Photo Preview</p>
                    <p className="text-gray-400 text-sm">{selectedPhotos[currentPhotoIndex]}</p>
                  </div>
                </div>
              </div>
              
              {/* Photo counter */}
              {selectedPhotos.length > 1 && (
                <div className="mt-4 text-center">
                  <span className="text-white text-sm">
                    Photo {currentPhotoIndex + 1} of {selectedPhotos.length}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
