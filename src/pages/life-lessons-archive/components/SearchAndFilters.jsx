import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const SearchAndFilters = ({ 
  searchQuery, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange, 
  sortBy, 
  onSortChange,
  onCreateNew 
}) => {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'relationships', label: 'Relationships' },
    { value: 'career', label: 'Career' },
    { value: 'health', label: 'Health & Wellness' },
    { value: 'spirituality', label: 'Spirituality' },
    { value: 'parenting', label: 'Parenting' },
    { value: 'financial', label: 'Financial Wisdom' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'alphabetical', label: 'A-Z' },
    { value: 'views', label: 'Most Viewed' }
  ];

  const categoryChips = [
    { id: 'relationships', label: 'Relationships', icon: 'Heart', count: 18 },
    { id: 'career', label: 'Career', icon: 'Briefcase', count: 14 },
    { id: 'health', label: 'Health', icon: 'Activity', count: 9 },
    { id: 'spirituality', label: 'Spirituality', icon: 'Sparkles', count: 12 },
    { id: 'parenting', label: 'Parenting', icon: 'Users', count: 16 },
    { id: 'financial', label: 'Financial', icon: 'DollarSign', count: 11 }
  ];

  return (
    <div className="space-y-6">
      {/* Main Search Bar */}
      <div className="relative">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Input
              type="search"
              placeholder="Search your wisdom and life lessons..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-12 pr-4 py-3 text-base"
            />
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary" 
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-foreground transition-colors duration-300"
              >
                <Icon name="X" size={16} />
              </button>
            )}
          </div>
          
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            onClick={onCreateNew}
            className="px-6"
          >
            New Lesson
          </Button>
        </div>

        {/* AI Search Suggestions */}
        {searchQuery && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-depth-lg z-50 velvet-texture">
            <div className="p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Sparkles" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">AI Suggestions</span>
              </div>
              <div className="space-y-2">
                <button className="w-full text-left p-2 rounded hover:bg-surface/50 transition-colors duration-300">
                  <span className="text-sm text-foreground">Lessons about overcoming challenges</span>
                </button>
                <button className="w-full text-left p-2 rounded hover:bg-surface/50 transition-colors duration-300">
                  <span className="text-sm text-foreground">Career advice for young professionals</span>
                </button>
                <button className="w-full text-left p-2 rounded hover:bg-surface/50 transition-colors duration-300">
                  <span className="text-sm text-foreground">Relationship wisdom from experience</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Category Chips */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-text-secondary">Categories</h3>
          <button
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className="flex items-center space-x-1 text-sm text-primary hover:text-primary/80 transition-colors duration-300"
          >
            <span>Advanced</span>
            <Icon name={isAdvancedOpen ? "ChevronUp" : "ChevronDown"} size={16} />
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategoryChange('all')}
            className={`
              px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
              ${selectedCategory === 'all' ?'bg-primary text-primary-foreground border-primary' :'bg-surface/50 text-text-secondary border-border hover:border-primary/50 hover:text-foreground'
              }
            `}
          >
            All
          </button>
          {categoryChips.map((chip) => (
            <button
              key={chip.id}
              onClick={() => onCategoryChange(chip.id)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
                ${selectedCategory === chip.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-surface/50 text-text-secondary border-border hover:border-primary/50 hover:text-foreground'
                }
              `}
            >
              <Icon name={chip.icon} size={14} />
              <span>{chip.label}</span>
              <span className="bg-background/20 px-2 py-0.5 rounded-full text-xs">
                {chip.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Filters */}
      {isAdvancedOpen && (
        <div className="bg-surface/30 rounded-lg p-4 space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Sort by"
              options={sortOptions}
              value={sortBy}
              onChange={onSortChange}
            />
            
            <Select
              label="Date Range"
              options={[
                { value: 'all', label: 'All Time' },
                { value: 'week', label: 'This Week' },
                { value: 'month', label: 'This Month' },
                { value: 'year', label: 'This Year' }
              ]}
              value="all"
              onChange={() => {}}
            />
            
            <Select
              label="Content Type"
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'text', label: 'Text Only' },
                { value: 'audio', label: 'With Audio' },
                { value: 'media', label: 'With Media' }
              ]}
              value="all"
              onChange={() => {}}
            />
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2 text-sm text-text-secondary">
                <input type="checkbox" className="rounded border-border" />
                <span>Only shared lessons</span>
              </label>
              <label className="flex items-center space-x-2 text-sm text-text-secondary">
                <input type="checkbox" className="rounded border-border" />
                <span>With family reactions</span>
              </label>
            </div>
            
            <Button variant="ghost" size="sm">
              Reset Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchAndFilters;