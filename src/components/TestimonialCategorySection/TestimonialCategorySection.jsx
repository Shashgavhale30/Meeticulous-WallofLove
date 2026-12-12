import DynamicTestimonialRow from '../DynamicTestimonialRow/DynamicTestimonialRow';

export default function TestimonialCategorySection({
  category,
  testimonials,
  isActive,
  reverseDirection = false,
  onRegisterActions,
}) {
  return (
    <section
      aria-labelledby={`cat-heading-${category.id}`}
      aria-hidden={!isActive}
      className="flex h-full w-full shrink-0 flex-col justify-between p-4 sm:p-6 lg:p-7"
    >
      {/* Category Header */}
      <div className="mb-3 sm:mb-4">
        <div className="flex items-center gap-2.5">
          <h3
            id={`cat-heading-${category.id}`}
            className="font-display text-lg font-bold tracking-tight text-[#2B0A14] sm:text-2xl"
          >
            {category.title}
          </h3>
          <span className="rounded-full bg-[#FBE3E8] px-2.5 py-0.5 text-xs font-semibold text-[#960D32]">
            {testimonials.length}
          </span>
        </div>
        {category.description && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6B524F] sm:text-[13px]">
            {category.description}
          </p>
        )}
      </div>

      {/* Hybrid Automatic + User-Swipeable Carousel Row */}
      <DynamicTestimonialRow
        category={category}
        testimonials={testimonials}
        isActiveCategory={isActive}
        reverseDirection={reverseDirection}
        onRegisterActions={onRegisterActions}
      />
    </section>
  );
}
