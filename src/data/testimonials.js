/**
 * Verified customer testimonials sourced directly from:
 * - https://meeticulous.com/wall-of-love
 * - https://meeticulous.com/
 *
 * No customer names, designations, quotes, or star ratings are fabricated.
 * Existing testimonials omit star ratings because the source pages do not publish them.
 */

export const TESTIMONIAL_CATEGORIES = [
  {
    id: 'hosts',
    label: 'Hosts',
    title: 'Hosts & Mentors',
    description:
      'Independent creators, mentors, and educators who replaced back-and-forth messaging with one clean booking link.',
    accentTone: 'maroon',
  },
  {
    id: 'consultants',
    label: 'Consultants',
    title: 'Consultants & Specialists',
    description:
      'Architects, marketers, engineers, and creative leads collecting upfront fees with 0% commission.',
    accentTone: 'rose',
  },
  {
    id: 'business-healthcare',
    label: 'Healthcare & Business Owners',
    title: 'Healthcare & Business Owners',
    description:
      'Clinics, studios, and coworking spaces cutting down no-shows with automated reminders and self-serve slot booking.',
    accentTone: 'emerald',
  },
  {
    id: 'snapshots',
    label: 'Quick Wins',
    title: 'Community Snapshots',
    description:
      'Short notes shared by live Meeticulous hosts right after launching their booking pages.',
    accentTone: 'blush',
  },
];

export const INITIAL_TESTIMONIALS = [
  // === HOSTS & MENTORS ===
  {
    id: 'ankit-madke',
    name: 'Ankit Madke',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'AM',
    avatarUrl: null,
    avatarBg: 'bg-[#FFE4EA] text-[#960D32]',
    category: 'hosts',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      "Set up my booking page in one evening. Slots fill on their own and payment's sorted before the call.",
  },
  {
    id: 'vinay-daware',
    name: 'Vinay Daware',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'VD',
    avatarUrl: null,
    avatarBg: 'bg-[#E3F4EA] text-[#1F7A4D]',
    category: 'hosts',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'Reminders go out automatically now. My no-shows have dropped and I barely touch the admin side.',
  },
  {
    id: 'tushar-malvi',
    name: 'Tushar Malvi',
    designation: 'Management Trainee',
    company: 'ECL',
    initials: 'TM',
    avatarUrl: '/images/testimonials/tushar-malvi.webp',
    avatarBg: 'bg-[#FBE3E8] text-[#960D32]',
    category: 'hosts',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/',
    quote:
      "I run mentoring calls on the side — slots fill, payment's sorted, zero admin after work hours.",
  },
  {
    id: 'atish-gupta',
    name: 'Atish Gupta',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'AG',
    avatarUrl: null,
    avatarBg: 'bg-[#FBE3E8] text-[#7A0A28]',
    category: 'hosts',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'Since moving to Meeticulous, scheduling just runs in the background. Hours back every week that used to go into coordinating slots by hand.',
  },
  {
    id: 'tanishka-chadha',
    name: 'Tanishka Chadha',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'TC',
    avatarUrl: null,
    avatarBg: 'bg-[#FFE4EA] text-[#C43A59]',
    category: 'hosts',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'My clients love how easy it is to pick a slot and pay in one go. Proud to run my bookings on a Made-in-India tool.',
  },
  {
    id: 'ragini-dhurve',
    name: 'Ragini Dhurve',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'RD',
    avatarUrl: null,
    avatarBg: 'bg-[#F5ECEA] text-[#960D32]',
    category: 'hosts',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'Simple to set up and my clients find it easy to book. Payments come in without any follow-up from me.',
  },
  {
    id: 'anshul-urkude',
    name: 'Anshul Urkude',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'AU',
    avatarUrl: null,
    avatarBg: 'bg-[#E3F4EA] text-[#1F7A4D]',
    category: 'hosts',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'Clean, fast, and does exactly what I need — booking and payment in one place, nothing extra to manage.',
  },
  {
    id: 'sakshi-chore',
    name: 'Sakshi Chore',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'SC',
    avatarUrl: null,
    avatarBg: 'bg-[#E3F4EA] text-[#17603C]',
    category: 'hosts',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'The booking link looks professional and the whole flow just works. Setup took minutes, not a weekend.',
  },

  // === CONSULTANTS & SPECIALISTS ===
  {
    id: 'pranav-kadoo',
    name: 'Ar. Pranav Kadoo',
    designation: 'Architect',
    company: null,
    initials: 'PK',
    avatarUrl: '/images/testimonials/pranav-kadoo.webp',
    avatarBg: 'bg-[#FBE3E8] text-[#960D32]',
    category: 'consultants',
    type: 'written',
    featured: true,
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'Clients book site-visit slots straight off my link and pay upfront. No more chasing dates over WhatsApp.',
  },
  {
    id: 'arjun-ravi',
    name: 'Arjun Ravikumar',
    designation: 'Performance Marketer',
    company: null,
    initials: 'AR',
    avatarUrl: '/images/testimonials/arjun-ravikumar.webp',
    avatarBg: 'bg-[#FFE4EA] text-[#960D32]',
    category: 'consultants',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      "Picked it because 0% commission — I charge for audits and Meeticulous doesn't take a cut of my work.",
  },
  {
    id: 'vishal-chaware',
    name: 'Vishal Chaware',
    designation: 'Salesforce Developer',
    company: null,
    initials: 'VC',
    avatarUrl: '/images/testimonials/vishal-chaware.webp',
    avatarBg: 'bg-[#FBE3E8] text-[#7A0A28]',
    category: 'consultants',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/',
    quote:
      "I send the link, they pick a slot, payment's sorted before the call. No more awkward money talk.",
  },
  {
    id: 'sangharata-somkuvar',
    name: 'Sangharata Somkuvar',
    designation: 'DevOps Engineer',
    company: null,
    initials: 'SS',
    avatarUrl: '/images/testimonials/sangharata-somkuvar.webp',
    avatarBg: 'bg-[#FFE4EA] text-[#C43A59]',
    category: 'consultants',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/',
    quote:
      "Set up my weekend mentoring in one evening and kind of forgot about it. Slots fill, money's already in.",
  },
  {
    id: 'happy-singh',
    name: 'Happy Singh',
    designation: 'Creative Lead',
    company: null,
    initials: 'HS',
    avatarUrl: '/images/testimonials/happy-singh.webp',
    avatarBg: 'bg-[#F5ECEA] text-[#960D32]',
    category: 'consultants',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/',
    quote:
      'Stuck the link in my Insta bio. Looks way better than sending a GPay QR after the call.',
  },

  // === HEALTHCARE & BUSINESS OWNERS ===
  {
    id: 'yukta-bawankar',
    name: 'Dr. Yukta Bawankar',
    designation: 'Physiotherapist',
    company: null,
    initials: 'YB',
    avatarUrl: '/images/testimonials/yukta-bawankar.webp',
    avatarBg: 'bg-[#FFE4EA] text-[#C43A59]',
    category: 'business-healthcare',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'My patients forget appointments easily. The automatic reminder texts have honestly been a lifesaver.',
  },
  {
    id: 'eureka-coworking',
    name: 'Eureka CoWorking',
    designation: 'Coworking Space',
    company: 'Eureka CoWorking',
    initials: 'EC',
    avatarUrl: null,
    avatarBg: 'bg-[#FBE3E8] text-[#960D32]',
    category: 'business-healthcare',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      "People book cabins and desks themselves now. Half my day used to go in 'is a seat free at 4?' calls.",
  },
  {
    id: 'mukesh-tidke',
    name: 'Mukesh Tidke',
    designation: 'Coworking Space Owner',
    company: 'Eureka CoWorking',
    initials: 'MT',
    avatarUrl: '/images/testimonials/mukesh-tidke.webp',
    avatarBg: 'bg-[#F5ECEA] text-[#7A0A28]',
    category: 'business-healthcare',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/',
    quote:
      "Half my day used to go in 'is a cabin free at 4?' WhatsApps. Now people just book it themselves.",
  },
  {
    id: 'muktanjali-koche',
    name: 'Muktanjali Koche',
    designation: 'Fashion Designer',
    company: null,
    initials: 'MK',
    avatarUrl: null,
    avatarBg: 'bg-[#FFE4EA] text-[#960D32]',
    category: 'business-healthcare',
    type: 'written',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote:
      'Automations, payments and reminders in one place. I finally stopped doing booking admin after work hours.',
  },

  // === COMMUNITY SNAPSHOTS ===
  {
    id: 'gabbarsays',
    name: 'gabbarsays',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'GS',
    avatarUrl: null,
    avatarBg: 'bg-[#FBE3E8] text-[#960D32]',
    category: 'snapshots',
    type: 'snapshot',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote: 'My booking page is live!',
  },
  {
    id: 'samikshathamke',
    name: 'samikshathamke',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'ST',
    avatarUrl: null,
    avatarBg: 'bg-[#FFE4EA] text-[#C43A59]',
    category: 'snapshots',
    type: 'snapshot',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote: 'No more no-shows.',
  },
  {
    id: 'prajwalgajbhiye',
    name: 'prajwalgajbhiye',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'PG',
    avatarUrl: null,
    avatarBg: 'bg-[#F5ECEA] text-[#7A0A28]',
    category: 'snapshots',
    type: 'snapshot',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote: 'Everything in one place.',
  },
  {
    id: 'surajkokate',
    name: 'surajkokate',
    designation: 'Host on Meeticulous',
    company: null,
    initials: 'SK',
    avatarUrl: null,
    avatarBg: 'bg-[#E3F4EA] text-[#1F7A4D]',
    category: 'snapshots',
    type: 'snapshot',
    sourceUrl: 'https://meeticulous.com/wall-of-love',
    quote: 'Slots fill. Payment sorted.',
  },
];

export const FEATURED_STORY = {
  id: 'featured-pranav-kadoo',
  name: 'Ar. Pranav Kadoo',
  designation: 'Architect',
  categoryLabel: 'Consultants & Specialists',
  initials: 'PK',
  avatarUrl: '/images/testimonials/pranav-kadoo.webp',
  quote:
    'Clients book site-visit slots straight off my link and pay upfront. No more chasing dates over WhatsApp.',
  highlights: [
    'Upfront site-visit payments',
    'Zero WhatsApp back-and-forth',
    '0% platform commission',
  ],
  demoAudio: {
    trackId: 'featured-demo',
    durationSeconds: 18,
    baseFreq: 261.63,
    label: 'Demo Audio Preview',
  },
};

/**
 * Audio Testimonial Showcase
 * Uses verified transcripts from Meeticulous customers paired with clearly labeled
 * synthesized demo audio previews so the HTML Audio player works reliably without
 * fabricating real customer voice recordings.
 */
export const DEMO_AUDIO_TESTIMONIALS = [
  {
    id: 'audio-yukta-bawankar',
    name: 'Dr. Yukta Bawankar',
    designation: 'Physiotherapist',
    categoryLabel: 'Healthcare Professionals',
    initials: 'YB',
    avatarUrl: '/images/testimonials/yukta-bawankar.webp',
    avatarBg: 'bg-[#FFE4EA] text-[#C43A59]',
    transcript:
      'My patients forget appointments easily. The automatic reminder texts have honestly been a lifesaver.',
    isDemoAudio: true,
    demoTrackId: 'yukta-demo',
    durationSeconds: 16,
    baseFreq: 293.66,
    waveform: [
      28, 48, 72, 62, 86, 54, 42, 76, 92, 68, 50, 82, 70, 40, 64, 88, 74, 52,
      36, 78, 90, 60, 44, 70, 56, 38, 66, 80, 50, 34, 48, 30,
    ],
  },
  {
    id: 'audio-arjun-ravikumar',
    name: 'Arjun Ravikumar',
    designation: 'Performance Marketer',
    categoryLabel: 'Consultants',
    initials: 'AR',
    avatarUrl: '/images/testimonials/arjun-ravikumar.webp',
    avatarBg: 'bg-[#FBE3E8] text-[#960D32]',
    transcript:
      "Picked it because 0% commission — I charge for audits and Meeticulous doesn't take a cut of my work.",
    isDemoAudio: true,
    demoTrackId: 'arjun-demo',
    durationSeconds: 19,
    baseFreq: 329.63,
    waveform: [
      34, 62, 52, 84, 90, 58, 70, 44, 78, 88, 64, 46, 74, 94, 68, 50, 80, 60,
      42, 72, 86, 54, 66, 90, 72, 48, 60, 76, 52, 40, 56, 32,
    ],
  },
  {
    id: 'audio-mukesh-tidke',
    name: 'Mukesh Tidke',
    designation: 'Coworking Space Owner',
    company: 'Eureka CoWorking',
    categoryLabel: 'Business Owners',
    initials: 'MT',
    avatarUrl: '/images/testimonials/mukesh-tidke.webp',
    avatarBg: 'bg-[#F5ECEA] text-[#7A0A28]',
    transcript:
      "Half my day used to go in 'is a cabin free at 4?' WhatsApps. Now people just book it themselves.",
    isDemoAudio: true,
    demoTrackId: 'mukesh-demo',
    durationSeconds: 15,
    baseFreq: 246.94,
    waveform: [
      24, 56, 78, 48, 66, 90, 72, 40, 60, 84, 76, 52, 38, 70, 88, 64, 46, 82,
      74, 50, 62, 86, 58, 42, 68, 78, 54, 36, 52, 44, 38, 26,
    ],
  },
];
