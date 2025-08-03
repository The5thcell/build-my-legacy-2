/**
 * Media Permissions Utility
 * Handles camera and microphone permission requests with proper error handling
 */

export const PERMISSION_STATES = {
  GRANTED: 'granted',
  DENIED: 'denied',
  DISMISSED: 'dismissed',
  PROMPT: 'prompt',
  UNAVAILABLE: 'unavailable'
};

export const PERMISSION_ERRORS = {
  NOT_ALLOWED: 'NotAllowedError',
  NOT_FOUND: 'NotFoundError',
  NOT_READABLE: 'NotReadableError',
  OVERCONSTRAINED: 'OverconstrainedError',
  TYPE: 'TypeError',
  ABORT: 'AbortError'
};

/**
 * Check if media devices are supported in the current browser
 */
export const isMediaDevicesSupported = () => {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
};

/**
 * Get permission state for media devices
 */
export const getMediaPermissionState = async (type = 'camera') => {
  if (!navigator.permissions) {
    return PERMISSION_STATES.UNAVAILABLE;
  }

  try {
    const permissionName = type === 'camera' ? 'camera' : 'microphone';
    const permission = await navigator.permissions.query({ name: permissionName });
    return permission.state;
  } catch (error) {
    console.warn('Permission query not supported:', error);
    return PERMISSION_STATES.UNAVAILABLE;
  }
};

/**
 * Request camera access with comprehensive error handling
 */
export const requestCameraAccess = async (constraints = { video: true, audio: false }) => {
  if (!isMediaDevicesSupported()) {
    return {
      success: false,
      error: 'UNSUPPORTED',
      message: 'Your browser does not support camera access',
      stream: null,
      permissionState: PERMISSION_STATES.UNAVAILABLE
    };
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    return {
      success: true,
      error: null,
      message: 'Camera access granted',
      stream,
      permissionState: PERMISSION_STATES.GRANTED
    };
  } catch (error) {
    console.error('Camera access error:', error);

    let errorType = 'UNKNOWN';
    let message = 'Failed to access camera';
    let permissionState = PERMISSION_STATES.DENIED;

    switch (error.name) {
      case PERMISSION_ERRORS.NOT_ALLOWED:
        if (error.message.includes('dismissed')) {
          errorType = 'DISMISSED';
          message = 'Camera permission was dismissed. Please click the camera icon in your browser\'s address bar to allow access.';
          permissionState = PERMISSION_STATES.DISMISSED;
        } else {
          errorType = 'DENIED';
          message = 'Camera access denied. Please allow camera access in your browser settings.';
          permissionState = PERMISSION_STATES.DENIED;
        }
        break;
      case PERMISSION_ERRORS.NOT_FOUND:
        errorType = 'NOT_FOUND';
        message = 'No camera device found on this device.';
        break;
      case PERMISSION_ERRORS.NOT_READABLE:
        errorType = 'IN_USE';
        message = 'Camera is already in use by another application.';
        break;
      case PERMISSION_ERRORS.OVERCONSTRAINED:
        errorType = 'OVERCONSTRAINED';
        message = 'Camera constraints are not supported by your device.';
        break;
      case PERMISSION_ERRORS.ABORT:
        errorType = 'ABORTED';
        message = 'Camera access request was aborted.';
        break;
      default:
        errorType = 'UNKNOWN';
        message = `Camera error: ${error.message}`;
    }

    return {
      success: false,
      error: errorType,
      message,
      stream: null,
      permissionState,
      originalError: error
    };
  }
};

/**
 * Request microphone access with comprehensive error handling
 */
export const requestMicrophoneAccess = async (constraints = { audio: true }) => {
  if (!isMediaDevicesSupported()) {
    return {
      success: false,
      error: 'UNSUPPORTED',
      message: 'Your browser does not support microphone access',
      stream: null,
      permissionState: PERMISSION_STATES.UNAVAILABLE
    };
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    return {
      success: true,
      error: null,
      message: 'Microphone access granted',
      stream,
      permissionState: PERMISSION_STATES.GRANTED
    };
  } catch (error) {
    console.error('Microphone access error:', error);

    let errorType = 'UNKNOWN';
    let message = 'Failed to access microphone';
    let permissionState = PERMISSION_STATES.DENIED;

    switch (error.name) {
      case PERMISSION_ERRORS.NOT_ALLOWED:
        if (error.message.includes('dismissed')) {
          errorType = 'DISMISSED';
          message = 'Microphone permission was dismissed. Please click the microphone icon in your browser\'s address bar to allow access.';
          permissionState = PERMISSION_STATES.DISMISSED;
        } else {
          errorType = 'DENIED';
          message = 'Microphone access denied. Please allow microphone access in your browser settings.';
          permissionState = PERMISSION_STATES.DENIED;
        }
        break;
      case PERMISSION_ERRORS.NOT_FOUND:
        errorType = 'NOT_FOUND';
        message = 'No microphone device found on this device.';
        break;
      case PERMISSION_ERRORS.NOT_READABLE:
        errorType = 'IN_USE';
        message = 'Microphone is already in use by another application.';
        break;
      default:
        errorType = 'UNKNOWN';
        message = `Microphone error: ${error.message}`;
    }

    return {
      success: false,
      error: errorType,
      message,
      stream: null,
      permissionState,
      originalError: error
    };
  }
};

/**
 * Request both camera and microphone access
 */
export const requestMediaAccess = async (constraints = { video: true, audio: true }) => {
  return await requestCameraAccess(constraints);
};

/**
 * Clean up media stream
 */
export const cleanupMediaStream = (stream) => {
  if (stream && stream.getTracks) {
    stream.getTracks().forEach(track => {
      track.stop();
    });
  }
};

/**
 * Get available media devices
 */
export const getAvailableDevices = async () => {
  if (!isMediaDevicesSupported()) {
    return {
      cameras: [],
      microphones: [],
      speakers: []
    };
  }

  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return {
      cameras: devices.filter(device => device.kind === 'videoinput'),
      microphones: devices.filter(device => device.kind === 'audioinput'),
      speakers: devices.filter(device => device.kind === 'audiooutput')
    };
  } catch (error) {
    console.error('Error enumerating devices:', error);
    return {
      cameras: [],
      microphones: [],
      speakers: []
    };
  }
};

/**
 * Format permission error for user display
 */
export const formatPermissionError = (error, type = 'camera') => {
  const deviceName = type === 'camera' ? 'camera' : 'microphone';
  
  const errorMessages = {
    DISMISSED: `${deviceName.charAt(0).toUpperCase() + deviceName.slice(1)} permission was dismissed. Click the ${deviceName} icon in your browser's address bar to try again.`,
    DENIED: `${deviceName.charAt(0).toUpperCase() + deviceName.slice(1)} access was denied. Please check your browser settings and allow ${deviceName} access.`,
    NOT_FOUND: `No ${deviceName} device found. Please connect a ${deviceName} and try again.`,
    IN_USE: `${deviceName.charAt(0).toUpperCase() + deviceName.slice(1)} is currently being used by another application. Please close other apps and try again.`,
    UNSUPPORTED: `Your browser does not support ${deviceName} access. Please use a modern browser like Chrome, Firefox, or Safari.`,
    UNKNOWN: `An unexpected error occurred while accessing the ${deviceName}. Please try again.`
  };

  return errorMessages[error] || errorMessages.UNKNOWN;
};