import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import components
import FamilyTreeVisualization from './components/FamilyTreeVisualization';
import FamilyMemberDetails from './components/FamilyMemberDetails';
import TreeViewControls from './components/TreeViewControls';
import FamilySearchPanel from './components/FamilySearchPanel';
import AddMemberModal from './components/AddMemberModal';

const InteractiveFamilyTree = () => {
  const navigate = useNavigate();
  const [selectedMember, setSelectedMember] = useState(null);
  const [viewMode, setViewMode] = useState('hierarchical');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isSearchPanelCollapsed, setIsSearchPanelCollapsed] = useState(false);
  const [isDetailsPanelOpen, setIsDetailsPanelOpen] = useState(false);
  const [isAddMemberModalOpen, setIsAddMemberModalOpen] = useState(false);
  const [familyMembers, setFamilyMembers] = useState([]);

  // Set page title
  useEffect(() => {
    document.title = 'Interactive Family Tree - Build My Legacy';
  }, []);

  // Handle member selection
  const handleMemberSelect = (member) => {
    setSelectedMember(member);
    setIsDetailsPanelOpen(true);
  };

  // Handle view mode change
  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  // Handle add member
  const handleAddMember = () => {
    setIsAddMemberModalOpen(true);
  };

  // Handle save new member
  const handleSaveNewMember = (newMember) => {
    setFamilyMembers(prev => [...prev, newMember]);
    // Optionally select the new member
    setSelectedMember(newMember);
    setIsDetailsPanelOpen(true);
  };

  // Handle edit member
  const handleEditMember = (member) => {
    // In a real app, this would open an edit modal
    console.log('Edit member:', member);
  };

  // Handle close details panel
  const handleCloseDetailsPanel = () => {
    setIsDetailsPanelOpen(false);
    setSelectedMember(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Spacer */}
      <div className="h-16"></div>

      {/* Main Content */}
      <div className="relative h-[calc(100vh-4rem)] overflow-hidden">
        {/* Search Panel */}
        <FamilySearchPanel
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
          onMemberSelect={handleMemberSelect}
          isCollapsed={isSearchPanelCollapsed}
          onToggleCollapse={() => setIsSearchPanelCollapsed(!isSearchPanelCollapsed)}
        />

        {/* Main Tree Area */}
        <div className={`
          transition-all duration-300
          ${isSearchPanelCollapsed ? 'lg:ml-16' : 'lg:ml-80'}
          ${isDetailsPanelOpen ? 'lg:mr-96' : 'lg:mr-0'}
        `}>
          <FamilyTreeVisualization
            familyData={familyMembers}
            selectedMember={selectedMember}
            onMemberSelect={handleMemberSelect}
            viewMode={viewMode}
            searchQuery={searchQuery}
          />
        </div>

        {/* Details Panel */}
        <div className={`
          fixed top-16 right-0 bottom-0 w-96 z-50 transform transition-transform duration-300
          ${isDetailsPanelOpen ? 'translate-x-0' : 'translate-x-full'}
          lg:relative lg:transform-none lg:transition-none
          ${isDetailsPanelOpen ? 'lg:block' : 'lg:hidden'}
        `}>
          <FamilyMemberDetails
            member={selectedMember}
            onClose={handleCloseDetailsPanel}
            onEdit={handleEditMember}
          />
        </div>

        {/* Mobile Details Overlay */}
        {isDetailsPanelOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-background/50 backdrop-blur-sm z-40"
            onClick={handleCloseDetailsPanel}
          />
        )}

        {/* Tree View Controls */}
        <TreeViewControls
          viewMode={viewMode}
          onViewModeChange={handleViewModeChange}
          onAddMember={handleAddMember}
        />

        {/* Welcome Message for Empty Tree */}
        {familyMembers.length === 0 && !searchQuery && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center max-w-md mx-auto p-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
                <Icon name="Users" size={40} className="text-primary" />
              </div>
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                Build Your Family Tree
              </h2>
              <p className="text-text-secondary mb-6 leading-relaxed">
                Start creating your digital family legacy by adding family members, connecting relationships, and preserving memories for future generations.
              </p>
              <div className="pointer-events-auto">
                <Button
                  onClick={handleAddMember}
                  iconName="UserPlus"
                  iconPosition="left"
                  className="mb-4"
                >
                  Add First Family Member
                </Button>
                <div className="text-sm text-text-secondary">
                  Or explore the sample tree to get started
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats Bar */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-40">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-full px-6 py-3 shadow-depth velvet-texture">
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-primary" />
                <span className="text-text-secondary">Members:</span>
                <span className="font-medium text-foreground">12</span>
              </div>
              <div className="w-px h-4 bg-border"></div>
              <div className="flex items-center space-x-2">
                <Icon name="Camera" size={16} className="text-success" />
                <span className="text-text-secondary">Memories:</span>
                <span className="font-medium text-foreground">247</span>
              </div>
              <div className="w-px h-4 bg-border"></div>
              <div className="flex items-center space-x-2">
                <Icon name="BookOpen" size={16} className="text-accent" />
                <span className="text-text-secondary">Lessons:</span>
                <span className="font-medium text-foreground">89</span>
              </div>
            </div>
          </div>
        </div>

        {/* Collaboration Indicator */}
        <div className="absolute top-4 right-4 z-40">
          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg px-4 py-2 shadow-depth velvet-texture">
            <div className="flex items-center space-x-3">
              <div className="flex -space-x-2">
                {[
                  'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face'
                ].map((avatar, index) => (
                  <div key={index} className="w-8 h-8 rounded-full border-2 border-card overflow-hidden">
                    <img src={avatar} alt="Collaborator" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="text-foreground font-medium">3 collaborators</div>
                <div className="text-text-secondary">Family contributors</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Member Modal */}
      <AddMemberModal
        isOpen={isAddMemberModalOpen}
        onClose={() => setIsAddMemberModalOpen(false)}
        onSave={handleSaveNewMember}
        selectedMember={selectedMember}
      />
    </div>
  );
};

export default InteractiveFamilyTree;