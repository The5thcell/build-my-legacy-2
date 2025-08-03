import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CapsuleCard from './components/CapsuleCard';
import TimelineView from './components/TimelineView';
import CreateCapsuleWizard from './components/CreateCapsuleWizard';
import FilterControls from './components/FilterControls';
import StatsOverview from './components/StatsOverview';
import CapsuleViewer from './components/CapsuleViewer';

const TimeCapsuleVault = () => {
  const [viewMode, setViewMode] = useState('timeline');
  const [isCreateWizardOpen, setIsCreateWizardOpen] = useState(false);
  const [selectedCapsule, setSelectedCapsule] = useState(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    timeframe: 'all',
    status: 'all',
    recipient: 'all',
    content: 'all',
    sortBy: 'deliveryDate',
    sortOrder: 'asc'
  });

  // Mock data for time capsules
  const [capsules, setCapsules] = useState([
    {
      id: 1,
      title: "Letter to My 50-Year-Old Self",
      description: "Reflections on life at 35, hopes and dreams for the future, and wisdom I want to remember.",
      status: "scheduled",
      deliveryDate: "2039-07-24",
      createdAt: "2024-07-24",
      recipients: [
        {
          name: "Future Me",
          email: "sarah.chen@email.com",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
          relationship: "Self",
          status: "confirmed"
        }
      ],
      content: [
        {
          type: "letter",
          name: "Personal Reflection Letter",
          preview: "Dear Future Sarah, I'm writing this on a beautiful summer day in 2024. I hope you remember the dreams we had...",
          size: "2.3 KB",
          addedAt: "2024-07-24"
        },
        {
          type: "photo",
          name: "Family Photo 2024",
          preview: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400",
          size: "1.2 MB",
          addedAt: "2024-07-24"
        }
      ],
      conditions: [
        "Deliver on exact date regardless of circumstances",
        "Send reminder notification 1 week before"
      ],
      requireConfirmation: true
    },
    {
      id: 2,
      title: "Wedding Anniversary Time Capsule",
      description: "Memories from our first year of marriage to open on our 25th anniversary.",
      status: "scheduled",
      deliveryDate: "2049-06-15",
      createdAt: "2024-06-15",
      recipients: [
        {
          name: "Sarah Chen",
          email: "sarah.chen@email.com",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
          relationship: "Self",
          status: "confirmed"
        },
        {
          name: "Michael Chen",
          email: "michael.chen@email.com",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
          relationship: "Spouse",
          status: "confirmed"
        }
      ],
      content: [
        {
          type: "video",
          name: "Wedding Day Messages",
          size: "45.2 MB",
          addedAt: "2024-06-15"
        },
        {
          type: "photo",
          name: "Honeymoon Photos",
          preview: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400",
          size: "12.8 MB",
          addedAt: "2024-06-15"
        },
        {
          type: "document",
          name: "Wedding Vows",
          size: "156 KB",
          addedAt: "2024-06-15"
        }
      ],
      backupRecipients: [
        {
          name: "Emma Chen",
          email: "emma.chen@email.com",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
        }
      ],
      conditions: [
        "Deliver only if both recipients are confirmed",
        "Include backup recipients if primary unavailable"
      ],
      requireConfirmation: true
    },
    {
      id: 3,
      title: "Message to Unborn Grandchildren",
      description: "Stories, wisdom, and love for grandchildren I may never meet, to be delivered when they turn 18.",
      status: "scheduled",
      deliveryDate: "2060-01-01",
      createdAt: "2024-01-15",
      recipients: [
        {
          name: "Future Grandchildren",
          email: "family.legacy@buildmylegacy.com",
          avatar: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=150",
          relationship: "Grandchildren",
          status: "pending"
        }
      ],
      content: [
        {
          type: "letter",
          name: "Life Stories & Wisdom",
          preview: "My dear grandchildren, I may not be here to meet you, but I want you to know about your family history...",
          size: "8.7 KB",
          addedAt: "2024-01-15"
        },
        {
          type: "audio",
          name: "Grandmother\'s Voice Recording",
          size: "23.4 MB",
          addedAt: "2024-01-15"
        },
        {
          type: "photo",
          name: "Family History Album",
          preview: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400",
          size: "45.6 MB",
          addedAt: "2024-01-15"
        }
      ],
      conditions: [
        "Deliver when recipients reach age 18",
        "Notify family trustees of delivery"
      ],
      requireConfirmation: false
    },
    {
      id: 4,
      title: "Career Milestone Celebration",
      description: "Documenting my promotion and career achievements to reflect on in 10 years.",
      status: "draft",
      deliveryDate: "2034-07-24",
      createdAt: "2024-07-20",
      recipients: [
        {
          name: "Future Professional Me",
          email: "sarah.chen@email.com",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
          relationship: "Self",
          status: "confirmed"
        }
      ],
      content: [
        {
          type: "document",
          name: "Promotion Letter",
          size: "234 KB",
          addedAt: "2024-07-20"
        },
        {
          type: "letter",
          name: "Career Reflections",
          preview: "Today I achieved something I\'ve been working toward for years. I want to remember this feeling...",
          size: "1.8 KB",
          addedAt: "2024-07-20"
        }
      ],
      requireConfirmation: false
    },
    {
      id: 5,
      title: "New Year 2025 Predictions",
      description: "My predictions and hopes for 2025, to be opened at the end of the year.",
      status: "scheduled",
      deliveryDate: "2025-12-31",
      createdAt: "2024-12-31",
      recipients: [
        {
          name: "Sarah Chen",
          email: "sarah.chen@email.com",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
          relationship: "Self",
          status: "confirmed"
        }
      ],
      content: [
        {
          type: "letter",
          name: "2025 Predictions & Goals",
          preview: "Here are my predictions for 2025 and the goals I hope to achieve this year...",
          size: "3.2 KB",
          addedAt: "2024-12-31"
        }
      ],
      requireConfirmation: false
    }
  ]);

  // Filter capsules based on current filters
  const filteredCapsules = capsules.filter(capsule => {
    if (filters.search && !capsule.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        !capsule.description.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }

    if (filters.status !== 'all' && capsule.status !== filters.status) {
      return false;
    }

    if (filters.timeframe !== 'all') {
      const deliveryYear = new Date(capsule.deliveryDate).getFullYear();
      const currentYear = new Date().getFullYear();
      
      switch (filters.timeframe) {
        case 'thisYear':
          if (deliveryYear !== currentYear) return false;
          break;
        case 'nextYear':
          if (deliveryYear !== currentYear + 1) return false;
          break;
        case '1-5years':
          if (deliveryYear < currentYear + 1 || deliveryYear > currentYear + 5) return false;
          break;
        case '5-10years':
          if (deliveryYear < currentYear + 5 || deliveryYear > currentYear + 10) return false;
          break;
        case '10plus':
          if (deliveryYear <= currentYear + 10) return false;
          break;
      }
    }

    return true;
  }).sort((a, b) => {
    const aValue = filters.sortBy === 'deliveryDate' ? new Date(a.deliveryDate) :
                   filters.sortBy === 'createdDate' ? new Date(a.createdAt) :
                   filters.sortBy === 'title' ? a.title :
                   a.status;
    
    const bValue = filters.sortBy === 'deliveryDate' ? new Date(b.deliveryDate) :
                   filters.sortBy === 'createdDate' ? new Date(b.createdAt) :
                   filters.sortBy === 'title' ? b.title :
                   b.status;

    if (filters.sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleCreateCapsule = (capsuleData) => {
    const newCapsule = {
      id: capsules.length + 1,
      ...capsuleData,
      status: 'draft',
      createdAt: new Date().toISOString().split('T')[0],
      recipients: [],
      content: [],
      requireConfirmation: false
    };
    setCapsules([...capsules, newCapsule]);
  };

  const handleEditCapsule = (capsule) => {
    setSelectedCapsule(capsule);
    setIsCreateWizardOpen(true);
  };

  const handleDeleteCapsule = (capsule) => {
    setCapsules(capsules.filter(c => c.id !== capsule.id));
  };

  const handleViewCapsule = (capsule) => {
    setSelectedCapsule(capsule);
    setIsViewerOpen(true);
  };

  const renderContent = () => {
    if (viewMode === 'timeline') {
      return (
        <TimelineView
          capsules={filteredCapsules}
          onEditCapsule={handleEditCapsule}
          onDeleteCapsule={handleDeleteCapsule}
          onViewCapsule={handleViewCapsule}
        />
      );
    }

    if (viewMode === 'grid') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCapsules.map((capsule) => (
            <CapsuleCard
              key={capsule.id}
              capsule={capsule}
              onEdit={handleEditCapsule}
              onDelete={handleDeleteCapsule}
              onView={handleViewCapsule}
            />
          ))}
        </div>
      );
    }

    if (viewMode === 'list') {
      return (
        <div className="space-y-4">
          {filteredCapsules.map((capsule) => (
            <CapsuleCard
              key={capsule.id}
              capsule={capsule}
              onEdit={handleEditCapsule}
              onDelete={handleDeleteCapsule}
              onView={handleViewCapsule}
            />
          ))}
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 shadow-cosmic breathing-animation">
              <Icon name="Clock" size={32} className="text-primary-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Time Capsule Vault
            </h1>
            <p className="text-xl text-text-secondary mb-8 leading-relaxed">
              Send messages, memories, and wisdom to the future. Create time capsules that will be delivered to your loved ones at the perfect moment, whether it's next year or the next century.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant="default"
                size="lg"
                iconName="Plus"
                iconPosition="left"
                onClick={() => setIsCreateWizardOpen(true)}
                className="shadow-cosmic"
              >
                Create Time Capsule
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Play"
                iconPosition="left"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Overview */}
        <div className="mb-12">
          <StatsOverview capsules={capsules} />
        </div>

        {/* Filter Controls */}
        <div className="mb-8">
          <FilterControls
            filters={filters}
            onFiltersChange={setFilters}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onCreateNew={() => setIsCreateWizardOpen(true)}
          />
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {filteredCapsules.length > 0 ? (
            renderContent()
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 rounded-full bg-surface/50 flex items-center justify-center mx-auto mb-6">
                <Icon name="Clock" size={32} className="text-text-secondary" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                {filters.search || filters.timeframe !== 'all' || filters.status !== 'all' ?'No Matching Capsules' :'No Time Capsules Yet'
                }
              </h3>
              <p className="text-text-secondary mb-6 max-w-md mx-auto">
                {filters.search || filters.timeframe !== 'all' || filters.status !== 'all' ?'Try adjusting your filters to find the capsules you\'re looking for.'
                  : 'Create your first time capsule to send messages, memories, and wisdom to the future.'
                }
              </p>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={() => setIsCreateWizardOpen(true)}
              >
                Create Your First Capsule
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Create Capsule Wizard */}
      <CreateCapsuleWizard
        isOpen={isCreateWizardOpen}
        onClose={() => {
          setIsCreateWizardOpen(false);
          setSelectedCapsule(null);
        }}
        onSave={handleCreateCapsule}
      />

      {/* Capsule Viewer */}
      <CapsuleViewer
        capsule={selectedCapsule}
        isOpen={isViewerOpen}
        onClose={() => {
          setIsViewerOpen(false);
          setSelectedCapsule(null);
        }}
        onEdit={handleEditCapsule}
      />
    </div>
  );
};

export default TimeCapsuleVault;