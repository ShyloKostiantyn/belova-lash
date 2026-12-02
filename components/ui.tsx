import type { ReactNode } from 'react'
import { book, GOOGLE, STUDIO } from './content'

const PATHS = {
  cal: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.1 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
  pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  user: 'M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
}
export const Icon = ({ name }: { name: keyof typeof PATHS }) => (
  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>
)

export const Stars = () => (
  <span className="stars" aria-hidden="true">
    {[0, 1, 2, 3, 4].map(i => (
      <svg key={i} viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.5-5.9-3.2-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" /></svg>
    ))}
  </span>
)

// New tab, as on the current site: the Ads conversion is measured that way.
export const Book = ({ id, className = 'btn', children, label, choice }: { id?: string; className?: string; children: ReactNode; label?: string; choice?: 'chosen' | 'default' }) => (
  <a className={className} href={book(id)} target="_blank" rel="noopener" aria-label={label} data-choice={choice}>{children}</a>
)

/** data-phone-* let Google's forwarding number replace the studio number for ad visitors. */
export const Call = ({ className, children, label }: { className?: string; children: ReactNode; label?: string }) => (
  <a className={className} href={STUDIO.tel} data-phone-link="" aria-label={label}>{children}</a>
)
export const Phone = () => <span data-phone-text="" className="nw">{STUDIO.phone}</span>

export const Rating = ({ className = '' }: { className?: string }) => (
  <a className={`rating ${className}`} href={GOOGLE.url} target="_blank" rel="noopener" aria-label={`Rated ${GOOGLE.rating} out of 5 on Google, ${GOOGLE.count} reviews`}>
    <Stars /><b>{GOOGLE.rating}</b><span>{GOOGLE.count} Google reviews</span>
  </a>
)
