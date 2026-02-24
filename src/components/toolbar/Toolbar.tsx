import React from 'react';
import {
  MousePointer2,
  Hand,
  GitBranch,
  Grid3X3,
  Magnet,
  ZoomIn,
  ZoomOut,
  Maximize,
  Undo2,
  Redo2,
  Download,
  Trash2,
  FilePlus,
  FolderOpen,
  Save,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { ToolType, ToolbarState } from '@/types';

interface ToolbarProps {
  toolbarState: ToolbarState;
  onToolChange: (tool: ToolType) => void;
  onToggleGrid: () => void;
  onToggleSnap: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onExport: () => void;
  onClear: () => void;
  onNew: () => void;
  zoomLevel: number;
}

const Toolbar: React.FC<ToolbarProps> = ({
  toolbarState,
  onToolChange,
  onToggleGrid,
  onToggleSnap,
  onZoomIn,
  onZoomOut,
  onFitView,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onExport,
  onClear,
  onNew,
  zoomLevel,
}) => {
  const tools: { id: ToolType; icon: React.ElementType; label: string }[] = [
    { id: 'select', icon: MousePointer2, label: 'Select (V)' },
    { id: 'pan', icon: Hand, label: 'Pan (H)' },
    { id: 'connect', icon: GitBranch, label: 'Connect (C)' },
  ];

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex items-center gap-1 p-2 bg-white border-b border-gray-200 shadow-sm">
        {/* File Operations */}
        <div className="flex items-center gap-1">
          <ToolbarButton
            icon={FilePlus}
            label="New Diagram (Ctrl+N)"
            onClick={onNew}
          />
          <ToolbarButton
            icon={Save}
            label="Save (Ctrl+S)"
            onClick={() => {}}
          />
          <ToolbarButton
            icon={FolderOpen}
            label="Open (Ctrl+O)"
            onClick={() => {}}
          />
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* History */}
        <div className="flex items-center gap-1">
          <ToolbarButton
            icon={Undo2}
            label="Undo (Ctrl+Z)"
            onClick={onUndo}
            disabled={!canUndo}
          />
          <ToolbarButton
            icon={Redo2}
            label="Redo (Ctrl+Y)"
            onClick={onRedo}
            disabled={!canRedo}
          />
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Tools */}
        <div className="flex items-center gap-1">
          {tools.map((tool) => (
            <ToolbarButton
              key={tool.id}
              icon={tool.icon}
              label={tool.label}
              onClick={() => onToolChange(tool.id)}
              active={toolbarState.activeTool === tool.id}
            />
          ))}
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* View Options */}
        <div className="flex items-center gap-1">
          <ToolbarButton
            icon={Grid3X3}
            label="Toggle Grid (G)"
            onClick={onToggleGrid}
            active={toolbarState.showGrid}
          />
          <ToolbarButton
            icon={Magnet}
            label="Snap to Grid (S)"
            onClick={onToggleSnap}
            active={toolbarState.snapToGrid}
          />
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Zoom Controls */}
        <div className="flex items-center gap-1">
          <ToolbarButton
            icon={ZoomOut}
            label="Zoom Out (-)"
            onClick={onZoomOut}
          />
          <div className="w-16 text-center text-sm text-gray-600 font-medium">
            {Math.round(zoomLevel * 100)}%
          </div>
          <ToolbarButton
            icon={ZoomIn}
            label="Zoom In (+)"
            onClick={onZoomIn}
          />
          <ToolbarButton
            icon={Maximize}
            label="Fit View (F)"
            onClick={onFitView}
          />
        </div>

        <div className="flex-1" />

        {/* Actions */}
        <div className="flex items-center gap-1">
          <ToolbarButton
            icon={Download}
            label="Export (Ctrl+E)"
            onClick={onExport}
          />
          <ToolbarButton
            icon={Trash2}
            label="Clear Canvas (Delete)"
            onClick={onClear}
            variant="destructive"
          />
        </div>
      </div>
    </TooltipProvider>
  );
};

interface ToolbarButtonProps {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  variant?: 'default' | 'destructive';
}

const ToolbarButton: React.FC<ToolbarButtonProps> = ({
  icon: Icon,
  label,
  onClick,
  active,
  disabled,
  variant = 'default',
}) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant={active ? 'default' : 'ghost'}
          size="icon"
          onClick={onClick}
          disabled={disabled}
          className={
            `h-8 w-8 ${
              variant === 'destructive' &&
              !active
                ? 'hover:bg-red-100 hover:text-red-600'
                : ''
            }`
          }
        >
          <Icon className="w-4 h-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default Toolbar;
