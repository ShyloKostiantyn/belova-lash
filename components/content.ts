// Every fact on the page lives here. Sources: Square booking pages and the Google Maps
// place card, both read on 2026-12-02, and the current belovalash.ca.

export const SQUARE = 'https://book.squareup.com/appointments/5ha5r76kp5v6fi/location/LFDHNJ25H8FKG/services'
/** Opens one service in Square. Without an id: the full list (it skips the Square home page). */
export const book = (id?: string) => (id ? `${SQUARE}/${id}` : SQUARE)

/** Typed by hand from the Google place card (5.0 / 117 on 2026-12-02). Never round it up. */
export const GOOGLE = { rating: '5.0', count: 117, url: 'https://maps.google.com/?cid=11723274318444420885' }

/** From the pop-up on belovalash.ca. Set to null to take the offer off the whole page. */
export const OFFER: { pct: number; code: string } | null = { pct: 20, code: 'FIRST20' }
export const firstVisit = (price: number) => (OFFER ? Math.round(price * (100 - OFFER.pct)) / 100 : price)

export const STUDIO = {
  phone: '+1 289 795 4370',
  tel: 'tel:+12897954370',
  street: '92 Lakeshore Rd E, Unit 5A',
  city: 'Mississauga, ON L5G 4S2',
  calls: '10 AM to 5 PM',
  instagram: 'https://www.instagram.com/belova.lash.brow/',
  store: 'https://belovalashstore.ca',
  email: 'majgik4@gmail.com',
}

export type Service = { id: string; name: string; short: string; price: number; time: string; text: string; refill?: boolean }
export type Look = { key: string; chip: string; photo: string; w: number; h: number; pos: string; alt: string; caption: string; items: Service[] }

// PHOTOS. Lift, Brows and Refill are the pictures of the same categories in her Square.
// Which set is on the Classic, Hybrid and Volume photos is NOT confirmed by the owner yet,
// so their captions do not name a technique. Confirm before going live.
export const LOOKS: Look[] = [
  { key: 'classic', chip: 'Classic', photo: 'look-classic', w: 700, h: 525, pos: '58% 73%', caption: 'Studio client',
    alt: 'Studio client with lash extensions and groomed brows',
    items: [{ id: 'FH372CSR2ATOGCCYM2LVEVIE', name: 'Classic full set', short: 'Classic', price: 120, time: '2 hr', text: 'Natural, like mascara.' }] },
  { key: 'hybrid', chip: 'Hybrid', photo: 'look-hybrid', w: 700, h: 525, pos: '50% 40%', caption: 'Studio client',
    alt: 'Macro of finished lash extensions on a brown eye',
    items: [{ id: 'Q6NQFEAS3MHVF3OL7NQ6B5GN', name: 'Hybrid full set 2–3D', short: 'Hybrid', price: 150, time: '2 hr', text: 'Fuller and textured, still soft.' }] },
  { key: 'volume', chip: 'Volume', photo: 'look-volume', w: 650, h: 488, pos: '50% 45%', caption: 'Studio client',
    alt: 'Macro of dense, fluffy lash extensions on a hazel eye',
    items: [{ id: 'MEGTJ7Z4BG42GSYEITLYFKFM', name: 'Volume / Mega full set', short: 'Volume', price: 180, time: '2 hr 30 min', text: 'Full, fluffy and noticeable.' }] },
  { key: 'lift', chip: 'Lash lift', photo: 'look-lift', w: 1280, h: 960, pos: '50% 38%', caption: 'Lash lift, studio client',
    alt: 'Macro of natural lashes after a lash lift',
    items: [
      { id: 'DB4EF227ID6M5GINKJ4YEBCC', name: 'Korean lash lift + tint', short: 'Korean lift', price: 100, time: '1 hr', text: 'Lifted from the roots.' },
      { id: 'BIX6MSJVO3WDHNFP7VLE5CYS', name: 'Lash lift + tint', short: 'Lash lift', price: 100, time: '1 hr', text: 'Lifted, curled and darker.' },
    ] },
  { key: 'brows', chip: 'Brows', photo: 'look-brows', w: 756, h: 567, pos: '50% 55%', caption: 'Brows, studio client',
    alt: 'Client with shaped and tinted brows',
    items: [
      { id: 'SNUCS476DFIDOPAUURH246UC', name: 'Brow lamination, shaping & tint', short: 'Lamination', price: 100, time: '1 hr', text: 'Stays in place longer.' },
      { id: '7Q5P3ZJKIWTWL7IYRBUY6BQF', name: 'Brow tint & shaping', short: 'Tint & shape', price: 70, time: '40 min', text: 'Wax shaping, custom tint.' },
    ] },
  { key: 'refill', chip: 'Refill', photo: 'look-refill', w: 690, h: 518, pos: '40% 60%', caption: 'Lash extensions, studio client',
    alt: 'Closed eye with lash extensions during an appointment',
    items: [
      { id: 'SMNCYONRWRZUIKHPOUT7EGRK', name: 'Classic refill', short: 'Classic', price: 100, time: '1 hr', text: '50–70% must still be in place.', refill: true },
      { id: 'V3P2FITLFDLQLXO556CM5SGY', name: 'Hybrid refill 2–3D', short: 'Hybrid', price: 120, time: '1 hr 30 min', text: '50–70% must still be in place.', refill: true },
      { id: 'HY5IRGUNX6YAITEDQPTJFHHR', name: 'Volume refill', short: 'Volume', price: 150, time: '1 hr 35 min', text: '50–70% must still be in place.', refill: true },
    ] },
]

const KEYS: Record<string, [number, number]> = {
  classic: [0, 0], hybrid: [1, 0], volume: [2, 0], korean: [3, 0], lift: [3, 1], brows: [4, 0], refill: [5, 0],
}
/** ?s=korean picks a look directly. */
export const lookByKey = (k: string): [number, number] | null => KEYS[k.toLowerCase()] ?? null

/** The ad keyword (utm_term) to the matching look. Unsure: null, the page stays as it is. */
export function lookByTerm(q: string): [number, number] | null {
  const s = q.toLowerCase()
  if (/make ?up|tattoo|pmu/.test(s)) return null
  if (/refill|infill|\bfills?\b/.test(s)) return KEYS.refill
  if (/brow/.test(s)) return /tint|shap|wax/.test(s) && !/lamin/.test(s) ? [4, 1] : KEYS.brows
  if (/lift|\bperm\b/.test(s) && !/extension/.test(s)) return /korean/.test(s) ? KEYS.korean : KEYS.lift
  if (/volume|mega/.test(s)) return KEYS.volume
  if (/hybrid/.test(s)) return KEYS.hybrid
  if (/classic/.test(s)) return KEYS.classic
  return null
}

// Exact excerpts of reviews on the studio's Google profile, checked on 2026-12-02. Do not edit the wording.
export const REVIEWS = [
  { who: 'Kateryna B.', about: 'Classic', text: "one of the best lashes I've had within 12 years" },
  { who: 'Chaunie B.', about: 'Hybrid', text: 'my lashes feel completely weightless' },
  { who: 'Claudia P.', about: '', text: 'over 3 weeks and my lashes still look so full and beautiful' },
  { who: 'Bhavana P.', about: 'Classic', text: 'absolutely loved the results of the classic set' },
  { who: 'Talia M.', about: '', text: 'they look natural, not fake, and last really well' },
  { who: 'Aleana S.', about: '', text: 'talented, efficient and has incredible eye to detail' },
]

export const FAQ: { q: string; a: string; call?: boolean }[] = [
  { q: 'Which lash set should I choose?',
    a: 'Classic is the most natural, like mascara. Hybrid is fuller and textured. Volume is the fullest. All three can be customized to your eyes.' },
  { q: 'Do I pay when I book?',
    a: 'No. $0 is due online, you pay at your appointment. You can cancel or reschedule until 24 hours before.' },
  { q: 'How long does it take, and with whom?',
    a: 'Classic and Hybrid take 2 hours, Volume 2 hours 30 minutes, a lash lift 1 hour, brows 40 minutes to 1 hour. Choose Maryna, Viki or any artist.' },
  { q: 'Lash lift or extensions?',
    a: 'A lash lift curls and darkens your own lashes, with nothing added. Extensions add length and fullness.' },
  { q: 'How often do I need a refill?',
    a: 'Every 2 to 3 weeks. At least 50–70% of your extensions should still be in place. Otherwise, book a full set.' },
  { q: 'Sensitive eyes or allergies?',
    a: 'Call the studio before you book: ', call: true },
]
