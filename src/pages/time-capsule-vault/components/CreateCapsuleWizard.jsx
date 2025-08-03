import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const CreateCapsuleWizard = ({ isOpen, onClose, onSave }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deliveryDate: '',
    recipients: [],
    content: [],
    conditions: [],
    backupRecipients: [],
    template: ''
  });

  const steps = [
    { id: 1, title: 'Basic Info', icon: 'Info' },
    { id: 2, title: 'Content', icon: 'Package' },
    { id: 3, title: 'Recipients', icon: 'Users' },
    { id: 4, title: 'Schedule', icon: 'Calendar' },
    { id: 5, title: 'Review', icon: 'CheckCircle' }
  ];

  const templates = [
    { value: '', label: 'Start from scratch' },
    { value: 'birthday', label: 'Birthday Message' },
    { value: 'graduation', label: 'Graduation Wishes' },
    { value: 'wedding', label: 'Wedding Anniversary' },
    { value: 'newborn', label: 'Message to Unborn Child' },
    { value: 'milestone', label: 'Life Milestone' },
    { value: 'wisdom', label: 'Life Wisdom & Advice' }
  ];

  const contentTypes = [
    { value: 'letter', label: 'Written Letter', icon: 'Mail' },
    { value: 'video', label: 'Video Message', icon: 'Video' },
    { value: 'audio', label: 'Audio Recording', icon: 'Mic' },
    { value: 'photo', label: 'Photos', icon: 'Image' },
    { value: 'document', label: 'Documents', icon: 'FileText' }
  ];

  const recipientTypes = [
    { value: 'family', label: 'Family Members' },
    { value: 'friends', label: 'Friends' },
    { value: 'children', label: 'My Children' },
    { value: 'unborn', label: 'Unborn Descendants' },
    { value: 'spouse', label: 'Spouse/Partner' },
    { value: 'custom', label: 'Custom Recipients' }
  ];

  const deliveryTimeframes = [
    { value: '1year', label: '1 Year from now' },
    { value: '5years', label: '5 Years from now' },
    { value: '10years', label: '10 Years from now' },
    { value: '25years', label: '25 Years from now' },
    { value: '50years', label: '50 Years from now' },
    { value: 'custom', label: 'Custom Date' }
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
    setCurrentStep(1);
    setFormData({
      title: '',
      description: '',
      deliveryDate: '',
      recipients: [],
      content: [],
      conditions: [],
      backupRecipients: [],
      template: ''
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Basic Information
              </h3>
              <p className="text-text-secondary mb-6">
                Let's start with the basics of your time capsule.
              </p>
            </div>

            <Select
              label="Choose a template (optional)"
              options={templates}
              value={formData.template}
              onChange={(value) => setFormData({ ...formData, template: value })}
              placeholder="Select a template to get started"
            />

            <Input
              label="Capsule Title"
              type="text"
              placeholder="e.g., 'Message to my 30-year-old self'"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Description
              </label>
              <textarea
                className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                rows={4}
                placeholder="Describe what this time capsule contains and why you're creating it..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Add Content
              </h3>
              <p className="text-text-secondary mb-6">
                What would you like to include in this time capsule?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contentTypes.map((type) => (
                <div
                  key={type.value}
                  className="p-4 border border-border rounded-lg hover:border-primary/50 transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon name={type.icon} size={20} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{type.label}</h4>
                      <p className="text-sm text-text-secondary">
                        {type.value === 'letter' && 'Write a heartfelt message'}
                        {type.value === 'video' && 'Record a video message'}
                        {type.value === 'audio' && 'Record your voice'}
                        {type.value === 'photo' && 'Add meaningful photos'}
                        {type.value === 'document' && 'Include important documents'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-surface/50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Upload" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">Upload Files</span>
              </div>
              <p className="text-xs text-text-secondary mb-3">
                Drag and drop files here or click to browse. Max 100MB per file.
              </p>
              <Button variant="outline" size="sm" iconName="Plus">
                Add Files
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Choose Recipients
              </h3>
              <p className="text-text-secondary mb-6">
                Who should receive this time capsule when it opens?
              </p>
            </div>

            <Select
              label="Recipient Type"
              options={recipientTypes}
              value={formData.recipientType}
              onChange={(value) => setFormData({ ...formData, recipientType: value })}
              placeholder="Select recipient type"
            />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-foreground">Selected Recipients</h4>
                <Button variant="outline" size="sm" iconName="UserPlus">
                  Add Recipient
                </Button>
              </div>

              <div className="bg-surface/50 rounded-lg p-4 text-center">
                <Icon name="Users" size={32} className="text-text-secondary mx-auto mb-2" />
                <p className="text-sm text-text-secondary">
                  No recipients added yet. Click "Add Recipient" to get started.
                </p>
              </div>
            </div>

            <div>
              <Checkbox
                label="Add backup recipients"
                description="Designate alternative recipients in case primary recipients are unavailable"
                checked={formData.hasBackupRecipients}
                onChange={(e) => setFormData({ ...formData, hasBackupRecipients: e.target.checked })}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Schedule Delivery
              </h3>
              <p className="text-text-secondary mb-6">
                When should this time capsule be opened and delivered?
              </p>
            </div>

            <Select
              label="Delivery Timeframe"
              options={deliveryTimeframes}
              value={formData.timeframe}
              onChange={(value) => setFormData({ ...formData, timeframe: value })}
              placeholder="Choose when to deliver"
            />

            {formData.timeframe === 'custom' && (
              <Input
                label="Custom Delivery Date"
                type="date"
                value={formData.deliveryDate}
                onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
              />
            )}

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="Info" size={16} className="text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Delivery Conditions</h4>
                  <p className="text-sm text-text-secondary">
                    You can set additional conditions for delivery, such as specific life events or milestones.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <Checkbox
                label="Require recipient confirmation"
                description="Recipients must confirm their identity before accessing the capsule"
                checked={formData.requireConfirmation}
                onChange={(e) => setFormData({ ...formData, requireConfirmation: e.target.checked })}
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Review & Create
              </h3>
              <p className="text-text-secondary mb-6">
                Review your time capsule details before creating it.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div>
                <h4 className="font-medium text-foreground mb-1">Title</h4>
                <p className="text-text-secondary">{formData.title || 'Untitled Capsule'}</p>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-1">Description</h4>
                <p className="text-text-secondary">{formData.description || 'No description provided'}</p>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-1">Delivery Date</h4>
                <p className="text-text-secondary">
                  {formData.deliveryDate ? new Date(formData.deliveryDate).toLocaleDateString() : 'Not set'}
                </p>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-1">Recipients</h4>
                <p className="text-text-secondary">
                  {formData.recipients.length > 0 ? `${formData.recipients.length} recipients` : 'No recipients added'}
                </p>
              </div>
            </div>

            <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Important Note</h4>
                  <p className="text-sm text-text-secondary">
                    Once created, the delivery date cannot be moved earlier, but can be extended if needed. 
                    Make sure all details are correct before proceeding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-90 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-depth-lg velvet-texture w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-heading font-semibold text-foreground">
              Create Time Capsule
            </h2>
            <p className="text-sm text-text-secondary">
              Step {currentStep} of {steps.length}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
            className="text-text-secondary hover:text-foreground"
          />
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-border">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                  ${currentStep >= step.id
                    ? 'bg-primary text-primary-foreground shadow-cosmic'
                    : 'bg-surface text-text-secondary'
                  }
                `}>
                  {currentStep > step.id ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <Icon name={step.icon} size={16} />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`
                    w-12 h-0.5 mx-2 transition-all duration-300
                    ${currentStep > step.id ? 'bg-primary' : 'bg-border'}
                  `} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {renderStepContent()}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>

          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              onClick={onClose}
            >
              Cancel
            </Button>
            {currentStep === steps.length ? (
              <Button
                variant="default"
                onClick={handleSave}
                iconName="Check"
                iconPosition="left"
              >
                Create Capsule
              </Button>
            ) : (
              <Button
                variant="default"
                onClick={handleNext}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCapsuleWizard;