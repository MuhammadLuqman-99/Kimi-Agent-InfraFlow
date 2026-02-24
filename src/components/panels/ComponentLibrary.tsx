import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { infrastructureComponents, componentCategories } from '@/data/components';
import type { ComponentCategory } from '@/types';
import * as LucideIcons from 'lucide-react';

interface ComponentLibraryProps {
  onDragStart: (event: React.DragEvent, componentId: string) => void;
}

const ComponentLibrary: React.FC<ComponentLibraryProps> = ({ onDragStart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<ComponentCategory>>(
    new Set(['compute', 'network', 'database'])
  );

  const toggleCategory = (category: ComponentCategory) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  const filteredComponents = searchQuery
    ? infrastructureComponents.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : infrastructureComponents;

  const getComponentsForCategory = (category: ComponentCategory) => {
    return filteredComponents.filter((c) => c.category === category);
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Components</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9"
          />
        </div>
      </div>

      {/* Component List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {searchQuery ? (
            // Search results view
            <div className="space-y-1">
              {filteredComponents.map((component) => (
                <DraggableComponentItem
                  key={component.id}
                  component={component}
                  onDragStart={onDragStart}
                />
              ))}
              {filteredComponents.length === 0 && (
                <div className="text-center py-8 text-gray-500 text-sm">
                  No components found
                </div>
              )}
            </div>
          ) : (
            // Category view
            <div className="space-y-1">
              {componentCategories.map((category) => {
                const components = getComponentsForCategory(category.id);
                if (components.length === 0) return null;

                const isExpanded = expandedCategories.has(category.id);

                return (
                  <div key={category.id} className="mb-2">
                    <button
                      onClick={() => toggleCategory(category.id)}
                      className="w-full flex items-center gap-2 px-2 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      {category.name}
                      <span className="ml-auto text-xs text-gray-400">
                        {components.length}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="ml-4 mt-1 space-y-1">
                        {components.map((component) => (
                          <DraggableComponentItem
                            key={component.id}
                            component={component}
                            onDragStart={onDragStart}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

interface DraggableComponentItemProps {
  component: (typeof infrastructureComponents)[0];
  onDragStart: (event: React.DragEvent, componentId: string) => void;
}

const DraggableComponentItem: React.FC<DraggableComponentItemProps> = ({
  component,
  onDragStart,
}) => {
  const IconComponent =
    (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string; size?: number; style?: React.CSSProperties }>>)[
      component.icon
    ] || LucideIcons.Box;

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, component.id)}
      className="flex items-center gap-3 px-3 py-2 rounded-md cursor-grab hover:bg-gray-100 transition-colors group active:cursor-grabbing"
    >
      <div
        className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: `${component.color}15` }}
      >
        <IconComponent size={16} style={{ color: component.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-gray-700 truncate">
          {component.name}
        </div>
        <div className="text-xs text-gray-400 truncate">{component.description}</div>
      </div>
    </div>
  );
};

export default ComponentLibrary;
