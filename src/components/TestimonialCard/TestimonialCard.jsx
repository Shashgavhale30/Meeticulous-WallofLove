import { Star, Mic, MessageSquareQuote, Sparkles } from 'lucide-react';

function TypeBadge({ type, isUserSubmitted }) {
  if (isUserSubmitted) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE4EA] px-2.5 py-0.5 text-[10px] font-semibold text-[#7A0A28]">
        {type === 'audio' ? (
          <Mic className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Sparkles className="h-3 w-3" aria-hidden="true" />
        )}
        <span>Added (Demo)</span>
      </span>
    );
  }
  if (type === 'snapshot') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5ECEA] px-2.5 py-0.5 text-[10px] font-semibold text-[#6B524F]">
        Quick Note
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF5F3] px-2.5 py-0.5 text-[10px] font-medium text-[#6B524F]">
      <MessageSquareQuote className="h-3 w-3 text-[#960D32]/70" aria-hidden="true" />
      <span>Verified Host</span>
    </span>
  );
}

export default function TestimonialCard({ testimonial, compact = false }) {
  const {
    name,
    designation,
    company,
    initials,
    avatarUrl,
    avatarBg = 'bg-[#FFE4EA] text-[#960D32]',
    quote,
    rating,
    type = 'written',
    isUserSubmitted = false,
  } = testimonial;

  return (
    <figure
      className={`flex shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#E8CED4] bg-white p-5 shadow-[0_2px_10px_rgba(43,10,20,0.03)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D65A79]/70 hover:shadow-[0_14px_32px_rgba(122,10,40,0.10)] sm:p-6 ${
        compact
          ? 'min-h-[176px] w-[280px] sm:w-[330px] lg:w-[360px]'
          : 'min-h-[228px] w-[290px] sm:w-[360px] lg:w-[410px]'
      }`}
    >
      <div>
        {/* Top Row: Optional Rating (only when present in data) + Type indicator */}
        <div className="mb-3.5 flex items-center justify-between gap-2">
          {typeof rating === 'number' && rating > 0 ? (
            <div
              className="flex items-center gap-0.5"
              aria-label={`Rated ${rating} out of 5 stars`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-3.5 w-3.5 ${
                    star <= rating
                      ? 'fill-[#F6C35A] text-[#C68A12]'
                      : 'text-[#E8CED4]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          ) : (
            <span
              className="font-display text-xl leading-none font-extrabold text-[#E0506F]/55 select-none"
              aria-hidden="true"
            >
              “
            </span>
          )}

          <TypeBadge type={type} isUserSubmitted={isUserSubmitted} />
        </div>

        {/* Testimonial Quote */}
        <blockquote
          className={`text-[#2B0A14] ${
            compact
              ? 'font-display text-[15px] font-bold leading-snug'
              : 'text-[13.5px] leading-relaxed sm:text-[14px]'
          }`}
        >
          “{quote}”
        </blockquote>
      </div>

      {/* Customer Attribution */}
      <figcaption className="mt-5 flex items-center gap-3 border-t border-[#F3E1E5] pt-4">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name}
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-xl border border-[#F3E1E5] object-cover"
          />
        ) : (
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-xs font-bold ${avatarBg}`}
            aria-hidden="true"
          >
            {initials}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <div className="truncate font-display text-[13.5px] font-bold text-[#2B0A14]">
            {name}
          </div>
          <div className="truncate text-[11.5px] text-[#6B524F]">
            {designation}
            {company && company !== designation ? ` · ${company}` : ''}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
