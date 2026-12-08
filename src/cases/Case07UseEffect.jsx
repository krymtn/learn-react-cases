import { useEffect, useState } from 'react'

/**
 * Case 07 — Side effects (useEffect)
 *
 * Goals:
 * - Rendering should describe UI; effects talk to the “outside world”
 * - useEffect(fn, deps) runs after paint
 * - [] → run once on mount (and Strict Mode may double-invoke in dev)
 * - [value] → re-run when value changes
 * - return a cleanup function to undo timers/subscriptions
 */

function DocumentTitleEffect({ title }) {
  useEffect(() => {
    const previous = document.title
    document.title = 'React 101'

    return () => {
      document.title = previous
    }
  }, [title])

  return (
    <article className="topic">
      <h3>Sync document title</h3>
      <p>
        Browser tab title is set to: <strong>{title}</strong>
      </p>
      <p className="case-note">
        Effect runs after render when <code>title</code> changes; cleanup
        restores the previous title.
      </p>
    </article>
  )
}

function Clock() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(true)

  useEffect(() => {
    if (!isRunning) return undefined

    const id = setInterval(() => {
      setSeconds((value) => value + 1)
    }, 1000)

    return () => {
      clearInterval(id)
    }
  }, [isRunning])

  return (
    <article className="topic">
      <h3>Timer with cleanup</h3>
      <p>
        Seconds: <strong>{seconds}</strong>
      </p>
      <div className="case-actions">
        <button type="button" onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Resume'}
        </button>
        <button type="button" onClick={() => setSeconds(0)}>
          Reset
        </button>
      </div>
      <p className="case-note">
        <code>setInterval</code> starts in the effect; <code>clearInterval</code>{' '}
        runs in cleanup when pausing or unmounting.
      </p>
    </article>
  )
}

export default function Case07UseEffect() {
  const [name, setName] = useState('react101')

  return (
    <section className="case">
      <p className="case-label">Case 07</p>
      <h2>Side effects (useEffect)</h2>
      <p className="case-lead">
        After React paints the UI, effects can sync with things outside React —
        title, timers, network, and more.
      </p>

      <form
        className="case-form"
        style={{ marginBottom: '1rem' }}
        onSubmit={(event) => event.preventDefault()}
      >
        <label htmlFor="case07-title">
          Title for the tab
          <input
            id="case07-title"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="off"
          />
        </label>
      </form>

      <div className="topic-list">
        <DocumentTitleEffect title={`Case 07 · ${name}`} />
        <Clock />
      </div>

      <p className="case-note">
        Open <code>src/cases/Case07UseEffect.jsx</code> — change the title input
        and pause the clock; watch the effect and its cleanup.
      </p>
    </section>
  )
}
