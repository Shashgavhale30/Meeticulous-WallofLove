import { useCallback, useEffect, useRef, useState } from 'react';
import TestimonialCard from '../TestimonialCard/TestimonialCard';

function wrapOffset(value, loopWidth) {
  if (!loopWidth || loopWidth <= 0) return 0;
  let next = value % loopWidth;
  if (next > 0) next -= loopWidth;
  return next;
}

/**
 * Hybrid horizontal testimonial carousel:
 * - Glides slowly and automatically (alternating direction per category)
 * - Supports instant user touch swiping on mobile and mouse dragging on desktop
 * - Smoothly coasts on release and resumes auto-glide from the new position
 * - Yields cleanly to vertical category swipes when vertical motion dominates
 */
export default function DynamicTestimonialRow({
  category,
  testimonials,
  isActiveCategory,
  reverseDirection = false,
  onRegisterActions,
}) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const firstLoopRef = useRef(null);

  const loopWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const resumeAtRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isActiveRef = useRef(isActiveCategory);

  const pointerRef = useRef({
    active: false,
    startX: 0,
    startOffset: 0,
    lastX: 0,
    lastTime: 0,
  });

  const touchRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startOffset: 0,
    lastX: 0,
    lastTime: 0,
    direction: null, // 'horizontal' | 'vertical' | null
  });

  const [isDragging, setIsDragging] = useState(false);
  const isCompact = category.id === 'snapshots';

  useEffect(() => {
    isActiveRef.current = isActiveCategory;
  }, [isActiveCategory]);

  const applyTransform = useCallback(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    trackEl.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  }, []);

  // Measure single loop width reliably via ResizeObserver
  useEffect(() => {
    const loopEl = firstLoopRef.current;
    if (!loopEl) return undefined;

    const measure = () => {
      const w = loopEl.getBoundingClientRect().width;
      if (w > 0) {
        loopWidthRef.current = w;
        offsetRef.current = wrapOffset(offsetRef.current, w);
        applyTransform();
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(loopEl);
    return () => ro.disconnect();
  }, [testimonials.length, applyTransform]);

  // Continuous 60fps auto-glide + release coast loop
  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const autoSpeed = prefersReduced ? 0 : 28; // px per second

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const loopWidth = loopWidthRef.current;
      const isUserInteracting = pointerRef.current.active || (touchRef.current.active && touchRef.current.direction === 'horizontal');

      if (loopWidth > 0 && !isUserInteracting) {
        // Apply swipe/drag release coast if present
        if (Math.abs(velocityRef.current) > 8) {
          offsetRef.current = wrapOffset(
            offsetRef.current + velocityRef.current * dt,
            loopWidth
          );
          velocityRef.current *= Math.pow(0.04, dt);
          applyTransform();
        } else {
          velocityRef.current = 0;
          if (
            autoSpeed > 0 &&
            isActiveRef.current &&
            !isHoveredRef.current &&
            !isFocusedRef.current &&
            now >= resumeAtRef.current
          ) {
            const dir = reverseDirection ? 1 : -1;
            offsetRef.current = wrapOffset(
              offsetRef.current + dir * autoSpeed * dt,
              loopWidth
            );
            applyTransform();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reverseDirection, applyTransform]);

  // Optional keyboard ArrowLeft/ArrowRight nudge for accessibility
  const nudgeBy = useCallback(
    (deltaPx) => {
      const loopWidth = loopWidthRef.current;
      if (!loopWidth) return;
      velocityRef.current = deltaPx * 3.2;
      resumeAtRef.current = performance.now() + 1200;
    },
    []
  );

  useEffect(() => {
    if (isActiveCategory && onRegisterActions) {
      onRegisterActions({
        scrollNext: () => nudgeBy(-240),
        scrollPrev: () => nudgeBy(240),
      });
    }
  }, [isActiveCategory, onRegisterActions, nudgeBy]);

  // Touch swipe detection (horizontal swipes move cards; vertical swipes pass to VerticalTestimonialFeed)
  useEffect(() => {
    const viewportEl = viewportRef.current;
    if (!viewportEl) return undefined;

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      velocityRef.current = 0;
      touchRef.current = {
        active: true,
        startX: t.clientX,
        startY: t.clientY,
        startOffset: offsetRef.current,
        lastX: t.clientX,
        lastTime: performance.now(),
        direction: null,
        vx: 0,
      };
    };

    const onTouchMove = (e) => {
      const state = touchRef.current;
      if (!state.active || e.touches.length !== 1) return;

      const t = e.touches[0];
      const dx = t.clientX - state.startX;
      const dy = t.clientY - state.startY;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      if (!state.direction) {
        if (absX < 8 && absY < 8) return;
        if (absX > absY * 1.1) {
          state.direction = 'horizontal';
        } else {
          state.direction = 'vertical';
          state.active = false;
          return;
        }
      }

      if (state.direction === 'horizontal') {
        if (e.cancelable) e.preventDefault();
        const now = performance.now();
        const dt = Math.max(8, now - state.lastTime);
        state.vx = ((t.clientX - state.lastX) / dt) * 1000;
        state.lastX = t.clientX;
        state.lastTime = now;

        offsetRef.current = wrapOffset(
          state.startOffset + dx,
          loopWidthRef.current
        );
        applyTransform();
      }
    };

    const onTouchEnd = () => {
      const state = touchRef.current;
      if (state.direction === 'horizontal') {
        velocityRef.current = Math.max(-1400, Math.min(1400, state.vx || 0));
        resumeAtRef.current = performance.now() + 900;
      }
      touchRef.current.active = false;
      touchRef.current.direction = null;
    };

    viewportEl.addEventListener('touchstart', onTouchStart, { passive: true });
    viewportEl.addEventListener('touchmove', onTouchMove, { passive: false });
    viewportEl.addEventListener('touchend', onTouchEnd, { passive: true });
    viewportEl.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      viewportEl.removeEventListener('touchstart', onTouchStart);
      viewportEl.removeEventListener('touchmove', onTouchMove);
      viewportEl.removeEventListener('touchend', onTouchEnd);
      viewportEl.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [applyTransform]);

  // Desktop mouse drag-to-swipe
  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    velocityRef.current = 0;
    pointerRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: offsetRef.current,
      lastX: e.clientX,
      lastTime: performance.now(),
      vx: 0,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const state = pointerRef.current;
    if (!state.active) return;
    const dx = e.clientX - state.startX;
    const now = performance.now();
    const dt = Math.max(8, now - state.lastTime);
    state.vx = ((e.clientX - state.lastX) / dt) * 1000;
    state.lastX = e.clientX;
    state.lastTime = now;

    offsetRef.current = wrapOffset(
      state.startOffset + dx,
      loopWidthRef.current
    );
    applyTransform();
  };

  const handlePointerUpOrCancel = (e) => {
    const state = pointerRef.current;
    if (!state.active) return;
    state.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    velocityRef.current = Math.max(-1400, Math.min(1400, state.vx || 0));
    resumeAtRef.current = performance.now() + 900;
    setIsDragging(false);
  };

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${category.title} testimonials`}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onFocus={() => {
        isFocusedRef.current = true;
      }}
      onBlur={() => {
        isFocusedRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      style={{ touchAction: 'pan-y' }}
      className={`relative overflow-hidden py-1 ${
        isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
      }`}
    >
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
      >
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            ref={loopIndex === 0 ? firstLoopRef : undefined}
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
