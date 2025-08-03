import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const VaultSphere = ({ module, index, isActive, onHover, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const sphereRef = useRef(null);
  const navigate = useNavigate();

  const handleClick = () => {
    onClick(module);
    setTimeout(() => {
      navigate(module.route);
    }, 800);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHover(module);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    onHover(null);
  };

  // Orbital positioning for desktop
  const getOrbitalPosition = () => {
    const angle = (index * 60) - 90; // 60 degrees apart, starting from top
    const radius = 180;
    const x = Math.cos(angle * Math.PI / 180) * radius;
    const y = Math.sin(angle * Math.PI / 180) * radius;
    return { x, y };
  };

  const position = getOrbitalPosition();

  return (
    <>
      {/* Desktop Orbital Sphere */}
      <div
        ref={sphereRef}
        className="hidden lg:block absolute cursor-pointer group"
        style={{
          left: `calc(50% + ${position.x}px)`,
          top: `calc(50% + ${position.y}px)`,
          transform: 'translate(-50%, -50%)',
          zIndex: isHovered ? 20 : 10
        }}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Orbital Ring */}
        <div className={`
          absolute inset-0 w-24 h-24 rounded-full border-2 transition-all duration-500
          ${isHovered ? 'border-primary animate-stellar-pulse scale-110' : 'border-primary/30'}
        `} />
        
        {/* Main Sphere */}
        <div className={`
          relative w-20 h-20 rounded-full bg-gradient-to-br ${module.gradient} 
          shadow-depth-lg flex items-center justify-center transition-all duration-500
          ${isHovered ? 'scale-110 shadow-cosmic' : 'scale-100'}
          ${isActive ? 'animate-breathing-animation' : ''}
        `}>
          <Icon 
            name={module.icon} 
            size={24} 
            className="text-white drop-shadow-lg" 
          />
          
          {/* Glow Effect */}
          <div className={`
            absolute inset-0 rounded-full bg-gradient-to-br ${module.gradient} opacity-0 
            transition-opacity duration-500 blur-md
            ${isHovered ? 'opacity-50' : 'opacity-0'}
          `} />
        </div>

        {/* Module Label */}
        <div className={`
          absolute top-full left-1/2 transform -translate-x-1/2 mt-4 
          transition-all duration-300 pointer-events-none
          ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
        `}>
          <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg px-3 py-2 shadow-depth velvet-texture">
            <div className="text-sm font-medium text-foreground whitespace-nowrap">
              {module.name}
            </div>
            <div className="text-xs text-text-secondary">
              {module.description}
            </div>
          </div>
        </div>

        {/* Activity Indicator */}
        {module.hasActivity && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center animate-stellar-pulse">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        )}
      </div>

      {/* Mobile Card */}
      <div
        className="lg:hidden bg-card border border-border rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-depth-lg velvet-texture"
        onClick={handleClick}
      >
        <div className="flex items-center space-x-4">
          <div className={`
            w-16 h-16 rounded-full bg-gradient-to-br ${module.gradient} 
            flex items-center justify-center shadow-depth
          `}>
            <Icon name={module.icon} size={24} className="text-white" />
          </div>
          
          <div className="flex-1">
            <h3 className="font-heading font-semibold text-foreground mb-1">
              {module.name}
            </h3>
            <p className="text-sm text-text-secondary mb-2">
              {module.description}
            </p>
            <div className="flex items-center space-x-4 text-xs text-text-secondary">
              <span>{module.itemCount} items</span>
              <span>Last updated {module.lastUpdated}</span>
            </div>
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            {module.hasActivity && (
              <div className="w-3 h-3 bg-primary rounded-full animate-stellar-pulse" />
            )}
            <Icon name="ChevronRight" size={16} className="text-text-secondary" />
          </div>
        </div>
      </div>
    </>
  );
};

export default VaultSphere;