import AudioPlayer from '../AudioPlayer/AudioPlayer';

export default function AudioTestimonialCard({
  testimonial,
  activeAudioId,
  onPlayActivate,
}) {
  const {
    id,
    name,
    designation,
    company,
    categoryLabel,
    initials,
    avatarUrl,
    avatarBg = 'bg-[#FFE4EA] text-[#960D32]',
    transcript,
    isDemoAudio,
    demoTrackId,
    durationSeconds,
    baseFreq,
    audioSrc,
    waveform,
  } = testimonial;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E8CED4] bg-white p-5 shadow-[0_2px_12px_rgba(43,10,20,0.04)] transition-all hover:border-[#D65A79]/60 hover:shadow-[0_12px_30px_rgba(122,10,40,0.08)] sm:p-6">
      <div>
        {/* Category & Audio Source Row */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#F3E1E5] bg-[#FBF5F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#7A0A28]">
            {categoryLabel}
          </span>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={name}
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-xl border border-[#F3E1E5] object-cover"
            />
          ) : (
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl font-display text-sm font-bold ${avatarBg}`}
              aria-hidden="true"
            >
              {initials}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-sm font-bold leading-tight text-[#2B0A14]">
              {name}
            </h3>
            <p className="mt-0.5 text-xs text-[#6B524F]">
              {designation}
              {company && company !== designation ? ` · ${company}` : ''}
            </p>
          </div>
        </div>

        {/* Audio Player */}
        <div className="mt-4">
          <AudioPlayer
            id={id}
            src={audioSrc}
            demoConfig={
              isDemoAudio
                ? {
                    trackId: demoTrackId || id,
                    durationSeconds: durationSeconds || 16,
                    baseFreq: baseFreq || 261.63,
                  }
                : undefined
            }
            waveform={waveform}
            durationHint={durationSeconds || 16}
            badgeLabel={isDemoAudio ? 'Demo Audio Preview' : 'Recorded Story (Demo)'}
            activeAudioId={activeAudioId}
            onPlayActivate={onPlayActivate}
          />
        </div>

        {/* Written Transcript / Summary */}
        <div className="mt-4">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#6B524F]">
            Transcript
          </p>
          <blockquote className="text-[13px] leading-relaxed text-[#432A2E]">
            “{transcript}”
          </blockquote>
        </div>
      </div>
    </article>
  );
}
