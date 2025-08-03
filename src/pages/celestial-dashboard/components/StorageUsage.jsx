import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StorageUsage = ({ isCollapsed }) => {
  const [showDetails, setShowDetails] = useState(false);

  const storageData = {
    used: 12.4, // GB
    total: 50, // GB
    breakdown: [
      { type: 'Photos & Videos', used: 8.2, color: 'bg-primary', icon: 'Image' },
      { type: 'Audio Files', used: 2.1, color: 'bg-accent', icon: 'Mic' },
      { type: 'Documents', used: 1.8, color: 'bg-secondary', icon: 'FileText' },
      { type: 'Other', used: 0.3, color: 'bg-success', icon: 'Archive' }
    ]
  };

  const usagePercentage = (storageData.used / storageData.total) * 100;
  const isNearLimit = usagePercentage > 80;

  if (isCollapsed) {
    return (
      <div className="p-4">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-12 h-12 relative">
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray={`${usagePercentage}, 100`}
                className="text-primary"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-border"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-medium text-foreground">
                {Math.round(usagePercentage)}%
              </span>
            </div>
          </div>
          
          {isNearLimit && (
            <div className="w-2 h-2 bg-warning rounded-full animate-stellar-pulse" />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-semibold text-foreground">Storage Usage</h3>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="p-1 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
        >
          <Icon name={showDetails ? "ChevronUp" : "ChevronDown"} size={16} />
        </button>
      </div>

      {/* Usage Overview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Used</span>
          <span className="font-medium text-foreground">
            {storageData.used} GB of {storageData.total} GB
          </span>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                isNearLimit ? 'bg-warning' : 'bg-primary'
              }`}
              style={{ width: `${usagePercentage}%` }}
            />
          </div>
          
          {/* Usage Segments */}
          {showDetails && (
            <div className="absolute top-0 w-full h-2 flex rounded-full overflow-hidden">
              {storageData.breakdown.map((item, index) => {
                const itemPercentage = (item.used / storageData.total) * 100;
                return (
                  <div
                    key={item.type}
                    className={`h-full ${item.color}`}
                    style={{ width: `${itemPercentage}%` }}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Warning Message */}
        {isNearLimit && (
          <div className="flex items-center space-x-2 p-2 bg-warning/10 border border-warning/20 rounded-lg">
            <Icon name="AlertTriangle" size={14} className="text-warning" />
            <span className="text-xs text-warning">Storage almost full</span>
          </div>
        )}
      </div>

      {/* Detailed Breakdown */}
      {showDetails && (
        <div className="space-y-2 animate-fade-in">
          {storageData.breakdown.map((item) => (
            <div key={item.type} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <Icon name={item.icon} size={14} className="text-text-secondary" />
                <span className="text-sm text-foreground">{item.type}</span>
              </div>
              <span className="text-sm font-medium text-text-secondary">
                {item.used} GB
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-2 pt-2 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          iconName="Upload"
          iconPosition="left"
        >
          Manage Storage
        </Button>
        
        {isNearLimit && (
          <Button
            variant="default"
            size="sm"
            fullWidth
            iconName="Zap"
            iconPosition="left"
          >
            Upgrade Plan
          </Button>
        )}
      </div>
    </div>
  );
};

export default StorageUsage;