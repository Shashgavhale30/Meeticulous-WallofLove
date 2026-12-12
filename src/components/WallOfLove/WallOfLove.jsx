import { useCallback, useState } from 'react';
import { Mic, Info } from 'lucide-react';
import HeroSection from '../HeroSection/HeroSection';
import FeaturedStory from '../FeaturedStory/FeaturedStory';
import VerticalTestimonialFeed from '../VerticalTestimonialFeed/VerticalTestimonialFeed';
import AudioTestimonialCard from '../AudioTestimonialCard/AudioTestimonialCard';
import CTASection from '../CTASection/CTASection';
import ReviewSubmissionModal from '../ReviewSubmission/ReviewSubmissionModal';
import {
  TESTIMONIAL_CATEGORIES,
  INITIAL_TESTIMONIALS,
  FEATURED_STORY,
  DEMO_AUDIO_TESTIMONIALS,
} from '../../data/testimonials';

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function WallOfLove() {
  const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS);
  const [audioTestimonials, setAudioTestimonials] = useState(DEMO_AUDIO_TESTIMONIALS);
  const [activeAudioId, setActiveAudioId] = useState(null);
  const [modalState, setModalState] = useState({ open: false, mode: 'written' });
  const [requestedCategoryId, setRequestedCategoryId] = useState(null);

  const openReviewModal = (mode = 'written') => {
    setModalState({ open: true, mode });
  };

  const closeReviewModal = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  const clearRequestedCategory = useCallback(() => {
    setRequestedCategoryId(null);
  }, []);

  const handleReviewSubmit = (payload) => {
    const id = `user-review-${Date.now()}`;
    const initials = getInitials(payload.fullName);

    const newWrittenItem = {
      id,
      name: payload.fullName,
      designation: payload.designation,
      company: payload.company,
      initials,
      avatarUrl: null,
      avatarBg: 'bg-[#FFE4EA] text-[#960D32]',
      category: payload.category,
      rating: payload.rating,
      type: payload.mode === 'audio' ? 'audio' : 'written',
      isUserSubmitted: true,
      quote: payload.reviewText,
    };

    setTestimonials((prev) => [newWrittenItem, ...prev]);
    setRequestedCategoryId(payload.category);

    if (payload.mode === 'audio' && payload.audioUrl) {
      const newAudioItem = {
        id: `audio-${id}`,
        name: payload.fullName,
        designation: payload.designation,
        company: payload.company,
        categoryLabel: payload.categoryLabel,
        initials,
        avatarUrl: null,
        avatarBg: 'bg-[#FFE4EA] text-[#960D32]',
        transcript: payload.reviewText,
        isDemoAudio: false,
        audioSrc: payload.audioUrl,
        durationSeconds: payload.durationSeconds || 10,
      };
      setAudioTestimonials((prev) => [newAudioItem, ...prev]);
    }
  };

  return (
    <>
      <HeroSection
        totalStoriesCount={testimonials.length}
        onOpenReviewModal={openReviewModal}
      />

      <FeaturedStory
        story={FEATURED_STORY}
        activeAudioId={activeAudioId}
        onPlayActivate={setActiveAudioId}
      />

      <VerticalTestimonialFeed
        categories={TESTIMONIAL_CATEGORIES}
        testimonials={testimonials}
        requestedCategoryId={requestedCategoryId}
        onClearRequestedCategory={clearRequestedCategory}
      />

      {/* Audio Testimonial Experience */}
      <section
        id="audio-stories"
        aria-labelledby="audio-stories-heading"
        className="mx-auto max-w-7xl px-4 pt-12 sm:px-8 sm:pt-14"
      >
        <div className="flex flex-col gap-3 border-b border-[#F3E1E5] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#960D32]">
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Audio Testimonial Experience</span>
            </div>
            <h2
              id="audio-stories-heading"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-3xl"
            >
              Hear how customers describe the shift
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openReviewModal('audio')}
            className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-full border border-[#E8CED4] bg-white px-4 text-xs font-semibold text-[#960D32] transition-colors hover:border-[#960D32] hover:bg-[#FFF7F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
          >
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Record Your Voice Story</span>
          </button>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#F3E1E5] bg-white px-4 py-3 text-xs leading-relaxed text-[#6B524F]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#960D32]" aria-hidden="true" />
          <p>
            <strong className="text-[#2B0A14]">Interactive Player Showcase:</strong> Because
            Meeticulous currently publishes written testimonials only, these cards pair verified
            customer transcripts with clearly marked synthesized demo audio previews. Record your
            own audio story below to test live browser playback.
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {audioTestimonials.map((item) => (
            <AudioTestimonialCard
              key={item.id}
              testimonial={item}
              activeAudioId={activeAudioId}
              onPlayActivate={setActiveAudioId}
            />
          ))}
        </div>
      </section>

      <CTASection onOpenReviewModal={openReviewModal} />

      <ReviewSubmissionModal
        isOpen={modalState.open}
        initialMode={modalState.mode}
        categories={TESTIMONIAL_CATEGORIES}
        onClose={closeReviewModal}
        onSubmitReview={handleReviewSubmit}
      />
    </>
  );
}
