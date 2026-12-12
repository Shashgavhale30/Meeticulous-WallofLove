export default function WrittenReviewForm({
  reviewText,
  onReviewTextChange,
  error,
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="review-text"
          className="block text-xs font-semibold text-[#2B0A14]"
        >
          Your Testimonial <span className="text-[#960D32]">*</span>
        </label>
        <span className="text-[11px] tabular-nums text-[#6B524F]">
          {reviewText.length}/400
        </span>
      </div>

      <textarea
        id="review-text"
        rows={4}
        maxLength={400}
        value={reviewText}
        onChange={(e) => onReviewTextChange(e.target.value)}
        placeholder="Tell us how Meeticulous helps your bookings, reminders, or payments..."
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'review-text-error' : undefined}
        className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#2B0A14] placeholder:text-[#A8898E] focus:outline-none focus:ring-2 ${
          error
            ? 'border-[#B42318] focus:ring-[#B42318]/30'
            : 'border-[#E8CED4] focus:border-[#960D32] focus:ring-[#960D32]/25'
        }`}
      />

      {error && (
        <p id="review-text-error" className="mt-1 text-xs font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}
