import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIAssistancePanel = ({ content, onSuggestionApply }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [activeTab, setActiveTab] = useState('suggestions');

  const analyzeContent = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockSuggestions = [
        {
          id: 1,
          type: 'enhancement',
          title: 'Add Emotional Context',
          description: 'Consider describing how this moment made you feel to create a deeper connection.',
          icon: 'Heart',
          action: 'Add emotional details'
        },
        {
          id: 2,
          type: 'structure',
          title: 'Include Timeline',
          description: 'Adding specific dates and times helps preserve the chronology of events.',
          icon: 'Clock',
          action: 'Add timeline details'
        },
        {
          id: 3,
          type: 'categorization',
          title: 'Perfect for Life Lessons',
          description: 'This memory contains valuable wisdom that would fit well in your Life Lessons archive.',
          icon: 'BookOpen',
          action: 'Move to Life Lessons'
        },
        {
          id: 4,
          type: 'connection',
          title: 'Link to Family Tree',
          description: 'This memory mentions family members who could be connected in your family tree.',
          icon: 'Users',
          action: 'Connect to family'
        }
      ];
      
      setSuggestions(mockSuggestions);
      setIsAnalyzing(false);
    }, 2000);
  };

  const writingPrompts = [
    {
      id: 1,
      prompt: "What was the most surprising thing about this experience?",
      icon: 'Lightbulb'
    },
    {
      id: 2,
      prompt: "How did this moment change your perspective?",
      icon: 'Eye'
    },
    {
      id: 3,
      prompt: "What would you tell your younger self about this?",
      icon: 'MessageCircle'
    },
    {
      id: 4,
      prompt: "What details do you want future generations to know?",
      icon: 'Users'
    }
  ];

  const emotionInsights = [
    {
      emotion: 'Joy',
      confidence: 85,
      color: 'text-yellow-400'
    },
    {
      emotion: 'Nostalgia',
      confidence: 72,
      color: 'text-blue-400'
    },
    {
      emotion: 'Gratitude',
      confidence: 68,
      color: 'text-green-400'
    }
  ];

  const tabs = [
    { id: 'suggestions', label: 'Suggestions', icon: 'Sparkles' },
    { id: 'prompts', label: 'Prompts', icon: 'MessageSquare' },
    { id: 'insights', label: 'Insights', icon: 'Brain' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-depth velvet-texture h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Sparkles" size={16} className="text-accent" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">AI Assistant</h3>
            <p className="text-xs text-text-secondary">Enhance your memory</p>
          </div>
        </div>
        <Button
          onClick={analyzeContent}
          disabled={isAnalyzing || !content}
          variant="ghost"
          size="sm"
          iconName={isAnalyzing ? "Loader2" : "Zap"}
          iconPosition="left"
          className={isAnalyzing ? "animate-spin" : ""}
        >
          {isAnalyzing ? 'Analyzing...' : 'Analyze'}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex-1 flex items-center justify-center space-x-2 p-3 text-sm font-medium transition-all duration-300
              ${activeTab === tab.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-foreground hover:bg-surface/50'
              }
            `}
          >
            <Icon name={tab.icon} size={14} />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'suggestions' && (
          <div className="space-y-3">
            {!content && (
              <div className="text-center py-8">
                <Icon name="PenTool" size={32} className="text-text-secondary mx-auto mb-3" />
                <p className="text-text-secondary text-sm">
                  Start writing to get AI suggestions
                </p>
              </div>
            )}

            {suggestions.length === 0 && content && !isAnalyzing && (
              <div className="text-center py-8">
                <Icon name="Sparkles" size={32} className="text-text-secondary mx-auto mb-3" />
                <p className="text-text-secondary text-sm mb-3">
                  Click "Analyze" to get AI suggestions
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="text-center py-8">
                <Icon name="Loader2" size={32} className="text-primary mx-auto mb-3 animate-spin" />
                <p className="text-text-secondary text-sm">
                  Analyzing your memory...
                </p>
              </div>
            )}

            {suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className="p-3 bg-surface/30 rounded-lg border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={suggestion.icon} size={14} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground mb-1">
                      {suggestion.title}
                    </h4>
                    <p className="text-xs text-text-secondary mb-3">
                      {suggestion.description}
                    </p>
                    <Button
                      onClick={() => onSuggestionApply && onSuggestionApply(suggestion)}
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                    >
                      {suggestion.action}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'prompts' && (
          <div className="space-y-3">
            <div className="text-sm text-text-secondary mb-4">
              Use these prompts to enrich your memory:
            </div>
            {writingPrompts.map((prompt) => (
              <div
                key={prompt.id}
                className="p-3 bg-surface/30 rounded-lg border border-border hover:border-accent/50 transition-all duration-300 cursor-pointer"
                onClick={() => onSuggestionApply && onSuggestionApply({ type: 'prompt', content: prompt.prompt })}
              >
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name={prompt.icon} size={12} className="text-accent" />
                  </div>
                  <p className="text-sm text-foreground">
                    {prompt.prompt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-4">
            {!content && (
              <div className="text-center py-8">
                <Icon name="Brain" size={32} className="text-text-secondary mx-auto mb-3" />
                <p className="text-text-secondary text-sm">
                  Add content to see emotional insights
                </p>
              </div>
            )}

            {content && (
              <>
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-3">Detected Emotions</h4>
                  <div className="space-y-2">
                    {emotionInsights.map((insight, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{insight.emotion}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-2 bg-surface rounded-full overflow-hidden">
                            <div
                              className={`h-full bg-primary transition-all duration-300`}
                              style={{ width: `${insight.confidence}%` }}
                            />
                          </div>
                          <span className="text-xs text-text-secondary w-8">
                            {insight.confidence}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-foreground mb-3">Content Analysis</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Word Count:</span>
                      <span className="text-foreground">{content?.length > 0 ? content.split(' ').length : 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Reading Time:</span>
                      <span className="text-foreground">{Math.ceil((content?.split(' ').length || 0) / 200)} min</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Sentiment:</span>
                      <span className="text-success">Positive</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistancePanel;