import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Input from './Input';
import Select from './Select';

const ModuleNavPanel = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const location = useLocation();

  // Module-specific configurations
  const moduleConfigs = {
    '/memory-creation-studio': {
      title: 'Memory Studio',
      icon: 'Sparkles',
      sections: [
        {
          title: 'Recent Memories',
          items: [
            { label: 'Family Vacation 2024', icon: 'Camera', count: 12 },
            { label: 'Birthday Celebration', icon: 'Gift', count: 8 },
            { label: 'Holiday Traditions', icon: 'Heart', count: 15 }
          ]
        },
        {
          title: 'Categories',
          items: [
            { label: 'Photos & Videos', icon: 'Image', count: 234 },
            { label: 'Audio Recordings', icon: 'Mic', count: 45 },
            { label: 'Documents', icon: 'FileText', count: 67 },
            { label: 'Letters', icon: 'Mail', count: 23 }
          ]
        }
      ],
      filters: [
        { value: 'all', label: 'All Memories' },
        { value: 'photos', label: 'Photos' },
        { value: 'videos', label: 'Videos' },
        { value: 'audio', label: 'Audio' },
        { value: 'documents', label: 'Documents' }
      ]
    },
    '/life-lessons-archive': {
      title: 'Life Lessons',
      icon: 'BookOpen',
      sections: [
        {
          title: 'Recent Lessons',
          items: [
            { label: 'Career Wisdom', icon: 'Briefcase', count: 5 },
            { label: 'Parenting Insights', icon: 'Users', count: 12 },
            { label: 'Life Philosophy', icon: 'Lightbulb', count: 8 }
          ]
        },
        {
          title: 'Topics',
          items: [
            { label: 'Relationships', icon: 'Heart', count: 18 },
            { label: 'Success & Failure', icon: 'TrendingUp', count: 14 },
            { label: 'Health & Wellness', icon: 'Activity', count: 9 },
            { label: 'Financial Wisdom', icon: 'DollarSign', count: 11 }
          ]
        }
      ],
      filters: [
        { value: 'all', label: 'All Lessons' },
        { value: 'career', label: 'Career' },
        { value: 'family', label: 'Family' },
        { value: 'personal', label: 'Personal Growth' },
        { value: 'practical', label: 'Practical Skills' }
      ]
    },
    '/interactive-family-tree': {
      title: 'Family Tree',
      icon: 'Users',
      sections: [
        {
          title: 'Generations',
          items: [
            { label: 'Great Grandparents', icon: 'Crown', count: 4 },
            { label: 'Grandparents', icon: 'Users', count: 8 },
            { label: 'Parents', icon: 'User', count: 2 },
            { label: 'Siblings', icon: 'UserPlus', count: 3 },
            { label: 'Children', icon: 'Baby', count: 2 }
          ]
        },
        {
          title: 'Branches',
          items: [
            { label: 'Maternal Side', icon: 'TreePine', count: 24 },
            { label: 'Paternal Side', icon: 'TreePine', count: 31 },
            { label: 'In-Laws', icon: 'Users', count: 12 },
            { label: 'Extended Family', icon: 'UserCheck', count: 45 }
          ]
        }
      ],
      filters: [
        { value: 'all', label: 'All Members' },
        { value: 'living', label: 'Living' },
        { value: 'deceased', label: 'Remembered' },
        { value: 'missing', label: 'Missing Info' }
      ]
    },
    '/time-capsule-vault': {
      title: 'Time Capsule',
      icon: 'Clock',
      sections: [
        {
          title: 'Active Capsules',
          items: [
            { label: '2025 New Year', icon: 'Calendar', count: 1, date: '2025-01-01' },
            { label: '10th Anniversary', icon: 'Heart', count: 1, date: '2025-06-15' },
            { label: 'Kids 18th Birthday', icon: 'Gift', count: 2, date: '2030-03-22' }
          ]
        },
        {
          title: 'Delivery Schedule',
          items: [
            { label: 'This Year', icon: 'Clock', count: 3 },
            { label: 'Next 5 Years', icon: 'Calendar', count: 8 },
            { label: 'Next Decade', icon: 'Timer', count: 12 },
            { label: 'Future Generations', icon: 'Infinity', count: 5 }
          ]
        }
      ],
      filters: [
        { value: 'all', label: 'All Capsules' },
        { value: 'scheduled', label: 'Scheduled' },
        { value: 'draft', label: 'Drafts' },
        { value: 'delivered', label: 'Delivered' }
      ]
    }
  };

  // Only render on specific module pages
  const currentModule = moduleConfigs[location.pathname];
  if (!currentModule) {
    return null;
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`
        hidden lg:block fixed left-0 top-16 bottom-0 z-40 bg-card border-r border-border velvet-texture
        transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-80'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon name={currentModule.icon} size={18} className="text-primary" />
              </div>
              <div>
                <h2 className="font-heading font-semibold text-foreground">{currentModule.title}</h2>
                <p className="text-xs text-text-secondary">Navigation & Tools</p>
              </div>
            </div>
          )}
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
            title={isCollapsed ? "Expand panel" : "Collapse panel"}
          >
            <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
          </button>
        </div>

        {!isCollapsed && (
          <div className="flex flex-col h-full">
            {/* Search and Filters */}
            <div className="p-4 space-y-3 border-b border-border">
              <Input
                type="search"
                placeholder={`Search ${currentModule.title.toLowerCase()}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-sm"
              />
              
              <Select
                options={currentModule.filters}
                value={selectedFilter}
                onChange={setSelectedFilter}
                placeholder="Filter by type"
              />
            </div>

            {/* Navigation Sections */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {currentModule.sections.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  <h3 className="text-sm font-medium text-text-secondary mb-3 constellation-line">
                    {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item, itemIndex) => (
                      <button
                        key={itemIndex}
                        className="w-full flex items-center justify-between p-3 rounded-lg text-left hover:bg-surface/50 transition-all duration-300 stellar-focus group"
                      >
                        <div className="flex items-center space-x-3">
                          <Icon 
                            name={item.icon} 
                            size={16} 
                            className="text-text-secondary group-hover:text-primary transition-colors duration-300" 
                          />
                          <div>
                            <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                              {item.label}
                            </div>
                            {item.date && (
                              <div className="text-xs text-text-secondary font-mono">
                                {new Date(item.date).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-xs text-text-secondary bg-surface/50 px-2 py-1 rounded-full">
                          {item.count}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="p-4 border-t border-border">
              <div className="space-y-2">
                <button className="w-full flex items-center space-x-3 p-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all duration-300 stellar-focus">
                  <Icon name="Plus" size={16} />
                  <span className="text-sm font-medium">Create New</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus">
                  <Icon name="Upload" size={16} />
                  <span className="text-sm">Import</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Bottom Sheet Trigger */}
      <div className="lg:hidden fixed bottom-20 left-4 z-70">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-12 h-12 rounded-full bg-card border border-border shadow-depth-lg flex items-center justify-center text-text-secondary hover:text-foreground transition-all duration-300 stellar-focus"
          title="Module navigation"
        >
          <Icon name="Menu" size={20} />
        </button>
      </div>

      {/* Mobile Bottom Sheet */}
      {!isCollapsed && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-80 bg-card border-t border-border rounded-t-lg shadow-depth-lg velvet-texture animate-slide-in-right max-h-[70vh] overflow-hidden">
          {/* Handle */}
          <div className="flex justify-center p-2">
            <div className="w-12 h-1 bg-border rounded-full"></div>
          </div>

          {/* Content */}
          <div className="p-4 overflow-y-auto max-h-[60vh]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Icon name={currentModule.icon} size={20} className="text-primary" />
                <h2 className="font-heading font-semibold text-foreground">{currentModule.title}</h2>
              </div>
              <button
                onClick={() => setIsCollapsed(true)}
                className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              >
                <Icon name="X" size={16} />
              </button>
            </div>

            {/* Mobile Navigation Content */}
            <div className="space-y-4">
              {currentModule.sections.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  <h3 className="text-sm font-medium text-text-secondary mb-2">
                    {section.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {section.items.map((item, itemIndex) => (
                      <button
                        key={itemIndex}
                        className="flex items-center space-x-2 p-3 rounded-lg bg-surface/50 hover:bg-surface transition-all duration-300 stellar-focus"
                      >
                        <Icon name={item.icon} size={16} className="text-text-secondary" />
                        <div className="text-left">
                          <div className="text-sm font-medium text-foreground truncate">
                            {item.label}
                          </div>
                          <div className="text-xs text-text-secondary">
                            {item.count} items
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Backdrop */}
      {!isCollapsed && (
        <div
          className="lg:hidden fixed inset-0 bg-background/50 backdrop-blur-sm z-70"
          onClick={() => setIsCollapsed(true)}
        />
      )}
    </>
  );
};

export default ModuleNavPanel;