import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import CapsuleCard from './CapsuleCard';

const TimelineView = ({ capsules, onEditCapsule, onDeleteCapsule, onViewCapsule }) => {
  const [selectedYear, setSelectedYear] = useState(null);

  // Group capsules by year
  const groupedCapsules = capsules.reduce((acc, capsule) => {
    const year = new Date(capsule.deliveryDate).getFullYear();
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(capsule);
    return acc;
  }, {});

  const sortedYears = Object.keys(groupedCapsules).sort((a, b) => parseInt(a) - parseInt(b));

  const getYearStats = (year) => {
    const yearCapsules = groupedCapsules[year];
    const scheduled = yearCapsules.filter(c => c.status === 'scheduled').length;
    const drafts = yearCapsules.filter(c => c.status === 'draft').length;
    const delivered = yearCapsules.filter(c => c.status === 'delivered').length;
    
    return { scheduled, drafts, delivered, total: yearCapsules.length };
  };

  return (
    <div className="space-y-8">
      {/* Timeline Header */}
      <div className="text-center">
        <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
          Time Capsule Timeline
        </h2>
        <p className="text-text-secondary">
          Your messages to the future, organized by delivery year
        </p>
      </div>

      {/* Timeline Navigation */}
      <div className="flex items-center justify-center space-x-4 overflow-x-auto pb-4">
        <button
          onClick={() => setSelectedYear(null)}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 stellar-focus ${
            selectedYear === null
              ? 'bg-primary text-primary-foreground shadow-cosmic'
              : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
          }`}
        >
          All Years
        </button>
        {sortedYears.map((year) => {
          const stats = getYearStats(year);
          return (
            <button
              key={year}
              onClick={() => setSelectedYear(parseInt(year))}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 stellar-focus ${
                selectedYear === parseInt(year)
                  ? 'bg-primary text-primary-foreground shadow-cosmic'
                  : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
              }`}
            >
              <div className="text-center">
                <div>{year}</div>
                <div className="text-xs opacity-70">{stats.total} capsules</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Timeline Content */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary opacity-30"></div>

        {/* Timeline Items */}
        <div className="space-y-12">
          {sortedYears
            .filter(year => selectedYear === null || parseInt(year) === selectedYear)
            .map((year) => {
              const stats = getYearStats(year);
              const yearCapsules = groupedCapsules[year].sort((a, b) => 
                new Date(a.deliveryDate) - new Date(b.deliveryDate)
              );

              return (
                <div key={year} className="relative">
                  {/* Year Marker */}
                  <div className="flex items-center mb-6">
                    <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-cosmic">
                      <div className="text-center">
                        <div className="text-lg font-heading font-bold text-primary-foreground">
                          {year}
                        </div>
                      </div>
                    </div>
                    
                    <div className="ml-6 flex-1">
                      <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                        Deliveries in {year}
                      </h3>
                      <div className="flex items-center space-x-6 text-sm">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full bg-primary"></div>
                          <span className="text-text-secondary">{stats.scheduled} Scheduled</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full bg-warning"></div>
                          <span className="text-text-secondary">{stats.drafts} Drafts</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full bg-success"></div>
                          <span className="text-text-secondary">{stats.delivered} Delivered</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Year Capsules */}
                  <div className="ml-24 space-y-6">
                    {yearCapsules.map((capsule) => (
                      <div key={capsule.id} className="relative">
                        {/* Connection Line */}
                        <div className="absolute -left-16 top-8 w-8 h-0.5 bg-border"></div>
                        
                        {/* Capsule Card */}
                        <CapsuleCard
                          capsule={capsule}
                          onEdit={onEditCapsule}
                          onDelete={onDeleteCapsule}
                          onView={onViewCapsule}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>

        {/* Empty State */}
        {sortedYears.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 rounded-full bg-surface/50 flex items-center justify-center mx-auto mb-6">
              <Icon name="Clock" size={32} className="text-text-secondary" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
              No Time Capsules Yet
            </h3>
            <p className="text-text-secondary mb-6 max-w-md mx-auto">
              Create your first time capsule to send messages, memories, and wisdom to the future.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimelineView;