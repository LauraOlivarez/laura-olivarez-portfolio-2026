import { useEffect, useRef } from 'react'
import { thinkingImage } from '../data/thinkingImages'
import { unknownExample as ex, unknownConstraint as cons, unknownGlance as glance } from '../data/content'
import RichText from './RichText'
import TeaserPlaceholder from './TeaserPlaceholder'
import ZoomImage from './ZoomImage'

function ExternalLink({ href, children }) {
  return (
    <a className="journey-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
      <span aria-hidden="true"> ↗</span>
    </a>
  )
}

// Board image: the labeled placeholder until a file named figure.file exists in
// src/assets/images/thinking/, then an enlargeable image in the same 16:10 frame.
function StepFigure({ figure }) {
  const src = figure.file ? thinkingImage(figure.file) : null
  const fullSrc = figure.fullFile ? thinkingImage(figure.fullFile) : null
  return (
    <div className="ex-figure">
      {figure.linkOnly ? null : src ? (
        <ZoomImage
          src={src}
          alt={figure.alt}
          caption={figure.caption}
          showCaption={false}
          ratio="16 / 10"
          fullSrc={fullSrc || undefined}
          hint={fullSrc ? figure.partialHint : undefined}
        />
      ) : (
        <TeaserPlaceholder text={figure.placeholder} ratio="16 / 10" />
      )}
      <div className="ex-figure__row">
        <p className="ex-figure__caption">{fullSrc && src ? figure.partialCaption : figure.caption}</p>
        <ExternalLink href={figure.boardUrl}>Open the board in Figma</ExternalLink>
      </div>
    </div>
  )
}

function Prototypes({ data }) {
  return (
    <div className="ex-proto">
      <p className="journey-text ex-proto__intro">{data.intro}</p>

      <div className="ex-proto__grid">
        {data.screenshots.map((shot) => {
          const src = thinkingImage(shot.file)
          return (
            <div className="ex-proto__item" key={shot.file}>
              {src && <ZoomImage src={src} alt={shot.alt} caption={shot.caption} showCaption={false} />}
              <p className="ex-proto__caption">
                <span className="tool-tag">{shot.tool}</span> {shot.caption}
              </p>
            </div>
          )
        })}
      </div>

    </div>
  )
}

// The link list and note stay visible outside the disclosure.
function PrototypeLinks({ data }) {
  return (
    <div className="ex-links">
      <ul className="ex-proto__list">
        {data.links.map((link) => (
          <li key={link.url}>
            <span className="tool-tag">{link.tool}</span>
            <ExternalLink href={link.url}>{link.label}</ExternalLink>
          </li>
        ))}
      </ul>

      <p className="ex-proto__note">{data.note}</p>
    </div>
  )
}

// Four shifts, purely visual and non-interactive. Real text in an ordered list.
function Glance() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    el.classList.add('glance--ready')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('glance--in')
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="glance" ref={ref}>
      <p className="glance__label">{glance.label}</p>
      <ol className="glance__list" role="list" aria-label={glance.listLabel}>
        {glance.shifts.map((s, i) => (
          <li className="glance__shift" key={s.step} style={{ '--i': i }}>
            <p className="glance__step">{s.step}</p>
            <p className="glance__from">
              <span className="glance__tag">From</span>
              <s>{s.from}</s>
            </p>
            <p className="glance__to">
              <span className="glance__tag">To</span>
              {s.to}
            </p>
          </li>
        ))}
      </ol>
      <div className="glance__foot">
        <p className="glance__closing">{glance.closing}</p>
        <p className="glance__sequence">
          {glance.sequence}
          <span className="glance__loop">
            {glance.sequenceLoop}
            <svg viewBox="0 0 22 12" width="22" height="12" aria-hidden="true" focusable="false">
              <rect x="1" y="1" width="20" height="10" rx="5" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </span>
        </p>
      </div>
    </div>
  )
}

// Native disclosure. Opens for a hash link to anything inside it and for printing.
function Disclosure({ children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    function openForHash() {
      const id = decodeURIComponent(window.location.hash.slice(1))
      const target = id ? document.getElementById(id) : null
      if (target && el.contains(target)) {
        el.open = true
        requestAnimationFrame(() => target.scrollIntoView())
      }
    }
    let wasOpen = false
    const beforePrint = () => {
      wasOpen = el.open
      el.open = true
    }
    const afterPrint = () => {
      el.open = wasOpen
    }
    openForHash()
    window.addEventListener('hashchange', openForHash)
    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', afterPrint)
    return () => {
      window.removeEventListener('hashchange', openForHash)
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', afterPrint)
    }
  }, [])

  return (
    <details className="ex-details" ref={ref} open>
      <summary className="ex-details__summary">
        <span>Read the full example</span>
        <span className="ex-details__mark" aria-hidden="true" />
      </summary>
      {children}
    </details>
  )
}

export default function ThinkingExample() {
  return (
    <section className="section section--tight container ex" aria-labelledby="ex-heading">
      <p className="ex__label">{ex.label}</p>
      <h2 className="ex__heading" id="ex-heading">
        {ex.heading}
      </h2>
      <p className="ex__intro">{ex.intro}</p>

      <div className="ex-why">
        <p className="ex-why__label">{cons.why.label}</p>
        <p className="ex-why__text">{cons.why.text}</p>
        <dl className="ex-trio">
          {cons.trio.map((row) => (
            <div className="ex-trio__row" key={row.label}>
              <dt className="ex-trio__label">{row.label}</dt>
              <dd className="ex-trio__text">{row.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Glance />

      <Disclosure>
      <ol className="ex-steps">
        {ex.steps.map((step) => (
          <li className="ex-step" id={`ex-step-${step.number}`} key={step.number}>
            <span className="ex-step__number">{step.number}</span>
            <div className="ex-step__body">
              <h3 className="ex-step__title">{step.title}</h3>
              {step.paragraphs.map((p) => (
                <p className="journey-text" key={p.slice(0, 40)}>
                  <RichText text={p} />
                </p>
              ))}
              {step.figure && <StepFigure figure={step.figure} />}
              {step.prototypes && <Prototypes data={step.prototypes} />}
            </div>
          </li>
        ))}
      </ol>

      <div className="ex-taught">
        <h3 className="ex-taught__heading">{ex.taught.heading}</h3>
        {ex.taught.paragraphs.map((p) => (
          <p className="journey-text" key={p.slice(0, 40)}>
            {p}
          </p>
        ))}
        <p className="journey-text ex-taught__sequence">
          <RichText text={ex.taught.sequence} />
        </p>
      </div>

      <div className="ex-taught ex-again">
        <h3 className="ex-taught__heading">{cons.again.heading}</h3>
        <p className="ex-again__intro">{cons.again.intro}</p>
        <ol className="ex-again__list">
          {cons.again.items.map((item) => (
            <li key={item.lead}>
              <strong>{item.lead}</strong> {item.text}
            </li>
          ))}
        </ol>
      </div>
      </Disclosure>

      <div className="ex-still">
        <p className="ex-still__label">{cons.still.label}</p>
        <p className="ex-still__text">{cons.still.text}</p>
      </div>

      <PrototypeLinks data={ex.steps.find((s) => s.prototypes).prototypes} />

      <div className="ex-taught ex-outside">
        <p className="journey-text">
          <ExternalLink href={ex.article.url}>{ex.article.label}</ExternalLink>
        </p>
        <p className="ex-survey">
          <span className="tool-tag">{ex.survey.tag}</span>
          <ExternalLink href={ex.survey.url}>{ex.survey.label}</ExternalLink>
        </p>
      </div>
    </section>
  )
}
