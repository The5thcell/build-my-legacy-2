import React from 'react';

import Button from '../../../components/ui/Button';

const BulkActions = ({ selectedLessons, onClearSelection, onBulkAction }) => {
  if (selectedLessons.length === 0) return null;

  const bulkActions = [
    {
      label: 'Share Selected',
      icon: 'Share',
      action: 'share',
      variant: 'outline'
    },
    {
      label: 'Schedule Delivery',
      icon: 'Clock',
      action: 'schedule',
      variant: 'outline'
    },
    {
      label: 'Export',
      icon: 'Download',
      action: 'export',
      variant: 'outline'
    },
    {
      label: 'Delete',
      icon: 'Trash2',
      action: 'delete',
      variant: 'destructive'
    }
  ];

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 animate-slide-in-bottom">
      <div className="bg-card border border-border rounded-lg shadow-depth-lg p-4 velvet-texture">
        <div className="flex items-center space-x-4">
          {/* Selection Info */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-primary-foreground">
                {selectedLessons.length}
              </span>
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">
                {selectedLessons.length} lesson{selectedLessons.length !== 1 ? 's' : ''} selected
              </div>
              <button
                onClick={onClearSelection}
                className="text-xs text-text-secondary hover:text-foreground transition-colors duration-300"
              >
                Clear selection
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="w-px h-8 bg-border"></div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {bulkActions.map((action) => (
              <Button
                key={action.action}
                variant={action.variant}
                size="sm"
                iconName={action.icon}
                onClick={() => onBulkAction(action.action, selectedLessons)}
                className="whitespace-nowrap"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;