import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import QuickActionFloat from '../../components/ui/QuickActionFloat';
import AIAssistantChat from '../../components/ui/AIAssistantChat';
import ModuleNavPanel from '../../components/ui/ModuleNavPanel';

// Import components
import CreationModeTab from './components/CreationModeTab';
import TextEditor from './components/TextEditor';
import AudioRecorder from './components/AudioRecorder';
import VideoCapture from './components/VideoCapture';
import FileUploader from './components/FileUploader';
import MemoryMetadata from './components/MemoryMetadata';
import AIAssistancePanel from './components/AIAssistancePanel';

const MemoryCreationStudio = () => {
  const [activeMode, setActiveMode] = useState('text');
  const [content, setContent] = useState('');
  const [metadata, setMetadata] = useState({
    title: '',
    category: '',
    privacy: 'private',
    date: new Date().toISOString().split('T')[0],
    location: '',
    tags: [],
    emotions: [],
    people: '',
    description: '',
    isTimeCapsule: false,
    deliveryDate: '',
    recipient: ''
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const location = useLocation();

  const creationModes = [
    {
      mode: 'text',
      icon: 'PenTool',
      label: 'Text Writing',
      description: 'Rich text editor'
    },
    {
      mode: 'audio',
      icon: 'Mic',
      label: 'Audio Recording',
      description: 'Voice recordings'
    },
    {
      mode: 'video',
      icon: 'Video',
      label: 'Video Capture',
      description: 'Video memories'
    },
    {
      mode: 'upload',
      icon: 'Upload',
      label: 'File Upload',
      description: 'Photos & documents'
    }
  ];

  useEffect(() => {
    // Auto-save functionality
    const autoSaveInterval = setInterval(() => {
      if (hasUnsavedChanges) {
        handleSave();
      }
    }, 30000); // Auto-save every 30 seconds

    return () => clearInterval(autoSaveInterval);
  }, [hasUnsavedChanges]);

  const handleContentChange = (newContent) => {
    setContent(newContent);
    setHasUnsavedChanges(true);
  };

  const handleMetadataChange = (newMetadata) => {
    setMetadata(newMetadata);
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    // Simulate save operation
    console.log('Saving memory:', { content, metadata });
    setLastSaved(new Date());
    setHasUnsavedChanges(false);
  };

  const handleRecordingComplete = (recording) => {
    console.log('Recording completed:', recording);
    setHasUnsavedChanges(true);
  };

  const handleVideoComplete = (video) => {
    console.log('Video completed:', video);
    setHasUnsavedChanges(true);
  };

  const handleFilesUploaded = (files) => {
    console.log('Files uploaded:', files);
    setHasUnsavedChanges(true);
  };

  const handleAISuggestion = (suggestion) => {
    console.log('AI suggestion applied:', suggestion);
    if (suggestion.type === 'prompt') {
      setContent(prev => prev + '\n\n' + suggestion.content);
    }
    setHasUnsavedChanges(true);
  };

  const renderCreationMode = () => {
    switch (activeMode) {
      case 'text':
        return (
          <TextEditor
            content={content}
            onChange={handleContentChange}
            onSave={handleSave}
          />
        );
      case 'audio':
        return (
          <AudioRecorder
            onRecordingComplete={handleRecordingComplete}
          />
        );
      case 'video':
        return (
          <VideoCapture
            onVideoComplete={handleVideoComplete}
          />
        );
      case 'upload':
        return (
          <FileUploader
            onFilesUploaded={handleFilesUploaded}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ModuleNavPanel />
      
      {/* Main Content */}
      <div className="pt-16 lg:pl-80">
        <div className="max-w-7xl mx-auto p-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Icon name="Sparkles" size={24} className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-heading font-bold text-foreground">
                  Memory Creation Studio
                </h1>
                <p className="text-text-secondary">
                  Capture and preserve your stories through multiple formats
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {hasUnsavedChanges && (
                <div className="flex items-center space-x-2 text-warning text-sm">
                  <Icon name="AlertCircle" size={16} />
                  <span>Unsaved changes</span>
                </div>
              )}
              
              {lastSaved && (
                <div className="text-xs text-text-secondary">
                  Last saved: {lastSaved.toLocaleTimeString()}
                </div>
              )}

              <Button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                variant="outline"
                size="sm"
                iconName="Settings"
                iconPosition="left"
                className="lg:hidden"
              >
                Details
              </Button>

              <Button
                onClick={handleSave}
                variant="default"
                iconName="Save"
                iconPosition="left"
                disabled={!hasUnsavedChanges}
              >
                Save Memory
              </Button>
            </div>
          </div>

          {/* Creation Mode Tabs */}
          <div className="mb-6">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {creationModes.map((mode) => (
                <CreationModeTab
                  key={mode.mode}
                  mode={mode.mode}
                  isActive={activeMode === mode.mode}
                  onClick={setActiveMode}
                  icon={mode.icon}
                  label={mode.label}
                  description={mode.description}
                />
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Creation Interface */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg shadow-depth velvet-texture h-[600px]">
                {renderCreationMode()}
              </div>
            </div>

            {/* Sidebar - Desktop */}
            <div className="hidden lg:block space-y-6">
              <MemoryMetadata
                metadata={metadata}
                onChange={handleMetadataChange}
                onSave={handleSave}
              />
              
              <AIAssistancePanel
                content={content}
                onSuggestionApply={handleAISuggestion}
              />
            </div>
          </div>

          {/* Mobile Sidebar */}
          {isSidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
              <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-card border-l border-border shadow-depth-lg overflow-y-auto">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-foreground">Memory Details</h3>
                    <button
                      onClick={() => setIsSidebarOpen(false)}
                      className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
                    >
                      <Icon name="X" size={20} />
                    </button>
                  </div>
                </div>
                
                <div className="p-4 space-y-6">
                  <MemoryMetadata
                    metadata={metadata}
                    onChange={handleMetadataChange}
                    onSave={handleSave}
                  />
                  
                  <AIAssistancePanel
                    content={content}
                    onSuggestionApply={handleAISuggestion}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary mb-1">247</div>
              <div className="text-sm text-text-secondary">Total Memories</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-accent mb-1">18</div>
              <div className="text-sm text-text-secondary">This Month</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-secondary mb-1">5.2GB</div>
              <div className="text-sm text-text-secondary">Storage Used</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-success mb-1">12</div>
              <div className="text-sm text-text-secondary">Time Capsules</div>
            </div>
          </div>
        </div>
      </div>

      <QuickActionFloat />
      <AIAssistantChat />
    </div>
  );
};

export default MemoryCreationStudio;