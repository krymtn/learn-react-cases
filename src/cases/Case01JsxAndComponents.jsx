/**
 * Case 01 — JSX & Components
 *
 * Goals:
 * - A component is a function that returns UI (JSX)
 * - JSX looks like HTML but is JavaScript
 * - You compose small components into larger ones
 * - className (not class), and expressions go inside { }
 */

function Greeting() {
  const name = 'React learner Koray Metin'
  return <p className="case-lead">Hello, {name}.</p>
}

function TopicCard({ title, detail }) {
  return (
    <article className="topic">
      <h2>{title}</h2>
      <p>{detail}</p>
    </article>
  )
}

export default function Case01JsxAndComponents() {
  const topics = [
    {
      title: 'JSX',
      detail: 'Write UI with HTML-like syntax inside JavaScript.',
    },
    {
      title: 'Component',
      detail: 'A reusable function that returns JSX.',
    },
    {
      title: 'Composition',
      detail: 'Build screens by nesting small components.',
    },
  ]

  return (
    <section className="case">
      <p className="case-label">Case 01</p>
      <h2>JSX &amp; Components</h2>
      <Greeting />

      <div className="topic-list">
        {topics.map((topic) => (
          <TopicCard
            key={topic.title}
            title={topic.title}
            detail={topic.detail}
          />
        ))}
      </div>

      <p className="case-note">
        Open <code>src/cases/Case01JsxAndComponents.jsx</code> — try changing
        the name in <code>Greeting</code> and watch the page update.
      </p>
    </section>
  )
}
