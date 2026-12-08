import { useState } from 'react'

/**
 * Case 06 — Conditional Rendering
 *
 * Goals:
 * - Show or hide UI based on state/props
 * - Ternary: condition ? <A /> : <B />
 * - && : condition && <Thing /> (show or nothing)
 * - Prefer clear conditions; watch out for 0 && <Component />
 */

function StatusBanner({ isOnline }) {
  return (
    <article className="topic">
      <h3>Ternary (? :)</h3>
      <p>
        {isOnline ? (
          <span className="cond-ok">You are online</span>
        ) : (
          <span className="cond-off">You are offline</span>
        )}
      </p>
    </article>
  )
}

function SecretPanel({ isUnlocked }) {
  return (
    <article className="topic">
      <h3>Logical AND (&amp;&amp;)</h3>
      <p>Unlock to reveal the secret message.</p>
      {isUnlocked && (
        <p className="cond-ok">Secret: props flow down, state stays local.</p>
      )}
      {!isUnlocked && <p className="cond-off">Locked</p>}
    </article>
  )
}

function Inbox({ unreadCount }) {
  // Pitfall demo: prefer unreadCount > 0, not just unreadCount && ...
  return (
    <article className="topic">
      <h3>Careful with numbers</h3>
      <p>
        Unread: <strong>{unreadCount}</strong>
      </p>
      {unreadCount > 0 ? (
        <p className="cond-ok">You have unread messages.</p>
      ) : (
        <p>Inbox zero.</p>
      )}
      <p className="case-note">
        Use <code>unreadCount &gt; 0</code>, not{' '}
        <code>unreadCount &amp;&amp; …</code> — because <code>0</code> would
        render as text.
      </p>
    </article>
  )
}

export default function Case06ConditionalRendering() {
  const [isOnline, setIsOnline] = useState(true)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  return (
    <section className="case">
      <p className="case-label">Case 06</p>
      <h2>Conditional Rendering</h2>
      <p className="case-lead">
        Same component tree — different UI depending on state.
      </p>

      <div className="case-actions" style={{ marginBottom: '1rem' }}>
        <button type="button" onClick={() => setIsOnline(!isOnline)}>
          Toggle online
        </button>
        <button type="button" onClick={() => setIsUnlocked(!isUnlocked)}>
          Toggle lock
        </button>
        <button
          type="button"
          onClick={() => setUnreadCount((count) => count + 1)}
        >
          + unread
        </button>
        <button type="button" onClick={() => setUnreadCount(0)}>
          Clear unread
        </button>
      </div>

      <div className="topic-list">
        <StatusBanner isOnline={isOnline} />
        <SecretPanel isUnlocked={isUnlocked} />
        <Inbox unreadCount={unreadCount} />
      </div>

      <p className="case-note">
        Open <code>src/cases/Case06ConditionalRendering.jsx</code> — find{' '}
        <code>? :</code> and <code>&amp;&amp;</code>, then toggle the buttons.
      </p>
    </section>
  )
}
