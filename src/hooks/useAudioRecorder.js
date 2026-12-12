import { useCallback, useEffect, useRef, useState } from 'react';

export const MAX_RECORDING_SECONDS = 90;

function getSupportedMimeType() {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const type of candidates) {
    if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }
  return '';
}

export function useAudioRecorder() {
  const [status, setStatus] = useState('idle'); // idle | requesting | recording | paused | recorded | error
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [supportsPause, setSupportsPause] = useState(true);

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const audioUrlRef = useRef(null);

  const isSupported =
    typeof window !== 'undefined' &&
    Boolean(navigator?.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined';

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopStreamTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const revokeAudioUrl = useCallback(() => {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setAudioUrl(null);
  }, []);

  const stopRecording = useCallback(() => {
    clearTimer();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop();
    } else {
      stopStreamTracks();
    }
  }, [clearTimer, stopStreamTracks]);

  const startTimer = useCallback(() => {
    clearTimer();
    timerRef.current = setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= MAX_RECORDING_SECONDS) {
          stopRecording();
          return MAX_RECORDING_SECONDS;
        }
        return next;
      });
    }, 1000);
  }, [clearTimer, stopRecording]);

  const startRecording = useCallback(async () => {
    if (!isSupported) {
      setStatus('error');
      setErrorMessage(
        'Audio recording is not supported in this browser. Please switch to Written review or use a modern Chrome/Edge/Firefox/Safari browser.'
      );
      return;
    }

    revokeAudioUrl();
    setErrorMessage('');
    setElapsedSeconds(0);
    setStatus('requesting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = getSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;
      chunksRef.current = [];
      setSupportsPause(typeof recorder.pause === 'function' && typeof recorder.resume === 'function');

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        clearTimer();
        stopStreamTracks();
        const blobType = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: blobType });
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          audioUrlRef.current = url;
          setAudioUrl(url);
          setStatus('recorded');
        } else {
          setStatus('error');
          setErrorMessage('No audio data was captured. Please try recording again.');
        }
      };

      recorder.onerror = () => {
        clearTimer();
        stopStreamTracks();
        setStatus('error');
        setErrorMessage('An unexpected recording error occurred. Please try again.');
      };

      recorder.start(250);
      setStatus('recording');
      startTimer();
    } catch (err) {
      stopStreamTracks();
      setStatus('error');
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setErrorMessage(
          'Microphone permission was denied. Allow microphone access in your browser site settings to record an audio review, or submit a written review instead.'
        );
      } else if (err?.name === 'NotFoundError' || err?.name === 'DevicesNotFoundError') {
        setErrorMessage(
          'No microphone was detected on your device. Connect a microphone or switch to a written review.'
        );
      } else {
        setErrorMessage(
          'Could not access the microphone. Check your browser permissions or switch to a written review.'
        );
      }
    }
  }, [clearTimer, isSupported, revokeAudioUrl, startTimer, stopStreamTracks]);

  const pauseRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state === 'recording' && typeof recorder.pause === 'function') {
      recorder.pause();
      clearTimer();
      setStatus('paused');
    }
  }, [clearTimer]);

  const resumeRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state === 'paused' && typeof recorder.resume === 'function') {
      recorder.resume();
      setStatus('recording');
      startTimer();
    }
  }, [startTimer]);

  const discardRecording = useCallback(() => {
    clearTimer();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recorder.onstop = null;
      recorder.stop();
    }
    stopStreamTracks();
    chunksRef.current = [];
    revokeAudioUrl();
    setElapsedSeconds(0);
    setErrorMessage('');
    setStatus('idle');
  }, [clearTimer, revokeAudioUrl, stopStreamTracks]);

  // Cleanup on unmount only — do not revoke audioUrl on submit if passed out
  const releaseResources = useCallback(() => {
    clearTimer();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recorder.onstop = null;
      recorder.stop();
    }
    stopStreamTracks();
  }, [clearTimer, stopStreamTracks]);

  useEffect(() => {
    return () => {
      releaseResources();
    };
  }, [releaseResources]);

  return {
    isSupported,
    status,
    elapsedSeconds,
    maxSeconds: MAX_RECORDING_SECONDS,
    audioUrl,
    errorMessage,
    supportsPause,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    discardRecording,
  };
}
