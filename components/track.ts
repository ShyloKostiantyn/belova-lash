import { LOOKS } from './content'

// GA4 events of the landing (gtag exists only on belovalash.ca, see app/GoogleAdsTag.tsx):
//   service_select     a service or its option is chosen in the photo picker
//   service_list_open  the "What would you like to book?" list is opened
//   booking_click      a link to Square is clicked (also the Ads "Booking Click" conversion)
//   phone_click        a phone link is tapped
//   section_view       a page section stayed in the middle of the screen for a second (once per page)
//   faq_open, reviews_click, directions_click
// Parameters: service_name, service_category, service_choice, placement, section_name, faq_question.
export const GA4_ID = 'G-51P0CXTX7K'

export function track(event: string, params: Record<string, string>) {
  window.gtag?.('event', event, { ...params, send_to: GA4_ID })
}

/** Square service id -> names for reports. */
export function serviceOf(id: string): Record<string, string> {
  for (const l of LOOKS) {
    const s = l.items.find(x => x.id === id)
    if (s) return { service_name: s.name, service_category: ['classic', 'hybrid', 'volume'].includes(l.key) ? 'Full set' : l.chip }
  }
  return {}
}

let listFrom = ''
/** Where on the page the element is. Inside the list: list_<place of the button that opened it>. */
export function placeOf(el: Element): string {
  if (el.closest('dialog')) return `list_${listFrom || 'unknown'}`
  if (el.closest('.mbar')) return 'sticky_bar'
  if (el.closest('.hdr')) return 'header'
  const id = el.closest('#offer, section[id], footer[id]')?.id
  return id === 'book' ? 'hero' : id === 'products' ? 'footer' : id || 'other'
}

/** Picker and list buttons. */
export function trackButton(b: HTMLElement) {
  if (b.dataset.service) track('service_select', { ...serviceOf(b.dataset.service), placement: placeOf(b) })
  if ('list' in b.dataset) {
    listFrom = placeOf(b)
    track('service_list_open', { placement: listFrom })
  }
}

/** Sections seen and questions opened. Returns the cleanup. */
export function watchPage() {
  const seen = new Set<string>()
  const timers = new Map<Element, ReturnType<typeof setTimeout>>()
  const io = new IntersectionObserver(es => es.forEach(e => {
    clearTimeout(timers.get(e.target))
    if (!e.isIntersecting || seen.has(e.target.id)) return
    timers.set(e.target, setTimeout(() => {
      seen.add(e.target.id)
      track('section_view', { section_name: e.target.id })
    }, 1000))
  }), { rootMargin: '-50% 0px -50% 0px' })
  document.querySelectorAll('main section[id]:not(#book)').forEach(s => io.observe(s))
  const onToggle = (e: Event) => {
    const d = e.target as HTMLElement
    if (d instanceof HTMLDetailsElement && d.open) track('faq_open', { faq_question: (d.querySelector('summary')?.textContent || '').trim().slice(0, 90) })
  }
  document.addEventListener('toggle', onToggle, true)
  return () => {
    io.disconnect()
    timers.forEach(t => clearTimeout(t))
    document.removeEventListener('toggle', onToggle, true)
  }
}
