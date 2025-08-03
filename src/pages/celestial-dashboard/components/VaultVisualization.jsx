import React, { useState, useEffect, useRef } from 'react';
import VaultSphere from './VaultSphere';
import Icon from '../../../components/AppIcon';

const VaultVisualization = () => {
  const [activeModule, setActiveModule] = useState(null);
  const [hoveredModule, setHoveredModule] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [rotation, setRotation] = useState(0);
  const vaultRef = useRef(null);

  const modules = [
    {
      id: 'memory-studio',
      name: 'Memory Studio',
      description: 'Capture and preserve precious moments',
      icon: 'Camera',
      gradient: 'from-primary to-primary/80',
      route: '/memory-creation-studio',
      itemCount: 234,
      lastUpdated: '2 hours ago',
      hasActivity: true
    },
    {
      id: 'life-lessons',
      name: 'Life Lessons',
      description: 'Share wisdom and teachings',
      icon: 'BookOpen',
      gradient: 'from-accent to-accent/80',
      route: '/life-lessons-archive',
      itemCount: 67,
      lastUpdated: '1 day ago',
      hasActivity: false
    },
    {
      id: 'family-tree',
      name: 'Family Tree',
      description: 'Explore family connections',
      icon: 'Users',
      gradient: 'from-success to-success/80',
      route: '/interactive-family-tree',
      itemCount: 89,
      lastUpdated: '3 days ago',
      hasActivity: true
    },
    {
      id: 'time-capsule',
      name: 'Time Capsule',
      description: 'Messages for the future',
      icon: 'Clock',
      gradient: 'from-secondary to-secondary/80',
      route: '/time-capsule-vault',
      itemCount: 12,
      lastUpdated: '1 week ago',
      hasActivity: false
    },
    {
      id: 'digital-will',
      name: 'Digital Will',
      description: 'Legal documents and wishes',
      icon: 'Shield',
      gradient: 'from-warning to-warning/80',
      route: '/digital-will',
      itemCount: 8,
      lastUpdated: '2 weeks ago',
      hasActivity: false
    },
    {
      id: 'memory-reels',
      name: 'Memory Reels',
      description: 'Auto-generated visual stories',
      icon: 'Film',
      gradient: 'from-purple-500 to-purple-400',
      route: '/memory-reels',
      itemCount: 45,
      lastUpdated: '5 days ago',
      hasActivity: true
    }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Auto-rotation for desktop
    const interval = setInterval(() => {
      if (!hoveredModule && !activeModule) {
        setRotation(prev => prev + 0.5);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [hoveredModule, activeModule]);

  const handleModuleClick = (module) => {
    setActiveModule(module);
  };

  const handleModuleHover = (module) => {
    setHoveredModule(module);
  };

  if (isLoading) {
    return (
      <div className="relative w-full h-[600px] lg:h-[700px] flex items-center justify-center">
        {/* Loading Animation */}
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon name="Star" size={32} className="text-primary animate-stellar-pulse" />
          </div>
        </div>
        
        <div className="absolute bottom-20 text-center">
          <h3 className="font-heading font-semibold text-foreground mb-2">
            Opening Your Celestial Vault
          </h3>
          <p className="text-sm text-text-secondary">
            Preparing your legacy preservation space...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[600px] lg:h-[700px] overflow-hidden">
      {/* Desktop 3D Vault */}
      <div
        ref={vaultRef}
        className="hidden lg:block relative w-full h-full"
        style={{
          background: `radial-gradient(circle at center, rgba(212, 175, 55, 0.05) 0%, transparent 70%)`
        }}
      >
        {/* Central Vault Core */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary/30 flex items-center justify-center"
          style={{ transform: `translate(-50%, -50%) rotate(${rotation}deg)` }}
        >
          <Icon name="Star" size={32} className="text-primary animate-stellar-pulse" />
        </div>

        {/* Orbital Rings */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          {[200, 280, 360].map((radius, index) => (
            <div
              key={radius}
              className="absolute rounded-full border border-primary/10"
              style={{
                width: `${radius}px`,
                height: `${radius}px`,
                left: `-${radius/2}px`,
                top: `-${radius/2}px`,
                animation: `spin ${20 + index * 10}s linear infinite reverse`
              }}
            />
          ))}
        </div>

        {/* Module Spheres */}
        {modules.map((module, index) => (
          <VaultSphere
            key={module.id}
            module={module}
            index={index}
            isActive={activeModule?.id === module.id}
            onHover={handleModuleHover}
            onClick={handleModuleClick}
          />
        ))}

        {/* Ambient Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-stellar-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Mobile Module Grid */}
      <div className="lg:hidden p-6 space-y-4 h-full overflow-y-auto">
        <div className="text-center mb-6">
          <h2 className="font-heading font-semibold text-foreground text-xl mb-2">
            Your Legacy Vault
          </h2>
          <p className="text-sm text-text-secondary">
            Tap any module to begin preserving your story
          </p>
        </div>

        {modules.map((module, index) => (
          <VaultSphere
            key={module.id}
            module={module}
            index={index}
            isActive={activeModule?.id === module.id}
            onHover={handleModuleHover}
            onClick={handleModuleClick}
          />
        ))}
      </div>

      {/* Module Info Panel */}
      {hoveredModule && (
        <div className="hidden lg:block absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-card/95 backdrop-blur-sm border border-border rounded-lg p-4 shadow-depth-lg velvet-texture animate-fade-in max-w-sm">
          <div className="flex items-center space-x-3 mb-2">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${hoveredModule.gradient} flex items-center justify-center`}>
              <Icon name={hoveredModule.icon} size={16} className="text-white" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground">
                {hoveredModule.name}
              </h3>
              <p className="text-xs text-text-secondary">
                {hoveredModule.itemCount} items • {hoveredModule.lastUpdated}
              </p>
            </div>
          </div>
          <p className="text-sm text-text-secondary">
            {hoveredModule.description}
          </p>
        </div>
      )}

      {/* Navigation Hint */}
      <div className="absolute top-4 right-4 hidden lg:flex items-center space-x-2 text-xs text-text-secondary">
        <Icon name="Mouse" size={14} />
        <span>Hover to explore • Click to enter</span>
      </div>
    </div>
  );
};

export default VaultVisualization;