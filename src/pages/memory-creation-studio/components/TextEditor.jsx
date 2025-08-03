import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TextEditor = ({ content, onChange, onSave }) => {
  const [isFormatting, setIsFormatting] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [isAIAssisting, setIsAIAssisting] = useState(false);
  const [lastSaved, setLastSaved] = useState(new Date());
  const editorRef = useRef(null);

  useEffect(() => {
    if (content) {
      const words = content.trim().split(/\s+/).filter(word => word.length > 0);
      setWordCount(words.length);
    }
  }, [content]);

  const formatText = (command, value = null) => {
    document.execCommand(command, false, value);
    setIsFormatting(true);
    setTimeout(() => setIsFormatting(false), 200);
  };

  const handleAIAssist = () => {
    setIsAIAssisting(true);
    // Simulate AI assistance
    setTimeout(() => {
      setIsAIAssisting(false);
      const suggestions = [
        "Consider adding more emotional context to this memory.",
        "This would be perfect for your Life Lessons archive.",
        "You might want to include the date and location details."
      ];
      const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
      // Show suggestion in a toast or modal
    }, 2000);
  };

  const handleAutoSave = () => {
    if (onSave) {
      onSave();
      setLastSaved(new Date());
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Formatting Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-surface/30">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-background/50 rounded-lg p-1">
            <button
              onClick={() => formatText('bold')}
              className="p-2 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              title="Bold"
            >
              <Icon name="Bold" size={16} />
            </button>
            <button
              onClick={() => formatText('italic')}
              className="p-2 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              title="Italic"
            >
              <Icon name="Italic" size={16} />
            </button>
            <button
              onClick={() => formatText('underline')}
              className="p-2 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              title="Underline"
            >
              <Icon name="Underline" size={16} />
            </button>
          </div>

          <div className="flex items-center space-x-1 bg-background/50 rounded-lg p-1">
            <button
              onClick={() => formatText('justifyLeft')}
              className="p-2 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              title="Align Left"
            >
              <Icon name="AlignLeft" size={16} />
            </button>
            <button
              onClick={() => formatText('justifyCenter')}
              className="p-2 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              title="Align Center"
            >
              <Icon name="AlignCenter" size={16} />
            </button>
            <button
              onClick={() => formatText('justifyRight')}
              className="p-2 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              title="Align Right"
            >
              <Icon name="AlignRight" size={16} />
            </button>
          </div>

          <button
            onClick={handleAIAssist}
            disabled={isAIAssisting}
            className="flex items-center space-x-2 px-3 py-2 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-all duration-300 stellar-focus disabled:opacity-50"
            title="AI Writing Assistant"
          >
            <Icon name={isAIAssisting ? "Loader2" : "Sparkles"} size={16} className={isAIAssisting ? "animate-spin" : ""} />
            <span className="text-sm font-medium">AI Assist</span>
          </button>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-xs text-text-secondary">
            {wordCount} words
          </div>
          <div className="flex items-center space-x-2 text-xs text-text-secondary">
            <Icon name="Save" size={14} />
            <span>Saved {lastSaved.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 p-6">
        <div
          ref={editorRef}
          contentEditable
          className={`
            w-full h-full min-h-[400px] p-6 rounded-lg border border-border bg-background/50
            font-heading text-lg leading-relaxed text-foreground placeholder-text-secondary
            focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
            transition-all duration-300 ${isFormatting ? 'ring-2 ring-accent/50' : ''}
          `}
          style={{ fontFamily: "'Playfair Display', serif" }}
          onInput={(e) => {
            onChange(e.target.innerHTML);
            // Auto-save after 2 seconds of inactivity
            clearTimeout(window.autoSaveTimeout);
            window.autoSaveTimeout = setTimeout(handleAutoSave, 2000);
          }}
          onBlur={handleAutoSave}
          data-placeholder="Begin writing your memory here... Let your thoughts flow naturally, and don't worry about perfection. This is your space to capture what matters most."
        />
      </div>

      {/* Voice to Text */}
      <div className="p-4 border-t border-border bg-surface/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              iconName="Mic"
              iconPosition="left"
            >
              Voice to Text
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="Languages"
              iconPosition="left"
            >
              Translate
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2 text-xs text-text-secondary">
              <div className="w-2 h-2 bg-success rounded-full animate-stellar-pulse"></div>
              <span>Auto-saving</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextEditor;