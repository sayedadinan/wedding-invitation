/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — edit this file only.
 *  Never put passwords or secret keys here: everything in this file is public.
 *
 *  Names, wording, times, venue and phone come from the printed card.
 * ─────────────────────────────────────────────────────────────
 */

export interface WeddingEvent {
  id: string;
  name: string;
  /** ISO date-time with the venue's UTC offset. India = +05:30. */
  dateTime: string;
  /** Used for the calendar entry's end time. Leave null if unknown (Google Calendar option is then hidden). */
  durationMinutes: number | null;
  venueName: string;
  address: string;
  /** Google Maps share link. If empty, a search link is built from the venue + address. */
  mapsUrl: string;
  /** Show "11:00 AM to …" instead of only the start time. */
  showEnd?: boolean;
  /** The highlighted event (shown on the cover and venue section). */
  main?: boolean;
}

// Exact pin given by the family: 11°09'00.7"N 75°50'27.8"E
const VENUE_MAP = 'https://www.google.com/maps/search/?api=1&query=11.150194,75.841056';
const VENUE = 'UBC Vista Auditorium';
const VENUE_ADDRESS = 'Poocherikunne, Mannur (Via), Kadalundi';

const events: WeddingEvent[] = [
  {
    id: 'nikah',
    name: 'Nikah',
    dateTime: '2027-01-31T11:00:00+05:30',
    durationMinutes: 60,
    venueName: VENUE,
    address: VENUE_ADDRESS,
    mapsUrl: VENUE_MAP,
    main: true,
  },
  {
    id: 'reception',
    name: 'Reception',
    dateTime: '2027-01-31T12:00:00+05:30',
    durationMinutes: 180,
    showEnd: true,
    venueName: VENUE,
    address: VENUE_ADDRESS,
    mapsUrl: VENUE_MAP,
  },
];

export const wedding = {
  couple: {
    bride: 'Aysha Nidha',
    groom: 'Favas',
  },

  timeZone: 'Asia/Kolkata',
  events,

  invitation: {
    bismillah: '\uFDFD', // single calligraphic Bismillah character
    bismillahTransliteration: 'Bismillahir Rahmanir Raheem',
    bismillahMeaning: ['In the name of Allah', 'The most Gracious & the most Merciful'],
    host: 'Zeenath',
    hostDetail: '(W/o. Late Amanullah)',
    hostAddress: 'Makkachiveed, Punathil Paramb, Beypore',
    line: 'Cordially invites your esteemed presence with family on the auspicious occasion of the marriage of my daughter',
    groomParents: 'S/o. Mr. Abdu Rahman. A P & Mrs. Rukkiya. A P',
    groomAddress: 'Araparambil (H), Manalthodi, Olavanna, Calicut',
    inshaAllah: 'Insha Allah',
    verse: 'And He placed between you affection and mercy.',
    verseReference: 'Surah Ar-Rum 30:21',
    closing: 'We look forward to celebrating this special occasion with you.',
    signOff: 'With best compliments from',
    signOffNames: 'Family & Friends',
  },

  contact: {
    // Shown under "Call for details". Include the country code. `name` is optional.
    phones: [
      { name: '', phone: '+91 95267 69931' },
      { name: '', phone: '+91 90611 93324' },
    ],
  },

  rsvp: {
    // Public Apps Script URL (ends with /exec). Prefer setting VITE_RSVP_ENDPOINT in .env.local / Netlify.
    endpoint: import.meta.env?.VITE_RSVP_ENDPOINT ?? '',
    // true = pretend to send without saving (promo videos only). Keep false for real guests, so nobody's
    // reply is silently lost. `npm run dev` always allows a test reply.
    demoMode: false,
    maxAttendees: 15,
  },

  audio: {
    // Path inside /public. Starts when the guest taps "View celebration details". '' disables it.
    src: '/audio/nasheed.mp3',
    volume: 0.5,
  },

  theme: {
    // Design 2: navy velvet and rose gold (from the reference video). Names kept so every component still works.
    paper: '#212445', // navy background
    paperDeep: '#191B38', // darker navy for inset boxes
    wine: '#DDBFB6', // rose gold: names, headings, buttons
    wineDeep: '#EBD3CB', // lighter rose gold (button hover)
    ink: '#F1E6E2', // main text
    muted: '#B3A8B8', // soft text
    gold: '#C9A69A', // line art
    goldText: '#D7B9AF', // small rose-gold text
    line: '#3F4170', // hairlines
  },
} as const;

export type WeddingConfig = typeof wedding;

export const isPlaceholder = (value: string) => /^\s*\[.*\]\s*$/.test(value);

export const mainEvent: WeddingEvent = events.find((e) => e.main) ?? events[0];
