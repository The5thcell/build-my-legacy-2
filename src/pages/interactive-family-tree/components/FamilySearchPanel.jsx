import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FamilySearchPanel = ({ 
  searchQuery, 
  onSearchChange, 
  selectedFilter, 
  onFilterChange, 
  onMemberSelect,
  isCollapsed,
  onToggleCollapse 
}) => {
  const [recentSearches, setRecentSearches] = useState([
    'Sarah Chen',
    'Robert Chen',
    'Margaret Chen'
  ]);

  // Mock family members for search results
  const mockSearchResults = [
    {
      id: 'user-1',
      name: 'Sarah Chen',
      relationship: 'Self',
      generation: 1,
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      memories: 67,
      lessons: 15,
      isLiving: true
    },
    {
      id: 'dad-1',
      name: 'David Chen',
      relationship: 'Father',
      generation: 2,
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      memories: 45,
      lessons: 22,
      isLiving: true
    },
    {
      id: 'grandpa-1',
      name: 'Robert Chen',
      relationship: 'Grandfather',
      generation: 3,
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      memories: 25,
      lessons: 12,
      isLiving: false
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Members' },
    { value: 'living', label: 'Living Members' },
    { value: 'deceased', label: 'Remembered Members' },
    { value: 'parents', label: 'Parents' },
    { value: 'grandparents', label: 'Grandparents' },
    { value: 'children', label: 'Children' },
    { value: 'siblings', label: 'Siblings' },
    { value: 'has-memories', label: 'With Memories' },
    { value: 'has-lessons', label: 'With Lessons' }
  ];

  const generationOptions = [
    { value: 'all', label: 'All Generations' },
    { value: '0', label: 'Current Generation' },
    { value: '1', label: '1st Generation (Parents)' },
    { value: '2', label: '2nd Generation (Grandparents)' },
    { value: '3', label: '3rd Generation (Great-Grandparents)' },
    { value: '4+', label: '4th+ Generation' }
  ];

  const filteredResults = mockSearchResults.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.relationship.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRecentSearch = (query) => {
    onSearchChange(query);
  };

  const clearSearch = () => {
    onSearchChange('');
  };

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
                <Icon name="Search" size={18} className="text-primary" />
              </div>
              <div>
                <h2 className="font-heading font-semibold text-foreground">Family Search</h2>
                <p className="text-xs text-text-secondary">Find & filter members</p>
              </div>
            </div>
          )}
          
          <button
            onClick={onToggleCollapse}
            className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
            title={isCollapsed ? "Expand panel" : "Collapse panel"}
          >
            <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
          </button>
        </div>

        {!isCollapsed && (
          <div className="flex flex-col h-full">
            {/* Search Section */}
            <div className="p-4 space-y-4 border-b border-border">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Search family members..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pr-10"
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-foreground transition-colors duration-300"
                  >
                    <Icon name="X" size={16} />
                  </button>
                )}
              </div>

              {/* Filters */}
              <div className="space-y-3">
                <Select
                  options={filterOptions}
                  value={selectedFilter}
                  onChange={onFilterChange}
                  placeholder="Filter by relationship"
                />
                
                <Select
                  options={generationOptions}
                  value="all"
                  onChange={() => {}}
                  placeholder="Filter by generation"
                />
              </div>
            </div>

            {/* Search Results */}
            <div className="flex-1 overflow-y-auto p-4">
              {searchQuery ? (
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-text-secondary mb-3">
                    Search Results ({filteredResults.length})
                  </h3>
                  {filteredResults.map((member) => (
                    <button
                      key={member.id}
                      onClick={() => onMemberSelect(member)}
                      className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-surface/50 transition-all duration-300 stellar-focus text-left"
                    >
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
                          <img
                            src={member.photo}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {!member.isLiving && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-text-secondary rounded-full flex items-center justify-center">
                            <Icon name="Star" size={8} className="text-background" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate">{member.name}</h4>
                        <p className="text-sm text-text-secondary">{member.relationship}</p>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className="text-xs text-success flex items-center space-x-1">
                            <Icon name="Camera" size={10} />
                            <span>{member.memories}</span>
                          </span>
                          <span className="text-xs text-accent flex items-center space-x-1">
                            <Icon name="BookOpen" size={10} />
                            <span>{member.lessons}</span>
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Recent Searches */}
                  <div>
                    <h3 className="text-sm font-medium text-text-secondary mb-3">
                      Recent Searches
                    </h3>
                    <div className="space-y-2">
                      {recentSearches.map((search, index) => (
                        <button
                          key={index}
                          onClick={() => handleRecentSearch(search)}
                          className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-surface/50 transition-all duration-300 stellar-focus text-left"
                        >
                          <Icon name="Clock" size={14} className="text-text-secondary" />
                          <span className="text-sm text-foreground">{search}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Filters */}
                  <div>
                    <h3 className="text-sm font-medium text-text-secondary mb-3">
                      Quick Filters
                    </h3>
                    <div className="space-y-2">
                      {[
                        { label: 'Living Members', icon: 'Users', count: 8 },
                        { label: 'With Memories', icon: 'Camera', count: 12 },
                        { label: 'With Lessons', icon: 'BookOpen', count: 7 },
                        { label: 'Missing Info', icon: 'AlertCircle', count: 3 }
                      ].map((filter, index) => (
                        <button
                          key={index}
                          className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-surface/50 transition-all duration-300 stellar-focus"
                        >
                          <div className="flex items-center space-x-3">
                            <Icon name={filter.icon} size={16} className="text-text-secondary" />
                            <span className="text-sm text-foreground">{filter.label}</span>
                          </div>
                          <span className="text-xs text-text-secondary bg-surface px-2 py-1 rounded-full">
                            {filter.count}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="p-4 border-t border-border">
              <div className="space-y-2">
                <Button
                  variant="default"
                  fullWidth
                  iconName="UserPlus"
                  iconPosition="left"
                >
                  Add Family Member
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Upload"
                  iconPosition="left"
                >
                  Import from GEDCOM
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Search Overlay */}
      <div className="lg:hidden">
        {/* Search Trigger */}
        <button
          onClick={onToggleCollapse}
          className="fixed top-20 left-4 z-50 w-12 h-12 rounded-full bg-card border border-border shadow-depth-lg flex items-center justify-center text-text-secondary hover:text-foreground transition-all duration-300 stellar-focus"
          title="Search family members"
        >
          <Icon name="Search" size={20} />
        </button>

        {/* Search Overlay */}
        {!isCollapsed && (
          <>
            <div
              className="fixed inset-0 bg-background/50 backdrop-blur-sm z-60"
              onClick={onToggleCollapse}
            />
            <div className="fixed inset-x-4 top-20 bottom-20 z-70 bg-card border border-border rounded-lg shadow-depth-lg velvet-texture overflow-hidden">
              {/* Mobile Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="font-heading font-semibold text-foreground">Search Family</h2>
                <button
                  onClick={onToggleCollapse}
                  className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>

              {/* Mobile Content */}
              <div className="p-4 overflow-y-auto h-full">
                <div className="space-y-4">
                  <Input
                    type="search"
                    placeholder="Search family members..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                  />
                  
                  <Select
                    options={filterOptions}
                    value={selectedFilter}
                    onChange={onFilterChange}
                    placeholder="Filter by relationship"
                  />

                  {/* Mobile Results */}
                  <div className="space-y-3">
                    {filteredResults.map((member) => (
                      <button
                        key={member.id}
                        onClick={() => {
                          onMemberSelect(member);
                          onToggleCollapse();
                        }}
                        className="w-full flex items-center space-x-3 p-3 rounded-lg bg-surface/50 hover:bg-surface transition-all duration-300 stellar-focus text-left"
                      >
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-border">
                          <img
                            src={member.photo}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground">{member.name}</h4>
                          <p className="text-sm text-text-secondary">{member.relationship}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default FamilySearchPanel;