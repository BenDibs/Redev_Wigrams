import { X } from "lucide-react";
import { Button } from "./ui/button";

interface PhotoViewerModalProps {
  photo: { preview: string; caption: string; filename: string; date: string; gps: string } | null;
  onClose: () => void;
}

export function PhotoViewerModal({ photo, onClose }: PhotoViewerModalProps) {
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="relative max-w-7xl max-h-[90vh] p-4">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-6 right-6 z-10 bg-white/10 hover:bg-white/20 text-white"
          onClick={onClose}
        >
          <X className="size-6" />
        </Button>

        {/* Image */}
        <img
          src={photo.preview}
          alt={photo.caption || "Photo"}
          className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />

        {/* Photo Info */}
        {(photo.caption || photo.filename || photo.date || photo.gps) && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
            {photo.caption && (
              <p className="text-white font-medium mb-1">{photo.caption}</p>
            )}
            <div className="flex items-center gap-4 flex-wrap">
              <p className="text-white/70 text-sm">{photo.filename}</p>
              {photo.date && (
                <p className="text-white/70 text-sm">📅 {photo.date}</p>
              )}
              {photo.gps && (
                <p className="text-white/70 text-sm">📍 {photo.gps}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <p className="text-white/60 text-sm">Click anywhere or press ESC to close</p>
      </div>
    </div>
  );
}
