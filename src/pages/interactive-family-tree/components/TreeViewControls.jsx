import React from 'react';
import Icon from '../../../components/AppIcon';


const TreeViewControls = ({ viewMode, onViewModeChange, onAddMember }) => {
  const viewModes = [
    {
      id: 'hierarchical',
      label: 'Tree View',
      icon: 'GitBranch',
      description: 'Traditional family tree layout'
    },
    {
      id: 'circular',
      label: 'Ancestry Wheel',
      icon: 'Circle',
      description: 'Circular ancestry visualization'
    },
    {
      id: 'timeline',
      label: 'Timeline',
      icon: 'Calendar',
      description: 'Generational timeline view'
    }
  ];

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-card border border-border rounded-full shadow-depth-lg velvet-texture p-2 flex items-center space-x-2">
        {/* View Mode Selector */}
        <div className="flex items-center space-x-1">
          {viewModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onViewModeChange(mode.id)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 stellar-focus
                ${viewMode === mode.id
                  ? 'bg-primary text-primary-foreground shadow-cosmic'
                  : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                }
              `}
              title={mode.description}
            >
              <Icon name={mode.icon} size={16} />
              <span className="hidden sm:inline">{mode.label}</span>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-border"></div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onAddMember}
            className="flex items-center space-x-2 px-4 py-2 rounded-full bg-success text-success-foreground text-sm font-medium hover:bg-success/90 transition-all duration-300 stellar-focus"
            title="Add family member"
          >
            <Icon name="UserPlus" size={16} />
            <span className="hidden sm:inline">Add Member</span>
          </button>

          <button
            className="flex items-center space-x-2 px-4 py-2 rounded-full text-text-secondary hover:text-foreground hover:bg-surface/50 text-sm font-medium transition-all duration-300 stellar-focus"
            title="Export tree"
          >
            <Icon name="Download" size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>

          <button
            className="flex items-center space-x-2 px-4 py-2 rounded-full text-text-secondary hover:text-foreground hover:bg-surface/50 text-sm font-medium transition-all duration-300 stellar-focus"
            title="Share tree"
          >
            <Icon name="Share" size={16} />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>

      {/* Floating Help */}
      <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg px-3 py-2 shadow-depth text-xs text-text-secondary whitespace-nowrap">
        <div className="flex items-center space-x-2">
          <Icon name="Info" size={12} />
          <span>Drag to pan • Scroll to zoom • Click members for details</span>
        </div>
      </div>
    </div>
  );
};

export default TreeViewControls;