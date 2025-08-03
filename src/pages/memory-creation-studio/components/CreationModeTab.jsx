import React from 'react';
import Icon from '../../../components/AppIcon';

const CreationModeTab = ({ mode, isActive, onClick, icon, label, description }) => {
  return (
    <button
      onClick={() => onClick(mode)}
      className={`
        flex-1 min-w-0 p-4 rounded-lg transition-all duration-300 stellar-focus
        ${isActive 
          ? 'bg-primary text-primary-foreground shadow-cosmic' 
          : 'bg-surface/50 text-text-secondary hover:text-foreground hover:bg-surface'
        }
      `}
      title={description}
    >
      <div className="flex flex-col items-center space-y-2 sm:flex-row sm:space-y-0 sm:space-x-3">
        <div className={`
          w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300
          ${isActive ? 'bg-primary-foreground/20' : 'bg-primary/10'}
        `}>
          <Icon 
            name={icon} 
            size={20} 
            className={isActive ? 'text-primary-foreground' : 'text-primary'} 
          />
        </div>
        <div className="text-center sm:text-left">
          <div className="font-medium text-sm">{label}</div>
          <div className={`text-xs ${isActive ? 'text-primary-foreground/70' : 'text-text-secondary'}`}>
            {description}
          </div>
        </div>
      </div>
    </button>
  );
};

export default CreationModeTab;