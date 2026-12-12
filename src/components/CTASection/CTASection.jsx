import { Heart, MessageSquarePlus, Mic } from 'lucide-react';

export default function CTASection({ onOpenReviewModal }) {
  return (
    <section
      aria-labelledby="share-experience-heading"
      className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-14"
    >
      <div className="relative rounded-3xl border-2 border-[#E8CED4] bg-[#FFE4EA]/55 px-6 pb-10 pt-12 text-center shadow-[0_12px_32px_rgba(122,10,40,0.06)] sm:px-10">
        <div
          aria-hidden="true"
          className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#E8CED4] bg-white shadow-xs"
        >
          <Heart className="h-5 w-5 fill-[#960D32] text-[#960D32]" />
        </div>

        <h2
          id="share-experience-heading"
          className="font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-3xl"
        >
          Your Story Deserves a Place on Our Wall.
        </h2>

        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#6B524F]">
          Have a great experience with Meeticulous? Share your story and inspire others.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onOpenReviewModal('written')}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#960D32] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 sm:w-auto"
          >
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            <span>Share Your Experience</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenReviewModal('audio')}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#E8CED4] bg-white px-6 text-sm font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/50 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 sm:w-auto"
          >
            <Mic className="h-4 w-4 text-[#960D32]" aria-hidden="true" />
            <span>Record Audio Story</span>
          </button>
        </div>
      </div>
    </section>
  );
}
