import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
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
import { Button } from './ui/button';
import { AlertTriangle, Calendar, User, Image as ImageIcon, MapPin, Star, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Defect, Subsection } from './networkData';

interface DefectsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subsection: Subsection;
  defects: Defect[];
}

export function DefectsDialog({ open, onOpenChange, subsection, defects }: DefectsDialogProps) {
  const [imagePreviewOpen, setImagePreviewOpen] = useState(false);
  const [currentDefect, setCurrentDefect] = useState<Defect | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "text-red-700 border-red-500/20";
      case "High":
        return "text-orange-700 border-orange-500/20";
      case "Medium":
        return "text-yellow-700 border-yellow-500/20";
      case "Low":
        return "text-blue-700 border-blue-500/20";
      default:
        return "text-gray-700 border-gray-500/20";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      case "Under Repair":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Resolved":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    }
  };

  const handleImageClick = (defect: Defect) => {
    if (defect.imageCount > 0) {
      setCurrentDefect(defect);
      setCurrentImageIndex(0);
      setImagePreviewOpen(true);
    }
  };

  const handleNextImage = () => {
    if (currentDefect && currentImageIndex < currentDefect.imageCount - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const handlePrevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  const renderRating = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? 'fill-yellow-500 text-yellow-500'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  // Get unique survey periods
  const surveyPeriods = [...new Set(defects.map(d => d.surveyPeriod))];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Defects - {subsection.subsectionCode}</DialogTitle>
            <DialogDescription className="sr-only">
              View and manage defect records for subsection {subsection.subsectionCode}
            </DialogDescription>
          </DialogHeader>

          {/* Subsection Info */}
          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
                  <p className="text-sm text-muted-foreground">Total Defects</p>
                  <p className="font-medium">{defects.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Survey Period Info */}
          {surveyPeriods.length > 0 && (
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Survey Period{surveyPeriods.length > 1 ? 's' : ''}:</span>
              {surveyPeriods.map((period, index) => (
                <Badge key={index} variant="outline" className="bg-blue-500/10">
                  {period}
                </Badge>
              ))}
            </div>
          )}

          {/* Defects Table */}
          <div className="rounded-md border bg-white">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Defect Type</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Chainage</TableHead>
                  <TableHead>Dimension</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Survey Date</TableHead>
                  <TableHead>Inspector</TableHead>
                  <TableHead>Photos</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {defects.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={11} className="text-center text-muted-foreground py-8">
                      No defects found for this subsection
                    </TableCell>
                  </TableRow>
                ) : (
                  defects.map((defect) => (
                    <TableRow key={defect.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-muted-foreground" />
                          {defect.defectType}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getSeverityColor(defect.severity)}>
                          {defect.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {renderRating(defect.rating)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-muted-foreground" />
                          {defect.chainage}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{defect.dimension}</TableCell>
                      <TableCell>{defect.quantity}</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm text-muted-foreground truncate" title={defect.description}>
                          {defect.description}
                        </p>
                      </TableCell>
                      <TableCell className="text-sm">{defect.surveyDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <User className="w-3 h-3 text-muted-foreground" />
                          {defect.inspector}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleImageClick(defect)}
                          disabled={defect.imageCount === 0}
                          className="flex items-center gap-1 h-8 px-2"
                        >
                          <ImageIcon className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium">{defect.imageCount}</span>
                        </Button>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(defect.status)}>
                          {defect.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </DialogContent>
      </Dialog>

      {/* Image Preview Dialog */}
      <Dialog open={imagePreviewOpen} onOpenChange={setImagePreviewOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle>
                {currentDefect?.defectType} - Photo {currentImageIndex + 1} of {currentDefect?.imageCount}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Photo preview for {currentDefect?.defectType} defect at chainage {currentDefect?.chainage}
              </DialogDescription>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setImagePreviewOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>

          {currentDefect && (
            <div className="space-y-4">
              {/* Image placeholder with mock preview */}
              <div className="relative bg-muted rounded-lg aspect-video flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <ImageIcon className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-lg font-medium">
                    {currentDefect.defectType}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Photo {currentImageIndex + 1} - Chainage: {currentDefect.chainage}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Survey Date: {currentDefect.surveyDate}
                  </p>
                </div>
              </div>

              {/* Image Navigation */}
              {currentDefect.imageCount > 1 && (
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrevImage}
                    disabled={currentImageIndex === 0}
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {currentImageIndex + 1} / {currentDefect.imageCount}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNextImage}
                    disabled={currentImageIndex === currentDefect.imageCount - 1}
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              )}

              {/* Defect Details */}
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Defect ID</p>
                      <p className="font-medium">{currentDefect.id}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Severity</p>
                      <Badge variant="outline" className={getSeverityColor(currentDefect.severity)}>
                        {currentDefect.severity}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Dimension</p>
                      <p className="font-medium">{currentDefect.dimension}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Inspector</p>
                      <p className="font-medium">{currentDefect.inspector}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Description</p>
                      <p className="font-medium">{currentDefect.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
