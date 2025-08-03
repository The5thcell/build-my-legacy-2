import React from 'react';
import Icon from '../../../components/AppIcon';

const LessonStats = ({ stats }) => {
  const statItems = [
    {
      label: 'Total Lessons',
      value: stats.totalLessons,
      icon: 'BookOpen',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'This Month',
      value: stats.thisMonth,
      icon: 'Calendar',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Family Views',
      value: stats.familyViews,
      icon: 'Eye',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Reactions',
      value: stats.totalReactions,
      icon: 'Heart',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    }
  ];

  const topCategories = [
    { name: 'Relationships', count: 18, percentage: 35 },
    { name: 'Parenting', count: 16, percentage: 31 },
    { name: 'Career', count: 14, percentage: 27 },
    { name: 'Spirituality', count: 12, percentage: 23 }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
        {statItems.map((item, index) => (
          <div
            key={index}
            className="bg-card border border-border rounded-lg p-4 velvet-texture hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg ${item.bgColor} flex items-center justify-center`}>
                <Icon name={item.icon} size={18} className={item.color} />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">
                  {item.value}
                </div>
                <div className="text-sm text-text-secondary">
                  {item.label}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Top Categories */}
      <div className="bg-card border border-border rounded-lg p-6 velvet-texture">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="TrendingUp" size={18} className="text-primary" />
          <h3 className="font-heading font-semibold text-foreground">Top Categories</h3>
        </div>
        
        <div className="space-y-3">
          {topCategories.map((category, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {category.name}
                </span>
                <span className="text-sm text-text-secondary">
                  {category.count} lessons
                </span>
              </div>
              <div className="w-full bg-surface rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                  style={{ width: `${category.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-lg p-6 velvet-texture">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Activity" size={18} className="text-accent" />
          <h3 className="font-heading font-semibold text-foreground">Recent Activity</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-surface/50 transition-colors duration-300">
            <div className="w-2 h-2 bg-success rounded-full animate-stellar-pulse"></div>
            <div className="flex-1">
              <div className="text-sm text-foreground">Sarah viewed "Career Transitions"</div>
              <div className="text-xs text-text-secondary">2 hours ago</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-surface/50 transition-colors duration-300">
            <div className="w-2 h-2 bg-primary rounded-full animate-stellar-pulse"></div>
            <div className="flex-1">
              <div className="text-sm text-foreground">New lesson created</div>
              <div className="text-xs text-text-secondary">1 day ago</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-surface/50 transition-colors duration-300">
            <div className="w-2 h-2 bg-warning rounded-full animate-stellar-pulse"></div>
            <div className="flex-1">
              <div className="text-sm text-foreground">Michael reacted to "Parenting Wisdom"</div>
              <div className="text-xs text-text-secondary">3 days ago</div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-card border border-border rounded-lg p-6 velvet-texture">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Sparkles" size={18} className="text-primary" />
          <h3 className="font-heading font-semibold text-foreground">AI Insights</h3>
        </div>
        
        <div className="space-y-4">
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Lightbulb" size={16} className="text-primary mt-0.5" />
              <div>
                <div className="text-sm font-medium text-foreground mb-1">
                  Suggested Topic
                </div>
                <div className="text-sm text-text-secondary">
                  Consider sharing lessons about "Work-Life Balance" - your family might find this valuable.
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Target" size={16} className="text-accent mt-0.5" />
              <div>
                <div className="text-sm font-medium text-foreground mb-1">
                  Engagement Tip
                </div>
                <div className="text-sm text-text-secondary">
                  Your relationship lessons get 40% more engagement. Share more personal stories!
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonStats;