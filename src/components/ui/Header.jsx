import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Don't render header on authentication portal
  if (location.pathname === '/authentication-portal') {
    return null;
  }

  const primaryNavItems = [
    {
      label: 'Dashboard',
      path: '/celestial-dashboard',
      icon: 'Home',
      description: 'Your cosmic vault hub'
    },
    {
      label: 'Memory Studio',
      path: '/memory-creation-studio',
      icon: 'Sparkles',
      description: 'Create and preserve memories'
    },
    {
      label: 'Life Lessons',
      path: '/life-lessons-archive',
      icon: 'BookOpen',
      description: 'Archive wisdom and insights'
    },
    {
      label: 'Family Tree',
      path: '/interactive-family-tree',
      icon: 'Users',
      description: 'Explore family connections'
    }
  ];

  const secondaryNavItems = [
    {
      label: 'Time Capsule',
      path: '/time-capsule-vault',
      icon: 'Clock',
      description: 'Schedule future deliveries'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const isActivePath = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border velvet-texture">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavigation('/celestial-dashboard')}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:shadow-cosmic transition-all duration-300">
                <Icon name="Star" size={20} className="text-primary-foreground" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary animate-stellar-pulse"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                Build My Legacy
              </h1>
              <p className="text-xs font-caption text-text-secondary -mt-1">
                Preserve • Connect • Transcend
              </p>
            </div>
          </div>

          {/* Primary Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-1">
            {primaryNavItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`
                  relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 stellar-focus
                  ${isActivePath(item.path)
                    ? 'text-primary bg-primary/10 shadow-cosmic'
                    : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                  }
                `}
                title={item.description}
              >
                <div className="flex items-center space-x-2">
                  <Icon name={item.icon} size={16} />
                  <span>{item.label}</span>
                </div>
                {isActivePath(item.path) && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full animate-stellar-pulse"></div>
                )}
              </button>
            ))}

            {/* More Menu */}
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="px-4 py-2 rounded-lg font-medium text-sm text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
              >
                <div className="flex items-center space-x-2">
                  <Icon name="MoreHorizontal" size={16} />
                  <span>More</span>
                </div>
              </button>

              {isMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-depth-lg velvet-texture animate-fade-in z-60">
                  <div className="py-2">
                    {secondaryNavItems.map((item) => (
                      <button
                        key={item.path}
                        onClick={() => handleNavigation(item.path)}
                        className={`
                          w-full px-4 py-3 text-left flex items-center space-x-3 transition-all duration-300
                          ${isActivePath(item.path)
                            ? 'text-primary bg-primary/10' :'text-text-secondary hover:text-foreground hover:bg-surface/50'
                          }
                        `}
                      >
                        <Icon name={item.icon} size={16} />
                        <div>
                          <div className="font-medium text-sm">{item.label}</div>
                          <div className="text-xs text-text-secondary">{item.description}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* User Controls */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button className="relative p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus">
              <Icon name="Bell" size={20} />
              <div className="absolute top-1 right-1 w-2 h-2 bg-warning rounded-full animate-stellar-pulse"></div>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-surface/50 transition-all duration-300 stellar-focus"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                  <Icon name="User" size={16} className="text-primary-foreground" />
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-sm font-medium text-foreground">Sarah Chen</div>
                  <div className="text-xs text-text-secondary">Legacy Keeper</div>
                </div>
                <Icon name="ChevronDown" size={16} className="text-text-secondary" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-depth-lg velvet-texture animate-fade-in z-60">
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                        <Icon name="User" size={20} className="text-primary-foreground" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Sarah Chen</div>
                        <div className="text-sm text-text-secondary">sarah.chen@email.com</div>
                        <div className="text-xs text-primary">Premium Legacy Keeper</div>
                      </div>
                    </div>
                  </div>
                  <div className="py-2">
                    <button className="w-full px-4 py-2 text-left flex items-center space-x-3 text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300">
                      <Icon name="Settings" size={16} />
                      <span className="text-sm">Account Settings</span>
                    </button>
                    <button className="w-full px-4 py-2 text-left flex items-center space-x-3 text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300">
                      <Icon name="HelpCircle" size={16} />
                      <span className="text-sm">Help & Support</span>
                    </button>
                    <button className="w-full px-4 py-2 text-left flex items-center space-x-3 text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300">
                      <Icon name="Shield" size={16} />
                      <span className="text-sm">Privacy & Security</span>
                    </button>
                    <div className="border-t border-border mt-2 pt-2">
                      <button className="w-full px-4 py-2 text-left flex items-center space-x-3 text-error hover:bg-error/10 transition-all duration-300">
                        <Icon name="LogOut" size={16} />
                        <span className="text-sm">Sign Out</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
            >
              <Icon name={isMenuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border bg-card/95 backdrop-blur-sm animate-fade-in">
            <nav className="py-4 space-y-1">
              {[...primaryNavItems, ...secondaryNavItems].map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`
                    w-full px-4 py-3 text-left flex items-center space-x-3 rounded-lg transition-all duration-300
                    ${isActivePath(item.path)
                      ? 'text-primary bg-primary/10 shadow-cosmic'
                      : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                    }
                  `}
                >
                  <Icon name={item.icon} size={18} />
                  <div>
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-text-secondary">{item.description}</div>
                  </div>
                  {isActivePath(item.path) && (
                    <div className="ml-auto w-2 h-2 bg-primary rounded-full animate-stellar-pulse"></div>
                  )}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Overlay for mobile menu */}
      {(isMenuOpen || isUserMenuOpen) && (
        <div
          className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40"
          onClick={() => {
            setIsMenuOpen(false);
            setIsUserMenuOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;