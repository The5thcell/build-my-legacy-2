import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import VaultVisualization from './components/VaultVisualization';
import ActivityFeed from './components/ActivityFeed';
import StorageUsage from './components/StorageUsage';
import UpcomingMessages from './components/UpcomingMessages';
import QuickActions from './components/QuickActions';
import AudioWidget from './components/AudioWidget';
import Icon from '../../components/AppIcon';

const CelestialDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    // Update time every minute
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    // Set greeting based on time
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString([], {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <Helmet>
        <title>Celestial Dashboard - Build My Legacy</title>
        <meta name="description" content="Your personal legacy preservation hub with immersive 3D vault interface for accessing memories, life lessons, family tree, and time capsules." />
      </Helmet>

      <div className="min-h-screen bg-background pt-16">
        {/* Main Content Area */}
        <div className="flex">
          {/* Left Sidebar - Activity & Storage */}
          <div className={`
            hidden xl:block fixed left-0 top-16 bottom-0 bg-card border-r border-border velvet-texture
            transition-all duration-300 z-30
            ${sidebarCollapsed ? 'w-16' : 'w-80'}
          `}>
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              {!sidebarCollapsed && (
                <div>
                  <h2 className="font-heading font-semibold text-foreground">Dashboard</h2>
                  <p className="text-xs text-text-secondary">Your legacy overview</p>
                </div>
              )}
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
                title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                <Icon name={sidebarCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
              </button>
            </div>

            {/* Sidebar Content */}
            <div className="flex flex-col h-full">
              <div className="flex-1 overflow-hidden">
                <ActivityFeed isCollapsed={sidebarCollapsed} />
              </div>
              <div className="border-t border-border">
                <StorageUsage isCollapsed={sidebarCollapsed} />
              </div>
            </div>
          </div>

          {/* Main Vault Area */}
          <div className={`
            flex-1 transition-all duration-300
            ${sidebarCollapsed ? 'xl:ml-16' : 'xl:ml-80'}
          `}>
            {/* Welcome Header */}
            <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="mb-4 lg:mb-0">
                    <h1 className="font-heading text-2xl lg:text-3xl font-semibold text-foreground mb-2">
                      {greeting}, Sarah
                    </h1>
                    <p className="text-text-secondary">
                      Welcome to your celestial vault of memories and wisdom
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    {/* Current Time */}
                    <div className="text-right">
                      <div className="font-mono text-lg font-semibold text-foreground">
                        {formatTime(currentTime)}
                      </div>
                      <div className="text-xs text-text-secondary">
                        {formatDate(currentTime)}
                      </div>
                    </div>
                    
                    {/* Status Indicators */}
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-success rounded-full animate-stellar-pulse" />
                        <span className="text-xs text-text-secondary">All systems active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vault Visualization */}
            <div className="relative">
              <VaultVisualization />
            </div>

            {/* Quick Actions Section */}
            <div className="p-6">
              <div className="max-w-7xl mx-auto">
                <QuickActions />
              </div>
            </div>
          </div>

          {/* Right Sidebar - Upcoming Messages */}
          <div className={`
            hidden xl:block fixed right-0 top-16 bottom-0 bg-card border-l border-border velvet-texture
            transition-all duration-300 z-30 w-80
          `}>
            <UpcomingMessages isCollapsed={false} />
          </div>
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="xl:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40">
          <div className="flex items-center justify-around">
            <button className="flex flex-col items-center space-y-1 p-2 rounded-lg text-text-secondary hover:text-foreground transition-colors duration-300">
              <Icon name="Activity" size={20} />
              <span className="text-xs">Activity</span>
            </button>
            <button className="flex flex-col items-center space-y-1 p-2 rounded-lg text-text-secondary hover:text-foreground transition-colors duration-300">
              <Icon name="HardDrive" size={20} />
              <span className="text-xs">Storage</span>
            </button>
            <button className="flex flex-col items-center space-y-1 p-2 rounded-lg text-primary">
              <Icon name="Home" size={20} />
              <span className="text-xs">Vault</span>
            </button>
            <button className="flex flex-col items-center space-y-1 p-2 rounded-lg text-text-secondary hover:text-foreground transition-colors duration-300">
              <Icon name="Calendar" size={20} />
              <span className="text-xs">Messages</span>
            </button>
            <button className="flex flex-col items-center space-y-1 p-2 rounded-lg text-text-secondary hover:text-foreground transition-colors duration-300">
              <Icon name="Settings" size={20} />
              <span className="text-xs">Settings</span>
            </button>
          </div>
        </div>

        {/* Floating Audio Widget */}
        <AudioWidget />

        {/* Background Ambient Effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Cosmic Dust Particles */}
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-px bg-primary/20 rounded-full animate-stellar-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
          
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-secondary/5 to-transparent" />
        </div>
      </div>
    </>
  );
};

export default CelestialDashboard;