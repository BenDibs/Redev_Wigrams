import { useState } from "react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Construction,
  Filter,
  Download
} from "lucide-react";
import { cn } from "../ui/utils";
import { BridgeAddModal } from "./BridgeAddModal";
import { toast } from "react-toastify";

interface Bridge {
  id: string;
  name: string;
  roadName: string;
  routeNumber: string;
  region: string;
  district: string;
  startChainage: number;
  endChainage: number;
  latitude: number;
  longitude: number;
  bridgeType: string;
  yearConstructed: number;
  functionalClass: string;
}

const mockBridges: Bridge[] = [
  {
    id: "BRG-001",
    name: "Tema Motorway Bridge",
    roadName: "Accra-Tema Motorway",
    routeNumber: "N1",
    region: "Greater Accra",
    district: "Tema Metropolitan",
    startChainage: 12.5,
    endChainage: 12.8,
    latitude: 5.6692,
    longitude: -0.0167,
    bridgeType: "Concrete Beam",
    yearConstructed: 1985,
    functionalClass: "Principal Arterial"
  },
  {
    id: "BRG-002",
    name: "Mallam Junction Overpass",
    roadName: "N1 Highway",
    routeNumber: "N1",
    region: "Greater Accra",
    district: "Weija-Gbawe",
    startChainage: 8.2,
    endChainage: 8.4,
    latitude: 5.5892,
    longitude: -0.2867,
    bridgeType: "Steel Composite",
    yearConstructed: 2012,
    functionalClass: "Principal Arterial"
  },
  {
    id: "BRG-003",
    name: "Achimota Flyover",
    roadName: "George Walker Bush Highway",
    routeNumber: "N4",
    region: "Greater Accra",
    district: "Accra Metropolitan",
    startChainage: 15.8,
    endChainage: 16.2,
    latitude: 5.6333,
    longitude: -0.2167,
    bridgeType: "Concrete Box Girder",
    yearConstructed: 2018,
    functionalClass: "Principal Arterial"
  },
  {
    id: "BRG-004",
    name: "Kasoa Toll Bridge",
    roadName: "Accra-Cape Coast Highway",
    routeNumber: "N1",
    region: "Central",
    district: "Awutu Senya East",
    startChainage: 32.1,
    endChainage: 32.4,
    latitude: 5.5333,
    longitude: -0.4167,
    bridgeType: "Concrete Beam",
    yearConstructed: 2005,
    functionalClass: "Principal Arterial"
  },
  {
    id: "BRG-005",
    name: "Pokuase Bridge",
    roadName: "Pokuase-Amasaman Road",
    routeNumber: "R12",
    region: "Greater Accra",
    district: "Ga West",
    startChainage: 5.4,
    endChainage: 5.6,
    latitude: 5.7167,
    longitude: -0.2833,
    bridgeType: "Steel Truss",
    yearConstructed: 1998,
    functionalClass: "Minor Arterial"
  }
];

export function BridgeInventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredBridges = mockBridges.filter(bridge =>
    bridge.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bridge.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bridge.roadName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddBridge = (bridgeData: any) => {
    // Handle adding the bridge to the list
    toast.success("Bridge added successfully");
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bridge Inventory</h1>
          <p className="text-gray-600 mt-1">Comprehensive bridge asset inventory and management</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            className={cn(
              "flex items-center gap-2 pb-4 border-b-2 transition-colors border-blue-600 text-blue-600"
            )}
          >
            <Construction className="w-5 h-5" />
            <span className="font-medium">Bridge Register</span>
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {/* Search and Actions */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search by Bridge ID, Name, or Road..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsAddModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Bridge
            </Button>
          </div>
        </div>

        {/* Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bridge ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bridge Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Road Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Route</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Region</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">District</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bridge Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Year Built</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBridges.map((bridge) => (
                  <tr 
                    key={bridge.id} 
                    className="border-b border-gray-100 hover:bg-blue-50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm font-medium text-blue-600">{bridge.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{bridge.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{bridge.roadName}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{bridge.routeNumber}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{bridge.region}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{bridge.district}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{bridge.bridgeType}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{bridge.yearConstructed}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button 
                          className="p-1 hover:bg-blue-100 rounded transition-colors"
                        >
                          <Eye className="w-4 h-4 text-blue-600" />
                        </button>
                        <button 
                          className="p-1 hover:bg-blue-100 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-red-100 rounded transition-colors">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="text-sm text-gray-600">Total Bridges</div>
            <div className="text-2xl font-bold text-gray-900">{mockBridges.length}</div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
            <div className="text-sm text-gray-600">Regions Covered</div>
            <div className="text-2xl font-bold text-gray-900">2</div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
            <div className="text-sm text-gray-600">Average Age</div>
            <div className="text-2xl font-bold text-gray-900">21 years</div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-amber-50 to-amber-100">
            <div className="text-sm text-gray-600">Newest Bridge</div>
            <div className="text-2xl font-bold text-gray-900">2018</div>
          </Card>
        </div>
      </div>

      {/* Add Bridge Modal */}
      <BridgeAddModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSave={handleAddBridge} 
      />
    </div>
  );
}
