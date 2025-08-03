import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const QuickActionFloat = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Don't render on authentication portal
  if (location.pathname === '/authentication-portal') {
    return null;
  }

  const quickActions = [
    {
      label: 'Add Memory',
      icon: 'Camera',
      action: () => navigate('/memory-creation-studio'),
      color: 'bg-primary hover:bg-primary/90',
      description: 'Capture a precious moment'
    },
    {
      label: 'Record Lesson',
      icon: 'Mic',
      action: () => navigate('/life-lessons-archive'),
      color: 'bg-accent hover:bg-accent/90',
      description: 'Share your wisdom'
    },
    {
      label: 'Schedule Capsule',
      icon: 'Clock',
      action: () => navigate('/time-capsule-vault'),
      color: 'bg-secondary hover:bg-secondary/90',
      description: 'Send to the future'
    },
    {
      label: 'Add Family Member',
      icon: 'UserPlus',
      action: () => navigate('/interactive-family-tree'),
      color: 'bg-success hover:bg-success/90',
      description: 'Expand your tree'
    }
  ];

  const handleMainAction = () => {
    if (isExpanded) {
      setIsExpanded(false);
    } else {
      setIsExpanded(true);
    }
  };

  const handleQuickAction = (action) => {
    action();
    setIsExpanded(false);
  };

  return (
    <>
      {/* Backdrop */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-background/20 backdrop-blur-sm z-70 transition-opacity duration-300"
          onClick={() => setIsExpanded(false)}
        />
      )}

      {/* Quick Actions Container */}
      <div className="fixed bottom-6 right-6 z-80">
        {/* Expanded Actions */}
        {isExpanded && (
          <div className="absolute bottom-16 right-0 space-y-3 animate-fade-in">
            {quickActions.map((action, index) => (
              <div
                key={action.label}
                className="flex items-center space-x-3 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Action Label */}
                <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-depth velvet-texture">
                  <div className="text-sm font-medium text-foreground whitespace-nowrap">
                    {action.label}
                  </div>
                  <div className="text-xs text-text-secondary">
                    {action.description}
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleQuickAction(action.action)}
                  className={`
                    w-12 h-12 rounded-full ${action.color} text-white shadow-depth-lg
                    flex items-center justify-center transition-all duration-300
                    hover:scale-110 hover:shadow-cosmic stellar-focus
                  `}
                  title={action.label}
                >
                  <Icon name={action.icon} size={20} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Main FAB */}
        <button
          onClick={handleMainAction}
          className={`
            w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground
            shadow-depth-lg flex items-center justify-center transition-all duration-300
            hover:scale-110 hover:shadow-cosmic stellar-focus breathing-animation
            ${isExpanded ? 'rotate-45' : 'rotate-0'}
          `}
          title={isExpanded ? 'Close quick actions' : 'Quick actions'}
        >
          <Icon name={isExpanded ? "X" : "Plus"} size={24} />
        </button>

        {/* Pulse Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-stellar-pulse pointer-events-none"></div>
      </div>
    </>
  );
};

export default QuickActionFloat;