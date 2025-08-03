import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const AddMemberModal = ({ isOpen, onClose, onSave, selectedMember }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    relationship: '',
    birthYear: '',
    deathYear: '',
    isLiving: true,
    photo: '',
    notes: '',
    email: '',
    phone: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const relationshipOptions = [
    { value: 'parent', label: 'Parent' },
    { value: 'child', label: 'Child' },
    { value: 'sibling', label: 'Sibling' },
    { value: 'spouse', label: 'Spouse' },
    { value: 'grandparent', label: 'Grandparent' },
    { value: 'grandchild', label: 'Grandchild' },
    { value: 'aunt-uncle', label: 'Aunt/Uncle' },
    { value: 'cousin', label: 'Cousin' },
    { value: 'niece-nephew', label: 'Niece/Nephew' },
    { value: 'in-law', label: 'In-Law' },
    { value: 'other', label: 'Other Relative' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.relationship) {
      newErrors.relationship = 'Relationship is required';
    }
    
    if (!formData.birthYear) {
      newErrors.birthYear = 'Birth year is required';
    } else if (formData.birthYear < 1900 || formData.birthYear > new Date().getFullYear()) {
      newErrors.birthYear = 'Please enter a valid birth year';
    }
    
    if (!formData.isLiving && !formData.deathYear) {
      newErrors.deathYear = 'Death year is required for deceased members';
    }
    
    if (formData.deathYear && formData.birthYear && formData.deathYear <= formData.birthYear) {
      newErrors.deathYear = 'Death year must be after birth year';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newMember = {
        id: `member-${Date.now()}`,
        name: `${formData.firstName} ${formData.lastName}`,
        firstName: formData.firstName,
        lastName: formData.lastName,
        relationship: relationshipOptions.find(r => r.value === formData.relationship)?.label || formData.relationship,
        birthYear: parseInt(formData.birthYear),
        deathYear: formData.isLiving ? null : parseInt(formData.deathYear),
        photo: formData.photo || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        memories: 0,
        lessons: 0,
        notes: formData.notes,
        email: formData.email,
        phone: formData.phone,
        isLiving: formData.isLiving,
        generation: selectedMember ? selectedMember.generation + 1 : 1,
        position: { x: Math.random() * 400 + 200, y: Math.random() * 300 + 200 }
      };
      
      onSave(newMember);
      onClose();
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        relationship: '',
        birthYear: '',
        deathYear: '',
        isLiving: true,
        photo: '',
        notes: '',
        email: '',
        phone: ''
      });
      
    } catch (error) {
      console.error('Error saving family member:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-background/50 backdrop-blur-sm z-90 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-depth-lg velvet-texture w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name="UserPlus" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground">
                Add Family Member
              </h2>
              <p className="text-sm text-text-secondary">
                {selectedMember ? `Adding relative to ${selectedMember.name}` : 'Add a new family member to your tree'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  type="text"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  error={errors.firstName}
                  required
                />
                <Input
                  label="Last Name"
                  type="text"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  error={errors.lastName}
                  required
                />
              </div>
            </div>

            {/* Relationship */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Relationship
              </h3>
              <Select
                label="Relationship to you"
                options={relationshipOptions}
                value={formData.relationship}
                onChange={(value) => handleInputChange('relationship', value)}
                error={errors.relationship}
                placeholder="Select relationship"
                required
              />
            </div>

            {/* Life Dates */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Life Dates
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Birth Year"
                    type="number"
                    placeholder="e.g., 1950"
                    value={formData.birthYear}
                    onChange={(e) => handleInputChange('birthYear', e.target.value)}
                    error={errors.birthYear}
                    min="1900"
                    max={new Date().getFullYear()}
                    required
                  />
                  {!formData.isLiving && (
                    <Input
                      label="Death Year"
                      type="number"
                      placeholder="e.g., 2020"
                      value={formData.deathYear}
                      onChange={(e) => handleInputChange('deathYear', e.target.value)}
                      error={errors.deathYear}
                      min="1900"
                      max={new Date().getFullYear()}
                      required={!formData.isLiving}
                    />
                  )}
                </div>
                
                <Checkbox
                  label="This person is still living"
                  checked={formData.isLiving}
                  onChange={(e) => {
                    handleInputChange('isLiving', e.target.checked);
                    if (e.target.checked) {
                      handleInputChange('deathYear', '');
                    }
                  }}
                />
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Contact Information
                <span className="text-sm font-normal text-text-secondary ml-2">(Optional)</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
            </div>

            {/* Photo */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Photo
                <span className="text-sm font-normal text-text-secondary ml-2">(Optional)</span>
              </h3>
              <Input
                label="Photo URL"
                type="url"
                placeholder="https://example.com/photo.jpg"
                description="Paste a link to their photo, or leave blank for default avatar"
                value={formData.photo}
                onChange={(e) => handleInputChange('photo', e.target.value)}
              />
            </div>

            {/* Notes */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Additional Notes
                <span className="text-sm font-normal text-text-secondary ml-2">(Optional)</span>
              </h3>
              <textarea
                className="w-full p-3 bg-input border border-border rounded-lg text-foreground placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                rows={4}
                placeholder="Add any additional information, stories, or notes about this family member..."
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
              />
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border bg-surface/30">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            loading={isLoading}
            iconName="UserPlus"
            iconPosition="left"
          >
            Add Family Member
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddMemberModal;