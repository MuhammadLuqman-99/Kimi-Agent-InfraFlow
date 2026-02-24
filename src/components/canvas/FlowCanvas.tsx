import React, { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  Panel,
  SelectionMode,
  type Node,
  type Connection,
  type NodeChange,
  type EdgeChange,
  type NodeTypes,
  type XYPosition,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import InfrastructureNode from '@/components/nodes/InfrastructureNode';
import type { FlowNode, FlowEdge, ToolType } from '@/types';

const nodeTypes: NodeTypes = {
  infrastructure: InfrastructureNode as unknown as NodeTypes[string],
};

interface FlowCanvasProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
  onNodesChange: (nodes: FlowNode[]) => void;
  onEdgesChange: (edges: FlowEdge[]) => void;
  activeTool: ToolType;
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  onNodeSelect: (node: FlowNode | null) => void;
  selectedNode: FlowNode | null;
  onDrop: (event: React.DragEvent) => void;
  onDragOver: (event: React.DragEvent) => void;
}

const FlowCanvas: React.FC<FlowCanvasProps> = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  activeTool,
  showGrid,
  snapToGrid,
  gridSize,
  onNodeSelect,
  onDrop,
  onDragOver,
}) => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  const handleNodesChange = useCallback(
    (changes: NodeChange[]) => {
      let updatedNodes: FlowNode[] = [...nodes];
      
      for (const change of changes) {
        if (change.type === 'remove') {
          updatedNodes = updatedNodes.filter((n) => n.id !== change.id);
        } else if (change.type === 'position' && change.position) {
          updatedNodes = updatedNodes.map((n) =>
            n.id === change.id ? { ...n, position: change.position as XYPosition } : n
          );
        } else if (change.type === 'select') {
          const node = updatedNodes.find((n) => n.id === change.id);
          if (node) {
            onNodeSelect(change.selected ? node : null);
          }
        }
      }
      
      onNodesChange(updatedNodes);
    },
    [nodes, onNodesChange, onNodeSelect]
  );

  const handleEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      let updatedEdges: FlowEdge[] = [...edges];
      
      for (const change of changes) {
        if (change.type === 'remove') {
          updatedEdges = updatedEdges.filter((e) => e.id !== change.id);
        }
      }
      
      onEdgesChange(updatedEdges);
    },
    [edges, onEdgesChange]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      const newEdge: FlowEdge = {
        ...connection,
        id: `e${connection.source}-${connection.target}-${Date.now()}`,
        type: 'smoothstep',
        animated: true,
        style: { stroke: '#6b7280', strokeWidth: 2 },
      };
      onEdgesChange([...edges, newEdge]);
    },
    [edges, onEdgesChange]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      onNodeSelect(node as FlowNode);
    },
    [onNodeSelect]
  );

  const onPaneClick = useCallback(() => {
    onNodeSelect(null);
  }, [onNodeSelect]);

  return (
    <div
      ref={reactFlowWrapper}
      className="flex-1 h-full"
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        snapToGrid={snapToGrid}
        snapGrid={[gridSize, gridSize]}
        selectionMode={activeTool === 'select' ? SelectionMode.Full : SelectionMode.Partial}
        panOnDrag={activeTool === 'pan'}
        panOnScroll={true}
        zoomOnScroll={true}
        zoomOnPinch={true}
        zoomOnDoubleClick={false}
        selectNodesOnDrag={activeTool === 'select'}
        nodesConnectable={activeTool === 'connect'}
        elementsSelectable={activeTool === 'select'}
        className={`bg-gray-50 ${activeTool === 'pan' ? 'cursor-grab' : ''} ${activeTool === 'connect' ? 'cursor-crosshair' : ''}`}
      >
        {showGrid && (
          <Background
            variant={BackgroundVariant.Dots}
            gap={gridSize}
            size={1}
            color="#d1d5db"
          />
        )}
        <Controls className="!bg-white !border-gray-200 !shadow-md" />
        <MiniMap
          className="!bg-white !border-gray-200 !shadow-md"
          nodeStrokeWidth={3}
          zoomable
          pannable
        />
        
        {/* Status Panel */}
        <Panel position="bottom-left" className="bg-white rounded-lg shadow-md p-2 text-xs text-gray-500">
          <div className="flex items-center gap-4">
            <span>{nodes.length} nodes</span>
            <span>{edges.length} connections</span>
            <span className="capitalize">{activeTool} mode</span>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
};

export default FlowCanvas;
