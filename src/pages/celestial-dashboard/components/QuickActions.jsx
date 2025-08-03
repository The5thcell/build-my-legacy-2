import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const [isRecording, setIsRecording] = useState(false);
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'record-memory',
      title: 'Record Memory',
      description: 'Capture a precious moment',
      icon: 'Camera',
      color: 'bg-primary hover:bg-primary/90',
      textColor: 'text-primary-foreground',
      action: () => navigate('/memory-creation-studio'),
      shortcut: 'R'
    },
    {
      id: 'write-lesson',
      title: 'Write Lesson',
      description: 'Share your wisdom',
      icon: 'PenTool',
      color: 'bg-accent hover:bg-accent/90',
      textColor: 'text-accent-foreground',
      action: () => navigate('/life-lessons-archive'),
      shortcut: 'L'
    },
    {
      id: 'upload-document',
      title: 'Upload Document',
      description: 'Add important files',
      icon: 'Upload',
      color: 'bg-secondary hover:bg-secondary/90',
      textColor: 'text-secondary-foreground',
      action: () => handleFileUpload(),
      shortcut: 'U'
    },
    {
      id: 'schedule-capsule',
      title: 'Schedule Capsule',
      description: 'Send to the future',
      icon: 'Clock',
      color: 'bg-success hover:bg-success/90',
      textColor: 'text-success-foreground',
      action: () => navigate('/time-capsule-vault'),
      shortcut: 'T'
    }
  ];

  const handleFileUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png,.mp4,.mp3';
    input.onchange = (e) => {
      const files = Array.from(e.target.files);
      console.log('Files selected:', files);
      // Handle file upload logic here
    };
    input.click();
  };

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Start recording
      console.log('Starting voice recording...');
      setTimeout(() => {
        setIsRecording(false);
        console.log('Recording stopped');
      }, 5000); // Auto-stop after 5 seconds for demo
    } else {
      // Stop recording
      console.log('Stopping voice recording...');
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 velvet-texture">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-heading font-semibold text-foreground mb-1">Quick Actions</h2>
          <p className="text-sm text-text-secondary">Create and preserve instantly</p>
        </div>
        
        {/* Voice Recording Button */}
        <button
          onClick={handleVoiceRecord}
          className={`
            relative p-3 rounded-full transition-all duration-300 stellar-focus
            ${isRecording 
              ? 'bg-error text-error-foreground animate-stellar-pulse' 
              : 'bg-surface/50 text-text-secondary hover:text-foreground hover:bg-surface'
            }
          `}
          title={isRecording ? 'Stop recording' : 'Start voice recording'}
        >
          <Icon name={isRecording ? 'Square' : 'Mic'} size={20} />
          {isRecording && (
            <div className="absolute inset-0 rounded-full border-2 border-error animate-stellar-pulse" />
          )}
        </button>
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => (
          <button
            key={action.id}
            onClick={action.action}
            className={`
              relative group p-4 rounded-lg transition-all duration-300 stellar-focus
              ${action.color} ${action.textColor}
              hover:scale-105 hover:shadow-depth-lg
            `}
            title={`${action.title} (Shortcut: ${action.shortcut})`}
          >
            {/* Background Glow */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Content */}
            <div className="relative flex flex-col items-center text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Icon name={action.icon} size={24} />
              </div>
              
              <div>
                <h3 className="font-medium text-sm mb-1">{action.title}</h3>
                <p className="text-xs opacity-80">{action.description}</p>
              </div>
            </div>

            {/* Shortcut Badge */}
            <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xs font-mono font-medium">{action.shortcut}</span>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 rounded-lg border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        ))}
      </div>

      {/* Additional Actions */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-sm text-text-secondary hover:text-foreground transition-colors duration-300 stellar-focus">
            <Icon name="FolderPlus" size={16} />
            <span>Create Folder</span>
          </button>
          
          <button className="flex items-center space-x-2 text-sm text-text-secondary hover:text-foreground transition-colors duration-300 stellar-focus">
            <Icon name="Users" size={16} />
            <span>Add Family</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-text-secondary">Use keyboard shortcuts</span>
          <div className="flex items-center space-x-1">
            <kbd className="px-2 py-1 text-xs bg-surface border border-border rounded font-mono">Ctrl</kbd>
            <span className="text-xs text-text-secondary">+</span>
            <kbd className="px-2 py-1 text-xs bg-surface border border-border rounded font-mono">Key</kbd>
          </div>
        </div>
      </div>

      {/* Recording Status */}
      {isRecording && (
        <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-lg animate-fade-in">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-error rounded-full animate-stellar-pulse" />
            <span className="text-sm text-error font-medium">Recording in progress...</span>
            <div className="flex-1" />
            <button
              onClick={handleVoiceRecord}
              className="text-xs text-error hover:text-error/80 transition-colors duration-300"
            >
              Stop
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickActions;