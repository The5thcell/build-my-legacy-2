import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const AIAssistantChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: "Hello! I'm your Legacy Assistant. I can help you find memories, suggest content ideas, or answer questions about preserving your digital legacy. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  
  const messagesEndRef = useRef(null);
  const location = useLocation();

  // Don't render on authentication portal
  if (location.pathname === '/authentication-portal') {
    return null;
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I found 3 memories related to that topic. Would you like me to show them to you?",
        "That's a beautiful memory to preserve. Have you considered adding it to a time capsule for future generations?",
        "I can help you organize that content. Would you like me to suggest some categories?",
        "Based on your family tree, I think your grandchildren would love to hear that story. Shall I help you record it?",
        "I notice you haven't backed up your memories in a while. Would you like me to help you with that?"
      ];

      const assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    }, 1000);
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice input simulation
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setMessage("Help me find memories from last Christmas");
      }, 2000);
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Chat Bubble Trigger */}
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-70">
          <button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-br from-accent to-secondary text-accent-foreground shadow-depth-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-cosmic stellar-focus breathing-animation"
            title="Open Legacy Assistant"
          >
            <Icon name="MessageCircle" size={24} />
          </button>
          
          {/* Notification Badge */}
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium animate-stellar-pulse">
            AI
          </div>
        </div>
      )}

      {/* Chat Interface */}
      {isOpen && (
        <div className={`
          fixed bottom-6 left-6 z-80 bg-card border border-border rounded-lg shadow-depth-lg velvet-texture
          transition-all duration-300 animate-fade-in
          ${isMinimized ? 'w-80 h-16' : 'w-96 h-[500px]'}
        `}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Icon name="Sparkles" size={16} className="text-accent-foreground" />
              </div>
              <div>
                <div className="font-medium text-foreground text-sm">Legacy Assistant</div>
                <div className="text-xs text-success flex items-center space-x-1">
                  <div className="w-2 h-2 bg-success rounded-full animate-stellar-pulse"></div>
                  <span>Online</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
                title={isMinimized ? "Expand chat" : "Minimize chat"}
              >
                <Icon name={isMinimized ? "Maximize2" : "Minimize2"} size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
                title="Close chat"
              >
                <Icon name="X" size={16} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 h-80">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`
                      max-w-[80%] rounded-lg p-3 temporal-fade
                      ${msg.type === 'user' ?'bg-primary text-primary-foreground' :'bg-surface text-foreground border border-border'
                      }
                    `}>
                      <div className="text-sm">{msg.content}</div>
                      <div className={`text-xs mt-1 ${
                        msg.type === 'user' ? 'text-primary-foreground/70' : 'text-text-secondary'
                      }`}>
                        {formatTime(msg.timestamp)}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-border">
                <div className="flex items-center space-x-2">
                  <div className="flex-1">
                    <Input
                      type="text"
                      placeholder="Ask about your memories, family history, or legacy..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="border-0 bg-surface/50 focus:bg-surface"
                    />
                  </div>
                  
                  <button
                    onClick={handleVoiceInput}
                    className={`
                      p-2 rounded-lg transition-all duration-300 stellar-focus
                      ${isListening
                        ? 'bg-error text-error-foreground animate-stellar-pulse'
                        : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                      }
                    `}
                    title={isListening ? "Stop listening" : "Voice input"}
                  >
                    <Icon name={isListening ? "MicOff" : "Mic"} size={18} />
                  </button>
                  
                  <Button
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                    size="sm"
                    className="px-3"
                  >
                    <Icon name="Send" size={16} />
                  </Button>
                </div>
                
                {/* Quick Suggestions */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {['Find photos', 'Family stories', 'Backup status', 'Time capsules'].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setMessage(suggestion)}
                      className="px-3 py-1 text-xs bg-surface/50 text-text-secondary rounded-full hover:bg-surface hover:text-foreground transition-all duration-300 stellar-focus"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Backdrop */}
      {isOpen && !isMinimized && (
        <div
          className="fixed inset-0 bg-background/10 backdrop-blur-sm z-70 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default AIAssistantChat;