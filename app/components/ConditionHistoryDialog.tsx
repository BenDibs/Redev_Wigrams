import React from 'react';
import {
  BiggerModal,
  BiggerModalContent,
  BiggerModalHeader,
  BiggerModalTitle,
  BiggerModalDescription,
  BiggerModalFooter,
  BiggerModalClose,
} from './ui/bigger-modals';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { Calendar, TrendingDown, TrendingUp, Minus, Activity } from 'lucide-react';
import { Subsection } from './networkData';
import { Button } from './ui/button';

interface ConditionRecord {
  id: string;
  surveyYear: string;
  surveyDate: string;
  pci: number;
  rating: "Excellent" | "Good" | "Fair" | "Poor" | "Failed";
  iri: number;
  surfaceCondition: string;
  structuralIntegrity: number;
  functionalPerformance: number;
  safetyRating: number;
  dominantDistress: string;
  inspector: string;
  methodology: string;
  notes?: string;
}

interface ConditionHistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subsection: Subsection;
}

// Mock condition history data
const generateConditionHistory = (subsectionId: string): ConditionRecord[] => {
  const records: ConditionRecord[] = [
    {
      id: `CH-${subsectionId}-2024`,
      surveyYear: "2024",
      surveyDate: "2024-03-15",
      pci: 68.1,
      rating: "Fair",
      iri: 3.2,
      surfaceCondition: "Moderate cracking",
      structuralIntegrity: 72,
      functionalPerformance: 68,
      safetyRating: 75,
      dominantDistress: "Alligator Cracking",
      inspector: "John Mensah",
      methodology: "Video AI + Visual Inspection",
      notes: "Medium rehabilitation recommended"
    },
    {
      id: `CH-${subsectionId}-2023`,
      surveyYear: "2023",
      surveyDate: "2023-02-10",
      pci: 72.5,
      rating: "Good",
      iri: 2.8,
      surfaceCondition: "Minor surface wear",
      structuralIntegrity: 75,
      functionalPerformance: 71,
      safetyRating: 78,
      dominantDistress: "Raveling",
      inspector: "Sarah Osei",
      methodology: "Visual Inspection + IRI",
      notes: "Routine maintenance required"
    },
    {
      id: `CH-${subsectionId}-2022`,
      surveyYear: "2022",
      surveyDate: "2022-01-20",
      pci: 78.2,
      rating: "Good",
      iri: 2.4,
      surfaceCondition: "Good overall",
      structuralIntegrity: 80,
      functionalPerformance: 77,
      safetyRating: 82,
      dominantDistress: "Edge Cracking",
      inspector: "Kwame Boateng",
      methodology: "Visual Inspection",
      notes: "No immediate action required"
    },
    {
      id: `CH-${subsectionId}-2021`,
      surveyYear: "2021",
      surveyDate: "2021-03-05",
      pci: 82.0,
      rating: "Good",
      iri: 2.1,
      surfaceCondition: "Excellent",
      structuralIntegrity: 84,
      functionalPerformance: 80,
      safetyRating: 85,
      dominantDistress: "None",
      inspector: "Ama Asante",
      methodology: "Visual Inspection",
      notes: "Pavement in excellent condition"
    }
  ];

  return records;
};

export function ConditionHistoryDialog({ open, onOpenChange, subsection }: ConditionHistoryDialogProps) {
  const conditionHistory = generateConditionHistory(subsection.id);

  const getConditionRating = (pci: number) => {
    if (pci >= 85) return { rating: "Excellent", color: "text-blue-700", bgColor: "bg-blue-50", borderColor: "border-blue-200" };
    if (pci >= 70) return { rating: "Good", color: "text-green-700", bgColor: "bg-green-50", borderColor: "border-green-200" };
    if (pci >= 55) return { rating: "Fair", color: "text-yellow-700", bgColor: "bg-yellow-50", borderColor: "border-yellow-200" };
    if (pci >= 40) return { rating: "Poor", color: "text-orange-700", bgColor: "bg-orange-50", borderColor: "border-orange-200" };
    return { rating: "Failed", color: "text-red-700", bgColor: "bg-red-50", borderColor: "border-red-200" };
  };

  const getTrendIcon = (currentPci: number, previousPci?: number) => {
    if (!previousPci) return <Minus className="w-4 h-4 text-gray-400" />;
    const diff = currentPci - previousPci;
    if (diff > 2) return <TrendingUp className="w-4 h-4 text-green-600" />;
    if (diff < -2) return <TrendingDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  const getTrendColor = (currentPci: number, previousPci?: number) => {
    if (!previousPci) return "text-gray-500";
    const diff = currentPci - previousPci;
    if (diff > 2) return "text-green-600";
    if (diff < -2) return "text-red-600";
    return "text-gray-500";
  };

  const calculateTrendPercentage = (currentPci: number, previousPci?: number) => {
    if (!previousPci) return "N/A";
    const diff = currentPci - previousPci;
    const percentage = ((diff / previousPci) * 100).toFixed(1);
    return `${diff > 0 ? '+' : ''}${percentage}%`;
  };

  return (
    <BiggerModal open={open} onOpenChange={onOpenChange}>
      <BiggerModalContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <BiggerModalHeader>
          <BiggerModalTitle>Condition History - {subsection.subsectionCode}</BiggerModalTitle>
          <BiggerModalDescription className="sr-only">
            Historical condition assessment records for subsection {subsection.subsectionCode}
          </BiggerModalDescription>
        </BiggerModalHeader>

        {/* Subsection Info */}
        <Card className="bg-muted/30">
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Route</p>
                <p className="font-medium">{subsection.routeName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Section</p>
                <p className="font-medium">{subsection.sectionCode}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Chainage Range</p>
                <p className="font-medium">{subsection.startChainage} - {subsection.endChainage}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current Rating</p>
                <Badge variant="outline" className={cn("text-xs", getConditionRating(conditionHistory[0]?.pci || 0).bgColor, getConditionRating(conditionHistory[0]?.pci || 0).borderColor, getConditionRating(conditionHistory[0]?.pci || 0).color)}>
                  {conditionHistory[0]?.rating || subsection.rating}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Surveys</p>
                <p className="font-medium">{conditionHistory.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Condition History Table */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">Historical Records by Survey Year</span>
          </div>

          <div className="rounded-md border bg-white">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Survey Year</TableHead>
                  <TableHead>Survey Date</TableHead>
                  <TableHead>PCI Score</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Trend</TableHead>
                  <TableHead>IRI (m/km)</TableHead>
                  <TableHead>Structural</TableHead>
                  <TableHead>Functional</TableHead>
                  <TableHead>Safety</TableHead>
                  <TableHead>Dominant Distress</TableHead>
                  <TableHead>Methodology</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {conditionHistory.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={11} className="text-center text-muted-foreground py-8">
                      No condition history found for this subsection
                    </TableCell>
                  </TableRow>
                ) : (
                  conditionHistory.map((record, index) => {
                    const rating = getConditionRating(record.pci);
                    const previousRecord = conditionHistory[index + 1];
                    return (
                      <TableRow key={record.id} className="hover:bg-muted/30">
                        <TableCell className="font-semibold">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-blue-600" />
                            {record.surveyYear}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{record.surveyDate}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-bold text-lg">{record.pci.toFixed(1)}</div>
                            <Progress value={record.pci} className="h-1.5 w-20" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn("text-xs", rating.bgColor, rating.borderColor, rating.color)}>
                            {record.rating}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className={cn("flex items-center gap-1", getTrendColor(record.pci, previousRecord?.pci))}>
                            {getTrendIcon(record.pci, previousRecord?.pci)}
                            <span className="text-xs font-medium">
                              {calculateTrendPercentage(record.pci, previousRecord?.pci)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{record.iri.toFixed(1)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={record.structuralIntegrity} className="h-1.5 w-16" />
                            <span className="text-xs text-muted-foreground">{record.structuralIntegrity}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={record.functionalPerformance} className="h-1.5 w-16" />
                            <span className="text-xs text-muted-foreground">{record.functionalPerformance}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={record.safetyRating} className="h-1.5 w-16" />
                            <span className="text-xs text-muted-foreground">{record.safetyRating}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{record.dominantDistress}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{record.methodology}</TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        <BiggerModalFooter>
          <BiggerModalClose asChild>
            <Button type="button" variant="outline">
              Close
            </Button>
          </BiggerModalClose>
        </BiggerModalFooter>
      </BiggerModalContent>
    </BiggerModal>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
