import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Badge } from './ui/badge';
import { Subsection, MaintenanceRecord } from './networkData';
import { Calendar, User, Wrench, FileText, DollarSign, CheckCircle2 } from 'lucide-react';

interface MaintenanceHistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subsection: Subsection;
  maintenanceRecords: MaintenanceRecord[];
}

export function MaintenanceHistoryDialog({ 
  open, 
  onOpenChange, 
  subsection, 
  maintenanceRecords 
}: MaintenanceHistoryDialogProps) {
  const getMaintenanceTypeColor = (type: string) => {
    switch (type) {
      case "Preventive":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      case "Corrective":
        return "bg-orange-500/10 text-orange-700 border-orange-500/20";
      case "Routine":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "Emergency":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "In Progress":
        return "bg-blue-500/10 text-blue-700 border-blue-500/20";
      case "Scheduled":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Cancelled":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Maintenance History</DialogTitle>
          <DialogDescription className="sr-only">
            Complete maintenance history for subsection {subsection.subsectionCode}
          </DialogDescription>
          <div className="mt-2 space-y-1">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Subsection:</span> {subsection.subsectionCode}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Route:</span> {subsection.routeName}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Section:</span> {subsection.sectionCode}
            </p>
          </div>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          {maintenanceRecords.length > 0 ? (
            <div className="space-y-3">
              {maintenanceRecords.map((record) => (
                <div
                  key={record.id}
                  className="border rounded-lg p-4 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium text-base">{record.workDescription}</h4>
                        <Badge variant="outline" className={getMaintenanceTypeColor(record.maintenanceType)}>
                          {record.maintenanceType}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>
                            <span className="font-medium">Date:</span> {record.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <User className="w-4 h-4" />
                          <span>
                            <span className="font-medium">Contractor:</span> {record.contractor}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <DollarSign className="w-4 h-4" />
                          <span>
                            <span className="font-medium">Cost:</span> ${record.cost.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                          <Badge variant="outline" className={getStatusColor(record.status)}>
                            {record.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  {record.workPerformed && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-start gap-2">
                        <Wrench className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium mb-1">Work Performed:</p>
                          <p className="text-sm text-muted-foreground">{record.workPerformed}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {record.remarks && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-start gap-2">
                        <FileText className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium mb-1">Remarks:</p>
                          <p className="text-sm text-muted-foreground">{record.remarks}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {record.supervisor && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>
                          <span className="font-medium">Supervisor:</span> {record.supervisor}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Wrench className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-base font-medium">No maintenance records found</p>
              <p className="text-sm mt-1">
                This subsection has no recorded maintenance history
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
