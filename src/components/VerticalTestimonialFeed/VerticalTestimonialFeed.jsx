import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import CategoryIndicator from '../CategoryIndicator/CategoryIndicator';
import TestimonialCategorySection from '../TestimonialCategorySection/TestimonialCategorySection';

export default function VerticalTestimonialFeed({
  categories,
  testimonials,
  requestedCategoryId,
  onClearRequestedCategory,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isTouchDraggingVertical, setIsTouchDraggingVertical] = useState(false);

  const stageRef = useRef(null);
  const activeIndexRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const activeRowActionsRef = useRef(null);
  const touchRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    lockedVertical: false,
    currentDy: 0,
  });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const groupedTestimonials = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      map[c.id] = [];
    });
    testimonials.forEach((t) => {
      if (map[t.category]) {
        map[t.category].push(t);
      } else if (map.hosts) {
        map.hosts.push(t);
      }
    });
    return map;
  }, [categories, testimonials]);

  const countsByCategory = useMemo(() => {
    const counts = {};
    categories.forEach((c) => {
      counts[c.id] = (groupedTestimonials[c.id] || []).length;
    });
    return counts;
  }, [categories, groupedTestimonials]);

  const selectCategory = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(categories.length - 1, index));
      setActiveIndex(clamped);
    },
    [categories.length]
  );

  const registerRowActions = useCallback((actions) => {
    activeRowActionsRef.current = actions;
  }, []);

  // Jump to category when a user submits a new review
  useEffect(() => {
    if (!requestedCategoryId) return;
    const idx = categories.findIndex((c) => c.id === requestedCategoryId);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
    onClearRequestedCategory?.();
  }, [requestedCategoryId, categories, onClearRequestedCategory]);

  // Vertical-only Touch & Wheel Category Navigation (with boundary handoff for normal page scroll)
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const handleTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      touchRef.current = {
        active: true,
        startX: touch.clientX,
        startY: touch.clientY,
        startTime: performance.now(),
        lockedVertical: false,
        currentDy: 0,
      };
      setDragOffsetY(0);
      setIsTouchDraggingVertical(false);
    };

    const handleTouchMove = (e) => {
      const state = touchRef.current;
      if (!state.active || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const dx = touch.clientX - state.startX;
      const dy = touch.clientY - state.startY;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      if (!state.lockedVertical) {
        if (absY < 10 && absX < 10) return;
        // Require vertical movement to dominate before engaging vertical category transition
        if (absY > absX * 1.1) {
          state.lockedVertical = true;
        } else {
          state.active = false;
          return;
        }
      }

      const currentIdx = activeIndexRef.current;
      const swipingUp = dy < 0;
      const swipingDown = dy > 0;

      // Boundary handoff: release normal page scroll at top/bottom limits
      if ((currentIdx === 0 && swipingDown) || (currentIdx === categories.length - 1 && swipingUp)) {
        setDragOffsetY(0);
        setIsTouchDraggingVertical(false);
        return;
      }

      if (e.cancelable) e.preventDefault();
      state.currentDy = dy;
      const damped = Math.max(-110, Math.min(110, dy * 0.55));
      setIsTouchDraggingVertical(true);
      setDragOffsetY(damped);
    };

    const handleTouchEnd = () => {
      const state = touchRef.current;
      if (!state.active) return;

      if (state.lockedVertical) {
        const dy = state.currentDy;
        const elapsed = Math.max(1, performance.now() - state.startTime);
        const velocity = Math.abs(dy) / elapsed;
        const currentIdx = activeIndexRef.current;

        if ((dy < -40 || (dy < -20 && velocity > 0.35)) && currentIdx < categories.length - 1) {
          setActiveIndex(currentIdx + 1);
        } else if ((dy > 40 || (dy > 20 && velocity > 0.35)) && currentIdx > 0) {
          setActiveIndex(currentIdx - 1);
        }
      }

      touchRef.current.active = false;
      touchRef.current.lockedVertical = false;
      touchRef.current.currentDy = 0;
      setIsTouchDraggingVertical(false);
      setDragOffsetY(0);
    };

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (Math.abs(e.deltaY) < 16) return;

      const currentIdx = activeIndexRef.current;
      const goingDown = e.deltaY > 0;
      const goingUp = e.deltaY < 0;

      if ((currentIdx === 0 && goingUp) || (currentIdx === categories.length - 1 && goingDown)) {
        return;
      }

      if (e.cancelable) e.preventDefault();

      const now = performance.now();
      if (now < wheelLockUntilRef.current) return;
      wheelLockUntilRef.current = now + 420;

      if (goingDown && currentIdx < categories.length - 1) {
        setActiveIndex(currentIdx + 1);
      } else if (goingUp && currentIdx > 0) {
        setActiveIndex(currentIdx - 1);
      }
    };

    stageEl.addEventListener('touchstart', handleTouchStart, { passive: true });
    stageEl.addEventListener('touchmove', handleTouchMove, { passive: false });
    stageEl.addEventListener('touchend', handleTouchEnd, { passive: true });
    stageEl.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    stageEl.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      stageEl.removeEventListener('touchstart', handleTouchStart);
      stageEl.removeEventListener('touchmove', handleTouchMove);
      stageEl.removeEventListener('touchend', handleTouchEnd);
      stageEl.removeEventListener('touchcancel', handleTouchEnd);
      stageEl.removeEventListener('wheel', handleWheel);
    };
  }, [categories.length]);

  const handleStageKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      selectCategory(activeIndex + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      selectCategory(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      activeRowActionsRef.current?.scrollNext?.();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      activeRowActionsRef.current?.scrollPrev?.();
    }
  };

  const activeCategory = categories[activeIndex];

  return (
    <section
      id="testimonials"
      aria-labelledby="wall-categories-heading"
      className="mx-auto max-w-7xl px-4 pt-12 sm:px-8 sm:pt-14"
    >
      {/* Section Header */}
      <div className="pb-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#960D32]">
          Browse by Category
        </p>
        <h2
          id="wall-categories-heading"
          className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-3xl"
        >
          Stories across every booking workflow
        </h2>
      </div>

      {/* 2D Layout: Left Category Indicator Rail + Right Vertical Viewport */}
      <div className="grid gap-4 lg:grid-cols-[248px_minmax(0,1fr)] lg:items-stretch lg:gap-6">
        {/* Category Indicator + Up/Down Controls */}
        <div className="flex min-w-0 flex-col justify-between gap-3 rounded-2xl border border-[#E8CED4] bg-[#FFF7F9]/75 p-3 sm:p-4">
          <CategoryIndicator
            categories={categories}
            activeIndex={activeIndex}
            onSelectCategory={selectCategory}
            countsByCategory={countsByCategory}
          />

          {/* Vertical Step Controls */}
          <div className="flex items-center justify-between gap-2 border-t border-[#F3E1E5] pt-3">
            <span className="text-[11px] font-semibold text-[#6B524F]">
              Category {activeIndex + 1} of {categories.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => selectCategory(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous testimonial category"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8CED4] bg-white text-[#2B0A14] shadow-2xs transition-colors hover:border-[#960D32] hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectCategory(activeIndex + 1)}
                disabled={activeIndex === categories.length - 1}
                aria-label="Next testimonial category"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8CED4] bg-white text-[#2B0A14] shadow-2xs transition-colors hover:border-[#960D32] hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Vertical Swipeable Stage */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="Vertical category testimonial feed"
          aria-label={`Active category: ${activeCategory?.title}. Swipe or use Up and Down arrows to switch categories.`}
          onKeyDown={handleStageKeyDown}
          style={{ touchAction: 'pan-y' }}
          className="relative h-[386px] min-w-0 overflow-hidden rounded-3xl border border-[#E8CED4] bg-[#FFFDFC] shadow-[0_12px_34px_rgba(122,10,40,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] sm:h-[374px]"
        >
          <div
            data-vertical-track="true"
            style={{
              transform: `translate3d(0, calc(${-activeIndex * 100}% + ${dragOffsetY}px), 0)`,
            }}
            className={`h-full w-full ${
              isTouchDraggingVertical
                ? 'transition-none'
                : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
            }`}
          >
            {categories.map((category, idx) => (
              <TestimonialCategorySection
                key={category.id}
                category={category}
                testimonials={groupedTestimonials[category.id] || []}
                isActive={idx === activeIndex}
                reverseDirection={idx % 2 === 1}
                onRegisterActions={registerRowActions}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
