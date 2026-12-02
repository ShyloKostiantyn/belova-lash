'use client'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { firstVisit, lookByKey, lookByTerm, LOOKS, OFFER, type Look, type Service } from './content'
import { Book } from './ui'

type Sel = { i: number; v: number; look: Look; item: Service; touched: boolean; pick: (i: number, v?: number) => void; choose: () => void }
const Ctx = createContext<Sel | null>(null)
export const usePick = () => useContext(Ctx)!

/** The chosen service, shared by the photo picker, the sticky bar and the buttons down the page.
 *  Until a visitor (or the ad) has chosen one, buttons open a short list instead of guessing. */
export function PickProvider({ start, chosen = false, children }: { start: [number, number]; chosen?: boolean; children: ReactNode }) {
  const [[i, v], set] = useState(start)
  const [touched, setTouched] = useState(chosen)
  const list = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const m = lookByKey(p.get('s') || '') ?? (chosen ? null : lookByTerm(p.get('utm_term') || ''))
    if (m) { set(m); setTouched(true) }
  }, [chosen])
  const pick = (a: number, b = 0) => { set([a, b]); setTouched(true) }
  const close = () => list.current?.close()
  return (
    <Ctx.Provider value={{ i, v, look: LOOKS[i], item: LOOKS[i].items[v], touched, pick, choose: () => list.current?.showModal() }}>
      {children}
      <dialog ref={list} className="sheet" aria-labelledby="sheet-h" onClick={e => { if (e.target === e.currentTarget || (e.target as HTMLElement).closest('a')) close() }}>
        <div>
          <header><h2 id="sheet-h">What would you like to book?</h2><button type="button" aria-label="Close" onClick={close}>×</button></header>
          <ul>
            {LOOKS.flatMap(l => l.items.map(s => (
              <li key={s.id}><Book id={s.id} className="sheet-row">
                <img src={`/img/${l.photo}-th.webp`} width={168} height={126} alt="" loading="lazy" />
                <span>{s.name}<small>{s.time}</small></span>
                <b>${s.price}{OFFER && !s.refill && <small>first visit ${firstVisit(s.price)}</small>}</b>
              </Book></li>
            )))}
          </ul>
          <p>$0 due today.{OFFER && ` First visit: add ${OFFER.code} to the appointment note in Square.`}</p>
        </div>
      </dialog>
    </Ctx.Provider>
  )
}
