import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const LessonCard = ({ lesson, onEdit, onShare, onSchedule, onView, isSelected, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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

  const handleLongPress = () => {
    onSelect(lesson.id);
  };

  return (
    <div
      className={`
        relative bg-card border border-border rounded-lg p-6 transition-all duration-300 cursor-pointer
        hover:border-primary/50 hover:shadow-cosmic velvet-texture
        ${isSelected ? 'border-primary bg-primary/5' : ''}
        ${isHovered ? 'transform scale-[1.02]' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onView(lesson)}
      onTouchStart={handleLongPress}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
          <Icon name="Check" size={14} className="text-primary-foreground" />
        </div>
      )}

      {/* Category Tag */}
      <div className="flex items-center justify-between mb-4">
        <span className={`
          px-3 py-1 rounded-full text-xs font-medium border
          ${getCategoryColor(lesson.category)}
        `}>
          {lesson.category}
        </span>
        <div className="flex items-center space-x-1 text-text-secondary">
          <Icon name="Eye" size={14} />
          <span className="text-xs">{lesson.views}</span>
        </div>
      </div>

      {/* Lesson Content */}
      <div className="space-y-3">
        <h3 className="font-heading text-lg font-semibold text-foreground line-clamp-2">
          {lesson.title}
        </h3>
        
        <p className="text-text-secondary text-sm line-clamp-3 leading-relaxed">
          {lesson.excerpt}
        </p>

        {/* Media Indicator */}
        {lesson.hasAudio && (
          <div className="flex items-center space-x-2 text-primary">
            <Icon name="Mic" size={16} />
            <span className="text-xs font-medium">Audio Recording</span>
          </div>
        )}

        {/* Metadata */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center space-x-4 text-text-secondary">
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={14} />
              <span className="text-xs">{formatDate(lesson.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span className="text-xs">{lesson.readTime} min read</span>
            </div>
          </div>

          {/* Engagement Metrics */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 text-text-secondary">
              <Icon name="Heart" size={14} />
              <span className="text-xs">{lesson.reactions}</span>
            </div>
            <div className="flex items-center space-x-1 text-text-secondary">
              <Icon name="MessageCircle" size={14} />
              <span className="text-xs">{lesson.comments}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions (Mobile) */}
      <div className="lg:hidden absolute inset-0 bg-background/90 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center space-x-4">
        <Button
          variant="outline"
          size="sm"
          iconName="Edit"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(lesson);
          }}
        >
          Edit
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="Share"
          onClick={(e) => {
            e.stopPropagation();
            onShare(lesson);
          }}
        >
          Share
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="Clock"
          onClick={(e) => {
            e.stopPropagation();
            onSchedule(lesson);
          }}
        >
          Schedule
        </Button>
      </div>

      {/* Hover Glow Effect */}
      {isHovered && (
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 via-transparent to-primary/10 pointer-events-none"></div>
      )}
    </div>
  );
};

export default LessonCard;