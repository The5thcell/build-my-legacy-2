import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const UpcomingMessages = ({ isCollapsed }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  const upcomingMessages = [
    {
      id: 1,
      title: "Sarah\'s 25th Birthday",
      description: "Special message for my daughter\'s milestone birthday",
      deliveryDate: new Date('2024-08-15'),
      recipient: 'Sarah Chen',
      type: 'birthday',
      icon: 'Gift',
      color: 'text-primary',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
    },
    {
      id: 2,
      title: "Wedding Anniversary Capsule",
      description: "10 years of marriage memories and future wishes",
      deliveryDate: new Date('2024-09-22'),
      recipient: 'Michael & Sarah',
      type: 'anniversary',
      icon: 'Heart',
      color: 'text-accent',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    },
    {
      id: 3,
      title: "Graduation Wisdom",
      description: "Life lessons for college graduation",
      deliveryDate: new Date('2025-05-20'),
      recipient: 'Emma Rodriguez',
      type: 'milestone',
      icon: 'GraduationCap',
      color: 'text-success',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face'
    },
    {
      id: 4,
      title: "Time Capsule 2030",
      description: "Message to future self in 6 years",
      deliveryDate: new Date('2030-01-01'),
      recipient: 'Future Me',
      type: 'future',
      icon: 'Clock',
      color: 'text-secondary',
      avatar: null
    }
  ];

  const timeframes = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' },
    { value: 'all', label: 'All Time' }
  ];

  const filterMessagesByTimeframe = (messages, timeframe) => {
    const now = new Date();
    const oneWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const oneMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const oneYear = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);

    switch (timeframe) {
      case 'week':
        return messages.filter(msg => msg.deliveryDate <= oneWeek);
      case 'month':
        return messages.filter(msg => msg.deliveryDate <= oneMonth);
      case 'year':
        return messages.filter(msg => msg.deliveryDate <= oneYear);
      default:
        return messages;
    }
  };

  const filteredMessages = filterMessagesByTimeframe(upcomingMessages, selectedTimeframe);

  const formatDeliveryDate = (date) => {
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 7) return `${diffDays} days`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months`;
    return `${Math.ceil(diffDays / 365)} years`;
  };

  if (isCollapsed) {
    return (
      <div className="p-4">
        <div className="flex flex-col space-y-3">
          {filteredMessages.slice(0, 3).map((message) => (
            <div key={message.id} className="flex items-center justify-center">
              <div className={`
                w-8 h-8 rounded-full bg-surface/50 flex items-center justify-center
                ${message.color}
              `}>
                <Icon name={message.icon} size={14} />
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
          <h2 className="font-heading font-semibold text-foreground">Upcoming Messages</h2>
          <button className="p-1 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus">
            <Icon name="Calendar" size={16} />
          </button>
        </div>

        {/* Timeframe Filter */}
        <div className="flex space-x-1 bg-surface/50 rounded-lg p-1">
          {timeframes.slice(0, 3).map((timeframe) => (
            <button
              key={timeframe.value}
              onClick={() => setSelectedTimeframe(timeframe.value)}
              className={`
                flex-1 px-2 py-1.5 rounded text-xs font-medium transition-all duration-300 stellar-focus
                ${selectedTimeframe === timeframe.value
                  ? 'bg-primary text-primary-foreground shadow-cosmic'
                  : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                }
              `}
            >
              {timeframe.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredMessages.map((message) => (
          <div
            key={message.id}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-surface/30 transition-all duration-300 cursor-pointer group"
          >
            {/* Avatar or Icon */}
            <div className="flex-shrink-0">
              {message.avatar ? (
                <Image
                  src={message.avatar}
                  alt={message.recipient}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className={`
                  w-8 h-8 rounded-full bg-surface flex items-center justify-center
                  ${message.color}
                `}>
                  <Icon name={message.icon} size={14} />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                  {message.title}
                </h4>
                <span className="text-xs text-text-secondary font-mono">
                  {formatDeliveryDate(message.deliveryDate)}
                </span>
              </div>
              <p className="text-xs text-text-secondary mt-1 line-clamp-2">
                {message.description}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <Icon name="User" size={10} className="text-text-secondary" />
                <span className="text-xs text-text-secondary">{message.recipient}</span>
              </div>
            </div>

            {/* Status Indicator */}
            <div className="flex-shrink-0">
              <div className={`
                w-2 h-2 rounded-full
                ${formatDeliveryDate(message.deliveryDate) === 'Today' ? 'bg-warning animate-stellar-pulse' : 'bg-primary/30'}
              `} />
            </div>
          </div>
        ))}

        {filteredMessages.length === 0 && (
          <div className="text-center py-8">
            <Icon name="Calendar" size={32} className="text-text-secondary mx-auto mb-2" />
            <p className="text-sm text-text-secondary">No upcoming messages</p>
            <p className="text-xs text-text-secondary mt-1">
              Schedule your first time capsule
            </p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t border-border">
        <button className="w-full flex items-center justify-center space-x-2 py-2 text-sm text-primary hover:text-primary/80 transition-colors duration-300 stellar-focus">
          <Icon name="Plus" size={14} />
          <span>Schedule Message</span>
        </button>
      </div>
    </div>
  );
};

export default UpcomingMessages;