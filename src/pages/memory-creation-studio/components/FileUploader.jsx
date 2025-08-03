import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileUploader = ({ onFilesUploaded }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  const supportedTypes = {
    images: ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'],
    documents: ['.pdf', '.doc', '.docx', '.txt', '.rtf'],
    videos: ['.mp4', '.avi', '.mov', '.wmv', '.webm'],
    audio: ['.mp3', '.wav', '.aac', '.ogg', '.m4a']
  };

  const allSupportedTypes = Object.values(supportedTypes).flat().join(',');

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (files) => {
    files.forEach(file => {
      const fileId = Date.now() + Math.random();
      
      // Simulate upload progress
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          const currentProgress = prev[fileId] || 0;
          if (currentProgress >= 100) {
            clearInterval(progressInterval);
            return prev;
          }
          return { ...prev, [fileId]: currentProgress + 10 };
        });
      }, 200);

      // Add file to uploaded files after "upload" completes
      setTimeout(() => {
        const newFile = {
          id: fileId,
          name: file.name,
          size: file.size,
          type: file.type,
          url: URL.createObjectURL(file),
          uploadedAt: new Date(),
          category: getFileCategory(file.name)
        };
        
        setUploadedFiles(prev => [...prev, newFile]);
        setUploadProgress(prev => {
          const updated = { ...prev };
          delete updated[fileId];
          return updated;
        });
        
        if (onFilesUploaded) {
          onFilesUploaded([newFile]);
        }
      }, 2000);
    });
  };

  const getFileCategory = (filename) => {
    const ext = '.' + filename.split('.').pop().toLowerCase();
    if (supportedTypes.images.includes(ext)) return 'image';
    if (supportedTypes.documents.includes(ext)) return 'document';
    if (supportedTypes.videos.includes(ext)) return 'video';
    if (supportedTypes.audio.includes(ext)) return 'audio';
    return 'other';
  };

  const getFileIcon = (category) => {
    switch (category) {
      case 'image': return 'Image';
      case 'document': return 'FileText';
      case 'video': return 'Video';
      case 'audio': return 'Music';
      default: return 'File';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  return (
    <div className="flex flex-col h-full">
      {/* Drop Zone */}
      <div
        className={`
          flex-1 border-2 border-dashed rounded-lg transition-all duration-300 relative
          ${dragActive 
            ? 'border-primary bg-primary/5 scale-105' :'border-border hover:border-primary/50 hover:bg-surface/30'
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300
            ${dragActive ? 'bg-primary text-primary-foreground' : 'bg-surface text-text-secondary'}
          `}>
            <Icon name={dragActive ? "Upload" : "CloudUpload"} size={32} />
          </div>
          
          <h3 className="text-lg font-medium text-foreground mb-2">
            {dragActive ? 'Drop files here' : 'Upload your memories'}
          </h3>
          
          <p className="text-text-secondary mb-6 max-w-md">
            Drag and drop files here, or click to browse. Support for photos, videos, documents, and audio files.
          </p>
          
          <div className="space-y-3">
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="default"
              iconName="Plus"
              iconPosition="left"
            >
              Choose Files
            </Button>
            
            <div className="text-xs text-text-secondary">
              Supported: JPG, PNG, PDF, MP4, MP3, DOC and more
            </div>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={allSupportedTypes}
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Upload Progress */}
      {Object.keys(uploadProgress).length > 0 && (
        <div className="border-t border-border bg-surface/30 p-4">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Upload" size={16} />
            <span>Uploading Files</span>
          </h3>
          <div className="space-y-2">
            {Object.entries(uploadProgress).map(([fileId, progress]) => (
              <div key={fileId} className="flex items-center space-x-3">
                <div className="flex-1 bg-background/50 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="text-xs text-text-secondary w-12">
                  {progress}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="border-t border-border bg-surface/30 p-4">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Files" size={16} />
            <span>Uploaded Files ({uploadedFiles.length})</span>
          </h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={getFileIcon(file.category)} size={16} className="text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-foreground truncate">
                      {file.name}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {formatFileSize(file.size)} • {file.uploadedAt.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className="p-2 text-text-secondary hover:text-foreground hover:bg-surface/50 rounded transition-all duration-300 stellar-focus"
                    title="Preview file"
                  >
                    <Icon name="Eye" size={14} />
                  </button>
                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-2 text-text-secondary hover:text-error hover:bg-error/10 rounded transition-all duration-300 stellar-focus"
                    title="Remove file"
                  >
                    <Icon name="Trash2" size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* File Type Guide */}
      <div className="p-4 border-t border-border bg-surface/30">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center space-x-2">
            <Icon name="Image" size={14} className="text-primary" />
            <span className="text-text-secondary">Photos & Images</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="FileText" size={14} className="text-accent" />
            <span className="text-text-secondary">Documents & PDFs</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Video" size={14} className="text-secondary" />
            <span className="text-text-secondary">Videos & Movies</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Music" size={14} className="text-success" />
            <span className="text-text-secondary">Audio & Music</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUploader;