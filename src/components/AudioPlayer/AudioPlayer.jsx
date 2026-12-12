import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { formatSeconds } from '../../utils/formatTime';
import { getDemoAudioUrl } from '../../utils/demoAudioGenerator';

const DEFAULT_WAVEFORM = [
  30, 52, 74, 46, 84, 62, 40, 78, 92, 58, 44, 80, 68, 38, 60, 88,
  72, 50, 34, 76, 86, 56, 42, 70, 54, 38, 64, 78, 48, 36, 52, 30,
];

export default function AudioPlayer({
  id,
  src,
  demoConfig,
  waveform = DEFAULT_WAVEFORM,
  durationHint = 16,
  badgeLabel = 'Demo Audio Preview',
  activeAudioId,
  onPlayActivate,
  compact = false,
}) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(durationHint);
  const [hasError, setHasError] = useState(false);

  const resolvedSrc = useMemo(() => {
    if (src) return src;
    if (demoConfig) {
      return getDemoAudioUrl(demoConfig);
    }
    return null;
  }, [src, demoConfig]);

  // Pause this player if another player on the page starts playing
  useEffect(() => {
    if (activeAudioId && activeAudioId !== id && isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [activeAudioId, id, isPlaying]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setHasError(false);
  }, [resolvedSrc]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !resolvedSrc) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      onPlayActivate?.(id);
      await audio.play();
      setIsPlaying(true);
      setHasError(false);
    } catch {
      setHasError(true);
      setIsPlaying(false);
    }
  };

  const seekToRatio = (ratio) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(duration) || duration <= 0) return;
    const clampedRatio = Math.max(0, Math.min(1, ratio));
    const nextTime = clampedRatio * duration;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleWaveformClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = (event.clientX - rect.left) / rect.width;
    seekToRatio(ratio);
  };

  const handleWaveformKeyDown = (event) => {
    if (!duration) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      seekToRatio((currentTime + 2) / duration);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      seekToRatio((currentTime - 2) / duration);
    } else if (event.key === 'Home') {
      event.preventDefault();
      seekToRatio(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      seekToRatio(1);
    }
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <div
      className={`rounded-2xl border border-[#F3E1E5] bg-[#FBF5F3] ${
        compact ? 'p-3.5' : 'p-4'
      }`}
    >
      {resolvedSrc && (
        <audio
          ref={audioRef}
          src={resolvedSrc}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => {
            setCurrentTime(e.currentTarget.currentTime);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
          onError={() => {
            setHasError(true);
            setIsPlaying(false);
          }}
        />
      )}

      {/* Top row: status + badge */}
      <div className="mb-2.5 flex items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#6B524F]">
          <Volume2
            className={`h-3.5 w-3.5 ${
              isPlaying ? 'text-[#960D32]' : 'text-[#6B524F]'
            }`}
            aria-hidden="true"
          />
          <span>{isPlaying ? 'Playing' : 'Ready to play'}</span>
        </span>
        {badgeLabel && (
          <span className="rounded-full bg-[#FFE4EA] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#7A0A28]">
            {badgeLabel}
          </span>
        )}
      </div>

      {/* Controls + Seekable Waveform */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          disabled={!resolvedSrc}
          aria-label={isPlaying ? 'Pause audio testimonial' : 'Play audio testimonial'}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#960D32] text-white shadow-xs transition-all hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Audio playback progress"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            aria-valuetext={`${formatSeconds(currentTime)} of ${formatSeconds(duration)}`}
            onClick={handleWaveformClick}
            onKeyDown={handleWaveformKeyDown}
            className="flex h-10 cursor-pointer items-center gap-[3px] rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
          >
            {waveform.map((heightPct, index) => {
              const barProgress = (index + 1) / waveform.length;
              const isPlayed = barProgress <= progressRatio;
              return (
                <span
                  key={index}
                  aria-hidden="true"
                  style={{ height: `${Math.max(18, heightPct)}%` }}
                  className={`flex-1 rounded-full transition-colors duration-150 ${
                    isPlayed
                      ? 'bg-[#960D32]'
                      : isPlaying
                        ? 'bg-[#EB93A6]'
                        : 'bg-[#E8CED4] hover:bg-[#D65A79]'
                  }`}
                />
              );
            })}
          </div>

          <div className="mt-1 flex items-center justify-between px-1 text-[11px] font-medium tabular-nums text-[#6B524F]">
            <span>{formatSeconds(currentTime)}</span>
            <span>{formatSeconds(duration)}</span>
          </div>
        </div>
      </div>

      {hasError && (
        <p className="mt-2 text-[11px] font-medium text-[#B42318]">
          Unable to play this audio clip in the current browser session.
        </p>
      )}
    </div>
  );
}
