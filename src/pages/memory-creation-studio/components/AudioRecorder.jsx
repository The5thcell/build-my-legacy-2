import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { requestMicrophoneAccess, cleanupMediaStream, PERMISSION_STATES } from '../../../utils/mediaPermissions';

const AudioRecorder = ({ onRecordingComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const [recordings, setRecordings] = useState([]);
  const [permissionState, setPermissionState] = useState(null);
  const [permissionError, setPermissionError] = useState(null);
  const [isRequestingPermission, setIsRequestingPermission] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const intervalRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    checkMicrophoneAccess();
    return () => {
      cleanupResources();
    };
  }, []);

  const cleanupResources = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    if (streamRef.current) {
      cleanupMediaStream(streamRef.current);
    }
  };

  const checkMicrophoneAccess = async () => {
    setIsRequestingPermission(true);
    setPermissionError(null);

    try {
      const result = await requestMicrophoneAccess({ audio: true });
      
      if (result.success) {
        setPermissionState(PERMISSION_STATES.GRANTED);
        // Store stream for later use but don't expose it yet
        streamRef.current = result.stream;
        // Stop the initial stream - we'll request new ones when recording
        cleanupMediaStream(result.stream);
        streamRef.current = null;
      } else {
        setPermissionState(result.permissionState);
        setPermissionError({
          type: result.error,
          message: result.message,
          originalError: result.originalError
        });
      }
    } catch (error) {
      console.error('Unexpected error during microphone check:', error);
      setPermissionError({
        type: 'UNKNOWN',
        message: 'An unexpected error occurred while accessing the microphone.',
        originalError: error
      });
    } finally {
      setIsRequestingPermission(false);
    }
  };

  const retryPermission = async () => {
    await checkMicrophoneAccess();
  };

  const startRecording = async () => {
    try {
      // Get fresh stream for recording
      const result = await requestMicrophoneAccess({ audio: true });
      
      if (!result.success) {
        setPermissionError({
          type: result.error,
          message: result.message,
          originalError: result.originalError
        });
        return;
      }

      const stream = result.stream;
      streamRef.current = stream;
      
      // Setup audio context for visualization
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      
      // Setup media recorder
      mediaRecorderRef.current = new MediaRecorder(stream);
      const chunks = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        chunks.push(event.data);
      };
      
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        const newRecording = {
          id: Date.now(),
          url,
          duration: duration,
          timestamp: new Date(),
          name: `Recording ${recordings.length + 1}`
        };
        setRecordings(prev => [...prev, newRecording]);
        if (onRecordingComplete) {
          onRecordingComplete(newRecording);
        }
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setDuration(0);
      
      // Start duration timer
      intervalRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
        
        // Update audio level for visualization
        if (analyserRef.current) {
          const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
          analyserRef.current.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
          setAudioLevel(average / 255);
        }
      }, 1000);
      
    } catch (error) {
      console.error('Error starting audio recording:', error);
      setPermissionError({
        type: 'UNKNOWN',
        message: 'Failed to start recording. Please try again.',
        originalError: error
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      if (streamRef.current) {
        cleanupMediaStream(streamRef.current);
        streamRef.current = null;
      }
      setIsRecording(false);
      setIsPaused(false);
      clearInterval(intervalRef.current);
      setAudioLevel(0);
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        setIsPaused(false);
      } else {
        mediaRecorderRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const deleteRecording = (id) => {
    setRecordings(prev => prev.filter(recording => recording.id !== id));
  };

  if (permissionState !== PERMISSION_STATES.GRANTED) {
    const getErrorIcon = () => {
      if (isRequestingPermission) return 'Loader2';
      switch (permissionError?.type) {
        case 'DISMISSED':
          return 'AlertCircle';
        case 'DENIED':
          return 'ShieldX';
        case 'NOT_FOUND':
          return 'MicOff';
        case 'IN_USE':
          return 'UserX';
        case 'UNSUPPORTED':
          return 'AlertTriangle';
        default:
          return 'MicOff';
      }
    };

    const getErrorTitle = () => {
      if (isRequestingPermission) return 'Requesting Microphone Access...';
      switch (permissionError?.type) {
        case 'DISMISSED':
          return 'Microphone Permission Dismissed';
        case 'DENIED':
          return 'Microphone Access Denied';
        case 'NOT_FOUND':
          return 'No Microphone Found';
        case 'IN_USE':
          return 'Microphone In Use';
        case 'UNSUPPORTED':
          return 'Microphone Not Supported';
        default:
          return 'Microphone Access Required';
      }
    };

    const getErrorMessage = () => {
      if (isRequestingPermission) {
        return 'Please allow microphone access when prompted by your browser.';
      }
      return permissionError?.message || 'To record audio memories, please allow microphone access.';
    };

    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
          isRequestingPermission 
            ? 'bg-primary/10' 
            : permissionError?.type === 'DISMISSED' ?'bg-warning/10' :'bg-error/10'
        }`}>
          <Icon 
            name={getErrorIcon()} 
            size={32} 
            className={`${
              isRequestingPermission 
                ? 'text-primary animate-spin' 
                : permissionError?.type === 'DISMISSED' ?'text-warning' :'text-error'
            }`} 
          />
        </div>
        
        <h3 className="text-lg font-medium text-foreground mb-2">
          {getErrorTitle()}
        </h3>
        
        <p className="text-text-secondary mb-6 max-w-md">
          {getErrorMessage()}
        </p>

        {permissionError?.type === 'DISMISSED' && (
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-6 max-w-md">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={16} className="text-warning mt-0.5" />
              <div className="text-sm text-warning-foreground">
                <p className="font-medium mb-1">Quick Fix:</p>
                <p>Look for the 🎤 microphone icon in your browser's address bar and click "Allow"</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center space-x-3">
          <Button
            onClick={retryPermission}
            variant="default"
            iconName="RotateCcw"
            iconPosition="left"
            disabled={isRequestingPermission}
          >
            Try Again
          </Button>
          
          {permissionError?.type === 'DISMISSED' && (
            <Button
              onClick={() => window.open('https://support.google.com/chrome/answer/2693767', '_blank')}
              variant="outline"
              iconName="HelpCircle"
              iconPosition="left"
            >
              Get Help
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Recording Interface */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-8">
        {/* Waveform Visualizer */}
        <div className="w-full max-w-md h-32 bg-surface/30 rounded-lg border border-border flex items-center justify-center relative overflow-hidden">
          {isRecording ? (
            <div className="flex items-center space-x-1 h-full">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-primary rounded-full transition-all duration-150"
                  style={{
                    height: `${Math.max(4, (Math.random() * audioLevel * 100) + 10)}px`,
                    opacity: audioLevel > 0.1 ? 1 : 0.3
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center">
              <Icon name="Mic" size={32} className="text-text-secondary mx-auto mb-2" />
              <p className="text-sm text-text-secondary">Audio waveform will appear here</p>
            </div>
          )}
        </div>

        {/* Duration Display */}
        <div className="text-center">
          <div className="text-4xl font-mono font-bold text-foreground mb-2">
            {formatDuration(duration)}
          </div>
          <div className="text-sm text-text-secondary">
            {isRecording ? (isPaused ? 'Paused' : 'Recording...') : 'Ready to record'}
          </div>
        </div>

        {/* Recording Controls */}
        <div className="flex items-center space-x-4">
          {!isRecording ? (
            <Button
              onClick={startRecording}
              variant="default"
              size="lg"
              iconName="Mic"
              iconPosition="left"
              className="px-8"
            >
              Start Recording
            </Button>
          ) : (
            <>
              <Button
                onClick={pauseRecording}
                variant="outline"
                size="lg"
                iconName={isPaused ? "Play" : "Pause"}
              />
              <Button
                onClick={stopRecording}
                variant="destructive"
                size="lg"
                iconName="Square"
              />
            </>
          )}
        </div>

        {/* Recording Status */}
        {isRecording && (
          <div className="flex items-center space-x-2 text-sm text-success">
            <div className="w-3 h-3 bg-success rounded-full animate-stellar-pulse"></div>
            <span>Recording in progress</span>
          </div>
        )}
      </div>

      {/* Recordings List */}
      {recordings.length > 0 && (
        <div className="border-t border-border bg-surface/30 p-4">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Music" size={16} />
            <span>Recorded Audio ({recordings.length})</span>
          </h3>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {recordings.map((recording) => (
              <div
                key={recording.id}
                className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Play" size={14} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{recording.name}</div>
                    <div className="text-xs text-text-secondary">
                      {formatDuration(recording.duration)} • {recording.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className="p-2 text-text-secondary hover:text-foreground hover:bg-surface/50 rounded transition-all duration-300 stellar-focus"
                    title="Play recording"
                  >
                    <Icon name="Play" size={14} />
                  </button>
                  <button
                    onClick={() => deleteRecording(recording.id)}
                    className="p-2 text-text-secondary hover:text-error hover:bg-error/10 rounded transition-all duration-300 stellar-focus"
                    title="Delete recording"
                  >
                    <Icon name="Trash2" size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Audio Settings */}
      <div className="p-4 border-t border-border bg-surface/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              iconName="Settings"
              iconPosition="left"
            >
              Audio Settings
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="Download"
              iconPosition="left"
            >
              Export All
            </Button>
          </div>
          <div className="text-xs text-text-secondary">
            High Quality • 44.1kHz
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioRecorder;