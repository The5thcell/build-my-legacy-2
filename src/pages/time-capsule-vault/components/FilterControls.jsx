import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const FilterControls = ({ 
  filters, 
  onFiltersChange, 
  viewMode, 
  onViewModeChange,
  onCreateNew 
}) => {
  const timeframeOptions = [
    { value: 'all', label: 'All Timeframes' },
    { value: 'thisYear', label: 'This Year' },
    { value: 'nextYear', label: 'Next Year' },
    { value: '1-5years', label: '1-5 Years' },
    { value: '5-10years', label: '5-10 Years' },
    { value: '10plus', label: '10+ Years' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'draft', label: 'Drafts' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'locked', label: 'Locked' },
    { value: 'delivered', label: 'Delivered' }
  ];

  const recipientOptions = [
    { value: 'all', label: 'All Recipients' },
    { value: 'family', label: 'Family' },
    { value: 'friends', label: 'Friends' },
    { value: 'children', label: 'Children' },
    { value: 'unborn', label: 'Unborn Descendants' },
    { value: 'self', label: 'Future Self' }
  ];

  const contentOptions = [
    { value: 'all', label: 'All Content' },
    { value: 'letter', label: 'Letters' },
    { value: 'video', label: 'Videos' },
    { value: 'audio', label: 'Audio' },
    { value: 'photo', label: 'Photos' },
    { value: 'document', label: 'Documents' }
  ];

  const sortOptions = [
    { value: 'deliveryDate', label: 'Delivery Date' },
    { value: 'createdDate', label: 'Created Date' },
    { value: 'title', label: 'Title' },
    { value: 'status', label: 'Status' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-depth velvet-texture">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Filter" size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">Filters & Controls</h3>
            <p className="text-xs text-text-secondary">Organize and find your capsules</p>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'timeline' ? 'default' : 'ghost'}
            size="sm"
            iconName="Clock"
            onClick={() => onViewModeChange('timeline')}
            className="text-xs"
          >
            Timeline
          </Button>
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            iconName="Grid"
            onClick={() => onViewModeChange('grid')}
            className="text-xs"
          >
            Grid
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            iconName="List"
            onClick={() => onViewModeChange('list')}
            className="text-xs"
          >
            List
          </Button>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="p-4 space-y-4">
        {/* Search */}
        <Input
          type="search"
          placeholder="Search capsules by title, description, or recipient..."
          value={filters.search}
          onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
          className="text-sm"
        />

        {/* Primary Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Timeframe"
            options={timeframeOptions}
            value={filters.timeframe}
            onChange={(value) => onFiltersChange({ ...filters, timeframe: value })}
            placeholder="Filter by timeframe"
          />

          <Select
            label="Status"
            options={statusOptions}
            value={filters.status}
            onChange={(value) => onFiltersChange({ ...filters, status: value })}
            placeholder="Filter by status"
          />

          <Select
            label="Recipients"
            options={recipientOptions}
            value={filters.recipient}
            onChange={(value) => onFiltersChange({ ...filters, recipient: value })}
            placeholder="Filter by recipient"
          />

          <Select
            label="Content Type"
            options={contentOptions}
            value={filters.content}
            onChange={(value) => onFiltersChange({ ...filters, content: value })}
            placeholder="Filter by content"
          />
        </div>

        {/* Sort and Advanced */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Select
              options={sortOptions}
              value={filters.sortBy}
              onChange={(value) => onFiltersChange({ ...filters, sortBy: value })}
              placeholder="Sort by"
            />

            <Button
              variant="ghost"
              size="sm"
              iconName={filters.sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'}
              onClick={() => onFiltersChange({ 
                ...filters, 
                sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' 
              })}
              className="text-text-secondary hover:text-foreground"
            >
              {filters.sortOrder === 'asc' ? 'Ascending' : 'Descending'}
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="RotateCcw"
              onClick={() => onFiltersChange({
                search: '',
                timeframe: 'all',
                status: 'all',
                recipient: 'all',
                content: 'all',
                sortBy: 'deliveryDate',
                sortOrder: 'asc'
              })}
              className="text-text-secondary hover:text-foreground"
            >
              Reset
            </Button>

            <Button
              variant="default"
              size="sm"
              iconName="Plus"
              onClick={onCreateNew}
            >
              Create Capsule
            </Button>
          </div>
        </div>

        {/* Active Filters Display */}
        {(filters.search || filters.timeframe !== 'all' || filters.status !== 'all' || 
          filters.recipient !== 'all' || filters.content !== 'all') && (
          <div className="flex items-center space-x-2 pt-2 border-t border-border">
            <span className="text-sm text-text-secondary">Active filters:</span>
            <div className="flex flex-wrap gap-2">
              {filters.search && (
                <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">
                  <span>Search: "{filters.search}"</span>
                  <button
                    onClick={() => onFiltersChange({ ...filters, search: '' })}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </div>
              )}
              
              {filters.timeframe !== 'all' && (
                <div className="flex items-center space-x-1 bg-accent/10 text-accent px-2 py-1 rounded-full text-xs">
                  <span>{timeframeOptions.find(o => o.value === filters.timeframe)?.label}</span>
                  <button
                    onClick={() => onFiltersChange({ ...filters, timeframe: 'all' })}
                    className="hover:bg-accent/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </div>
              )}

              {filters.status !== 'all' && (
                <div className="flex items-center space-x-1 bg-secondary/10 text-secondary px-2 py-1 rounded-full text-xs">
                  <span>{statusOptions.find(o => o.value === filters.status)?.label}</span>
                  <button
                    onClick={() => onFiltersChange({ ...filters, status: 'all' })}
                    className="hover:bg-secondary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterControls;