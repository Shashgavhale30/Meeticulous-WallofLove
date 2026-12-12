import TestimonialCard from '../TestimonialCard/TestimonialCard';

/**
 * Slow automatic horizontal testimonial carousel.
 * Glides continuously and pauses silently when hovered or focused.
 */
export default function DynamicTestimonialRow({
  category,
  testimonials,
  isActiveCategory,
  reverseDirection = false,
}) {
  const isCompact = category.id === 'snapshots';
  const durationSeconds = Math.max(36, testimonials.length * 7);

  return (
    <div
      className="auto-carousel relative overflow-hidden py-1"
      data-paused={!isActiveCategory ? 'true' : 'false'}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${category.title} testimonials`}
    >
      <div
        className={`auto-carousel-track ${
          reverseDirection ? 'auto-carousel-track--reverse' : ''
        }`}
        style={{ '--carousel-duration': `${durationSeconds}s` }}
      >
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            aria-hidden={loopIndex === 1}
            className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
          >
            {testimonials.map((item) => (
              <TestimonialCard
                key={`${loopIndex}-${item.id}`}
                testimonial={item}
                compact={isCompact}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Soft left/right edge fades framing the continuous glide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#FFFDFC] to-transparent sm:w-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#FFFDFC] to-transparent sm:w-14"
      />
    </div>
  );
}
