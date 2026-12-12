import { useEffect, useState } from 'react';
import { X, Star, Mic, MessageSquareText, CheckCircle2 } from 'lucide-react';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import WrittenReviewForm from './WrittenReviewForm';
import AudioReviewRecorder from './AudioReviewRecorder';

const INITIAL_FORM = {
  fullName: '',
  designation: '',
  company: '',
  category: 'hosts',
  rating: 5,
  reviewText: '',
  transcriptNote: '',
};

export default function ReviewSubmissionModal({
  isOpen,
  initialMode = 'written',
  categories,
  onClose,
  onSubmitReview,
}) {
  const [mode, setMode] = useState(initialMode); // 'written' | 'audio'
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(null);

  const recorder = useAudioRecorder();

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrors({});
      setSubmittedPreview(null);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleClose = () => {
    if (recorder.status === 'recording' || recorder.status === 'paused') {
      recorder.discardRecording();
    }
    onClose();
  };

  if (!isOpen) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.designation.trim()) {
      nextErrors.designation = 'Please enter your role or designation.';
    }
    if (!form.rating || form.rating < 1) {
      nextErrors.rating = 'Please select a star rating.';
    }
    if (mode === 'written') {
      const text = form.reviewText.trim();
      if (!text) {
        nextErrors.reviewText = 'Please share a short testimonial before submitting.';
      } else if (text.length < 12) {
        nextErrors.reviewText = 'Please write at least 12 characters.';
      }
    } else if (!recorder.audioUrl) {
      nextErrors.audio = 'Please record an audio clip and stop to preview before submitting.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const categoryObj = categories.find((c) => c.id === form.category);
    const payload = {
      mode,
      fullName: form.fullName.trim(),
      designation: form.designation.trim(),
      company: form.company.trim() || null,
      category: form.category,
      categoryLabel: categoryObj?.label || 'Hosts',
      rating: form.rating,
      reviewText:
        mode === 'written'
          ? form.reviewText.trim()
          : form.transcriptNote.trim() ||
            'Recorded voice testimonial shared via the Wall of Love demo.',
      audioUrl: mode === 'audio' ? recorder.audioUrl : null,
      durationSeconds: mode === 'audio' ? Math.max(1, recorder.elapsedSeconds) : null,
    };

    onSubmitReview(payload);
    setSubmittedPreview(payload);
    setForm(INITIAL_FORM);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B0A14]/55 p-3 backdrop-blur-[2px] sm:p-6"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        className="animate-modal-pop relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-[#E8CED4] bg-white shadow-[0_24px_60px_rgba(43,10,20,0.28)]"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#F3E1E5] bg-[#FBF5F3] px-5 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#960D32]">
              Share Your Experience
            </p>
            <h2
              id="review-modal-title"
              className="mt-0.5 font-display text-xl font-extrabold text-[#2B0A14]"
            >
              Add Your Story to the Wall
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8CED4] bg-white text-[#432A2E] transition-colors hover:border-[#960D32] hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6">
          {submittedPreview ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E3F4EA] text-[#1F7A4D]">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#2B0A14]">
                Thank you, {submittedPreview.fullName}!
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B524F]">
                Your {submittedPreview.mode === 'audio' ? 'audio story' : 'written testimonial'}{' '}
                is now visible in this session&apos;s Wall of Love preview.
              </p>
              <p className="mt-2 rounded-xl border border-[#F3E1E5] bg-[#FBF5F3] px-3.5 py-2 text-[11px] text-[#6B524F]">
                Demo mode: Submissions stay in browser memory for this session and are not
                permanently stored on a server.
              </p>

              <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#960D32] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
                >
                  View on Wall of Love
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedPreview(null);
                    recorder.discardRecording();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E8CED4] bg-white px-5 text-sm font-semibold text-[#2B0A14] hover:border-[#960D32]/50 hover:text-[#960D32]"
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Review Mode Switcher */}
              <div>
                <span className="block text-xs font-semibold text-[#2B0A14]">
                  Testimonial Type
                </span>
                <div
                  className="mt-1.5 grid grid-cols-2 gap-2 rounded-2xl border border-[#F3E1E5] bg-[#FBF5F3] p-1"
                  role="tablist"
                  aria-label="Testimonial format"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'written'}
                    onClick={() => setMode('written')}
                    className={`flex min-h-[42px] items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] ${
                      mode === 'written'
                        ? 'bg-white text-[#960D32] shadow-xs'
                        : 'text-[#6B524F] hover:text-[#2B0A14]'
                    }`}
                  >
                    <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                    <span>Written review</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'audio'}
                    onClick={() => setMode('audio')}
                    className={`flex min-h-[42px] items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] ${
                      mode === 'audio'
                        ? 'bg-white text-[#960D32] shadow-xs'
                        : 'text-[#6B524F] hover:text-[#2B0A14]'
                    }`}
                  >
                    <Mic className="h-4 w-4" aria-hidden="true" />
                    <span>Audio review</span>
                  </button>
                </div>
              </div>

              {/* Name & Designation */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reviewer-name"
                    className="block text-xs font-semibold text-[#2B0A14]"
                  >
                    Full Name <span className="text-[#960D32]">*</span>
                  </label>
                  <input
                    id="reviewer-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Aarav Kulkarni"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 text-sm text-[#2B0A14] placeholder:text-[#A8898E] focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-[#B42318] focus:ring-[#B42318]/30'
                        : 'border-[#E8CED4] focus:border-[#960D32] focus:ring-[#960D32]/25'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reviewer-designation"
                    className="block text-xs font-semibold text-[#2B0A14]"
                  >
                    Designation <span className="text-[#960D32]">*</span>
                  </label>
                  <input
                    id="reviewer-designation"
                    type="text"
                    value={form.designation}
                    onChange={(e) => updateField('designation', e.target.value)}
                    placeholder="e.g. Physiotherapist"
                    aria-invalid={Boolean(errors.designation)}
                    className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 text-sm text-[#2B0A14] placeholder:text-[#A8898E] focus:outline-none focus:ring-2 ${
                      errors.designation
                        ? 'border-[#B42318] focus:ring-[#B42318]/30'
                        : 'border-[#E8CED4] focus:border-[#960D32] focus:ring-[#960D32]/25'
                    }`}
                  />
                  {errors.designation && (
                    <p className="mt-1 text-xs font-medium text-[#B42318]">
                      {errors.designation}
                    </p>
                  )}
                </div>
              </div>

              {/* Company (Optional) & Customer Category */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reviewer-company"
                    className="block text-xs font-semibold text-[#2B0A14]"
                  >
                    Company / Business{' '}
                    <span className="font-normal text-[#6B524F]">(optional)</span>
                  </label>
                  <input
                    id="reviewer-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    placeholder="e.g. Studio / Clinic name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E8CED4] bg-white px-3.5 text-sm text-[#2B0A14] placeholder:text-[#A8898E] focus:border-[#960D32] focus:outline-none focus:ring-2 focus:ring-[#960D32]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reviewer-category"
                    className="block text-xs font-semibold text-[#2B0A14]"
                  >
                    Customer Category
                  </label>
                  <select
                    id="reviewer-category"
                    value={form.category}
                    onChange={(e) => updateField('category', e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E8CED4] bg-white px-3 text-sm text-[#2B0A14] focus:border-[#960D32] focus:outline-none focus:ring-2 focus:ring-[#960D32]/25"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Star Rating */}
              <div>
                <span className="block text-xs font-semibold text-[#2B0A14]">
                  Star Rating <span className="text-[#960D32]">*</span>
                </span>
                <div className="mt-1.5 flex items-center gap-1.5" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((value) => {
                    const active = value <= form.rating;
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={form.rating === value}
                        aria-label={`${value} star${value > 1 ? 's' : ''}`}
                        onClick={() => updateField('rating', value)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F3E1E5] bg-[#FBF5F3] transition-colors hover:border-[#F6C35A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            active ? 'fill-[#F6C35A] text-[#C68A12]' : 'text-[#D9C4C0]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-medium text-[#6B524F]">
                    {form.rating} / 5
                  </span>
                </div>
              </div>

              {/* Mode-specific section */}
              {mode === 'written' ? (
                <WrittenReviewForm
                  reviewText={form.reviewText}
                  onReviewTextChange={(val) => updateField('reviewText', val)}
                  error={errors.reviewText}
                />
              ) : (
                <AudioReviewRecorder
                  recorder={recorder}
                  transcriptNote={form.transcriptNote}
                  onTranscriptNoteChange={(val) => updateField('transcriptNote', val)}
                  audioError={errors.audio}
                />
              )}

              {/* Footer Submit */}
              <div className="flex flex-col-reverse gap-2.5 border-t border-[#F3E1E5] pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E8CED4] bg-white px-5 text-xs font-semibold text-[#432A2E] hover:border-[#960D32]/40 hover:text-[#960D32]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#960D32] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
                >
                  {mode === 'audio' ? 'Submit Audio Story (Demo)' : 'Submit Review (Demo)'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
