import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ capsules }) => {
  const stats = {
    total: capsules.length,
    scheduled: capsules.filter(c => c.status === 'scheduled').length,
    drafts: capsules.filter(c => c.status === 'draft').length,
    delivered: capsules.filter(c => c.status === 'delivered').length,
    thisYear: capsules.filter(c => new Date(c.deliveryDate).getFullYear() === new Date().getFullYear()).length,
    nextDecade: capsules.filter(c => {
      const deliveryYear = new Date(c.deliveryDate).getFullYear();
      const currentYear = new Date().getFullYear();
      return deliveryYear <= currentYear + 10;
    }).length
  };

  const upcomingDeliveries = capsules
    .filter(c => c.status === 'scheduled')
    .sort((a, b) => new Date(a.deliveryDate) - new Date(b.deliveryDate))
    .slice(0, 3);

  const statCards = [
    {
      title: 'Total Capsules',
      value: stats.total,
      icon: 'Package',
      color: 'text-primary bg-primary/10',
      description: 'All time capsules created'
    },
    {
      title: 'Scheduled',
      value: stats.scheduled,
      icon: 'Clock',
      color: 'text-accent bg-accent/10',
      description: 'Ready for delivery'
    },
    {
      title: 'Drafts',
      value: stats.drafts,
      icon: 'Edit',
      color: 'text-warning bg-warning/10',
      description: 'Work in progress'
    },
    {
      title: 'Delivered',
      value: stats.delivered,
      icon: 'CheckCircle',
      color: 'text-success bg-success/10',
      description: 'Successfully delivered'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="bg-card border border-border rounded-lg p-6 shadow-depth velvet-texture hover:shadow-depth-hover transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                <Icon name={stat.icon} size={24} />
              </div>
              <div className="text-right">
                <div className="text-2xl font-heading font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs text-text-secondary">
                  {stat.description}
                </div>
              </div>
            </div>
            <h3 className="font-medium text-foreground">{stat.title}</h3>
          </div>
        ))}
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timeline Overview */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-depth velvet-texture">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name="Calendar" size={16} className="text-primary" />
            </div>
            <div>
              <h3 className="font-medium text-foreground">Delivery Timeline</h3>
              <p className="text-sm text-text-secondary">Upcoming releases</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">This Year</span>
              </div>
              <span className="text-sm text-text-secondary">{stats.thisYear} capsules</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-accent" />
                <span className="text-sm font-medium text-foreground">Next Decade</span>
              </div>
              <span className="text-sm text-text-secondary">{stats.nextDecade} capsules</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Infinity" size={16} className="text-secondary" />
                <span className="text-sm font-medium text-foreground">Future Generations</span>
              </div>
              <span className="text-sm text-text-secondary">
                {stats.total - stats.nextDecade} capsules
              </span>
            </div>
          </div>
        </div>

        {/* Upcoming Deliveries */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-depth velvet-texture">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <Icon name="Bell" size={16} className="text-accent" />
            </div>
            <div>
              <h3 className="font-medium text-foreground">Next Deliveries</h3>
              <p className="text-sm text-text-secondary">Soonest scheduled capsules</p>
            </div>
          </div>

          <div className="space-y-3">
            {upcomingDeliveries.length > 0 ? (
              upcomingDeliveries.map((capsule, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
                  <div>
                    <div className="font-medium text-foreground text-sm truncate">
                      {capsule.title}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {capsule.recipients.length} recipient{capsule.recipients.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-primary">
                      {new Date(capsule.deliveryDate).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {Math.ceil((new Date(capsule.deliveryDate) - new Date()) / (1000 * 60 * 60 * 24))} days
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Icon name="Clock" size={32} className="text-text-secondary mx-auto mb-2" />
                <p className="text-sm text-text-secondary">No upcoming deliveries</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress Visualization */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-depth velvet-texture">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
            <Icon name="BarChart3" size={16} className="text-secondary" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">Capsule Progress</h3>
            <p className="text-sm text-text-secondary">Status distribution</p>
          </div>
        </div>

        <div className="space-y-3">
          {/* Progress Bars */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground">Scheduled</span>
              <span className="text-text-secondary">{stats.scheduled}/{stats.total}</span>
            </div>
            <div className="w-full bg-surface/50 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${stats.total > 0 ? (stats.scheduled / stats.total) * 100 : 0}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground">Drafts</span>
              <span className="text-text-secondary">{stats.drafts}/{stats.total}</span>
            </div>
            <div className="w-full bg-surface/50 rounded-full h-2">
              <div
                className="bg-warning h-2 rounded-full transition-all duration-300"
                style={{ width: `${stats.total > 0 ? (stats.drafts / stats.total) * 100 : 0}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground">Delivered</span>
              <span className="text-text-secondary">{stats.delivered}/{stats.total}</span>
            </div>
            <div className="w-full bg-surface/50 rounded-full h-2">
              <div
                className="bg-success h-2 rounded-full transition-all duration-300"
                style={{ width: `${stats.total > 0 ? (stats.delivered / stats.total) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;