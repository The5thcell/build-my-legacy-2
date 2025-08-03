import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FamilyMemberDetails = ({ member, onClose, onEdit }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!member) {
    return (
      <div className="h-full flex items-center justify-center text-center p-6">
        <div>
          <Icon name="Users" size={48} className="text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
            Select a Family Member
          </h3>
          <p className="text-text-secondary">
            Click on any family member in the tree to view their details, memories, and relationships.
          </p>
        </div>
      </div>
    );
  }

  // Mock memories and lessons data
  const mockMemories = [
    {
      id: 1,
      title: "Wedding Day Stories",
      type: "photo",
      date: "2024-06-15",
      thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=150&h=150&fit=crop"
    },
    {
      id: 2,
      title: "Family Recipe Collection",
      type: "document",
      date: "2024-05-20",
      thumbnail: null
    },
    {
      id: 3,
      title: "Childhood Adventures",
      type: "video",
      date: "2024-04-10",
      thumbnail: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=150&h=150&fit=crop"
    }
  ];

  const mockLessons = [
    {
      id: 1,
      title: "The Importance of Family Traditions",
      category: "Family Values",
      date: "2024-07-01",
      excerpt: "Family traditions create lasting bonds and give us a sense of belonging..."
    },
    {
      id: 2,
      title: "Building Resilience Through Challenges",
      category: "Life Philosophy",
      date: "2024-06-20",
      excerpt: "Every challenge we face is an opportunity to grow stronger and wiser..."
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'User' },
    { id: 'memories', label: 'Memories', icon: 'Camera', count: member.memories },
    { id: 'lessons', label: 'Lessons', icon: 'BookOpen', count: member.lessons },
    { id: 'relationships', label: 'Relations', icon: 'Users' }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'photo': return 'Camera';
      case 'video': return 'Video';
      case 'audio': return 'Mic';
      case 'document': return 'FileText';
      default: return 'File';
    }
  };

  return (
    <div className="h-full flex flex-col bg-card border-l border-border">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
              <Image
                src={member.photo}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            {member.deathYear && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-text-secondary rounded-full flex items-center justify-center">
                <Icon name="Star" size={12} className="text-background" />
              </div>
            )}
          </div>
          <div>
            <h2 className="text-xl font-heading font-semibold text-foreground">
              {member.name}
            </h2>
            <p className="text-text-secondary">{member.relationship}</p>
            <p className="text-sm text-text-secondary font-mono">
              {member.birthYear} {member.deathYear ? `- ${member.deathYear}` : '- Present'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Edit"
            onClick={() => onEdit(member)}
          >
            Edit
          </Button>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus lg:hidden"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-all duration-300 stellar-focus
              ${activeTab === tab.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-foreground hover:bg-surface/50'
              }
            `}
          >
            <Icon name={tab.icon} size={16} />
            <span>{tab.label}</span>
            {tab.count > 0 && (
              <span className="bg-surface text-text-secondary px-2 py-0.5 rounded-full text-xs">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-surface/50 rounded-lg p-4">
                  <div className="text-sm text-text-secondary mb-1">Birth Year</div>
                  <div className="font-medium text-foreground">{member.birthYear}</div>
                </div>
                {member.deathYear && (
                  <div className="bg-surface/50 rounded-lg p-4">
                    <div className="text-sm text-text-secondary mb-1">Death Year</div>
                    <div className="font-medium text-foreground">{member.deathYear}</div>
                  </div>
                )}
                <div className="bg-surface/50 rounded-lg p-4">
                  <div className="text-sm text-text-secondary mb-1">Generation</div>
                  <div className="font-medium text-foreground">
                    {member.generation === 0 ? 'Current' : 
                     member.generation === 1 ? '1st (Parents)' :
                     member.generation === 2 ? '2nd (Grandparents)' :
                     `${member.generation}th Generation`}
                  </div>
                </div>
                <div className="bg-surface/50 rounded-lg p-4">
                  <div className="text-sm text-text-secondary mb-1">Relationship</div>
                  <div className="font-medium text-foreground">{member.relationship}</div>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Legacy Statistics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-4 border border-primary/20">
                  <div className="flex items-center space-x-3">
                    <Icon name="Camera" size={20} className="text-primary" />
                    <div>
                      <div className="text-2xl font-bold text-foreground">{member.memories}</div>
                      <div className="text-sm text-text-secondary">Memories</div>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg p-4 border border-accent/20">
                  <div className="flex items-center space-x-3">
                    <Icon name="BookOpen" size={20} className="text-accent" />
                    <div>
                      <div className="text-2xl font-bold text-foreground">{member.lessons}</div>
                      <div className="text-sm text-text-secondary">Life Lessons</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Quick Actions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button variant="outline" iconName="Plus" iconPosition="left">
                  Add Memory
                </Button>
                <Button variant="outline" iconName="BookOpen" iconPosition="left">
                  Record Lesson
                </Button>
                <Button variant="outline" iconName="Users" iconPosition="left">
                  View Relations
                </Button>
                <Button variant="outline" iconName="Share" iconPosition="left">
                  Share Profile
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'memories' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Memories ({member.memories})
              </h3>
              <Button size="sm" iconName="Plus">
                Add Memory
              </Button>
            </div>
            
            <div className="space-y-3">
              {mockMemories.map((memory) => (
                <div
                  key={memory.id}
                  className="flex items-center space-x-4 p-4 bg-surface/50 rounded-lg hover:bg-surface transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-background flex items-center justify-center">
                    {memory.thumbnail ? (
                      <Image
                        src={memory.thumbnail}
                        alt={memory.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Icon name={getTypeIcon(memory.type)} size={20} className="text-text-secondary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{memory.title}</h4>
                    <p className="text-sm text-text-secondary">
                      {new Date(memory.date).toLocaleDateString()} • {memory.type}
                    </p>
                  </div>
                  <Icon name="ChevronRight" size={16} className="text-text-secondary" />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'lessons' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Life Lessons ({member.lessons})
              </h3>
              <Button size="sm" iconName="Plus">
                Add Lesson
              </Button>
            </div>
            
            <div className="space-y-3">
              {mockLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="p-4 bg-surface/50 rounded-lg hover:bg-surface transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-foreground">{lesson.title}</h4>
                    <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {lesson.category}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-2">{lesson.excerpt}</p>
                  <p className="text-xs text-text-secondary">
                    {new Date(lesson.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'relationships' && (
          <div className="space-y-6">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              Family Relationships
            </h3>
            
            {/* Parents */}
            {member.parents && (
              <div>
                <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Users" size={16} />
                  <span>Parents</span>
                </h4>
                <div className="space-y-2">
                  {member.parents.map((parentId) => (
                    <div key={parentId} className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                        <Icon name="User" size={16} className="text-accent" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Parent Name</div>
                        <div className="text-sm text-text-secondary">Relationship details</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Spouse */}
            {member.spouse && (
              <div>
                <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Heart" size={16} />
                  <span>Spouse</span>
                </h4>
                <div className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon name="Heart" size={16} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Spouse Name</div>
                    <div className="text-sm text-text-secondary">Marriage details</div>
                  </div>
                </div>
              </div>
            )}

            {/* Children */}
            {member.children && (
              <div>
                <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Baby" size={16} />
                  <span>Children</span>
                </h4>
                <div className="space-y-2">
                  {member.children.map((childId) => (
                    <div key={childId} className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                        <Icon name="Baby" size={16} className="text-success" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Child Name</div>
                        <div className="text-sm text-text-secondary">Child details</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FamilyMemberDetails;