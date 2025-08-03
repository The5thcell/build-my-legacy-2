import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { requestCameraAccess, cleanupMediaStream, PERMISSION_STATES } from '../../../utils/mediaPermissions';

const VideoCapture = ({ onVideoComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [facingMode, setFacingMode] = useState('user'); // 'user' for front, 'environment' for back
  const [videos, setVideos] = useState([]);
  const [permissionState, setPermissionState] = useState(null);
  const [permissionError, setPermissionError] = useState(null);
  const [isRequestingPermission, setIsRequestingPermission] = useState(false);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    initializeCamera();
    return () => {
      cleanupResources();
    };
  }, [facingMode]);

  const cleanupResources = () => {
    if (streamRef.current) {
      cleanupMediaStream(streamRef.current);
      streamRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const initializeCamera = async () => {
    setIsRequestingPermission(true);
    setPermissionError(null);

    try {
      const result = await requestCameraAccess({
        video: { facingMode },
        audio: true
      });

      if (result.success) {
        if (videoRef.current) {
          videoRef.current.srcObject = result.stream;
        }
        streamRef.current = result.stream;
        setPermissionState(PERMISSION_STATES.GRANTED);
      } else {
        setPermissionState(result.permissionState);
        setPermissionError({
          type: result.error,
          message: result.message,
          originalError: result.originalError
        });
      }
    } catch (error) {
      console.error('Unexpected error during camera initialization:', error);
      setPermissionError({
        type: 'UNKNOWN',
        message: 'An unexpected error occurred while accessing the camera.',
        originalError: error
      });
    } finally {
      setIsRequestingPermission(false);
    }
  };

  const retryPermission = async () => {
    await initializeCamera();
  };

  const startRecording = () => {
    if (!streamRef.current) return;

    try {
      mediaRecorderRef.current = new MediaRecorder(streamRef.current);
      const chunks = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const newVideo = {
          id: Date.now(),
          url,
          duration: duration,
          timestamp: new Date(),
          name: `Video ${videos.length + 1}`,
          facingMode
        };
        setVideos(prev => [...prev, newVideo]);
        if (onVideoComplete) {
          onVideoComplete(newVideo);
        }
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setDuration(0);

      // Start duration timer
      intervalRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('Error starting video recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      clearInterval(intervalRef.current);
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

  const toggleCamera = async () => {
    const newFacingMode = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(newFacingMode);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const deleteVideo = (id) => {
    setVideos(prev => prev.filter(video => video.id !== id));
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
          return 'CameraOff';
        case 'IN_USE':
          return 'UserX';
        case 'UNSUPPORTED':
          return 'AlertTriangle';
        default:
          return 'VideoOff';
      }
    };

    const getErrorTitle = () => {
      if (isRequestingPermission) return 'Requesting Camera Access...';
      switch (permissionError?.type) {
        case 'DISMISSED':
          return 'Camera Permission Dismissed';
        case 'DENIED':
          return 'Camera Access Denied';
        case 'NOT_FOUND':
          return 'No Camera Found';
        case 'IN_USE':
          return 'Camera In Use';
        case 'UNSUPPORTED':
          return 'Camera Not Supported';
        default:
          return 'Camera Access Required';
      }
    };

    const getErrorMessage = () => {
      if (isRequestingPermission) {
        return 'Please allow camera and microphone access when prompted by your browser.';
      }
      return permissionError?.message || 'To record video memories, please allow camera access.';
    };

    const getActionButtons = () => {
      if (isRequestingPermission) return null;

      const buttons = [
        <Button
          key="retry"
          onClick={retryPermission}
          variant="default"
          iconName="RotateCcw"
          iconPosition="left"
          disabled={isRequestingPermission}
        >
          Try Again
        </Button>
      ];

      if (permissionError?.type === 'DISMISSED') {
        buttons.unshift(
          <Button
            key="help"
            onClick={() => window.open('https://support.google.com/chrome/answer/2693767', '_blank')}
            variant="outline"
            iconName="HelpCircle"
            iconPosition="left"
          >
            Get Help
          </Button>
        );
      }

      return buttons;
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
                <p>Look for the 🎥 camera icon in your browser's address bar and click "Allow"</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center space-x-3">
          {getActionButtons()}
        </div>

        {permissionError?.originalError && process.env.NODE_ENV === 'development' && (
          <details className="mt-6 text-xs text-text-secondary">
            <summary className="cursor-pointer">Technical Details</summary>
            <pre className="mt-2 text-left bg-surface/30 p-3 rounded border overflow-auto max-w-md">
              {JSON.stringify({
                error: permissionError.originalError.name,
                message: permissionError.originalError.message,
                type: permissionError.type
              }, null, 2)}
            </pre>
          </details>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Video Preview */}
      <div className="flex-1 relative bg-background rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        
        {/* Recording Overlay */}
        {isRecording && (
          <div className="absolute top-4 left-4 flex items-center space-x-2 bg-error/90 text-error-foreground px-3 py-2 rounded-lg">
            <div className="w-3 h-3 bg-error-foreground rounded-full animate-stellar-pulse"></div>
            <span className="text-sm font-medium">REC</span>
            <span className="text-sm font-mono">{formatDuration(duration)}</span>
          </div>
        )}

        {/* Camera Toggle */}
        <button
          onClick={toggleCamera}
          disabled={isRecording}
          className="absolute top-4 right-4 w-12 h-12 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-background/90 transition-all duration-300 stellar-focus disabled:opacity-50"
          title="Switch camera"
        >
          <Icon name="RotateCcw" size={20} />
        </button>

        {/* Recording Controls Overlay */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center space-x-4">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="w-16 h-16 bg-error rounded-full flex items-center justify-center text-error-foreground hover:bg-error/90 transition-all duration-300 stellar-focus shadow-depth-lg"
                title="Start recording"
              >
                <Icon name="Video" size={24} />
              </button>
            ) : (
              <>
                <button
                  onClick={pauseRecording}
                  className="w-12 h-12 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-background/90 transition-all duration-300 stellar-focus"
                  title={isPaused ? "Resume" : "Pause"}
                >
                  <Icon name={isPaused ? "Play" : "Pause"} size={20} />
                </button>
                <button
                  onClick={stopRecording}
                  className="w-16 h-16 bg-error rounded-full flex items-center justify-center text-error-foreground hover:bg-error/90 transition-all duration-300 stellar-focus shadow-depth-lg"
                  title="Stop recording"
                >
                  <Icon name="Square" size={24} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Video List */}
      {videos.length > 0 && (
        <div className="border-t border-border bg-surface/30 p-4">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Video" size={16} />
            <span>Recorded Videos ({videos.length})</span>
          </h3>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {videos.map((video) => (
              <div
                key={video.id}
                className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-8 bg-primary/10 rounded border border-border flex items-center justify-center">
                    <Icon name="Play" size={12} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{video.name}</div>
                    <div className="text-xs text-text-secondary">
                      {formatDuration(video.duration)} • {video.facingMode === 'user' ? 'Front' : 'Back'} Camera
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className="p-2 text-text-secondary hover:text-foreground hover:bg-surface/50 rounded transition-all duration-300 stellar-focus"
                    title="Play video"
                  >
                    <Icon name="Play" size={14} />
                  </button>
                  <button
                    onClick={() => deleteVideo(video.id)}
                    className="p-2 text-text-secondary hover:text-error hover:bg-error/10 rounded transition-all duration-300 stellar-focus"
                    title="Delete video"
                  >
                    <Icon name="Trash2" size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Video Settings */}
      <div className="p-4 border-t border-border bg-surface/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              iconName="Settings"
              iconPosition="left"
            >
              Video Settings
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
            HD Quality • {facingMode === 'user' ? 'Front' : 'Back'} Camera
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCapture;