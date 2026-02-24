import React, { memo, useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import * as LucideIcons from 'lucide-react';
import type { NodeData } from '@/types';

interface InfrastructureNodeProps {
  data: NodeData;
  selected?: boolean;
}

const InfrastructureNode = memo(({ data, selected }: InfrastructureNodeProps) => {
  const { component, label, description, color, iconColor } = data;
  const [isHovered, setIsHovered] = useState(false);

  // Dynamically get the icon component
  const IconComponent = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string; size?: number; color?: string; style?: React.CSSProperties }>>)[component.icon] || LucideIcons.Box;

  const nodeColor = color || component.color;
  const iconSize = Math.min(component.defaultWidth, component.defaultHeight) * 0.35;

  const isTextOnly = component.id === 'text';
  const isRectangle = component.id === 'rectangle';
  const isGroup = component.category === 'network' && (component.id === 'vpc' || component.id === 'subnet');

  return (
    <div
      className={`relative transition-all duration-150 ${selected ? 'z-10' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: component.defaultWidth,
        height: component.defaultHeight,
      }}
    >
      {/* Selection indicator */}
      {selected && (
        <div
          className="absolute -inset-[3px] rounded-lg border-2 border-blue-500 pointer-events-none"
          style={{ zIndex: -1 }}
        />
      )}

      {/* Group container (VPC/Subnet style) */}
      {isGroup ? (
        <div
          className="w-full h-full rounded-lg border-2 border-dashed p-4 bg-opacity-5 flex flex-col items-start justify-start"
          style={{
            borderColor: nodeColor,
            backgroundColor: `${nodeColor}10`,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <IconComponent size={20} color={nodeColor} />
            <span className="text-xs font-semibold text-gray-700 truncate">{label}</span>
          </div>
          {description && (
            <span className="text-[10px] text-gray-500 truncate">{description}</span>
          )}
        </div>
      ) : isTextOnly ? (
        // Text-only node
        <div className="w-full h-full flex items-center justify-center text-sm font-medium text-gray-800">
          {label}
        </div>
      ) : isRectangle ? (
        // Rectangle shape
        <div
          className="w-full h-full rounded-md border-2 flex items-center justify-center bg-white bg-opacity-90"
          style={{ borderColor: nodeColor }}
        >
          <span className="text-xs font-medium text-gray-700 px-2 truncate">{label}</span>
        </div>
      ) : (
        // Standard infrastructure node
        <div
          className="w-full h-full rounded-xl border-2 flex flex-col items-center justify-center gap-2 bg-white shadow-sm hover:shadow-md transition-shadow p-2"
          style={{ borderColor: nodeColor }}
        >
          <div
            className="flex items-center justify-center rounded-lg p-2"
            style={{ backgroundColor: `${nodeColor}15` }}
          >
            <IconComponent
              size={iconSize}
              color={iconColor || nodeColor}
            />
          </div>
          <span className="text-[11px] font-semibold text-gray-700 text-center leading-tight line-clamp-2">
            {label}
          </span>
        </div>
      )}

      {/* Hover tooltip */}
      {isHovered && description && !isGroup && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50">
          {description}
        </div>
      )}

      {/* Connection handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-blue-500 !border-2 !border-white"
        style={{ top: -6 }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-blue-500 !border-2 !border-white"
        style={{ bottom: -6 }}
      />
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-blue-500 !border-2 !border-white"
        style={{ left: -6 }}
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-blue-500 !border-2 !border-white"
        style={{ right: -6 }}
      />
    </div>
  );
});

InfrastructureNode.displayName = 'InfrastructureNode';

export default InfrastructureNode;
