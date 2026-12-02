import LocationMap from './LocationMap'
import MobileBar from './MobileBar'
import { PickProvider } from './Pick'
import { BookList, BookPicked, PickPanel, PickPhoto } from './Picker'
import { FAQ, firstVisit, GOOGLE, LOOKS, OFFER, REVIEWS, STUDIO, type Look } from './content'
import { Book, Call, Icon, Phone, Rating, Stars } from './ui'

type Variant = 'home' | 'lift'

const Menu = ({ title, looks, note }: { title: string; looks: Look[]; note?: string }) => (
  <section className="menu">
    <header><img src={`/img/${looks[looks.length > 1 ? 1 : 0].photo}-th.webp`} width={168} height={126} alt="" loading="lazy" /><h3>{title}{note && <small>{note}</small>}</h3></header>
    <ul>
      {looks.flatMap(l => l.items).map(s => (
        <li key={s.id}>
          <Book id={s.id} className="row" label={`Book ${s.name}, $${s.price}, ${s.time}`}>
            <span className="row-name">{s.name}<small>{s.time}</small></span>
            <span className="row-price"><b>${s.price}</b>{OFFER && !s.refill && <small>first visit ${firstVisit(s.price)}</small>}</span>
            <span className="pill">Book</span>
          </Book>
        </li>
      ))}
    </ul>
  </section>
)

// Section ids are the ones the Google Ads sitelinks use (#pricing, #gallery, #reviews, #location, #about, #products).
export default function Landing({ variant = 'home' }: { variant?: Variant }) {
  const lift = variant === 'lift'
  const [classic, hybrid, volume, liftLook, brows, refill] = LOOKS
  return (
    <PickProvider start={lift ? [3, 0] : [0, 0]} chosen={lift}>
      {OFFER && <div className="topbar"><a className="wrap" href="#offer"><b>{OFFER.pct}% off your first visit</b><span>code {OFFER.code}</span></a></div>}

      <header className="hdr"><div className="wrap">
        <a className="brand" href="#top" aria-label="Belova Lash Studio"><img src="/img/logo-ink.png" width={189} height={240} alt="" /><span>Belova<small>Lash Studio</small></span></a>
        <nav aria-label="Page sections">
          <a href="#reviews">Reviews</a><a href="#how">How booking works</a><a href="#pricing">Prices</a><a href="#location">Visit</a>
        </nav>
        <div className="hdr-cta">
          <Call className="hdr-call" label="Call the studio"><Icon name="phone" /><span className="hdr-num"><Phone /></span></Call>
          <BookList>Book</BookList>
        </div>
      </div></header>

      <main id="top">
        <section className="hero" id="book"><div className="wrap hero-grid">
          <PickPhoto />
          <div className="hero-copy">
            <a className="hero-rate" href={GOOGLE.url} target="_blank" rel="noopener"><b>{GOOGLE.rating}</b><Stars /><span>{GOOGLE.count} Google reviews<i>, top-rated in Port Credit</i></span></a>
            <h1>{lift ? <>Korean lash lift &amp; tint in <em>Port&nbsp;Credit</em>, Mississauga</> : <>Lash extensions &amp; lash lift in <em>Port&nbsp;Credit</em>, Mississauga</>}</h1>
            <PickPanel />
          </div>
        </div></section>

        <section className="sec reviews" id="reviews"><div className="wrap rev-grid">
          <div>
            <p className="quote-who"><Stars /> Chaunie B., hybrid set</p>
            <h2>&ldquo;Easily the best lash spot in <em>Port&nbsp;Credit</em>&rdquo;</h2>
            <p className="lead">{GOOGLE.rating} from {GOOGLE.count} Google reviews.</p>
            <div className="rev-list" tabIndex={0} aria-label="Client reviews">
              {REVIEWS.map(r => (
                <blockquote key={r.who}><Stars /><p>&ldquo;{r.text}&rdquo;</p><footer>{r.who}{r.about && <span>{r.about} set</span>}</footer></blockquote>
              ))}
            </div>
            <div className="btns">
              <BookPicked />
              <a className="link" href={GOOGLE.url} target="_blank" rel="noopener">Read all {GOOGLE.count} on Google</a>
            </div>
          </div>
          <figure className="rev-pic"><img src="/img/eye2.webp" srcSet="/img/eye2-sm.webp 420w, /img/eye2.webp 700w" sizes="(min-width:960px) 420px, 100vw" width={700} height={840} alt="Macro of dense, fluffy lash extensions" loading="lazy" decoding="async" /><figcaption>Studio client</figcaption></figure>
        </div></section>

        <section className="sec how" id="how"><div className="wrap">
          <h2>How booking works</h2>
          <ol className="steps">
            <li><b>Choose your service</b><span>Tap Book, then Add. Extras on the next screen are optional.</span></li>
            <li><b>Choose your artist</b><span>Maryna, Viki or any available artist.</span></li>
            <li><b>Pick a free time</b><span>Live calendar. Leave your name, phone and email.{OFFER && ` First visit: add ${OFFER.code} to the appointment note.`}</span></li>
            <li><b>Pay at the studio</b><span>$0 due today. Cancel or reschedule until 24 hours before.</span></li>
          </ol>
          {OFFER && <div className="offer" id="offer">
            <p className="offer-n">{OFFER.pct}%<span>off</span></p>
            <p><b>Your first visit</b>Write <strong>{OFFER.code}</strong> in the appointment note when you book, or mention it when you call. Square shows the full price, the {OFFER.pct}% comes off at the studio.</p>
            <BookPicked className="btn btn-lg" />
          </div>}
        </div></section>

        <section className="sec prices" id="pricing"><div className="wrap">
          <h2>Services and prices</h2>
          <p className="lead">In Canadian dollars. Tap a service to book it.</p>
          <div className="menus">
            {lift && <Menu title="Lash lift" looks={[liftLook]} />}
            <Menu title="Full sets" looks={[classic, hybrid, volume]} />
            {!lift && <Menu title="Lash lift" looks={[liftLook]} />}
            <Menu title="Brows" looks={[brows]} />
            <Menu title="Refills" looks={[refill]} note="At least 50–70% of extensions still in place" />
          </div>
        </div></section>

        <section className="sec artists" id="about"><div className="wrap artists-grid">
          <figure><img src="/img/studio.webp" srcSet="/img/studio-sm.webp 420w, /img/studio.webp 700w" sizes="(min-width:960px) 520px, 100vw" width={700} height={639} alt="Lash artist applying extensions to a client" loading="lazy" decoding="async" /></figure>
          <div>
            <h2>Maryna Belova and Viki</h2>
            <p className="lead">Maryna owns the studio. She is a lash artist and educator with over 11 years of experience. You choose your artist when you book.</p>
            <ul className="ticks">
              <li><b>Comfort and the recliner</b> come up often in our Google reviews.</li>
              <li><b>All sets</b> are customized to your eyes.</li>
            </ul>
            <BookPicked />
          </div>
        </div></section>

        <section className="sec visit" id="location"><div className="wrap visit-grid">
          <div>
            <h2>In the heart of Port&nbsp;Credit</h2>
            <p className="lead">Above Rabba, on the corner of Lakeshore Road East and Elizabeth Street, steps from Lake Ontario.</p>
            <dl>
              <div><dt><Icon name="pin" />Address</dt><dd>{STUDIO.street}<br />{STUDIO.city}</dd></div>
              <div><dt><Icon name="clock" />Hours</dt><dd>By appointment. Open times are shown live in booking.</dd></div>
              <div><dt><Icon name="phone" />Phone</dt><dd><Call><Phone /></Call>, {STUDIO.calls}</dd></div>
            </dl>
            <div className="btns">
              <BookPicked />
              <a className="link" href={GOOGLE.url} target="_blank" rel="noopener">Get directions</a>
            </div>
          </div>
          <div className="map"><LocationMap /></div>
        </div></section>

        <section className="sec faq" id="faq"><div className="wrap faq-grid">
          <h2>Good to know before you book</h2>
          <div>{FAQ.map(x => <details key={x.q}><summary>{x.q}</summary><p>{x.a}{x.call && <><Call><Phone /></Call>, {STUDIO.calls}.</>}</p></details>)}</div>
        </div></section>

        <section className="sec final" id="gallery"><div className="wrap">
          <h2>Which look is <em>yours?</em></h2>
          <Rating className="rating-center" />
          <ul className="wall">
            {LOOKS.map(l => (
              <li key={l.key}><Book id={l.items[0].id} label={`Book ${l.items[0].name}`} className="tile">
                <img src={`/img/${l.photo}-sm.webp`} width={480} height={360} alt="" loading="lazy" decoding="async" style={{ objectPosition: l.pos }} />
                <span><b>{l.key === 'lift' ? 'Korean lift' : l.key === 'brows' ? 'Brow lamination' : l.chip}</b><em>${l.items[0].price}{OFFER && !l.items[0].refill && <small>first visit ${firstVisit(l.items[0].price)}</small>}</em><Icon name="arrow" /></span>
              </Book></li>
            ))}
          </ul>
          <p className="final-call">Prefer to ask first? <Call className="link"><Phone /></Call>, <span className="nw">{STUDIO.calls}</span></p>
        </div></section>
      </main>

      <footer className="ftr" id="products"><div className="wrap">
        <p><b>Belova Lash Studio</b><br />{STUDIO.street}, {STUDIO.city}</p>
        <p><Call><Phone /></Call><br /><a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a></p>
        <p><a href={STUDIO.instagram} target="_blank" rel="noopener">Instagram</a><br /><a href={STUDIO.store} target="_blank" rel="noopener">Lash supplies store</a><br /><a href="/privacy-policy">Privacy policy</a></p>
      </div></footer>

      <MobileBar />
    </PickProvider>
  )
}
