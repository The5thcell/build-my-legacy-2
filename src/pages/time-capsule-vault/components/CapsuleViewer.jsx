import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CapsuleViewer = ({ capsule, isOpen, onClose, onEdit }) => {
  const [activeTab, setActiveTab] = useState('content');

  if (!isOpen || !capsule) return null;

  const getTimeRemaining = (deliveryDate) => {
    const now = new Date();
    const delivery = new Date(deliveryDate);
    const diff = delivery - now;
    
    if (diff <= 0) return 'Ready to deliver';
    
    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
    
    if (years > 0) return `${years} years, ${months} months remaining`;
    if (months > 0) return `${months} months, ${days} days remaining`;
    return `${days} days remaining`;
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

  const tabs = [
    { id: 'content', label: 'Content', icon: 'Package' },
    { id: 'recipients', label: 'Recipients', icon: 'Users' },
    { id: 'schedule', label: 'Schedule', icon: 'Calendar' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'content':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-foreground mb-3">Capsule Contents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {capsule.content.map((item, index) => (
                  <div key={index} className="bg-surface/50 rounded-lg p-4 border border-border">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon name={getContentTypeIcon(item.type)} size={20} className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{item.name}</h4>
                        <p className="text-sm text-text-secondary">{item.type}</p>
                      </div>
                    </div>
                    
                    {item.preview && (
                      <div className="mb-3">
                        {item.type === 'photo' && (
                          <Image
                            src={item.preview}
                            alt={item.name}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                        )}
                        {item.type === 'letter' && (
                          <div className="bg-background/50 rounded-lg p-3">
                            <p className="text-sm text-foreground line-clamp-3">
                              {item.preview}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">
                        {item.size && `${item.size} • `}Added {new Date(item.addedAt).toLocaleDateString()}
                      </span>
                      <Button variant="ghost" size="sm" iconName="Eye">
                        Preview
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {capsule.description && (
              <div>
                <h3 className="font-medium text-foreground mb-3">Description</h3>
                <div className="bg-surface/50 rounded-lg p-4 border border-border">
                  <p className="text-foreground">{capsule.description}</p>
                </div>
              </div>
            )}
          </div>
        );

      case 'recipients':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-foreground mb-3">Primary Recipients</h3>
              <div className="space-y-3">
                {capsule.recipients.map((recipient, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-surface/50 rounded-lg border border-border">
                    <Image
                      src={recipient.avatar}
                      alt={recipient.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{recipient.name}</h4>
                      <p className="text-sm text-text-secondary">{recipient.email}</p>
                      <p className="text-xs text-text-secondary">{recipient.relationship}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground">
                        {recipient.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                      </div>
                      <div className="text-xs text-text-secondary">
                        {recipient.status === 'confirmed' ? 'Ready to receive' : 'Awaiting confirmation'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {capsule.backupRecipients && capsule.backupRecipients.length > 0 && (
              <div>
                <h3 className="font-medium text-foreground mb-3">Backup Recipients</h3>
                <div className="space-y-3">
                  {capsule.backupRecipients.map((recipient, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-surface/30 rounded-lg border border-border/50">
                      <Image
                        src={recipient.avatar}
                        alt={recipient.name}
                        className="w-10 h-10 rounded-full object-cover opacity-70"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground opacity-70">{recipient.name}</h4>
                        <p className="text-sm text-text-secondary">{recipient.email}</p>
                      </div>
                      <div className="text-xs text-text-secondary">
                        Backup
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'schedule':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-foreground mb-3">Delivery Schedule</h3>
              <div className="bg-surface/50 rounded-lg p-6 border border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Delivery Date</h4>
                    <div className="flex items-center space-x-2">
                      <Icon name="Calendar" size={16} className="text-primary" />
                      <span className="text-foreground">
                        {new Date(capsule.deliveryDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-2">Time Remaining</h4>
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={16} className="text-accent" />
                      <span className="text-primary font-medium">
                        {getTimeRemaining(capsule.deliveryDate)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-2">Created</h4>
                    <div className="flex items-center space-x-2">
                      <Icon name="Plus" size={16} className="text-text-secondary" />
                      <span className="text-text-secondary">
                        {new Date(capsule.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-2">Status</h4>
                    <div className="flex items-center space-x-2">
                      <Icon name="CheckCircle" size={16} className="text-success" />
                      <span className="text-foreground capitalize">{capsule.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {capsule.conditions && capsule.conditions.length > 0 && (
              <div>
                <h3 className="font-medium text-foreground mb-3">Delivery Conditions</h3>
                <div className="space-y-2">
                  {capsule.conditions.map((condition, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg border border-border">
                      <Icon name="CheckCircle" size={16} className="text-success" />
                      <span className="text-foreground">{condition}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-foreground mb-3">Capsule Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg border border-border">
                  <div>
                    <h4 className="font-medium text-foreground">Require Confirmation</h4>
                    <p className="text-sm text-text-secondary">Recipients must confirm identity before access</p>
                  </div>
                  <div className="text-sm text-primary">
                    {capsule.requireConfirmation ? 'Enabled' : 'Disabled'}
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg border border-border">
                  <div>
                    <h4 className="font-medium text-foreground">Encryption</h4>
                    <p className="text-sm text-text-secondary">Content is encrypted until delivery</p>
                  </div>
                  <div className="text-sm text-success">Enabled</div>
                </div>

                <div className="flex items-center justify-between p-4 bg-surface/50 rounded-lg border border-border">
                  <div>
                    <h4 className="font-medium text-foreground">Backup Storage</h4>
                    <p className="text-sm text-text-secondary">Multiple secure locations</p>
                  </div>
                  <div className="text-sm text-success">Active</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-foreground mb-3">Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" fullWidth iconName="Edit">
                  Edit Capsule
                </Button>
                <Button variant="outline" fullWidth iconName="Copy">
                  Duplicate Capsule
                </Button>
                <Button variant="outline" fullWidth iconName="Download">
                  Export Content
                </Button>
                <Button variant="destructive" fullWidth iconName="Trash2">
                  Delete Capsule
                </Button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-90 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-depth-lg velvet-texture w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Icon name="Clock" size={24} className="text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground">
                {capsule.title}
              </h2>
              <p className="text-sm text-text-secondary">
                Delivers {new Date(capsule.deliveryDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Edit"
              onClick={() => onEdit(capsule)}
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClose}
              className="text-text-secondary hover:text-foreground"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-1 p-6 border-b border-border overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 stellar-focus whitespace-nowrap
                ${activeTab === tab.id
                  ? 'bg-primary text-primary-foreground shadow-cosmic'
                  : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                }
              `}
            >
              <Icon name={tab.icon} size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default CapsuleViewer;