// Mock data for Network Management System

export interface Boundary {
  id: string;
  name: string;
  type: "region" | "district" | "municipal";
  parent?: string;
  area: string;
  population?: string;
  routeCount: number;
}

export interface RoadRoute {
  id: string;
  routeCode: string;
  name: string;
  type: string;
  startLocation: string;
  endLocation: string;
  region: string;
  classification: string;
  totalLength: string;
  linkCount: number;
  status: "active" | "under-construction" | "planned";
}

export interface RoadLink {
  id: string;
  linkCode: string;
  routeId: string;
  routeName: string;
  startChainage: string;
  endChainage: string;
  length: string;
  lanes?: number;
  sectionCount: number;
  status: "Active" | "Merged" | "Split";
  mergeHistory?: Array<{ date: string; action: string; links: string[] }>;
}

export interface LinkSection {
  id: string;
  sectionCode: string;
  linkId: string;
  linkCode?: string;
  routeName?: string;
  startChainage: string;
  endChainage: string;
  length: string;
  width?: string;
  culverts?: number;
  drains?: number;
  bridges?: number;
  surfaceType: string;
  subsectionCount: number;
  lastSurvey: string;
}

export interface Subsection {
  id: string;
  subsectionCode: string;
  sectionId: string;
  sectionCode?: string;
  linkCode?: string;
  routeName?: string;
  startChainage: string;
  endChainage: string;
  length: string;
  surfaceType: string;
  visualInspection: string;
  iri: string;
  lastInspection: string;
  lastMaintenance: string;
  rating: "Good" | "Fair" | "Poor";
}

export interface MergeSplitOperation {
  id: string;
  operationType: "merge" | "split";
  date: string;
  sourceLinks: string[];
  targetLinks: string[];
  reason: string;
  status: "pending" | "approved" | "completed";
  approvedBy?: string;
}

export interface Defect {
  id: string;
  subsectionId: string;
  defectType: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  rating: 1 | 2 | 3 | 4 | 5;
  chainage: string;
  dimension: string;
  quantity: string;
  description: string;
  surveyPeriod: string;
  surveyDate: string;
  inspector: string;
  imageCount: number;
  status: "Open" | "Under Repair" | "Resolved";
}

export interface MaintenanceRecord {
  id: string;
  subsectionId: string;
  date: string;
  maintenanceType: "Preventive" | "Corrective" | "Routine" | "Emergency";
  workDescription: string;
  workPerformed: string;
  contractor: string;
  supervisor?: string;
  cost: number;
  status: "Completed" | "In Progress" | "Scheduled" | "Cancelled";
  remarks?: string;
}

export interface SurveyRecord {
  id: string;
  sectionId: string;
  surveyDate: string;
  surveyType: "Visual Inspection" | "IRI Survey" | "Structural Assessment" | "Condition Survey" | "Roughness Survey";
  surveyName: string;
  surveyPeriod?: string;
  surveyor: string;
  certifiedBy?: string;
  overallCondition?: "Excellent" | "Good" | "Fair" | "Poor" | "Failed";
  findings: string;
  keyMetrics?: Record<string, string>;
  recommendations?: string;
}

// Ghana administrative boundary data (hierarchical: Region > District > Municipal Assembly)
export const boundaries: Boundary[] = [
  // Greater Accra Region
  {
    id: "REG-01",
    name: "Greater Accra Region",
    type: "region",
    area: "3,245 km²",
    population: "5.4M",
    routeCount: 85
  },
  {
    id: "DIS-01-01",
    name: "Accra Metropolitan District",
    type: "district",
    parent: "REG-01",
    area: "173 km²",
    population: "2.3M",
    routeCount: 35
  },
  {
    id: "MUN-01-01-01",
    name: "Accra Metropolitan Assembly",
    type: "municipal",
    parent: "DIS-01-01",
    area: "173 km²",
    population: "2.3M",
    routeCount: 35
  },
  {
    id: "DIS-01-02",
    name: "Tema Metropolitan District",
    type: "district",
    parent: "REG-01",
    area: "295 km²",
    population: "380K",
    routeCount: 22
  },
  {
    id: "MUN-01-02-01",
    name: "Tema Metropolitan Assembly",
    type: "municipal",
    parent: "DIS-01-02",
    area: "295 km²",
    population: "380K",
    routeCount: 22
  },
  {
    id: "DIS-01-03",
    name: "Ga East Municipal District",
    type: "district",
    parent: "REG-01",
    area: "166 km²",
    population: "259K",
    routeCount: 15
  },
  {
    id: "MUN-01-03-01",
    name: "Ga East Municipal Assembly",
    type: "municipal",
    parent: "DIS-01-03",
    area: "166 km²",
    population: "259K",
    routeCount: 15
  },
  {
    id: "DIS-01-04",
    name: "Ga West Municipal District",
    type: "district",
    parent: "REG-01",
    area: "304 km²",
    population: "262K",
    routeCount: 13
  },
  {
    id: "MUN-01-04-01",
    name: "Ga West Municipal Assembly",
    type: "municipal",
    parent: "DIS-01-04",
    area: "304 km²",
    population: "262K",
    routeCount: 13
  },

  // Ashanti Region
  {
    id: "REG-02",
    name: "Ashanti Region",
    type: "region",
    area: "24,389 km²",
    population: "5.8M",
    routeCount: 120
  },
  {
    id: "DIS-02-01",
    name: "Kumasi Metropolitan District",
    type: "district",
    parent: "REG-02",
    area: "254 km²",
    population: "2.6M",
    routeCount: 45
  },
  {
    id: "MUN-02-01-01",
    name: "Kumasi Metropolitan Assembly",
    type: "municipal",
    parent: "DIS-02-01",
    area: "254 km²",
    population: "2.6M",
    routeCount: 45
  },
  {
    id: "DIS-02-02",
    name: "Obuasi Municipal District",
    type: "district",
    parent: "REG-02",
    area: "162 km²",
    population: "175K",
    routeCount: 18
  },
  {
    id: "MUN-02-02-01",
    name: "Obuasi Municipal Assembly",
    type: "municipal",
    parent: "DIS-02-02",
    area: "162 km²",
    population: "175K",
    routeCount: 18
  },
  {
    id: "DIS-02-03",
    name: "Ejisu-Juaben Municipal District",
    type: "district",
    parent: "REG-02",
    area: "637 km²",
    population: "143K",
    routeCount: 22
  },
  {
    id: "MUN-02-03-01",
    name: "Ejisu-Juaben Municipal Assembly",
    type: "municipal",
    parent: "DIS-02-03",
    area: "637 km²",
    population: "143K",
    routeCount: 22
  },
  {
    id: "DIS-02-04",
    name: "Asokore Mampong Municipal District",
    type: "district",
    parent: "REG-02",
    area: "96 km²",
    population: "155K",
    routeCount: 12
  },
  {
    id: "MUN-02-04-01",
    name: "Asokore Mampong Municipal Assembly",
    type: "municipal",
    parent: "DIS-02-04",
    area: "96 km²",
    population: "155K",
    routeCount: 12
  },

  // Eastern Region
  {
    id: "REG-03",
    name: "Eastern Region",
    type: "region",
    area: "19,323 km²",
    population: "2.9M",
    routeCount: 95
  },
  {
    id: "DIS-03-01",
    name: "New Juaben Municipal District",
    type: "district",
    parent: "REG-03",
    area: "110 km²",
    population: "183K",
    routeCount: 25
  },
  {
    id: "MUN-03-01-01",
    name: "New Juaben Municipal Assembly",
    type: "municipal",
    parent: "DIS-03-01",
    area: "110 km²",
    population: "183K",
    routeCount: 25
  },
  {
    id: "DIS-03-02",
    name: "Akuapem North District",
    type: "district",
    parent: "REG-03",
    area: "563 km²",
    population: "108K",
    routeCount: 18
  },
  {
    id: "MUN-03-02-01",
    name: "Akuapem North Municipal Assembly",
    type: "municipal",
    parent: "DIS-03-02",
    area: "563 km²",
    population: "108K",
    routeCount: 18
  },

  // Western Region
  {
    id: "REG-04",
    name: "Western Region",
    type: "region",
    area: "23,921 km²",
    population: "2.6M",
    routeCount: 78
  },
  {
    id: "DIS-04-01",
    name: "Sekondi-Takoradi Metropolitan District",
    type: "district",
    parent: "REG-04",
    area: "385 km²",
    population: "559K",
    routeCount: 32
  },
  {
    id: "MUN-04-01-01",
    name: "Sekondi-Takoradi Metropolitan Assembly",
    type: "municipal",
    parent: "DIS-04-01",
    area: "385 km²",
    population: "559K",
    routeCount: 32
  },
  {
    id: "DIS-04-02",
    name: "Shama District",
    type: "district",
    parent: "REG-04",
    area: "424 km²",
    population: "88K",
    routeCount: 15
  },
  {
    id: "MUN-04-02-01",
    name: "Shama District Assembly",
    type: "municipal",
    parent: "DIS-04-02",
    area: "424 km²",
    population: "88K",
    routeCount: 15
  },

  // Central Region
  {
    id: "REG-05",
    name: "Central Region",
    type: "region",
    area: "9,826 km²",
    population: "2.9M",
    routeCount: 82
  },
  {
    id: "DIS-05-01",
    name: "Cape Coast Metropolitan District",
    type: "district",
    parent: "REG-05",
    area: "122 km²",
    population: "227K",
    routeCount: 28
  },
  {
    id: "MUN-05-01-01",
    name: "Cape Coast Metropolitan Assembly",
    type: "municipal",
    parent: "DIS-05-01",
    area: "122 km²",
    population: "227K",
    routeCount: 28
  },

  // Northern Region
  {
    id: "REG-06",
    name: "Northern Region",
    type: "region",
    area: "70,384 km²",
    population: "2.8M",
    routeCount: 105
  },
  {
    id: "DIS-06-01",
    name: "Tamale Metropolitan District",
    type: "district",
    parent: "REG-06",
    area: "750 km²",
    population: "371K",
    routeCount: 38
  },
  {
    id: "MUN-06-01-01",
    name: "Tamale Metropolitan Assembly",
    type: "municipal",
    parent: "DIS-06-01",
    area: "750 km²",
    population: "371K",
    routeCount: 38
  }
];

// Mock route data
export const routes: RoadRoute[] = [
  {
    id: "RT-001",
    routeCode: "NH-101",
    name: "National Highway 101",
    type: "Highway",
    startLocation: "Accra",
    endLocation: "Kumasi",
    region: "REG-01",
    classification: "National Highway",
    totalLength: "125 km",
    linkCount: 8,
    status: "active"
  },
  {
    id: "RT-002",
    routeCode: "SH-205",
    name: "State Highway 205",
    type: "Highway",
    startLocation: "Accra",
    endLocation: "Tema",
    region: "REG-01",
    classification: "State Highway",
    totalLength: "78 km",
    linkCount: 5,
    status: "active"
  },
  {
    id: "RT-003",
    routeCode: "MDR-330",
    name: "Main District Road 330",
    type: "Road",
    startLocation: "Kumasi",
    endLocation: "Obuasi",
    region: "REG-02",
    classification: "Major District Road",
    totalLength: "45 km",
    linkCount: 3,
    status: "under-construction"
  }
];

// Mock link data
export const links: RoadLink[] = [
  {
    id: "LNK-001",
    linkCode: "NH-101-L01",
    routeId: "RT-001",
    routeName: "National Highway 101",
    startChainage: "0+000",
    endChainage: "15+500",
    length: "15.5 km",
    lanes: 4,
    sectionCount: 4,
    status: "Active"
  },
  {
    id: "LNK-002",
    linkCode: "NH-101-L02",
    routeId: "RT-001",
    routeName: "National Highway 101",
    startChainage: "15+500",
    endChainage: "32+800",
    length: "17.3 km",
    lanes: 4,
    sectionCount: 5,
    status: "Active"
  },
  {
    id: "LNK-003",
    linkCode: "NH-101-L03-MERGED",
    routeId: "RT-001",
    routeName: "National Highway 101",
    startChainage: "32+800",
    endChainage: "58+200",
    length: "25.4 km",
    lanes: 4,
    sectionCount: 6,
    status: "Merged",
    mergeHistory: [
      {
        date: "2024-12-15",
        action: "Merged from NH-101-L03 and NH-101-L04",
        links: ["NH-101-L03", "NH-101-L04"]
      }
    ]
  },
  {
    id: "LNK-004",
    linkCode: "SH-205-L01-A",
    routeId: "RT-002",
    routeName: "State Highway 205",
    startChainage: "0+000",
    endChainage: "8+750",
    length: "8.75 km",
    lanes: 6,
    sectionCount: 3,
    status: "Split",
    mergeHistory: [
      {
        date: "2025-01-10",
        action: "Split from SH-205-L01 (Original: 0+000 to 18+200)",
        links: ["SH-205-L01"]
      }
    ]
  },
  {
    id: "LNK-005",
    linkCode: "SH-205-L01-B",
    routeId: "RT-002",
    routeName: "State Highway 205",
    startChainage: "8+750",
    endChainage: "18+200",
    length: "9.45 km",
    lanes: 6,
    sectionCount: 3,
    status: "Split",
    mergeHistory: [
      {
        date: "2025-01-10",
        action: "Split from SH-205-L01 (Original: 0+000 to 18+200)",
        links: ["SH-205-L01"]
      }
    ]
  }
];

// Mock section data
export const sections: LinkSection[] = [
  {
    id: "SEC-001",
    sectionCode: "NH-101-L01-S01",
    linkId: "LNK-001",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "0+000",
    endChainage: "4+200",
    length: "4.2 km",
    width: "7.5 m",
    culverts: 3,
    drains: 12,
    bridges: 0,
    surfaceType: "Asphalt",
    subsectionCount: 2,
    lastSurvey: "2025-02-10"
  },
  {
    id: "SEC-002",
    sectionCode: "NH-101-L01-S02",
    linkId: "LNK-001",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "4+200",
    endChainage: "8+800",
    length: "4.6 km",
    width: "7.5 m",
    culverts: 4,
    drains: 15,
    bridges: 0,
    surfaceType: "Asphalt",
    subsectionCount: 2,
    lastSurvey: "2025-02-11"
  },
  {
    id: "SEC-003",
    sectionCode: "NH-101-L01-S03",
    linkId: "LNK-001",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "8+800",
    endChainage: "12+500",
    length: "3.7 km",
    width: "8.0 m",
    culverts: 2,
    drains: 10,
    bridges: 1,
    surfaceType: "Concrete",
    subsectionCount: 2,
    lastSurvey: "2025-02-12"
  },
  {
    id: "SEC-004",
    sectionCode: "NH-101-L02-S01",
    linkId: "LNK-002",
    linkCode: "NH-101-L02",
    routeName: "National Highway 101",
    startChainage: "15+500",
    endChainage: "20+300",
    length: "4.8 km",
    width: "7.0 m",
    culverts: 5,
    drains: 18,
    bridges: 1,
    surfaceType: "Asphalt",
    subsectionCount: 3,
    lastSurvey: "2025-02-15"
  },
  {
    id: "SEC-005",
    sectionCode: "SH-205-L01-A-S01",
    linkId: "LNK-004",
    linkCode: "SH-205-L01-A",
    routeName: "State Highway 205",
    startChainage: "0+000",
    endChainage: "4+250",
    length: "4.25 km",
    width: "9.0 m",
    culverts: 6,
    drains: 22,
    bridges: 2,
    surfaceType: "Concrete",
    subsectionCount: 2,
    lastSurvey: "2025-02-18"
  }
];

// Mock subsection data
export const subsections: Subsection[] = [
  {
    id: "SUB-001",
    subsectionCode: "NH-101-L01-S01-SS01",
    sectionId: "SEC-001",
    sectionCode: "NH-101-L01-S01",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "0+000",
    endChainage: "2+100",
    length: "2.1 km",
    surfaceType: "Asphalt",
    visualInspection: "Good",
    iri: "1.5",
    lastInspection: "2025-02-10",
    lastMaintenance: "2024-12-05",
    rating: "Good"
  },
  {
    id: "SUB-002",
    subsectionCode: "NH-101-L01-S01-SS02",
    sectionId: "SEC-001",
    sectionCode: "NH-101-L01-S01",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "2+100",
    endChainage: "4+200",
    length: "2.1 km",
    surfaceType: "Asphalt",
    visualInspection: "Good",
    iri: "1.8",
    lastInspection: "2025-02-10",
    lastMaintenance: "2024-12-05",
    rating: "Good"
  },
  {
    id: "SUB-003",
    subsectionCode: "NH-101-L01-S02-SS01",
    sectionId: "SEC-002",
    sectionCode: "NH-101-L01-S02",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "4+200",
    endChainage: "6+500",
    length: "2.3 km",
    surfaceType: "Asphalt",
    visualInspection: "Good",
    iri: "1.2",
    lastInspection: "2025-02-11",
    lastMaintenance: "2024-12-05",
    rating: "Good"
  },
  {
    id: "SUB-004",
    subsectionCode: "NH-101-L01-S02-SS02",
    sectionId: "SEC-002",
    sectionCode: "NH-101-L01-S02",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "6+500",
    endChainage: "8+800",
    length: "2.3 km",
    surfaceType: "Asphalt",
    visualInspection: "Fair",
    iri: "1.4",
    lastInspection: "2025-02-11",
    lastMaintenance: "2024-12-05",
    rating: "Good"
  },
  {
    id: "SUB-005",
    subsectionCode: "NH-101-L01-S03-SS01",
    sectionId: "SEC-003",
    sectionCode: "NH-101-L01-S03",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "8+800",
    endChainage: "10+650",
    length: "1.85 km",
    surfaceType: "Concrete",
    visualInspection: "Good",
    iri: "0.8",
    lastInspection: "2025-02-12",
    lastMaintenance: "2024-12-05",
    rating: "Good"
  },
  {
    id: "SUB-006",
    subsectionCode: "NH-101-L01-S03-SS02",
    sectionId: "SEC-003",
    sectionCode: "NH-101-L01-S03",
    linkCode: "NH-101-L01",
    routeName: "National Highway 101",
    startChainage: "10+650",
    endChainage: "12+500",
    length: "1.85 km",
    surfaceType: "Concrete",
    visualInspection: "Good",
    iri: "0.9",
    lastInspection: "2025-02-12",
    lastMaintenance: "2024-12-05",
    rating: "Good"
  },
  {
    id: "SUB-007",
    subsectionCode: "NH-101-L02-S01-SS01",
    sectionId: "SEC-004",
    sectionCode: "NH-101-L02-S01",
    linkCode: "NH-101-L02",
    routeName: "National Highway 101",
    startChainage: "15+500",
    endChainage: "17+100",
    length: "1.6 km",
    surfaceType: "Asphalt",
    visualInspection: "Poor",
    iri: "2.0",
    lastInspection: "2025-02-15",
    lastMaintenance: "2024-12-05",
    rating: "Fair"
  },
  {
    id: "SUB-008",
    subsectionCode: "SH-205-L01-A-S01-SS01",
    sectionId: "SEC-005",
    sectionCode: "SH-205-L01-A-S01",
    linkCode: "SH-205-L01-A",
    routeName: "State Highway 205",
    startChainage: "0+000",
    endChainage: "2+125",
    length: "2.125 km",
    surfaceType: "Concrete",
    visualInspection: "Fair",
    iri: "1.0",
    lastInspection: "2025-02-18",
    lastMaintenance: "2024-12-05",
    rating: "Good"
  }
];

// Mock merge/split operations
export const mergeSplitOperations: MergeSplitOperation[] = [
  {
    id: "OPS-001",
    operationType: "merge",
    date: "2024-12-15",
    sourceLinks: ["NH-101-L03", "NH-101-L04"],
    targetLinks: ["NH-101-L03-MERGED"],
    reason: "Eliminate short link for better maintenance management",
    status: "completed",
    approvedBy: "John Doe"
  },
  {
    id: "OPS-002",
    operationType: "split",
    date: "2025-01-10",
    sourceLinks: ["SH-205-L01"],
    targetLinks: ["SH-205-L01-A", "SH-205-L01-B"],
    reason: "Different surface conditions require separate management",
    status: "completed",
    approvedBy: "Jane Smith"
  },
  {
    id: "OPS-003",
    operationType: "merge",
    date: "2025-02-20",
    sourceLinks: ["MDR-330-L02", "MDR-330-L03"],
    targetLinks: ["MDR-330-L02-MERGED"],
    reason: "Consolidate for uniform maintenance schedule",
    status: "pending"
  }
];

// Mock defect data
export const defects: Defect[] = [
  {
    id: "DEF-001",
    subsectionId: "SUB-007",
    defectType: "Pothole",
    severity: "High",
    rating: 4,
    chainage: "16+000",
    dimension: "1.5m x 1.5m",
    quantity: "1",
    description: "Large pothole causing significant damage to vehicles",
    surveyPeriod: "Q1 2025",
    surveyDate: "2025-02-15",
    inspector: "Alice Johnson",
    imageCount: 3,
    status: "Under Repair"
  },
  {
    id: "DEF-002",
    subsectionId: "SUB-007",
    defectType: "Alligator Cracking",
    severity: "Critical",
    rating: 5,
    chainage: "16+250",
    dimension: "3.0m x 2.5m",
    quantity: "1",
    description: "Severe alligator cracking indicating structural failure",
    surveyPeriod: "Q1 2025",
    surveyDate: "2025-02-15",
    inspector: "Alice Johnson",
    imageCount: 5,
    status: "Open"
  },
  {
    id: "DEF-003",
    subsectionId: "SUB-007",
    defectType: "Rutting",
    severity: "Medium",
    rating: 3,
    chainage: "15+750",
    dimension: "15m length, 25mm depth",
    quantity: "1",
    description: "Moderate rutting in wheel paths",
    surveyPeriod: "Q1 2025",
    surveyDate: "2025-02-15",
    inspector: "Alice Johnson",
    imageCount: 2,
    status: "Open"
  },
  {
    id: "DEF-004",
    subsectionId: "SUB-008",
    defectType: "Joint Spalling",
    severity: "Medium",
    rating: 3,
    chainage: "2+000",
    dimension: "0.5m x 0.5m",
    quantity: "3",
    description: "Multiple concrete joint spalling at expansion joints",
    surveyPeriod: "Q1 2025",
    surveyDate: "2025-02-18",
    inspector: "Bob Smith",
    imageCount: 4,
    status: "Open"
  },
  {
    id: "DEF-005",
    subsectionId: "SUB-008",
    defectType: "Surface Crack",
    severity: "Low",
    rating: 2,
    chainage: "1+500",
    dimension: "10m length, 2mm width",
    quantity: "2",
    description: "Minor longitudinal cracks in concrete surface",
    surveyPeriod: "Q1 2025",
    surveyDate: "2025-02-18",
    inspector: "Bob Smith",
    imageCount: 2,
    status: "Open"
  },
  {
    id: "DEF-006",
    subsectionId: "SUB-004",
    defectType: "Edge Cracking",
    severity: "Medium",
    rating: 3,
    chainage: "7+200",
    dimension: "8m length",
    quantity: "1",
    description: "Edge cracking along road shoulder",
    surveyPeriod: "Q1 2025",
    surveyDate: "2025-02-11",
    inspector: "Charlie Davis",
    imageCount: 2,
    status: "Open"
  },
  {
    id: "DEF-007",
    subsectionId: "SUB-002",
    defectType: "Raveling",
    severity: "Low",
    rating: 2,
    chainage: "3+500",
    dimension: "5m x 2m",
    quantity: "1",
    description: "Minor surface raveling, loss of aggregate",
    surveyPeriod: "Q1 2025",
    surveyDate: "2025-02-10",
    inspector: "Diana Martinez",
    imageCount: 1,
    status: "Open"
  },
  {
    id: "DEF-008",
    subsectionId: "SUB-001",
    defectType: "Bleeding",
    severity: "Low",
    rating: 2,
    chainage: "1+200",
    dimension: "4m x 1.5m",
    quantity: "1",
    description: "Asphalt bleeding during high temperatures",
    surveyPeriod: "Q4 2024",
    surveyDate: "2024-12-05",
    inspector: "Edward Chen",
    imageCount: 2,
    status: "Resolved"
  }
];

// Mock maintenance records data
export const maintenanceRecords: MaintenanceRecord[] = [
  {
    id: "MAINT-001",
    subsectionId: "SUB-001",
    date: "2024-12-05",
    maintenanceType: "Routine",
    workDescription: "Routine Surface Maintenance",
    workPerformed: "Crack sealing, surface patching, and pavement marking renewal",
    contractor: "AccraRoads Construction Ltd",
    supervisor: "Michael Asante",
    cost: 45000,
    status: "Completed",
    remarks: "All work completed as per specifications. Road condition improved significantly."
  },
  {
    id: "MAINT-002",
    subsectionId: "SUB-001",
    date: "2024-08-15",
    maintenanceType: "Preventive",
    workDescription: "Preventive Surface Treatment",
    workPerformed: "Chip seal application to extend pavement life",
    contractor: "Ghana Highway Maintenance",
    supervisor: "Sarah Mensah",
    cost: 38000,
    status: "Completed",
    remarks: "Surface treatment successfully applied. Expected to extend pavement life by 3-5 years."
  },
  {
    id: "MAINT-003",
    subsectionId: "SUB-002",
    date: "2024-12-05",
    maintenanceType: "Routine",
    workDescription: "Surface Repair and Marking",
    workPerformed: "Minor pothole patching and road marking restoration",
    contractor: "AccraRoads Construction Ltd",
    supervisor: "Michael Asante",
    cost: 32000,
    status: "Completed"
  },
  {
    id: "MAINT-004",
    subsectionId: "SUB-003",
    date: "2024-12-05",
    maintenanceType: "Routine",
    workDescription: "Routine Maintenance Works",
    workPerformed: "Surface cleaning, minor repairs, and drainage clearing",
    contractor: "AccraRoads Construction Ltd",
    supervisor: "Michael Asante",
    cost: 28000,
    status: "Completed"
  },
  {
    id: "MAINT-005",
    subsectionId: "SUB-004",
    date: "2024-12-05",
    maintenanceType: "Corrective",
    workDescription: "Edge Repair Works",
    workPerformed: "Edge cracking repair and shoulder stabilization",
    contractor: "AccraRoads Construction Ltd",
    supervisor: "Michael Asante",
    cost: 52000,
    status: "Completed",
    remarks: "Edge repair completed. Shoulder reinforced to prevent future deterioration."
  },
  {
    id: "MAINT-006",
    subsectionId: "SUB-005",
    date: "2024-12-05",
    maintenanceType: "Routine",
    workDescription: "Concrete Joint Maintenance",
    workPerformed: "Joint sealing and minor concrete repairs",
    contractor: "Ghana Highway Maintenance",
    supervisor: "David Osei",
    cost: 41000,
    status: "Completed"
  },
  {
    id: "MAINT-007",
    subsectionId: "SUB-006",
    date: "2024-12-05",
    maintenanceType: "Routine",
    workDescription: "Concrete Surface Maintenance",
    workPerformed: "Surface cleaning, joint sealing, and crack filling",
    contractor: "Ghana Highway Maintenance",
    supervisor: "David Osei",
    cost: 39000,
    status: "Completed"
  },
  {
    id: "MAINT-008",
    subsectionId: "SUB-007",
    date: "2024-12-05",
    maintenanceType: "Emergency",
    workDescription: "Emergency Pothole Repair",
    workPerformed: "Emergency patching of multiple potholes and surface defects",
    contractor: "Rapid Response Road Services",
    supervisor: "Francis Boateng",
    cost: 68000,
    status: "Completed",
    remarks: "Emergency repairs completed. Full rehabilitation recommended for this section."
  },
  {
    id: "MAINT-009",
    subsectionId: "SUB-007",
    date: "2025-03-20",
    maintenanceType: "Corrective",
    workDescription: "Comprehensive Surface Rehabilitation",
    workPerformed: "Full surface milling and overlay, crack repair, and drainage improvements",
    contractor: "National Road Construction Company",
    supervisor: "Emmanuel Adjei",
    cost: 285000,
    status: "Scheduled",
    remarks: "Major rehabilitation scheduled to address severe defects identified in recent survey."
  },
  {
    id: "MAINT-010",
    subsectionId: "SUB-008",
    date: "2024-12-05",
    maintenanceType: "Routine",
    workDescription: "Concrete Joint Maintenance",
    workPerformed: "Joint sealing and spall repair at expansion joints",
    contractor: "Ghana Highway Maintenance",
    supervisor: "David Osei",
    cost: 44000,
    status: "Completed"
  },
  {
    id: "MAINT-011",
    subsectionId: "SUB-002",
    date: "2024-06-10",
    maintenanceType: "Preventive",
    workDescription: "Crack Sealing Program",
    workPerformed: "Comprehensive crack sealing to prevent water infiltration",
    contractor: "Preventive Maintenance Solutions",
    supervisor: "Grace Owusu",
    cost: 22000,
    status: "Completed",
    remarks: "Preventive crack sealing completed successfully. Reduces risk of further deterioration."
  },
  {
    id: "MAINT-012",
    subsectionId: "SUB-001",
    date: "2024-03-20",
    maintenanceType: "Routine",
    workDescription: "Drainage Cleaning and Surface Repair",
    workPerformed: "Drainage system cleaning, minor surface repairs, and vegetation control",
    contractor: "Municipal Road Services",
    supervisor: "Kwame Mensah",
    cost: 18000,
    status: "Completed"
  }
];

// Mock survey records data
export const surveyRecords: SurveyRecord[] = [
  {
    id: "SURV-001",
    sectionId: "SEC-001",
    surveyDate: "2025-02-10",
    surveyType: "Condition Survey",
    surveyName: "Q1 2025 Comprehensive Condition Survey",
    surveyPeriod: "Q1 2025",
    surveyor: "Ghana Roads Survey Team",
    certifiedBy: "Dr. Kwame Mensah, P.E.",
    overallCondition: "Good",
    findings: "Section shows good overall condition with minimal surface distress. Asphalt surface is intact with minor transverse cracking observed at 1+800. Pavement markings are clear and visible.",
    keyMetrics: {
      "Average IRI": "1.65 m/km",
      "PCI": "85/100",
      "Rutting Depth": "< 5mm",
      "Cracking": "< 2% area"
    },
    recommendations: "Continue routine maintenance schedule. Monitor transverse crack for propagation. Plan for crack sealing in next maintenance cycle."
  },
  {
    id: "SURV-002",
    sectionId: "SEC-001",
    surveyDate: "2024-08-20",
    surveyType: "Visual Inspection",
    surveyName: "Q3 2024 Visual Condition Assessment",
    surveyPeriod: "Q3 2024",
    surveyor: "John Agyeman",
    overallCondition: "Good",
    findings: "Visual inspection shows pavement in good condition with no major defects. Some minor edge deterioration noted near culverts. Overall surface integrity maintained.",
    recommendations: "Address edge deterioration during next routine maintenance. Continue regular inspections."
  },
  {
    id: "SURV-003",
    sectionId: "SEC-001",
    surveyDate: "2024-02-15",
    surveyType: "IRI Survey",
    surveyName: "2024 Annual Roughness Survey",
    surveyPeriod: "Q1 2024",
    surveyor: "Road Survey International",
    certifiedBy: "Eng. Patricia Nkrumah",
    overallCondition: "Good",
    findings: "International Roughness Index measurements indicate smooth riding surface. IRI values consistent across entire section with no significant variations.",
    keyMetrics: {
      "Average IRI": "1.58 m/km",
      "Max IRI": "1.85 m/km",
      "Min IRI": "1.35 m/km",
      "Standard Deviation": "0.18"
    },
    recommendations: "Section meets excellent ride quality standards. No immediate action required."
  },
  {
    id: "SURV-004",
    sectionId: "SEC-002",
    surveyDate: "2025-02-11",
    surveyType: "Condition Survey",
    surveyName: "Q1 2025 Comprehensive Condition Survey",
    surveyPeriod: "Q1 2025",
    surveyor: "Ghana Roads Survey Team",
    certifiedBy: "Dr. Kwame Mensah, P.E.",
    overallCondition: "Good",
    findings: "Section exhibits good structural integrity with minor surface aging. Some longitudinal cracking observed in the outer wheel path between chainages 6+200 to 7+000. Edge condition fair with some shoulder degradation.",
    keyMetrics: {
      "Average IRI": "1.3 m/km",
      "PCI": "82/100",
      "Rutting Depth": "3-8mm",
      "Cracking": "2-5% area"
    },
    recommendations: "Schedule crack sealing for longitudinal cracks. Consider shoulder repairs to prevent edge deterioration. Continue monitoring rutting development."
  },
  {
    id: "SURV-005",
    sectionId: "SEC-002",
    surveyDate: "2024-09-05",
    surveyType: "Visual Inspection",
    surveyName: "Q3 2024 Visual Assessment",
    surveyPeriod: "Q3 2024",
    surveyor: "Emmanuel Darko",
    overallCondition: "Good",
    findings: "General condition good. Minor surface wear in high traffic areas. Drainage functioning properly.",
    recommendations: "Monitor surface wear progression. Plan for surface treatment in 12-18 months."
  },
  {
    id: "SURV-006",
    sectionId: "SEC-003",
    surveyDate: "2025-02-12",
    surveyType: "Condition Survey",
    surveyName: "Q1 2025 Comprehensive Condition Survey",
    surveyPeriod: "Q1 2025",
    surveyor: "Ghana Roads Survey Team",
    certifiedBy: "Dr. Kwame Mensah, P.E.",
    overallCondition: "Excellent",
    findings: "Concrete pavement section in excellent condition. Joints are well maintained with proper sealant. No structural distress observed. Surface texture adequate for skid resistance.",
    keyMetrics: {
      "Average IRI": "0.85 m/km",
      "PCI": "92/100",
      "Joint Condition": "Excellent",
      "Spalling": "None detected"
    },
    recommendations: "Continue current maintenance practices. Schedule joint resealing in 2-3 years as preventive measure."
  },
  {
    id: "SURV-007",
    sectionId: "SEC-003",
    surveyDate: "2024-07-20",
    surveyType: "Structural Assessment",
    surveyName: "2024 Structural Evaluation",
    surveyPeriod: "Q3 2024",
    surveyor: "Structural Engineering Associates",
    certifiedBy: "Dr. Samuel Osei, P.E.",
    overallCondition: "Excellent",
    findings: "Non-destructive testing indicates sound structural condition. Concrete strength meets design specifications. No subsurface voids detected. Load-bearing capacity excellent.",
    keyMetrics: {
      "Concrete Strength": "4200 psi",
      "Deflection": "< 0.5mm",
      "Load Capacity": "105% of design",
      "Structural Number": "8.5"
    },
    recommendations: "No structural interventions required. Continue routine joint maintenance. Next structural assessment in 3 years."
  },
  {
    id: "SURV-008",
    sectionId: "SEC-004",
    surveyDate: "2025-02-15",
    surveyType: "Condition Survey",
    surveyName: "Q1 2025 Comprehensive Condition Survey",
    surveyPeriod: "Q1 2025",
    surveyor: "Ghana Roads Survey Team",
    certifiedBy: "Dr. Kwame Mensah, P.E.",
    overallCondition: "Fair",
    findings: "Section shows accelerated deterioration with multiple distress types. Extensive alligator cracking at 16+200-16+400. Multiple potholes requiring immediate attention. High IRI values indicate poor ride quality. Structural integrity compromised in several locations.",
    keyMetrics: {
      "Average IRI": "2.0 m/km",
      "PCI": "58/100",
      "Rutting Depth": "12-20mm",
      "Cracking": "15-25% area"
    },
    recommendations: "Immediate patching of potholes required for safety. Major rehabilitation recommended within 6 months. Consider full depth reconstruction for severely distressed areas. Temporary load restrictions may be necessary."
  },
  {
    id: "SURV-009",
    sectionId: "SEC-004",
    surveyDate: "2024-11-10",
    surveyType: "Visual Inspection",
    surveyName: "Q4 2024 Emergency Inspection",
    surveyPeriod: "Q4 2024",
    surveyor: "Alice Johnson",
    overallCondition: "Poor",
    findings: "Significant deterioration observed since last survey. Pothole formation increasing. Surface distress worsening rapidly.",
    recommendations: "Emergency maintenance required. Full section survey needed to assess rehabilitation requirements."
  },
  {
    id: "SURV-010",
    sectionId: "SEC-005",
    surveyDate: "2025-02-18",
    surveyType: "Condition Survey",
    surveyName: "Q1 2025 Comprehensive Condition Survey",
    surveyPeriod: "Q1 2025",
    surveyor: "Ghana Roads Survey Team",
    certifiedBy: "Dr. Kwame Mensah, P.E.",
    overallCondition: "Good",
    findings: "Recently constructed concrete section performing well. Minor joint spalling at 3 locations (2+000, 2+500, 3+200). Surface texture good. Drainage adequate. Overall structural condition sound.",
    keyMetrics: {
      "Average IRI": "1.0 m/km",
      "PCI": "88/100",
      "Joint Spalling": "3 locations, minor",
      "Surface Texture": "Adequate"
    },
    recommendations: "Repair joint spalling to prevent progression. Monitor new concrete for early-age cracking. Continue standard maintenance schedule."
  },
  {
    id: "SURV-011",
    sectionId: "SEC-005",
    surveyDate: "2024-08-25",
    surveyType: "Roughness Survey",
    surveyName: "Q3 2024 Ride Quality Assessment",
    surveyPeriod: "Q3 2024",
    surveyor: "Road Quality Services",
    overallCondition: "Excellent",
    findings: "Excellent ride quality measured throughout section. IRI values well below threshold for good riding surface.",
    keyMetrics: {
      "Average IRI": "0.95 m/km",
      "Ride Quality": "Excellent",
      "Uniformity": "Very Good"
    },
    recommendations: "No action required. Continue monitoring to maintain current condition."
  }
];