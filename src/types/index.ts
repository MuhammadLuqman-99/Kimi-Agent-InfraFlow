import type { Node, Edge } from '@xyflow/react';

export type ComponentCategory = 'compute' | 'storage' | 'network' | 'database' | 'security' | 'analytics' | 'integration' | 'generic';

export interface InfrastructureComponent {
  id: string;
  name: string;
  category: ComponentCategory;
  icon: string;
  description: string;
  defaultWidth: number;
  defaultHeight: number;
  color: string;
}

export interface NodeData extends Record<string, unknown> {
  label: string;
  component: InfrastructureComponent;
  description?: string;
  properties?: Record<string, any>;
  color?: string;
  iconColor?: string;
}

export type FlowNode = Node<NodeData>;

export type FlowEdge = Edge;

export interface DiagramState {
  nodes: FlowNode[];
  edges: FlowEdge[];
  viewport: {
    x: number;
    y: number;
    zoom: number;
  };
}

export interface ExportOptions {
  format: 'png' | 'svg' | 'json';
  backgroundColor?: string;
  quality?: number;
}

export type ToolType = 'select' | 'pan' | 'connect' | 'rectangle' | 'text';

export interface ToolbarState {
  activeTool: ToolType;
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
}
