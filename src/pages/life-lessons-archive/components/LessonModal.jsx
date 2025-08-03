import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const LessonModal = ({ lesson, isOpen, onClose, onEdit, onShare, onSchedule }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isOpen || !lesson) return null;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleAudioToggle = () => {
    setIsPlaying(!isPlaying);
    // Audio playback logic would go here
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Relationships': 'bg-pink-500/20 text-pink-300 border-pink-500/30',
      'Career': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      'Health': 'bg-green-500/20 text-green-300 border-green-500/30',
      'Spirituality': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      'Parenting': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      'Financial': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
    };
    return colors[category] || 'bg-accent/20 text-accent border-accent/30';
  };

  return (
    <div className="fixed inset-0 z-60 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-card border border-border rounded-lg shadow-depth-lg max-w-4xl w-full max-h-[90vh] overflow-hidden velvet-texture animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-4">
              <span className={`
                px-3 py-1 rounded-full text-sm font-medium border
                ${getCategoryColor(lesson.category)}
              `}>
                {lesson.category}
              </span>
              <div className="text-sm text-text-secondary">
                {formatDate(lesson.createdAt)}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                iconName="Edit"
                onClick={() => onEdit(lesson)}
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Share"
                onClick={() => onShare(lesson)}
              >
                Share
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Clock"
                onClick={() => onSchedule(lesson)}
              >
                Schedule
              </Button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="p-6 space-y-6">
              {/* Title */}
              <h1 className="text-3xl font-heading font-bold text-foreground">
                {lesson.title}
              </h1>

              {/* Audio Player */}
              {lesson.hasAudio && (
                <div className="bg-surface/50 rounded-lg p-4 border border-border">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handleAudioToggle}
                      className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
                    >
                      <Icon name={isPlaying ? "Pause" : "Play"} size={20} />
                    </button>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">
                          Audio Recording
                        </span>
                        <span className="text-sm text-text-secondary">
                          {lesson.audioDuration || '5:23'}
                        </span>
                      </div>
                      <div className="w-full bg-border rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full w-1/3 transition-all duration-300"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Main Content */}
              <div className="prose prose-invert max-w-none">
                <div className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {lesson.content}
                </div>
              </div>

              {/* Media Attachments */}
              {lesson.images && lesson.images.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-heading font-semibold text-foreground">
                    Attached Images
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {lesson.images.map((image, index) => (
                      <div key={index} className="rounded-lg overflow-hidden border border-border">
                        <Image
                          src={image.url}
                          alt={image.caption || `Lesson image ${index + 1}`}
                          className="w-full h-48 object-cover"
                        />
                        {image.caption && (
                          <div className="p-3 bg-surface/50">
                            <p className="text-sm text-text-secondary">{image.caption}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Metadata */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-border">
                <div className="space-y-2">
                  <div className="text-sm font-medium text-text-secondary">Reading Time</div>
                  <div className="text-lg font-semibold text-foreground">
                    {lesson.readTime} minutes
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium text-text-secondary">Family Views</div>
                  <div className="text-lg font-semibold text-foreground">
                    {lesson.views} views
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium text-text-secondary">Reactions</div>
                  <div className="text-lg font-semibold text-foreground">
                    {lesson.reactions} reactions
                  </div>
                </div>
              </div>

              {/* Family Reactions */}
              <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  Family Reactions
                </h3>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-surface/30 rounded-lg">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary-foreground">S</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-foreground">Sarah</span>
                        <Icon name="Heart" size={14} className="text-error" />
                      </div>
                      <p className="text-sm text-text-secondary">
                        "This really resonates with me, Dad. Thank you for sharing this wisdom."
                      </p>
                    </div>
                    <div className="text-xs text-text-secondary">2d ago</div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-surface/30 rounded-lg">
                    <div className="w-8 h-8 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-accent-foreground">M</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-foreground">Michael</span>
                        <Icon name="ThumbsUp" size={14} className="text-success" />
                      </div>
                      <p className="text-sm text-text-secondary">
                        "I wish I had learned this earlier in my career. Great advice!"
                      </p>
                    </div>
                    <div className="text-xs text-text-secondary">1w ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonModal;