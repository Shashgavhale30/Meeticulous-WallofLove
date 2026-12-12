import { Mic, Square, Pause, Play, RotateCcw, AlertCircle, ShieldCheck } from 'lucide-react';
import { formatSeconds } from '../../utils/formatTime';
import AudioPlayer from '../AudioPlayer/AudioPlayer';

export default function AudioReviewRecorder({
  recorder,
  transcriptNote,
  onTranscriptNoteChange,
  audioError,
}) {
  const {
    isSupported,
    status,
    elapsedSeconds,
    maxSeconds,
    audioUrl,
    errorMessage,
    supportsPause,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    discardRecording,
  } = recorder;

  const isRecordingOrPaused = status === 'recording' || status === 'paused';

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E8CED4] bg-[#FBF5F3] p-4">
        {/* Header & Timer */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {status === 'recording' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE8E6] px-2.5 py-1 text-[11px] font-bold text-[#B42318]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#B42318]" />
                <span>Recording</span>
              </span>
            ) : status === 'paused' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF0D2] px-2.5 py-1 text-[11px] font-bold text-[#B45309]">
                <span>Paused</span>
              </span>
            ) : status === 'recorded' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F4EA] px-2.5 py-1 text-[11px] font-bold text-[#17603C]">
                <span>Preview Ready</span>
              </span>
            ) : (
              <span className="text-xs font-semibold text-[#2B0A14]">
                Voice Testimonial
              </span>
            )}
          </div>

          <span className="text-xs font-semibold tabular-nums text-[#6B524F]">
            {formatSeconds(elapsedSeconds)} / {formatSeconds(maxSeconds)}
          </span>
        </div>

        {/* Progress Bar during recording */}
        {isRecordingOrPaused && (
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E8CED4]">
            <div
              className="h-full rounded-full bg-[#960D32] transition-all duration-300"
              style={{
                width: `${Math.min(100, Math.round((elapsedSeconds / maxSeconds) * 100))}%`,
              }}
            />
          </div>
        )}

        {/* Unsupported or Permission Error Banner */}
        {(!isSupported || status === 'error') && (
          <div
            role="alert"
            className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#F5C2CD] bg-[#FDE8E6] p-3 text-xs leading-relaxed text-[#912018]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">Microphone unavailable</p>
              <p className="mt-0.5">
                {errorMessage ||
                  'Your browser does not support MediaRecorder audio capture. Please switch to Written review.'}
              </p>
            </div>
          </div>
        )}

        {/* Controls by Recorder State */}
        {status !== 'recorded' ? (
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {(status === 'idle' || status === 'error') && (
              <button
                type="button"
                disabled={!isSupported}
                onClick={startRecording}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#960D32] px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'error' ? 'Retry Microphone' : 'Start Recording'}</span>
              </button>
            )}

            {status === 'requesting' && (
              <button
                type="button"
                disabled
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#960D32]/70 px-5 text-xs font-semibold text-white"
              >
                <span>Requesting microphone access…</span>
              </button>
            )}

            {isRecordingOrPaused && (
              <>
                {supportsPause && (
                  <button
                    type="button"
                    onClick={status === 'recording' ? pauseRecording : resumeRecording}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E8CED4] bg-white px-4 text-xs font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32] hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
                  >
                    {status === 'recording' ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Resume</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={stopRecording}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2B0A14] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#432A2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
                >
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Stop &amp; Preview</span>
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <AudioPlayer
              id="recorder-preview"
              src={audioUrl}
              durationHint={Math.max(1, elapsedSeconds)}
              badgeLabel="Your Recording"
              compact
            />

            <button
              type="button"
              onClick={discardRecording}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E8CED4] bg-white px-4 text-xs font-semibold text-[#6B524F] transition-colors hover:border-[#960D32]/50 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discard &amp; Record Again</span>
            </button>
          </div>
        )}

        {audioError && (
          <p className="mt-2.5 text-xs font-medium text-[#B42318]">{audioError}</p>
        )}
      </div>

      {/* Optional Transcript Summary */}
      <div>
        <label
          htmlFor="audio-transcript-note"
          className="block text-xs font-semibold text-[#2B0A14]"
        >
          Short Written Summary <span className="font-normal text-[#6B524F]">(optional)</span>
        </label>
        <input
          id="audio-transcript-note"
          type="text"
          maxLength={220}
          value={transcriptNote}
          onChange={(e) => onTranscriptNoteChange(e.target.value)}
          placeholder="Add a brief summary for visitors reading without sound..."
          className="mt-1.5 w-full rounded-xl border border-[#E8CED4] bg-white px-3.5 py-2.5 text-sm text-[#2B0A14] placeholder:text-[#A8898E] focus:border-[#960D32] focus:outline-none focus:ring-2 focus:ring-[#960D32]/25"
        />
      </div>

      {/* Privacy Notice */}
      <div className="flex items-start gap-2 rounded-xl border border-[#F3E1E5] bg-[#FFF7F9] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#6B524F]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#960D32]" aria-hidden="true" />
        <p>
          <strong>Frontend demo notice:</strong> Audio is recorded locally in your browser using
          the MediaRecorder API for preview only and is never uploaded or permanently stored.
        </p>
      </div>
    </div>
  );
}
