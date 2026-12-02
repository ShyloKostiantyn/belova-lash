'use client'
import { useEffect, useState } from 'react'
import { firstVisit, OFFER } from './content'
import { usePick } from './Pick'
import { Book, Call, Icon } from './ui'

/** Sticky Call / Book bar on phones. Appears when the first-screen button leaves the view
 *  and follows the service chosen in the picker. */
export default function MobileBar() {
  const { item, touched, choose } = usePick()
  const [on, setOn] = useState(false)
  useEffect(() => {
    const hero = document.getElementById('hero-cta')
    if (!hero) return
    const io = new IntersectionObserver(es => es.forEach(e => setOn(!e.isIntersecting)))
    io.observe(hero)
    return () => io.disconnect()
  }, [])
  const note = OFFER && !item.refill ? `first visit $${firstVisit(item.price)}` : `$${item.price}`
  return (
    <div className={`mbar${on ? ' on' : ''}`} aria-hidden={!on}>
      <Call className="btn btn-line" label="Call the studio"><Icon name="phone" /></Call>
      {touched
        ? <Book id={item.id} choice="chosen" label={`Book ${item.name} on Square`}><Icon name="cal" />Book {item.short}{item.refill ? ' refill' : ''}<small>{note}</small></Book>
        : <button type="button" data-list="" className="btn" onClick={choose}><Icon name="cal" />Choose and book{OFFER && <small>{OFFER.pct}% off first visit</small>}</button>}
    </div>
  )
}
