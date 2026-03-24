import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Badge } from './ui/badge';
import { LinkSection, SurveyRecord } from './networkData';
import { Calendar, User, ClipboardCheck, FileText, TrendingUp, BarChart3 } from 'lucide-react';

interface SurveyHistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  section: LinkSection;
  surveyRecords: SurveyRecord[];
}

export function SurveyHistoryDialog({ 
  open, 
  onOpenChange, 
  section, 
  surveyRecords 
}: SurveyHistoryDialogProps) {
  const getSurveyTypeColor = (type: string) => {
    switch (type) {
      case "Visual Inspection":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      case "IRI Survey":
        return "bg-purple-500/10 text-purple-700 border-purple-500/20";
      case "Structural Assessment":
        return "bg-orange-500/10 text-orange-700 border-orange-500/20";
      case "Condition Survey":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "Roughness Survey":
        return "bg-indigo-500/10 text-indigo-700 border-indigo-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "Excellent":
      case "Good":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "Fair":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Poor":
        return "bg-orange-500/10 text-orange-700 border-orange-500/20";
      case "Failed":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Survey History</DialogTitle>
          <DialogDescription className="sr-only">
            Complete survey history for section {section.sectionCode}
          </DialogDescription>
          <div className="mt-2 space-y-1">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Section:</span> {section.sectionCode}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Route:</span> {section.routeName}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Link:</span> {section.linkCode}
            </p>
          </div>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          {surveyRecords.length > 0 ? (
            <div className="space-y-3">
              {surveyRecords.map((record) => (
                <div
                  key={record.id}
                  className="border rounded-lg p-4 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium text-base">{record.surveyName}</h4>
                        <Badge variant="outline" className={getSurveyTypeColor(record.surveyType)}>
                          {record.surveyType}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>
                            <span className="font-medium">Date:</span> {record.surveyDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <User className="w-4 h-4" />
                          <span>
                            <span className="font-medium">Surveyor:</span> {record.surveyor}
                          </span>
                        </div>
                        {record.surveyPeriod && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <ClipboardCheck className="w-4 h-4" />
                            <span>
                              <span className="font-medium">Period:</span> {record.surveyPeriod}
                            </span>
                          </div>
                        )}
                        {record.overallCondition && (
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground font-medium">Condition:</span>
                            <Badge variant="outline" className={getConditionColor(record.overallCondition)}>
                              {record.overallCondition}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {record.findings && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-start gap-2">
                        <FileText className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium mb-1">Findings:</p>
                          <p className="text-sm text-muted-foreground">{record.findings}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {record.keyMetrics && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-start gap-2">
                        <BarChart3 className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium mb-2">Key Metrics:</p>
                          <div className="grid grid-cols-2 gap-2">
                            {Object.entries(record.keyMetrics).map(([key, value]) => (
                              <div key={key} className="text-sm">
                                <span className="text-muted-foreground">{key}:</span>
                                <span className="ml-2 font-medium">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {record.recommendations && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-start gap-2">
                        <ClipboardCheck className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium mb-1">Recommendations:</p>
                          <p className="text-sm text-muted-foreground">{record.recommendations}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {record.certifiedBy && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>
                          <span className="font-medium">Certified by:</span> {record.certifiedBy}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-base font-medium">No survey records found</p>
              <p className="text-sm mt-1">
                This section has no recorded survey history
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
