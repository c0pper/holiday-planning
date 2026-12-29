import { useState } from 'react'
import {
  DURATIONS,
  TRANSPORTS,
  PLACES,
  GALLERY,
  ITINERARIES,
  COSTS,
  TICKETS,
  CREDITS,
} from './data.js'

const DURATION_OPTIONS = Object.entries(DURATIONS).map(([value, d]) => ({ value, label: d.label }))
const TRANSPORT_OPTIONS = Object.entries(TRANSPORTS).map(([value, t]) => ({ value, label: t.label }))

function Toggle({ value, onChange, options, label }) {
  return (
    <div className="toggle" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={o.value === value ? 'on' : ''}
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function TransportToggle({ value, onChange }) {
  return <Toggle value={value} onChange={onChange} options={TRANSPORT_OPTIONS} label="Spostamenti" />
}

function DurationToggle({ value, onChange }) {
  return <Toggle value={value} onChange={onChange} options={DURATION_OPTIONS} label="Durata" />
}

export default function App() {
  const [duration, setDuration] = useState('short')
  const [transport, setTransport] = useState('car')

  const cost = COSTS[transport][duration]
  const itinerary = ITINERARIES[transport][duration]
  const maxCost = Math.max(...cost.rows.map((r) => r.value))
  const shortCost = COSTS[transport].short
  const weekCost = COSTS[transport].week
  const priceFrom = transport === 'car' ? '290' : '350'
  const travelStat =
    transport === 'car'
      ? { value: '5 h', label: 'auto da Milano' }
      : { value: '~7–8 h', label: 'treni e bus da Milano' }
  const comeText =
    transport === 'car'
      ? 'auto condivisa da Milano, ~5 h (divisa in 5: ~54 €)'
      : 'treni e bus da Milano (~6–8 h) e gite in bus o treno'
  const ticketsNote = duration === 'short' ? '~€100–120 a testa' : '~€120–150 a testa'
  const waHref =
    'https://wa.me/?text=' +
    encodeURIComponent('Ciao! Per il viaggio tra marzo e maggio ci sto. Quale periodo ti va?')

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <a className="wordmark" href="#top">
              Viaggio 2027
            </a>
            <span className="brand-sub">Piano di viaggio · 4 giorni o una settimana</span>
          </div>
          <nav className="main-nav" aria-label="Sezioni">
            <a href="#cosa-vediamo">Cosa vediamo</a>
            <a href="#itinerario">Itinerario</a>
            <a href="#costi">Costi</a>
            <a href="#galleria">Galleria</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-photo">
            <img
              src="photos/hero-bled.webp"
              width="1800"
              height="1350"
              alt="Il lago di Bled con l'isola, il castello e le montagne sullo sfondo"
              fetchPriority="high"
            />
          </div>
          <div className="hero-plate">
            <div className="kicker">Piano di viaggio</div>
            <h1 id="hero-title">Andiamo in Slovenia?</h1>
            <p className="lede">
              Base a Lubiana, tra laghi, grotte e mare. 4 giorni o una settimana, da ~{priceFrom} € a
              testa.
            </p>
            <div className="tr-row hero-tr">
              <span className="tr-lbl">Spostamenti</span>
              <TransportToggle value={transport} onChange={setTransport} />
            </div>
            <a className="wayout" href="#itinerario">
              Guarda il piano <span aria-hidden="true">↓</span>
            </a>
            <div className="hero-stats" aria-label="In sintesi">
              <div className="hero-stat">
                <b>{shortCost.total}</b>
                <span>a testa · 5 giorni</span>
              </div>
              <div className="hero-stat">
                <b>{weekCost.total}</b>
                <span>a testa · 1 settimana</span>
              </div>
              <div className="hero-stat">
                <b>{travelStat.value}</b>
                <span>{travelStat.label}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="cosa-vediamo" className="section container" aria-labelledby="places-title">
          <div className="kicker">Cosa vediamo</div>
          <h2 id="places-title">Le tappe dalla base</h2>
          <div className="places-grid">
            {PLACES.map((p) => (
              <article className="stop-card" key={p.name}>
                <div className="stop-card-photo">
                  <img src={`photos/${p.img}`} alt={p.alt} loading="lazy" width="1400" height="933" />
                </div>
                <div className="stop-card-label">
                  <span className="bullet" style={{ '--c': p.color }} aria-hidden="true" />
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.sub}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section plan-section" aria-label="Itinerario e costi">
          <div className="container plan-grid">
            <div id="itinerario" className="itinerary">
              <div className="section-head">
                <h2>La linea del viaggio</h2>
                <DurationToggle value={duration} onChange={setDuration} />
              </div>
              <div className="tr-row">
                <span className="tr-lbl">Spostamenti</span>
                <TransportToggle value={transport} onChange={setTransport} />
              </div>
              <div className="route" aria-live="polite">
                {itinerary.map((s) => (
                  <div className="stop" key={s.g}>
                    <div className="rail" aria-hidden="true">
                      <span className="tick" />
                    </div>
                    <div className="stop-txt">
                      <span className="g">{s.g}</span>
                      <b>{s.title}</b>
                      <em>{s.note}</em>
                    </div>
                  </div>
                ))}
              </div>

              {transport === 'transit' && (
                <div className="tickets-block">
                  <div className="kicker">Biglietti</div>
                  <h3>Cosa sapere</h3>
                  <div className="service-card">
                    {TICKETS.map((t) => (
                      <div className="info-row" key={t.icon}>
                        <div className="ico" aria-hidden="true">
                          {t.icon}
                        </div>
                        <div>
                          <b>{t.title}</b>
                          <span>{t.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cost-total">
                    <span>Trasporti stimati, {duration === 'short' ? '5 giorni' : '7 giorni'}</span>
                    <b>{ticketsNote}</b>
                  </div>
                </div>
              )}
            </div>

            <div id="costi" className="cost-card" aria-labelledby="cost-title">
              <div className="section-head">
                <div>
                  <div className="kicker">Tariffe</div>
                  <h2 id="cost-title">Spese per persona</h2>
                </div>
                <DurationToggle value={duration} onChange={setDuration} />
              </div>
              <div className="tr-row">
                <span className="tr-lbl">Spostamenti</span>
                <TransportToggle value={transport} onChange={setTransport} />
              </div>
              <div className="price-big" aria-live="polite">
                <b>{cost.total}</b>
                <span>a testa · {DURATIONS[duration].nights} notti</span>
              </div>
              <ul className="cost-rows">
                {cost.rows.map((r) => (
                  <li className="cost-row" key={r.label}>
                    <span className="lbl">{r.label}</span>
                    <span className="linebar" aria-hidden="true">
                      <i
                        style={{
                          '--c': r.color,
                          width: `${Math.round((r.value / maxCost) * 100)}%`,
                        }}
                      />
                    </span>
                    <span className="amt">€{r.value}</span>
                  </li>
                ))}
              </ul>
              <div className="cost-total">
                <span>{cost.note}</span>
                <b>Stime per 5 persone</b>
              </div>
              <details className="assumptions">
                <summary>Come sono calcolate</summary>
                <ul>
                  <li>5 persone, 1 appartamento per 5, cibo stimato ~€20 a testa al giorno.</li>
                  <li>Auto condivisa: carburante, pedaggi, vignetta e parcheggi divisi in 5.</li>
                  <li>Treni e bus: bus Milano–Lubiana A/R + gite con biglietti IJPP.</li>
                  <li>Valori indicativi, verificati a dicembre 2026; esclusi i viaggi fino a Milano.</li>
                </ul>
              </details>
              <p className="fine">Prezzi indicativi · primavera 2027 · nessuna prenotazione inclusa.</p>
            </div>
          </div>
        </section>

        <section id="galleria" className="section container" aria-labelledby="gallery-title">
          <div className="kicker">Galleria</div>
          <h2 id="gallery-title">I posti in foto</h2>
          <div className="gallery-grid">
            {GALLERY.map((g) => (
              <figure className="gallery-tile" key={g.name}>
                <img src={`photos/${g.img}`} alt={g.alt} loading="lazy" width="1400" height="933" />
                <figcaption className="gallery-cap">
                  <span className="bullet" style={{ '--c': g.color }} aria-hidden="true" />
                  {g.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="informazioni" className="section container" aria-labelledby="info-title">
          <div className="kicker">Informazioni</div>
          <h2 id="info-title">Come funziona</h2>
          <div className="service-card">
            <div className="info-row">
              <div className="ico" aria-hidden="true">
                Q
              </div>
              <div>
                <b>Quando</b>
                <span>fine aprile–maggio, evitando Pasqua e il 1° maggio</span>
              </div>
            </div>
            <div className="info-row">
              <div className="ico" aria-hidden="true">
                C
              </div>
              <div>
                <b>Come</b>
                <span>{comeText}</span>
              </div>
            </div>
            <div className="info-row">
              <div className="ico" aria-hidden="true">
                D
              </div>
              <div>
                <b>Chi</b>
                <span>Da Napoli, Ferrara, Verona e Dublino</span>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-wrap container" aria-labelledby="cta-title">
          <div className="cta-card">
            <div>
              <h2 id="cta-title">Chi viene?</h2>
              <p>Dimmi quale periodo ti va e fissiamo la data.</p>
            </div>
            <a className="btn-yellow" href={waHref} target="_blank" rel="noreferrer">
              Scrivimi <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <p>Bozza per decidere insieme · Mar–Mag 2027</p>
        <details className="credits">
          <summary>Crediti foto</summary>
          <ul>
            {CREDITS.map((c) => (
              <li key={c.slug}>
                <b>{c.slug}</b> — {c.artist} · {c.license} ·{' '}
                <a href={c.page} target="_blank" rel="noreferrer">
                  Wikimedia Commons
                </a>
              </li>
            ))}
          </ul>
        </details>
      </footer>
    </>
  )
}
