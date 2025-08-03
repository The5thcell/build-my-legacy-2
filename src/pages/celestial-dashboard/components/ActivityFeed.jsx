import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ActivityFeed = ({ isCollapsed }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const activities = [
    {
      id: 1,
      type: 'memory',
      title: 'New memory added',
      description: 'Family vacation photos from Yellowstone',
      timestamp: new Date(Date.now() - 1800000),
      icon: 'Camera',
      color: 'text-primary',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 2,
      type: 'lesson',
      title: 'Life lesson recorded',
      description: 'The importance of patience in parenting',
      timestamp: new Date(Date.now() - 3600000),
      icon: 'BookOpen',
      color: 'text-accent',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 3,
      type: 'capsule',
      title: 'Time capsule scheduled',
      description: 'Message for grandchildren in 2050',
      timestamp: new Date(Date.now() - 7200000),
      icon: 'Clock',
      color: 'text-secondary',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 4,
      type: 'family',
      title: 'Family member added',
      description: 'Great-grandmother Maria Rodriguez',
      timestamp: new Date(Date.now() - 10800000),
      icon: 'Users',
      color: 'text-success',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 5,
      type: 'backup',
      title: 'Backup completed',
      description: 'All memories safely stored',
      timestamp: new Date(Date.now() - 14400000),
      icon: 'Shield',
      color: 'text-success',
      avatar: null
    }
  ];

  const filters = [
    { value: 'all', label: 'All', icon: 'Activity' },
    { value: 'memory', label: 'Memories', icon: 'Camera' },
    { value: 'lesson', label: 'Lessons', icon: 'BookOpen' },
    { value: 'capsule', label: 'Capsules', icon: 'Clock' },
    { value: 'family', label: 'Family', icon: 'Users' }
  ];

  const filteredActivities = selectedFilter === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === selectedFilter);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  if (isCollapsed) {
    return (
      <div className="p-4">
        <div className="flex flex-col space-y-3">
          {activities.slice(0, 3).map((activity) => (
            <div key={activity.id} className="flex items-center justify-center">
              <div className={`
                w-8 h-8 rounded-full bg-surface/50 flex items-center justify-center
                ${activity.color}
              `}>
                <Icon name={activity.icon} size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-foreground">Recent Activity</h2>
          <button className="p-1 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus">
            <Icon name="MoreHorizontal" size={16} />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-surface/50 rounded-lg p-1">
          {filters.slice(0, 3).map((filter) => (
            <button
              key={filter.value}
              onClick={() => setSelectedFilter(filter.value)}
              className={`
                flex-1 flex items-center justify-center space-x-1 px-2 py-1.5 rounded text-xs font-medium
                transition-all duration-300 stellar-focus
                ${selectedFilter === filter.value
                  ? 'bg-primary text-primary-foreground shadow-cosmic'
                  : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                }
              `}
            >
              <Icon name={filter.icon} size={12} />
              <span className="hidden sm:inline">{filter.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Activity List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredActivities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-surface/30 transition-all duration-300 cursor-pointer group"
          >
            {/* Avatar or Icon */}
            <div className="flex-shrink-0">
              {activity.avatar ? (
                <Image
                  src={activity.avatar}
                  alt="User avatar"
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className={`
                  w-8 h-8 rounded-full bg-surface flex items-center justify-center
                  ${activity.color}
                `}>
                  <Icon name={activity.icon} size={14} />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                  {activity.title}
                </h4>
                <span className="text-xs text-text-secondary font-mono">
                  {formatTimeAgo(activity.timestamp)}
                </span>
              </div>
              <p className="text-xs text-text-secondary mt-1 line-clamp-2">
                {activity.description}
              </p>
            </div>

            {/* Action Indicator */}
            <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Icon name="ChevronRight" size={12} className="text-text-secondary" />
            </div>
          </div>
        ))}

        {filteredActivities.length === 0 && (
          <div className="text-center py-8">
            <Icon name="Activity" size={32} className="text-text-secondary mx-auto mb-2" />
            <p className="text-sm text-text-secondary">No recent activity</p>
          </div>
        )}
      </div>

      {/* View All Button */}
      <div className="p-4 border-t border-border">
        <button className="w-full flex items-center justify-center space-x-2 py-2 text-sm text-primary hover:text-primary/80 transition-colors duration-300 stellar-focus">
          <span>View all activity</span>
          <Icon name="ArrowRight" size={14} />
        </button>
      </div>
    </div>
  );
};

export default ActivityFeed;