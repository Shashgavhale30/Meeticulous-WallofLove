import { Sparkles, CheckCircle2 } from 'lucide-react';
import AudioPlayer from '../AudioPlayer/AudioPlayer';

export default function FeaturedStory({ story, activeAudioId, onPlayActivate }) {
  return (
    <section
      aria-labelledby="featured-story-heading"
      className="mx-auto max-w-7xl px-4 pt-10 sm:px-8 sm:pt-12"
    >
      <div className="overflow-hidden rounded-3xl border border-[#E8CED4] bg-white shadow-[0_14px_40px_rgba(122,10,40,0.07)]">
        <div className="grid lg:grid-cols-[1.25fr_0.95fr]">
          {/* Left Story Column */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#960D32] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Featured Customer Story</span>
                </span>
                <span className="rounded-full bg-[#FBE3E8] px-3 py-1 text-[11px] font-semibold text-[#7A0A28]">
                  {story.categoryLabel}
                </span>
              </div>

              <blockquote
                id="featured-story-heading"
                className="mt-5 font-display text-xl font-bold leading-snug tracking-tight text-[#2B0A14] sm:text-2xl lg:text-[28px]"
              >
                “{story.quote}”
              </blockquote>

              {/* Verified Workflow Highlights */}
              <ul className="mt-5 flex flex-wrap gap-2">
                {story.highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F3E1E5] bg-[#FBF5F3] px-3 py-1 text-xs font-medium text-[#432A2E]"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#1F7A4D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Profile */}
            <div className="mt-7 flex items-center gap-3.5 border-t border-[#F3E1E5] pt-5">
              <img
                src={story.avatarUrl}
                alt={story.name}
                width={52}
                height={52}
                className="h-13 w-13 shrink-0 rounded-2xl border border-[#E8CED4] object-cover"
              />
              <div>
                <p className="font-display text-base font-bold text-[#2B0A14]">
                  {story.name}
                </p>
                <p className="text-xs font-medium text-[#6B524F]">
                  {story.designation}
                </p>
              </div>
            </div>
          </div>

          {/* Right Audio Story Preview Column */}
          <div className="flex flex-col justify-center border-t border-[#F3E1E5] bg-[#FFF7F9] p-6 sm:p-8 lg:border-l lg:border-t-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#960D32]">
              Listen to this story
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#6B524F]">
              Interactive audio preview paired with {story.name}&apos;s verified quote.
            </p>

            <div className="mt-4">
              <AudioPlayer
                id={story.id}
                demoConfig={story.demoAudio}
                durationHint={story.demoAudio.durationSeconds}
                badgeLabel={story.demoAudio.label}
                activeAudioId={activeAudioId}
                onPlayActivate={onPlayActivate}
                compact
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
