import React, { useState, useCallback, useRef } from 'react';
import { ReactFlowProvider, useReactFlow } from '@xyflow/react';
import { toPng, toSvg } from 'html-to-image';
import { v4 as uuidv4 } from 'uuid';
import { toast, Toaster } from 'sonner';

import ComponentLibrary from '@/components/panels/ComponentLibrary';
import PropertiesPanel from '@/components/panels/PropertiesPanel';
import Toolbar from '@/components/toolbar/Toolbar';
import FlowCanvas from '@/components/canvas/FlowCanvas';
import ExportDialog from '@/components/dialogs/ExportDialog';

import { useHistory } from '@/hooks/useHistory';
import { getComponentById } from '@/data/components';
import type { FlowNode, FlowEdge, ToolType, ToolbarState, DiagramState } from '@/types';
import './App.css';

// Initial empty state
const initialState: DiagramState = {
  nodes: [],
  edges: [],
  viewport: { x: 0, y: 0, zoom: 1 },
};

function AppContent() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  // History management
  const { state, set, undo, redo, canUndo, canRedo, reset } = useHistory(initialState);

  // UI State
  const [toolbarState, setToolbarState] = useState<ToolbarState>({
    activeTool: 'select',
    showGrid: true,
    snapToGrid: true,
    gridSize: 20,
  });

  const [selectedNode, setSelectedNode] = useState<FlowNode | null>(null);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Update nodes with history
  const updateNodes = useCallback(
    (nodes: FlowNode[]) => {
      set((prev) => ({ ...prev, nodes }));
    },
    [set]
  );

  // Update edges with history
  const updateEdges = useCallback(
    (edges: FlowEdge[]) => {
      set((prev) => ({ ...prev, edges }));
    },
    [set]
  );

  // Drag and drop handlers
  const onDragStart = useCallback((event: React.DragEvent, componentId: string) => {
    event.dataTransfer.setData('application/reactflow', componentId);
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const componentId = event.dataTransfer.getData('application/reactflow');
      if (!componentId) return;

      const component = getComponentById(componentId);
      if (!component) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      // Adjust position to center the node
      const adjustedPosition = {
        x: position.x - component.defaultWidth / 2,
        y: position.y - component.defaultHeight / 2,
      };

      // Snap to grid if enabled
      const finalPosition = toolbarState.snapToGrid
        ? {
            x: Math.round(adjustedPosition.x / toolbarState.gridSize) * toolbarState.gridSize,
            y: Math.round(adjustedPosition.y / toolbarState.gridSize) * toolbarState.gridSize,
          }
        : adjustedPosition;

      const newNode: FlowNode = {
        id: uuidv4(),
        type: 'infrastructure',
        position: finalPosition,
        data: {
          label: component.name,
          component,
          description: component.description,
        },
        width: component.defaultWidth,
        height: component.defaultHeight,
      };

      set((prev) => ({
        ...prev,
        nodes: [...prev.nodes, newNode],
      }));

      toast.success(`${component.name} added to diagram`);
    },
    [screenToFlowPosition, toolbarState, set]
  );

  // Node operations
  const handleUpdateNode = useCallback(
    (nodeId: string, data: Record<string, unknown>) => {
      set((prev) => ({
        ...prev,
        nodes: prev.nodes.map((n) =>
          n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n
        ),
      }));
    },
    [set]
  );

  const handleDeleteNode = useCallback(
    (nodeId: string) => {
      set((prev) => ({
        ...prev,
        nodes: prev.nodes.filter((n) => n.id !== nodeId),
        edges: prev.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
      }));
      setSelectedNode(null);
      toast.success('Component deleted');
    },
    [set]
  );

  // Toolbar actions
  const handleToolChange = useCallback((tool: ToolType) => {
    setToolbarState((prev) => ({ ...prev, activeTool: tool }));
  }, []);

  const handleToggleGrid = useCallback(() => {
    setToolbarState((prev) => ({ ...prev, showGrid: !prev.showGrid }));
  }, []);

  const handleToggleSnap = useCallback(() => {
    setToolbarState((prev) => ({ ...prev, snapToGrid: !prev.snapToGrid }));
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoomLevel((prev) => Math.min(prev * 1.2, 2));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel((prev) => Math.max(prev / 1.2, 0.1));
  }, []);

  const handleFitView = useCallback(() => {
    setZoomLevel(1);
  }, []);

  const handleClear = useCallback(() => {
    if (confirm('Are you sure you want to clear the canvas? This action cannot be undone.')) {
      reset(initialState);
      setSelectedNode(null);
      toast.success('Canvas cleared');
    }
  }, [reset]);

  const handleNew = useCallback(() => {
    if (confirm('Create a new diagram? Unsaved changes will be lost.')) {
      reset(initialState);
      setSelectedNode(null);
      toast.success('New diagram created');
    }
  }, [reset]);

  // Export functionality
  const handleExport = useCallback(
    async (options: { format: 'png' | 'svg' | 'json'; filename: string; backgroundColor?: string }) => {
      const { format, filename, backgroundColor } = options;

      if (format === 'json') {
        const dataStr = JSON.stringify(state, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filename}.json`;
        link.click();
        URL.revokeObjectURL(url);
        toast.success('Diagram exported as JSON');
        return;
      }

      const flowElement = document.querySelector('.react-flow__viewport') as HTMLElement;
      if (!flowElement) {
        toast.error('Could not find diagram element');
        return;
      }

      try {
        let dataUrl: string;

        if (format === 'png') {
          dataUrl = await toPng(flowElement, {
            backgroundColor: backgroundColor || '#ffffff',
            quality: 1,
            pixelRatio: 2,
          });
        } else {
          dataUrl = await toSvg(flowElement, {
            backgroundColor: backgroundColor || '#ffffff',
          });
        }

        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `${filename}.${format}`;
        link.click();

        toast.success(`Diagram exported as ${format.toUpperCase()}`);
      } catch (error) {
        console.error('Export error:', error);
        toast.error('Failed to export diagram');
      }
    },
    [state]
  );

  // Keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey) {
        switch (event.key.toLowerCase()) {
          case 'z':
            event.preventDefault();
            if (event.shiftKey) {
              redo();
            } else {
              undo();
            }
            break;
          case 'y':
            event.preventDefault();
            redo();
            break;
          case 'n':
            event.preventDefault();
            handleNew();
            break;
          case 'e':
            event.preventDefault();
            setExportDialogOpen(true);
            break;
        }
      } else {
        switch (event.key.toLowerCase()) {
          case 'v':
            handleToolChange('select');
            break;
          case 'h':
            handleToolChange('pan');
            break;
          case 'c':
            handleToolChange('connect');
            break;
          case 'g':
            handleToggleGrid();
            break;
          case 's':
            if (!event.ctrlKey && !event.metaKey) {
              handleToggleSnap();
            }
            break;
          case 'f':
            handleFitView();
            break;
          case '+':
          case '=':
            handleZoomIn();
            break;
          case '-':
            handleZoomOut();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, handleNew, handleToolChange, handleToggleGrid, handleToggleSnap, handleFitView, handleZoomIn, handleZoomOut]);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Toaster position="top-center" richColors />
      
      {/* Toolbar */}
      <Toolbar
        toolbarState={toolbarState}
        onToolChange={handleToolChange}
        onToggleGrid={handleToggleGrid}
        onToggleSnap={handleToggleSnap}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitView={handleFitView}
        onUndo={undo}
        onRedo={redo}
        canUndo={canUndo}
        canRedo={canRedo}
        onExport={() => setExportDialogOpen(true)}
        onClear={handleClear}
        onNew={handleNew}
        zoomLevel={zoomLevel}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Component Library */}
        <div className="w-72 flex-shrink-0">
          <ComponentLibrary onDragStart={onDragStart} />
        </div>

        {/* Canvas */}
        <div ref={reactFlowWrapper} className="flex-1">
          <FlowCanvas
            nodes={state.nodes}
            edges={state.edges}
            onNodesChange={updateNodes}
            onEdgesChange={updateEdges}
            activeTool={toolbarState.activeTool}
            showGrid={toolbarState.showGrid}
            snapToGrid={toolbarState.snapToGrid}
            gridSize={toolbarState.gridSize}
            onNodeSelect={setSelectedNode}
            selectedNode={selectedNode}
            onDrop={onDrop}
            onDragOver={onDragOver}
          />
        </div>

        {/* Properties Panel */}
        <div className="w-80 flex-shrink-0">
          <PropertiesPanel
            selectedNode={selectedNode}
            onUpdateNode={handleUpdateNode}
            onDeleteNode={handleDeleteNode}
            onClearSelection={() => setSelectedNode(null)}
          />
        </div>
      </div>

      {/* Export Dialog */}
      <ExportDialog
        open={exportDialogOpen}
        onOpenChange={setExportDialogOpen}
        onExport={handleExport}
      />
    </div>
  );
}

function App() {
  return (
    <ReactFlowProvider>
      <AppContent />
    </ReactFlowProvider>
  );
}

export default App;
