import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Download, FileImage, FileCode, FileJson } from 'lucide-react';

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExport: (options: { format: 'png' | 'svg' | 'json'; filename: string; backgroundColor?: string }) => void;
}

const ExportDialog: React.FC<ExportDialogProps> = ({
  open,
  onOpenChange,
  onExport,
}) => {
  const [format, setFormat] = useState<'png' | 'svg' | 'json'>('png');
  const [filename, setFilename] = useState('infrastructure-diagram');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');

  const handleExport = () => {
    onExport({
      format,
      filename,
      backgroundColor: format === 'png' ? backgroundColor : undefined,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Diagram
          </DialogTitle>
          <DialogDescription>
            Choose the export format and options for your diagram.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Filename */}
          <div className="space-y-2">
            <Label htmlFor="filename">Filename</Label>
            <Input
              id="filename"
              value={filename}
              onChange={(e) => setFilename(e.target.value)}
              placeholder="Enter filename..."
            />
          </div>

          {/* Format Selection */}
          <div className="space-y-2">
            <Label>Export Format</Label>
            <RadioGroup
              value={format}
              onValueChange={(v) => setFormat(v as 'png' | 'svg' | 'json')}
              className="grid grid-cols-3 gap-4"
            >
              <div>
                <RadioGroupItem
                  value="png"
                  id="png"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="png"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <FileImage className="mb-3 h-6 w-6" />
                  <span className="text-sm">PNG</span>
                </Label>
              </div>

              <div>
                <RadioGroupItem
                  value="svg"
                  id="svg"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="svg"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <FileCode className="mb-3 h-6 w-6" />
                  <span className="text-sm">SVG</span>
                </Label>
              </div>

              <div>
                <RadioGroupItem
                  value="json"
                  id="json"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="json"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <FileJson className="mb-3 h-6 w-6" />
                  <span className="text-sm">JSON</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Background Color (PNG only) */}
          {format === 'png' && (
            <div className="space-y-2">
              <Label htmlFor="background">Background Color</Label>
              <div className="flex items-center gap-3">
                <Input
                  id="background"
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  placeholder="#ffffff"
                  className="flex-1"
                />
              </div>
            </div>
          )}

          {/* Format Info */}
          <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-md">
            {format === 'png' && (
              <p>PNG: Raster image format, best for sharing and presentations.</p>
            )}
            {format === 'svg' && (
              <p>SVG: Vector format, best for editing in design tools.</p>
            )}
            {format === 'json' && (
              <p>JSON: Save the diagram data to reopen later.</p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExportDialog;
