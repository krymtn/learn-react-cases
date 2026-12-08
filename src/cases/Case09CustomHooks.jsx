import { useEffect, useState } from 'react'

/**
 * Case 09 — Custom hooks
 *
 * Goals:
 * - A custom hook is a function whose name starts with `use`
 * - It lets you reuse *stateful logic* (not UI) across components
 * - Inside it you can call useState, useEffect, and other hooks
 * - Each component that calls the hook gets its own isolated state
 */

/** Toggle boolean state — reusable instead of copy-pasting useState + flip. */
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

  function toggle() {
    setValue((current) => !current)
  }

  return [value, toggle]
}

/** Sync the browser tab title — same idea as Case 07, packaged as a hook. */
function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title
    document.title = title

    return () => {
      document.title = previous
    }
  }, [title])
}

function NotificationsPanel() {
  const [open, toggle] = useToggle(false)

  return (
    <article className="topic">
      <h3>Notifications</h3>
      <p>{open ? 'Panel is open' : 'Panel is closed'}</p>
      <div className="case-actions">
        <button type="button" onClick={toggle}>
          {open ? 'Close' : 'Open'}
        </button>
      </div>
    </article>
  )
}

function DarkModeSwitch() {
  // Separate call → separate state. Same hook, not shared memory.
  const [dark, toggle] = useToggle(false)

  return (
    <article className="topic">
      <h3>Appearance</h3>
      <p>{dark ? 'Dark mode on' : 'Light mode on'}</p>
      <div className="case-actions">
        <button type="button" onClick={toggle}>
          Toggle theme
        </button>
      </div>
    </article>
  )
}

export default function Case09CustomHooks() {
  const [title, setTitle] = useState('Case 09 — Custom hooks')
  useDocumentTitle(title)

  return (
    <section className="case">
      <p className="case-label">Case 09 · React 102</p>
      <h2>Custom hooks</h2>
      <p className="case-lead">
        Extract repeated stateful logic into a function named <code>use...</code>.
        Components share the pattern — each call still owns its own state.
      </p>

      <div className="topic-list">
        <NotificationsPanel />
        <DarkModeSwitch />
        <article className="topic case-form">
          <h3>useDocumentTitle</h3>
          <label>
            Tab title
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <p>Check the browser tab — it tracks this input via a custom hook.</p>
        </article>
      </div>

      <p className="case-note">
        Open <code>src/cases/Case09CustomHooks.jsx</code> —{' '}
        <code>useToggle</code> is used twice with independent state;{' '}
        <code>useDocumentTitle</code> wraps the Case 07 effect pattern.
      </p>
    </section>
  )
}
