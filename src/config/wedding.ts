/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — edit this file only.
 *  Never put passwords or secret keys here: everything in this file is public.
 *
 *  Names, wording, times, venue and phone come from the printed card.
 * ─────────────────────────────────────────────────────────────
 */

export type ThemeName = 'navy' | 'green' | 'pink' | 'maroon' | 'black' | 'ivory' | 'lavender';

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

  /**
   * Colour themes. Guests see `defaultTheme`; add ?theme=green / pink / maroon / black / ivory / lavender to a link to show another
   * (works together with ?name=…). Every theme fills the same slots, so the whole page follows.
   */
  defaultTheme: 'navy' as ThemeName,
  themes: {
    // Deep navy velvet and rose gold, with blush pink petals.
    navy: {
      paper: '#14172F', // background
      paperDeep: '#0D0F22', // inset boxes
      wine: '#DDBFB6', // accent: names, headings, buttons
      wineDeep: '#EBD3CB', // button hover
      ink: '#F1E6E2', // main text
      muted: '#B3A8B8', // soft text
      gold: '#C9A69A', // line art
      goldText: '#D7B9AF', // small accent text
      line: '#32355F', // hairlines
      vignette: 'rgb(4 5 14 / 0.65)', // darker edges of the page
      glass: 'rgb(255 255 255 / 0.025)', // fill of the quiet boxes
      petal: '#E9A9B8', // falling petals (blush pink)
    },
    // Deep emerald and soft gold.
    green: {
      paper: '#0F3B2F',
      paperDeep: '#0A2D24',
      wine: '#DCC390',
      wineDeep: '#EAD6AC',
      ink: '#F2EDE0',
      muted: '#B4C4B9',
      gold: '#C9AE7A',
      goldText: '#D9C192',
      line: '#2B5B4B',
      vignette: 'rgb(3 20 15 / 0.6)',
      glass: 'rgb(255 255 255 / 0.03)',
    },
    // The earlier blush, wine and gold (design 1's colours).
    pink: {
      paper: '#F4D5DC',
      paperDeep: '#EBC1CB',
      wine: '#7A2338',
      wineDeep: '#571527',
      ink: '#3A1A22',
      muted: '#6A434F',
      gold: '#A67843',
      goldText: '#72491F',
      line: '#DDB0BC',
      vignette: 'rgb(201 128 146 / 0.45)',
      glass: 'rgb(255 255 255 / 0.45)',
      petal: '#C96F86',
    },
    // Deep maroon and warm gold.
    maroon: {
      paper: '#4A1220',
      paperDeep: '#3A0D18',
      wine: '#E2C48E',
      wineDeep: '#EFD6A8',
      ink: '#F6EAE0',
      muted: '#D2B3B3',
      gold: '#CFAE74',
      goldText: '#E0C390',
      line: '#6A2A38',
      vignette: 'rgb(25 4 9 / 0.6)',
      glass: 'rgb(255 255 255 / 0.03)',
    },
    // Near-black and champagne gold.
    black: {
      paper: '#141414',
      paperDeep: '#0C0C0C',
      wine: '#D9BC86',
      wineDeep: '#EBD3A6',
      ink: '#F3EEE4',
      muted: '#B0A89A',
      gold: '#C2A36E',
      goldText: '#D6BB88',
      line: '#333028',
      vignette: 'rgb(0 0 0 / 0.65)',
      glass: 'rgb(255 255 255 / 0.03)',
    },
    // Ivory paper, soft gold and dark brown text: the classic printed card.
    ivory: {
      paper: '#FAF5EA',
      paperDeep: '#F1E8D4',
      wine: '#8A6A2F',
      wineDeep: '#6E5322',
      ink: '#3B2F20',
      muted: '#76695A',
      gold: '#B8975A',
      goldText: '#7F6230',
      line: '#E6DAC0',
      vignette: 'rgb(214 192 150 / 0.4)',
      glass: 'rgb(255 255 255 / 0.65)',
    },
    // Soft lavender with silver-grey lines.
    lavender: {
      paper: '#EEE9F4',
      paperDeep: '#E2DAEC',
      wine: '#5B4F74',
      wineDeep: '#463C5C',
      ink: '#2F2A3A',
      muted: '#6B6479',
      gold: '#8E8A9C',
      goldText: '#5E5870',
      line: '#D6CEE2',
      vignette: 'rgb(178 165 200 / 0.4)',
      glass: 'rgb(255 255 255 / 0.6)',
    },
  },
} as const;

export type WeddingConfig = typeof wedding;

export const isPlaceholder = (value: string) => /^\s*\[.*\]\s*$/.test(value);

export const mainEvent: WeddingEvent = events.find((e) => e.main) ?? events[0];
