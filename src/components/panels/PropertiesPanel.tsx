import React from 'react';
import { X, Type, Palette, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { FlowNode } from '@/types';

interface PropertiesPanelProps {
  selectedNode: FlowNode | null;
  onUpdateNode: (nodeId: string, data: Record<string, unknown>) => void;
  onDeleteNode: (nodeId: string) => void;
  onClearSelection: () => void;
}

const colorOptions = [
  '#FF9900', // Orange (Compute)
  '#2196F3', // Blue (Storage)
  '#9C27B0', // Purple (Network)
  '#4CAF50', // Green (Database)
  '#F44336', // Red (Security)
  '#00BCD4', // Cyan (Analytics)
  '#FF5722', // Deep Orange (Integration)
  '#607D8B', // Blue Gray (Generic)
  '#795548', // Brown
  '#E91E63', // Pink
  '#3F51B5', // Indigo
  '#009688', // Teal
];

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  selectedNode,
  onUpdateNode,
  onDeleteNode,
  onClearSelection,
}) => {
  if (!selectedNode) {
    return (
      <div className="flex flex-col h-full bg-white border-l border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Properties</h2>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <Info className="w-12 h-12 text-gray-300 mb-4" />
          <p className="text-gray-500 text-sm">
            Select a component on the canvas to view and edit its properties
          </p>
        </div>
      </div>
    );
  }

  const { data, id } = selectedNode;
  const component = data.component as { name: string; category: string; icon: string; defaultWidth: number; defaultHeight: number; color: string; id: string };
  const label = data.label as string;
  const description = data.description as string | undefined;
  const color = data.color as string | undefined;

  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateNode(id, { label: e.target.value });
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdateNode(id, { description: e.target.value });
  };

  const handleColorChange = (newColor: string) => {
    onUpdateNode(id, { color: newColor });
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Properties</h2>
        <Button variant="ghost" size="icon" onClick={onClearSelection}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* Component Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${component.color}15` }}
              >
                <span className="text-lg">{component.icon.charAt(0)}</span>
              </div>
              <div>
                <div className="font-medium text-gray-800">{component.name}</div>
                <div className="text-xs text-gray-500 capitalize">{component.category}</div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Label */}
          <div className="space-y-2">
            <Label htmlFor="label" className="flex items-center gap-2">
              <Type className="w-4 h-4" />
              Label
            </Label>
            <Input
              id="label"
              value={label}
              onChange={handleLabelChange}
              placeholder="Enter label..."
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="flex items-center gap-2">
              <Info className="w-4 h-4" />
              Description
            </Label>
            <Textarea
              id="description"
              value={description || ''}
              onChange={handleDescriptionChange}
              placeholder="Enter description..."
              rows={3}
            />
          </div>

          {/* Color */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Color
            </Label>
            <div className="grid grid-cols-6 gap-2">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  onClick={() => handleColorChange(c)}
                  className={
                    `w-8 h-8 rounded-full border-2 transition-all ${
                      color === c
                        ? 'border-gray-800 scale-110'
                        : 'border-transparent hover:scale-105'
                    }`
                  }
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <Separator />

          {/* Dimensions */}
          <div className="space-y-2">
            <Label>Dimensions</Label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">Width</div>
                <div className="text-sm font-medium">{component.defaultWidth}px</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Height</div>
                <div className="text-sm font-medium">{component.defaultHeight}px</div>
              </div>
            </div>
          </div>

          {/* Position */}
          <div className="space-y-2">
            <Label>Position</Label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">X</div>
                <div className="text-sm font-medium">
                  {Math.round(selectedNode.position.x)}px
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Y</div>
                <div className="text-sm font-medium">
                  {Math.round(selectedNode.position.y)}px
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="space-y-2">
            <Button
              variant="destructive"
              className="w-full"
              onClick={() => onDeleteNode(id)}
            >
              Delete Component
            </Button>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default PropertiesPanel;
