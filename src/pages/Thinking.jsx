import RequireMode from '../components/RequireMode'
import ThinkingExample from '../components/ThinkingExample'

function ThinkingContent() {
  return (
    <>
      <section className="section section--tight container">
        <p className="eyebrow">Thinking</p>
        <h1 className="page-title">Process — the arc of a project.</h1>
      </section>

      <ThinkingExample />
    </>
  )
}

export default function Thinking() {
  return (
    <RequireMode>
      <ThinkingContent />
    </RequireMode>
  )
}
