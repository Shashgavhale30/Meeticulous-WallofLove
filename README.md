# Meeticulous — Wall of Love Redesign (Category 1)

A component-driven React + Tailwind CSS redesign of [meeticulous.com/wall-of-love](https://meeticulous.com/wall-of-love), built to preserve Meeticulous's visual identity (`#960D32` maroon, `#7A0A28` deep maroon, `#FBF5F3` cream, `#FFE4EA` blush, `#2B0A14` ink, `Bricolage Grotesque` + `Poppins`) and verified customer testimonials.

- **Live Vercel Demo:** https://meeticulous-wall-of-love.vercel.app/
- **GitHub Repository:** https://github.com/Shashgavhale30/Meeticulous-WallofLove
- **Companion Assignment (Category 2 — No-Show Cost Calculator):** [Live Site](https://meeticulous-no-show-calculator.vercel.app/) · [GitHub](https://github.com/Shashgavhale30/meeticulous)

---

## What This Page Does (At a Glance)

The original Wall of Love stacked 16 customer stories into one flat grid without grouping, portraits, or an in-page way to leave a review. This redesign turns customer proof into an engaging, scannable showcase tailored to different booking workflows.

### Main Highlights

- **Grouped Story Discovery:** Organizes real customer stories into clear categories (**Hosts**, **Consultants**, **Healthcare & Business Owners**, and **Quick Wins**) with a vertical swipe/scroll feed and interactive category indicator.
- **Smooth Auto-Glide + Manual Drag Rows:** Horizontal `DynamicTestimonialRow` carousels glide smoothly on their own, pause silently on hover/focus, and support mouse drag or touch swipe with momentum coasting.
- **Featured Spotlight & Audio Stories:** Highlights a primary customer case study (`Ar. Pranav Kadoo`) alongside seekable `AudioTestimonialCard` previews paired with full transcripts.
- **In-Page Written & Voice Review Modal:** Replaces the off-page review link with an accessible `ReviewSubmissionModal` supporting validated written reviews and browser-based voice recording (`MediaRecorder`) with playback preview.
- **Brand-Faithful & Responsive:** Built with reusable components matching Meeticulous's navbar, footer marquee, typography, and tested across mobile (`375px`) and desktop (`1280px`).

---

## Design Rationale (5 Lines)

1. **What was wrong:** The existing `/wall-of-love` page stacked all 16 reviews in an ungrouped 4-column grid, gave 4-word handle snippets equal visual weight to detailed stories, omitted customer portraits already used on the homepage, and sent reviewers off-page to `/submit-review`.
2. **Who it serves:** Prospective Meeticulous hosts, independent consultants, healthcare practitioners, and space/business owners scanning for proof from peers with matching booking workflows.
3. **What changed & why:** Grouped verified stories into a two-directional category feed (`VerticalTestimonialFeed` + slow auto-scrolling `DynamicTestimonialRow`) so visitors glide past real stories horizontally while swiping or jumping vertically between categories (`Hosts`, `Consultants`, `Healthcare & Business Owners`, `Quick Wins`).
4. **Richer formats:** Elevated a Featured Customer Story spotlight (`Ar. Pranav Kadoo`) and added seekable `AudioTestimonialCard` previews (transparently labeled as demo audio paired with verified transcripts) to showcase multi-format social proof.
5. **In-flow contribution:** Replaced the external review link with an accessible `ReviewSubmissionModal` supporting validated written reviews and local `MediaRecorder` voice recording with preview/re-record.

---

## Component Breakdown & States

| Component | Purpose | Key States / Variations |
| --- | --- | --- |
| `Navbar` | Sticky brand navigation & CTA | Desktop dropdowns (`Features`, `Industries`, `Resources`), Escape/outside-click close, mobile accordion drawer |
| `HeroSection` | Compact intro & story count | Verified customer avatar stack, `Explore Stories` anchor, `Share Your Experience` modal trigger |
| `FeaturedStory` | Editorial customer spotlight | Profile, verified outcome chips, embedded compact `AudioPlayer` |
| `VerticalTestimonialFeed` | Vertical category exploration | Active category index, touch swipe up/down, wheel boundary handoff, `ArrowUp`/`ArrowDown` keyboard nav |
| `CategoryIndicator` | Vertical category rail / mobile strip | Active (`●`) vs inactive (`○`) states, live counts, click-to-jump |
| `TestimonialCategorySection` | Category slide container | Active/hidden accessibility attributes, alternating glide direction |
| `DynamicTestimonialRow` | Hybrid auto-glide & user-swipe carousel | Continuous rAF marquee, mouse drag + touch swipe with momentum coast, silent hover/focus pause, `compact` vs standard row sizing |
| `TestimonialCard` | Reusable story card | Optional `avatarUrl` with `initials` fallback, optional `rating` (shown only when present), `Verified Host` / `Quick Note` / `Added (Demo)` badge |
| `AudioPlayer` | Seekable HTML Audio API player | `Ready` / `Playing` / `Paused` / `Ended` / `Error`, interactive waveform slider (`role="slider"` + arrow keys), single-active-player coordination |
| `AudioTestimonialCard` | Audio story card + transcript | Category pill, profile, `AudioPlayer`, `Demo Audio Preview` vs `Recorded Story (Demo)` badge, transcript |
| `ReviewSubmissionModal` | In-page review modal | `Written review` vs `Audio review` tabs, field validation, star rating, session submission success state |
| `AudioReviewRecorder` / `useAudioRecorder` | Browser voice capture | `idle`, `requesting`, `recording`, `paused`, `recorded`, `error` (mic denied / unsupported), 90s cap, preview & discard |
| `CTASection` & `Footer` | Bottom conversion & brand footer | Modal triggers (`Written` / `Audio`), Meeticulous maroon CTA banner, pink marquee, 4 link columns, `Back to top` |

---

## Local Development & Deployment

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build locally
```

Deploy to Vercel or Netlify with build command `npm run build` and output directory `dist`. Microphone capture (`navigator.mediaDevices.getUserMedia`) requires HTTPS (provided automatically on Vercel/Netlify) or `localhost`.
