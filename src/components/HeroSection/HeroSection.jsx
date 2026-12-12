import { Heart, ArrowDown, MessageSquarePlus } from 'lucide-react';

const STORY_AVATARS = [
  { name: 'Ar. Pranav Kadoo', src: '/images/testimonials/pranav-kadoo.webp' },
  { name: 'Dr. Yukta Bawankar', src: '/images/testimonials/yukta-bawankar.webp' },
  { name: 'Arjun Ravikumar', src: '/images/testimonials/arjun-ravikumar.webp' },
  { name: 'Mukesh Tidke', src: '/images/testimonials/mukesh-tidke.webp' },
  { name: 'Happy Singh', src: '/images/testimonials/happy-singh.webp' },
];

export default function HeroSection({ totalStoriesCount, onOpenReviewModal }) {
  return (
    <section className="relative overflow-hidden border-b border-[#F3E1E5] bg-[#FBF5F3] px-4 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-14">
      {/* Subtle radial cream-to-blush aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-3xl rounded-full bg-[#FFE4EA]/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        {/* Brand pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C2CD] bg-[#FBE3E8] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#960D32]">
          <Heart className="h-3.5 w-3.5 fill-[#960D32] text-[#960D32]" aria-hidden="true" />
          <span>The Wall of Love</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#2B0A14] sm:text-5xl sm:leading-[1.06]">
          Real Stories. Real Experiences.{' '}
          <span className="text-[#960D32]">Real Love.</span>
        </h1>

        <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-[#6B524F] sm:text-base">
          Discover how businesses and professionals use Meeticulous to simplify appointment
          management and create better experiences.
        </p>

        {/* Subtle customer story treatment: verified host avatar stack */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <div className="flex -space-x-2.5" aria-hidden="true">
            {STORY_AVATARS.map((person) => (
              <img
                key={person.name}
                src={person.src}
                alt=""
                width={34}
                height={34}
                className="h-8 w-8 rounded-full border-2 border-[#FBF5F3] object-cover shadow-xs sm:h-9 sm:w-9"
              />
            ))}
          </div>
          <p className="text-xs font-medium text-[#432A2E] sm:text-[13px]">
            <span className="font-semibold text-[#960D32]">{totalStoriesCount} stories</span>{' '}
            from real Meeticulous hosts, consultants, clinics &amp; spaces
          </p>
        </div>

        {/* Compact Action Buttons */}
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#testimonials"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#960D32] px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 sm:w-auto"
          >
            <span>Explore Stories</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onOpenReviewModal('written')}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#E8CED4] bg-white px-6 text-sm font-semibold text-[#2B0A14] shadow-xs transition-colors hover:border-[#960D32]/40 hover:bg-[#FFF7F9] hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 sm:w-auto"
          >
            <MessageSquarePlus className="h-4 w-4 text-[#960D32]" aria-hidden="true" />
            <span>Share Your Experience</span>
          </button>
        </div>
      </div>
    </section>
  );
}
