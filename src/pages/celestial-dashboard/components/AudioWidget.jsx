import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AudioWidget = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const audioRef = useRef(null);

  const ambientTracks = [
    {
      id: 1,
      name: 'Cosmic Whispers',
      description: 'Gentle voices from the past',
      duration: '∞',
      type: 'ambient'
    },
    {
      id: 2,
      name: 'Memory Echoes',
      description: 'Soft reminiscent melodies',
      duration: '∞',
      type: 'ambient'
    },
    {
      id: 3,
      name: 'Stellar Silence',
      description: 'Pure cosmic tranquility',
      duration: '∞',
      type: 'ambient'
    },
    {
      id: 4,
      name: 'Legacy Lullaby',
      description: 'Soothing generational sounds',
      duration: '∞',
      type: 'ambient'
    }
  ];

  useEffect(() => {
    // Simulate audio context (in real app, this would be Web Audio API)
    if (isPlaying) {
      console.log(`Playing: ${ambientTracks[currentTrack].name}`);
    } else {
      console.log('Audio paused');
    }
  }, [isPlaying, currentTrack]);

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % ambientTracks.length);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + ambientTracks.length) % ambientTracks.length);
  };

  const currentAmbientTrack = ambientTracks[currentTrack];

  return (
    <div className="fixed bottom-6 right-20 z-70">
      {/* Main Audio Button */}
      <div className="relative">
        <button
          onClick={() => setShowControls(!showControls)}
          className={`
            w-14 h-14 rounded-full shadow-depth-lg flex items-center justify-center
            transition-all duration-300 hover:scale-110 stellar-focus
            ${isPlaying 
              ? 'bg-gradient-to-br from-primary to-accent text-primary-foreground animate-stellar-pulse' 
              : 'bg-card border border-border text-text-secondary hover:text-foreground'
            }
          `}
          title={isPlaying ? 'Audio playing' : 'Audio paused'}
        >
          <Icon name={isPlaying ? "Volume2" : "VolumeX"} size={24} />
        </button>

        {/* Audio Visualizer */}
        {isPlaying && (
          <div className="absolute inset-0 rounded-full pointer-events-none">
            <div className="absolute inset-2 rounded-full border-2 border-primary/30 animate-stellar-pulse" />
            <div className="absolute inset-4 rounded-full border border-primary/20 animate-stellar-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        )}

        {/* Volume Indicator */}
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-surface border border-border rounded-full flex items-center justify-center">
          <div 
            className="w-2 h-2 rounded-full bg-primary transition-all duration-300"
            style={{ opacity: volume }}
          />
        </div>
      </div>

      {/* Expanded Controls */}
      {showControls && (
        <div className="absolute bottom-16 right-0 bg-card border border-border rounded-lg shadow-depth-lg velvet-texture p-4 w-80 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Icon name="Headphones" size={16} className="text-primary" />
              <h3 className="font-medium text-foreground">Ambient Audio</h3>
            </div>
            <button
              onClick={() => setShowControls(false)}
              className="p-1 rounded text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
            >
              <Icon name="X" size={14} />
            </button>
          </div>

          {/* Current Track Info */}
          <div className="mb-4 p-3 bg-surface/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-foreground text-sm">
                {currentAmbientTrack.name}
              </h4>
              <span className="text-xs text-text-secondary font-mono">
                {currentAmbientTrack.duration}
              </span>
            </div>
            <p className="text-xs text-text-secondary">
              {currentAmbientTrack.description}
            </p>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-center space-x-4 mb-4">
            <button
              onClick={prevTrack}
              className="p-2 rounded-full text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
            >
              <Icon name="SkipBack" size={16} />
            </button>
            
            <button
              onClick={togglePlayback}
              className={`
                p-3 rounded-full transition-all duration-300 stellar-focus
                ${isPlaying 
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                  : 'bg-surface text-foreground hover:bg-surface/80'
                }
              `}
            >
              <Icon name={isPlaying ? "Pause" : "Play"} size={20} />
            </button>
            
            <button
              onClick={nextTrack}
              className="p-2 rounded-full text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
            >
              <Icon name="SkipForward" size={16} />
            </button>
          </div>

          {/* Volume Control */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs text-text-secondary">Volume</label>
              <span className="text-xs text-text-secondary font-mono">
                {Math.round(volume * 100)}%
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="VolumeX" size={14} className="text-text-secondary" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="flex-1 h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
              />
              <Icon name="Volume2" size={14} className="text-text-secondary" />
            </div>
          </div>

          {/* Track List */}
          <div className="mt-4 pt-4 border-t border-border">
            <h4 className="text-xs text-text-secondary mb-2">Available Tracks</h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {ambientTracks.map((track, index) => (
                <button
                  key={track.id}
                  onClick={() => setCurrentTrack(index)}
                  className={`
                    w-full flex items-center space-x-2 p-2 rounded text-left transition-all duration-300 stellar-focus
                    ${index === currentTrack 
                      ? 'bg-primary/10 text-primary' :'text-text-secondary hover:text-foreground hover:bg-surface/30'
                    }
                  `}
                >
                  <div className={`
                    w-2 h-2 rounded-full
                    ${index === currentTrack && isPlaying ? 'bg-primary animate-stellar-pulse' : 'bg-text-secondary/30'}
                  `} />
                  <span className="text-xs flex-1">{track.name}</span>
                  <span className="text-xs opacity-60">{track.duration}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Audio Settings */}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-secondary">Auto-play on visit</span>
              <button className="w-8 h-4 bg-primary rounded-full relative transition-all duration-300">
                <div className="w-3 h-3 bg-white rounded-full absolute top-0.5 right-0.5 transition-all duration-300" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {showControls && (
        <div
          className="fixed inset-0 bg-background/10 backdrop-blur-sm z-60"
          onClick={() => setShowControls(false)}
        />
      )}

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        style={{ display: 'none' }}
      />
    </div>
  );
};

export default AudioWidget;