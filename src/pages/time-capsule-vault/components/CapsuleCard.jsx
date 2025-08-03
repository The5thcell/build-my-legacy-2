import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CapsuleCard = ({ capsule, onEdit, onDelete, onView }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getTimeRemaining = (deliveryDate) => {
    const now = new Date();
    const delivery = new Date(deliveryDate);
    const diff = delivery - now;
    
    if (diff <= 0) return 'Ready to deliver';
    
    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
    
    if (years > 0) return `${years}y ${months}m remaining`;
    if (months > 0) return `${months}m ${days}d remaining`;
    return `${days} days remaining`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'text-primary bg-primary/10';
      case 'draft': return 'text-warning bg-warning/10';
      case 'delivered': return 'text-success bg-success/10';
      case 'locked': return 'text-accent bg-accent/10';
      default: return 'text-text-secondary bg-surface/50';
    }
  };

  const getContentTypeIcon = (type) => {
    switch (type) {
      case 'video': return 'Video';
      case 'audio': return 'Mic';
      case 'photo': return 'Image';
      case 'document': return 'FileText';
      case 'letter': return 'Mail';
      default: return 'Package';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-depth velvet-texture hover:shadow-depth-hover transition-all duration-300">
      {/* Card Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Icon name="Clock" size={20} className="text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground text-lg">
                  {capsule.title}
                </h3>
                <p className="text-sm text-text-secondary">
                  Created {new Date(capsule.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            {/* Status and Delivery Info */}
            <div className="flex items-center space-x-4 mb-3">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(capsule.status)}`}>
                {capsule.status.charAt(0).toUpperCase() + capsule.status.slice(1)}
              </span>
              <div className="text-sm text-text-secondary">
                <Icon name="Calendar" size={14} className="inline mr-1" />
                {new Date(capsule.deliveryDate).toLocaleDateString()}
              </div>
            </div>

            {/* Time Remaining */}
            <div className="text-primary font-medium text-sm mb-3">
              {getTimeRemaining(capsule.deliveryDate)}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="Eye"
              onClick={() => onView(capsule)}
              className="text-text-secondary hover:text-foreground"
            >
              View
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="Edit"
              onClick={() => onEdit(capsule)}
              className="text-text-secondary hover:text-foreground"
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="MoreVertical"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-text-secondary hover:text-foreground"
            />
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Recipients */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-secondary mb-2">Recipients</h4>
          <div className="flex items-center space-x-2">
            {capsule.recipients.slice(0, 3).map((recipient, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Image
                  src={recipient.avatar}
                  alt={recipient.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-sm text-foreground">{recipient.name}</span>
              </div>
            ))}
            {capsule.recipients.length > 3 && (
              <div className="text-sm text-text-secondary">
                +{capsule.recipients.length - 3} more
              </div>
            )}
          </div>
        </div>

        {/* Content Preview */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-secondary mb-2">Content</h4>
          <div className="flex items-center space-x-4">
            {capsule.content.map((item, index) => (
              <div key={index} className="flex items-center space-x-2 bg-surface/50 rounded-lg px-3 py-2">
                <Icon name={getContentTypeIcon(item.type)} size={16} className="text-primary" />
                <span className="text-sm text-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-4">
          <p className="text-sm text-text-secondary line-clamp-2">
            {capsule.description}
          </p>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="border-t border-border pt-4 space-y-4 animate-fade-in">
            {/* Delivery Conditions */}
            {capsule.conditions && (
              <div>
                <h4 className="text-sm font-medium text-text-secondary mb-2">Delivery Conditions</h4>
                <div className="space-y-2">
                  {capsule.conditions.map((condition, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <Icon name="CheckCircle" size={14} className="text-success" />
                      <span className="text-foreground">{condition}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Backup Recipients */}
            {capsule.backupRecipients && capsule.backupRecipients.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-text-secondary mb-2">Backup Recipients</h4>
                <div className="flex items-center space-x-2">
                  {capsule.backupRecipients.map((recipient, index) => (
                    <div key={index} className="flex items-center space-x-1">
                      <Image
                        src={recipient.avatar}
                        alt={recipient.name}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span className="text-sm text-text-secondary">{recipient.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center space-x-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Copy"
                onClick={() => {/* Handle duplicate */}}
              >
                Duplicate
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Share"
                onClick={() => {/* Handle share */}}
              >
                Share
              </Button>
              <Button
                variant="destructive"
                size="sm"
                iconName="Trash2"
                onClick={() => onDelete(capsule)}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CapsuleCard;