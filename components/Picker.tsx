'use client'
import { useEffect, useState, type ReactNode } from 'react'
import { firstVisit, LOOKS, OFFER } from './content'
import { usePick } from './Pick'
import { Book, Icon } from './ui'

const src = (p: string) => ({ src: `/img/${p}.webp`, srcSet: `/img/${p}-sm.webp 480w, /img/${p}.webp 1280w` })
const SIZES = '(min-width:960px) 600px, 100vw'

/** Live photos: the picture follows the chosen service. */
export function PickPhoto() {
  const { i } = usePick()
  const [first] = useState(i)
  const [rest, setRest] = useState(false)
  const [shown, setShown] = useState(i)
  // The other photos load after the page, so the first one stays fast.
  useEffect(() => {
    const go = () => setRest(true)
    if (document.readyState === 'complete') { const t = setTimeout(go, 300); return () => clearTimeout(t) }
    window.addEventListener('load', go)
    return () => window.removeEventListener('load', go)
  }, [])
  // Keep the old photo until the new one is decoded.
  useEffect(() => {
    let live = true
    const im = new Image()
    const s = src(LOOKS[i].photo)
    im.sizes = SIZES; im.srcset = s.srcSet; im.src = s.src
    im.decode().catch(() => {}).then(() => { if (live) setShown(i) })
    return () => { live = false }
  }, [i])
  return (
    <figure className="pp">
      {LOOKS.map((l, n) => (n === first || n === i || rest) && (
        <img key={l.key} {...src(l.photo)} sizes={SIZES} width={l.w} height={l.h} alt={n === shown ? l.alt : ''} aria-hidden={n !== shown}
          className={n === shown ? 'on' : ''} style={{ objectPosition: l.pos }} decoding={n === first ? 'sync' : 'async'} fetchPriority={n === first ? 'high' : 'low'} />
      ))}
      <figcaption>{LOOKS[shown].caption}</figcaption>
    </figure>
  )
}

const label = (s: { short: string; refill?: boolean }) => `Book ${s.short}${s.refill ? ' refill' : ''}`

export function PickPanel() {
  const { i, v, look, item, touched, pick } = usePick()
  const sale = OFFER && !item.refill
  return (
    <div className="pk">
      <div className="chips" role="group" aria-label="Choose a service">
        {LOOKS.map((l, n) => (
          <button key={l.key} type="button" data-service={l.items[0].id} aria-pressed={n === i} onClick={() => pick(n)}>
            <b>{l.chip}</b><span>{new Set(l.items.map(x => x.price)).size > 1 ? 'from ' : ''}${Math.min(...l.items.map(x => x.price))}</span>
          </button>
        ))}
      </div>
      <div className="pk-row">
        {look.items.length > 1
          ? <div className="vars" role="group" aria-label={`${look.chip} options`}>{look.items.map((x, n) => (
              <button key={x.id} type="button" data-service={x.id} aria-pressed={n === v} onClick={() => pick(i, n)}>{x.short}</button>
            ))}</div>
          : <p className="pk-name"><b>{item.name}.</b> {item.text}</p>}
      </div>
      <div className="pk-price" aria-live="polite">
        <p className="pk-now"><strong>${sale ? firstVisit(item.price) : item.price}</strong></p>
        <p className="pk-txt"><b>{sale ? `First visit with ${OFFER!.code}` : item.name}</b><span>{sale ? `Regular $${item.price}, ` : ''}{item.time}{look.items.length > 1 ? `. ${item.text}` : ''}</span></p>
      </div>
      <div id="hero-cta"><Book id={item.id} choice={touched ? 'chosen' : 'default'} className="btn btn-lg btn-wide" label={`Book ${item.name} on Square`}><Icon name="cal" />{label(item)}</Book></div>
      <p className="pk-note">{sale && <>Square shows ${item.price}. Put <b>{OFFER!.code}</b> in the note.<br /></>}$0 due today. Cancel until 24 hours before.</p>
    </div>
  )
}

/** Books the chosen service. Nothing chosen yet: opens the list. */
export function BookPicked({ className = 'btn btn-lg' }: { className?: string }) {
  const { item, touched, choose } = usePick()
  if (!touched) return <button type="button" data-list="" className={className} onClick={choose}><Icon name="cal" />Choose and book</button>
  return <Book id={item.id} choice="chosen" className={className} label={`Book ${item.name} on Square`}><Icon name="cal" />{label(item)}</Book>
}

/** Always opens the list. */
export function BookList({ className = 'btn', children }: { className?: string; children: ReactNode }) {
  const { choose } = usePick()
  return <button type="button" data-list="" className={className} onClick={choose}>{children}</button>
}
