import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const FamilyTreeVisualization = ({ 
  familyData, 
  selectedMember, 
  onMemberSelect, 
  viewMode, 
  searchQuery 
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);
  const containerRef = useRef(null);

  // Mock family data structure
  const mockFamilyData = [
    {
      id: 'great-grandpa-1',
      name: 'William Chen',
      generation: 4,
      position: { x: 400, y: 50 },
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      birthYear: 1920,
      deathYear: 1995,
      relationship: 'Great Grandfather',
      memories: 12,
      lessons: 5,
      spouse: 'great-grandma-1',
      children: ['grandpa-1']
    },
    {
      id: 'great-grandma-1',
      name: 'Rose Chen',
      generation: 4,
      position: { x: 500, y: 50 },
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      birthYear: 1925,
      deathYear: 1998,
      relationship: 'Great Grandmother',
      memories: 8,
      lessons: 3,
      spouse: 'great-grandpa-1',
      children: ['grandpa-1']
    },
    {
      id: 'grandpa-1',
      name: 'Robert Chen',
      generation: 3,
      position: { x: 450, y: 150 },
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      birthYear: 1945,
      deathYear: 2020,
      relationship: 'Grandfather',
      memories: 25,
      lessons: 12,
      spouse: 'grandma-1',
      children: ['dad-1'],
      parents: ['great-grandpa-1', 'great-grandma-1']
    },
    {
      id: 'grandma-1',
      name: 'Margaret Chen',
      generation: 3,
      position: { x: 550, y: 150 },
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      birthYear: 1948,
      deathYear: null,
      relationship: 'Grandmother',
      memories: 30,
      lessons: 18,
      spouse: 'grandpa-1',
      children: ['dad-1']
    },
    {
      id: 'dad-1',
      name: 'David Chen',
      generation: 2,
      position: { x: 400, y: 250 },
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      birthYear: 1970,
      deathYear: null,
      relationship: 'Father',
      memories: 45,
      lessons: 22,
      spouse: 'mom-1',
      children: ['user-1', 'sister-1'],
      parents: ['grandpa-1', 'grandma-1']
    },
    {
      id: 'mom-1',
      name: 'Linda Chen',
      generation: 2,
      position: { x: 500, y: 250 },
      photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      birthYear: 1972,
      deathYear: null,
      relationship: 'Mother',
      memories: 52,
      lessons: 28,
      spouse: 'dad-1',
      children: ['user-1', 'sister-1']
    },
    {
      id: 'user-1',
      name: 'Sarah Chen',
      generation: 1,
      position: { x: 350, y: 350 },
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      birthYear: 1995,
      deathYear: null,
      relationship: 'Self',
      memories: 67,
      lessons: 15,
      spouse: 'spouse-1',
      children: ['child-1'],
      parents: ['dad-1', 'mom-1'],
      isCurrentUser: true
    },
    {
      id: 'sister-1',
      name: 'Emily Chen',
      generation: 1,
      position: { x: 450, y: 350 },
      photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
      birthYear: 1998,
      deathYear: null,
      relationship: 'Sister',
      memories: 23,
      lessons: 8,
      parents: ['dad-1', 'mom-1']
    },
    {
      id: 'spouse-1',
      name: 'Michael Rodriguez',
      generation: 1,
      position: { x: 250, y: 350 },
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      birthYear: 1993,
      deathYear: null,
      relationship: 'Spouse',
      memories: 34,
      lessons: 12,
      spouse: 'user-1',
      children: ['child-1']
    },
    {
      id: 'child-1',
      name: 'Alex Chen-Rodriguez',
      generation: 0,
      position: { x: 300, y: 450 },
      photo: 'https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=150&h=150&fit=crop&crop=face',
      birthYear: 2020,
      deathYear: null,
      relationship: 'Child',
      memories: 15,
      lessons: 2,
      parents: ['user-1', 'spouse-1']
    }
  ];

  const filteredData = mockFamilyData.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.relationship.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle zoom
  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.max(0.3, Math.min(3, scale * delta));
    setScale(newScale);
  };

  // Handle drag
  const handleMouseDown = (e) => {
    if (e.target.closest('.family-member-node')) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Generate connection lines
  const generateConnections = () => {
    const connections = [];
    
    filteredData.forEach(member => {
      // Parent-child connections
      if (member.parents) {
        member.parents.forEach(parentId => {
          const parent = filteredData.find(p => p.id === parentId);
          if (parent) {
            connections.push({
              from: parent.position,
              to: member.position,
              type: 'parent-child'
            });
          }
        });
      }
      
      // Spouse connections
      if (member.spouse) {
        const spouse = filteredData.find(s => s.id === member.spouse);
        if (spouse && member.id < spouse.id) { // Avoid duplicate lines
          connections.push({
            from: member.position,
            to: spouse.position,
            type: 'spouse'
          });
        }
      }
    });
    
    return connections;
  };

  const connections = generateConnections();

  // Center tree on mount
  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      const centerX = container.clientWidth / 2 - 300;
      const centerY = container.clientHeight / 2 - 200;
      setPosition({ x: centerX, y: centerY });
    }
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full bg-gradient-to-br from-background via-surface to-background overflow-hidden cursor-grab active:cursor-grabbing"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Tree Visualization */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`
        }}
      >
        {/* Connection Lines */}
        <g className="connections">
          {connections.map((connection, index) => (
            <line
              key={index}
              x1={connection.from.x + 40}
              y1={connection.from.y + 40}
              x2={connection.to.x + 40}
              y2={connection.to.y + 40}
              stroke={connection.type === 'spouse' ? 'var(--color-primary)' : 'var(--color-accent)'}
              strokeWidth={connection.type === 'spouse' ? 3 : 2}
              strokeDasharray={connection.type === 'spouse' ? '5,5' : 'none'}
              opacity={0.6}
              className="transition-all duration-300"
            />
          ))}
        </g>

        {/* Family Member Nodes */}
        <g className="family-members">
          {filteredData.map((member) => (
            <g
              key={member.id}
              className="family-member-node cursor-pointer"
              transform={`translate(${member.position.x}, ${member.position.y})`}
              onClick={() => onMemberSelect(member)}
            >
              {/* Node Background */}
              <circle
                cx="40"
                cy="40"
                r="45"
                fill={member.isCurrentUser ? 'var(--color-primary)' : 'var(--color-card)'}
                stroke={selectedMember?.id === member.id ? 'var(--color-primary)' : 'var(--color-border)'}
                strokeWidth={selectedMember?.id === member.id ? 3 : 1}
                className="transition-all duration-300 hover:stroke-primary hover:stroke-2"
                opacity={member.deathYear ? 0.7 : 1}
              />

              {/* Member Photo */}
              <defs>
                <clipPath id={`clip-${member.id}`}>
                  <circle cx="40" cy="40" r="35" />
                </clipPath>
              </defs>
              <image
                href={member.photo}
                x="5"
                y="5"
                width="70"
                height="70"
                clipPath={`url(#clip-${member.id})`}
                className="transition-all duration-300"
              />

              {/* Status Indicators */}
              {member.deathYear && (
                <circle
                  cx="65"
                  cy="20"
                  r="8"
                  fill="var(--color-text-secondary)"
                  className="opacity-80"
                />
              )}
              
              {member.memories > 0 && (
                <circle
                  cx="20"
                  cy="20"
                  r="6"
                  fill="var(--color-success)"
                  className="animate-stellar-pulse"
                />
              )}

              {/* Name Label */}
              <text
                x="40"
                y="100"
                textAnchor="middle"
                className="fill-foreground text-sm font-medium"
                style={{ fontSize: '12px' }}
              >
                {member.name}
              </text>
              
              <text
                x="40"
                y="115"
                textAnchor="middle"
                className="fill-text-secondary text-xs"
                style={{ fontSize: '10px' }}
              >
                {member.relationship}
              </text>

              {/* Hover Effect */}
              <circle
                cx="40"
                cy="40"
                r="45"
                fill="transparent"
                className="hover:fill-primary hover:fill-opacity-10 transition-all duration-300"
              />
            </g>
          ))}
        </g>
      </svg>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
        <button
          onClick={() => setScale(Math.min(3, scale * 1.2))}
          className="w-10 h-10 rounded-lg bg-card border border-border shadow-depth flex items-center justify-center text-text-secondary hover:text-foreground hover:bg-surface transition-all duration-300 stellar-focus"
          title="Zoom in"
        >
          <Icon name="Plus" size={16} />
        </button>
        <button
          onClick={() => setScale(Math.max(0.3, scale * 0.8))}
          className="w-10 h-10 rounded-lg bg-card border border-border shadow-depth flex items-center justify-center text-text-secondary hover:text-foreground hover:bg-surface transition-all duration-300 stellar-focus"
          title="Zoom out"
        >
          <Icon name="Minus" size={16} />
        </button>
        <button
          onClick={() => {
            setScale(1);
            setPosition({ x: 0, y: 0 });
          }}
          className="w-10 h-10 rounded-lg bg-card border border-border shadow-depth flex items-center justify-center text-text-secondary hover:text-foreground hover:bg-surface transition-all duration-300 stellar-focus"
          title="Reset view"
        >
          <Icon name="Home" size={16} />
        </button>
      </div>

      {/* Scale Indicator */}
      <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg px-3 py-2 shadow-depth">
        <div className="text-xs text-text-secondary">
          Zoom: {Math.round(scale * 100)}%
        </div>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 bg-card border border-border rounded-lg p-4 shadow-depth velvet-texture">
        <h3 className="text-sm font-medium text-foreground mb-3">Legend</h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-text-secondary">Current User</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-success"></div>
            <span className="text-text-secondary">Has Memories</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-accent"></div>
            <span className="text-text-secondary">Parent-Child</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-primary border-dashed border-t"></div>
            <span className="text-text-secondary">Spouse</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FamilyTreeVisualization;