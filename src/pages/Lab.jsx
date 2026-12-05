import RequireMode from '../components/RequireMode'
import { essays, labItems } from '../data/content'

function LabContent() {
  return (
    <section className="section container">
      <p className="eyebrow">Lab</p>
      <h1 className="page-title">Experiments outside client work, and a few things I’ve written.</h1>

      <div className="lab-list">
        {labItems.map((item) => (
          <article className="lab-entry" key={item.title}>
            <div className="lab-entry__head">
              <h2 className="lab-entry__title">{item.title}</h2>
              <span className="status-tag">{item.status}</span>
            </div>
            {item.since && <p className="archive-entry__meta">{item.since}</p>}
            <p className="lab-entry__desc">{item.desc}</p>
            {item.stats && <p className="lab-entry__stats">{item.stats}</p>}
            {item.tools && <p className="lab-entry__stats">Tools: {item.tools}</p>}
            <div className="lab-entry__links">
              {item.links.map((link) => (
                <a className="text-link" href={link.url} target="_blank" rel="noopener noreferrer" key={link.url}>
                  {link.label} →
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="lab-writing" id="writing">
        <h2 className="lab-writing__title">Writing</h2>
        <div className="lab-list">
          {essays.map((essay) => (
            <article className="lab-entry" key={essay.url}>
              <div className="lab-entry__head">
                <h3 className="lab-entry__title">
                  <a className="lab-entry__title-link" href={essay.url} target="_blank" rel="noopener noreferrer">
                    {essay.title}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </h3>
                <span className="status-tag">Essay</span>
              </div>
              <p className="archive-entry__meta">{essay.date}</p>
              <p className="lab-entry__desc">{essay.dek}</p>
              <div className="lab-entry__links">
                <a className="text-link" href={essay.url} target="_blank" rel="noopener noreferrer">
                  Read on LinkedIn →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Lab() {
  return (
    <RequireMode>
      <LabContent />
    </RequireMode>
  )
}
