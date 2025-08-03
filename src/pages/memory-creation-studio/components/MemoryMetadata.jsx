import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const MemoryMetadata = ({ metadata, onChange, onSave }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryOptions = [
    { value: 'personal', label: 'Personal Memory' },
    { value: 'family', label: 'Family Moment' },
    { value: 'milestone', label: 'Life Milestone' },
    { value: 'travel', label: 'Travel & Adventure' },
    { value: 'achievement', label: 'Achievement' },
    { value: 'tradition', label: 'Family Tradition' },
    { value: 'lesson', label: 'Life Lesson' },
    { value: 'celebration', label: 'Celebration' }
  ];

  const privacyOptions = [
    { value: 'private', label: 'Private (Only Me)' },
    { value: 'family', label: 'Family Members' },
    { value: 'trusted', label: 'Trusted Circle' },
    { value: 'descendants', label: 'Future Descendants' }
  ];

  const moduleOptions = [
    { value: 'memories', label: 'Memory Collection' },
    { value: 'life-lessons', label: 'Life Lessons Archive' },
    { value: 'family-tree', label: 'Family Tree' },
    { value: 'time-capsule', label: 'Time Capsule' }
  ];

  const emotionOptions = [
    { value: 'joy', label: 'Joy' },
    { value: 'love', label: 'Love' },
    { value: 'pride', label: 'Pride' },
    { value: 'gratitude', label: 'Gratitude' },
    { value: 'nostalgia', label: 'Nostalgia' },
    { value: 'hope', label: 'Hope' },
    { value: 'peace', label: 'Peace' },
    { value: 'excitement', label: 'Excitement' }
  ];

  const handleChange = (field, value) => {
    if (onChange) {
      onChange({ ...metadata, [field]: value });
    }
  };

  const handleTagAdd = (tag) => {
    const currentTags = metadata.tags || [];
    if (!currentTags.includes(tag)) {
      handleChange('tags', [...currentTags, tag]);
    }
  };

  const handleTagRemove = (tagToRemove) => {
    const currentTags = metadata.tags || [];
    handleChange('tags', currentTags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-depth velvet-texture">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">Memory Details</h3>
            <p className="text-xs text-text-secondary">Organize and categorize your memory</p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
          title={isExpanded ? "Collapse" : "Expand"}
        >
          <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Basic Information */}
        <div className="space-y-3">
          <Input
            label="Memory Title"
            type="text"
            placeholder="Give your memory a meaningful title..."
            value={metadata.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Select
              label="Category"
              options={categoryOptions}
              value={metadata.category || ''}
              onChange={(value) => handleChange('category', value)}
              placeholder="Select category"
            />

            <Select
              label="Privacy Level"
              options={privacyOptions}
              value={metadata.privacy || 'private'}
              onChange={(value) => handleChange('privacy', value)}
              placeholder="Choose privacy"
            />
          </div>
        </div>

        {/* Expanded Options */}
        {isExpanded && (
          <div className="space-y-4 pt-4 border-t border-border">
            {/* Date and Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input
                label="Memory Date"
                type="date"
                value={metadata.date || ''}
                onChange={(e) => handleChange('date', e.target.value)}
              />

              <Input
                label="Location"
                type="text"
                placeholder="Where did this happen?"
                value={metadata.location || ''}
                onChange={(e) => handleChange('location', e.target.value)}
              />
            </div>

            {/* Module Assignment */}
            <Select
              label="Add to Module"
              options={moduleOptions}
              value={metadata.module || ''}
              onChange={(value) => handleChange('module', value)}
              placeholder="Choose destination module"
              description="Select which module this memory should be added to"
            />

            {/* Emotions */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Emotions & Feelings
              </label>
              <div className="flex flex-wrap gap-2">
                {emotionOptions.map((emotion) => (
                  <button
                    key={emotion.value}
                    onClick={() => {
                      const currentEmotions = metadata.emotions || [];
                      if (currentEmotions.includes(emotion.value)) {
                        handleChange('emotions', currentEmotions.filter(e => e !== emotion.value));
                      } else {
                        handleChange('emotions', [...currentEmotions, emotion.value]);
                      }
                    }}
                    className={`
                      px-3 py-1 text-xs rounded-full border transition-all duration-300 stellar-focus
                      ${(metadata.emotions || []).includes(emotion.value)
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-surface/50 text-text-secondary border-border hover:border-primary hover:text-foreground'
                      }
                    `}
                  >
                    {emotion.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {(metadata.tags || []).map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center space-x-1 px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                  >
                    <span>{tag}</span>
                    <button
                      onClick={() => handleTagRemove(tag)}
                      className="hover:text-error transition-colors duration-300"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                ))}
              </div>
              <Input
                type="text"
                placeholder="Add tags (press Enter)"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim()) {
                    handleTagAdd(e.target.value.trim());
                    e.target.value = '';
                  }
                }}
              />
            </div>

            {/* People Involved */}
            <Input
              label="People Involved"
              type="text"
              placeholder="Who was part of this memory?"
              value={metadata.people || ''}
              onChange={(e) => handleChange('people', e.target.value)}
              description="Separate multiple names with commas"
            />

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Description
              </label>
              <textarea
                className="w-full p-3 bg-input border border-border rounded-lg text-foreground placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 resize-none"
                rows={3}
                placeholder="Add a brief description or context for this memory..."
                value={metadata.description || ''}
                onChange={(e) => handleChange('description', e.target.value)}
              />
            </div>

            {/* Time Capsule Options */}
            <div className="space-y-3">
              <Checkbox
                label="Add to Time Capsule"
                checked={metadata.isTimeCapsule || false}
                onChange={(e) => handleChange('isTimeCapsule', e.target.checked)}
                description="Schedule this memory for future delivery"
              />

              {metadata.isTimeCapsule && (
                <div className="ml-6 space-y-3">
                  <Input
                    label="Delivery Date"
                    type="date"
                    value={metadata.deliveryDate || ''}
                    onChange={(e) => handleChange('deliveryDate', e.target.value)}
                  />
                  <Input
                    label="Recipient"
                    type="text"
                    placeholder="Who should receive this memory?"
                    value={metadata.recipient || ''}
                    onChange={(e) => handleChange('recipient', e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-xs text-text-secondary">
            <Icon name="Save" size={14} />
            <span>Auto-saving enabled</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="Eye"
              iconPosition="left"
            >
              Preview
            </Button>
            <Button
              onClick={onSave}
              variant="default"
              size="sm"
              iconName="Save"
              iconPosition="left"
            >
              Save Memory
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryMetadata;