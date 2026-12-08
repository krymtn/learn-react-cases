import { useEffect, useState } from 'react'

/**
 * Case 13 — Data fetching + async UI
 *
 * Goals:
 * - fetch runs in useEffect, not during render
 * - UI has three states: loading, success, error
 * - The effect cleanup aborts an in-flight request
 * - A new request (reload / bad URL) starts a new effect run
 */

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'
const BROKEN_URL = 'https://jsonplaceholder.typicode.com/users/not-found'

export default function Case13DataFetching() {
  const [url, setUrl] = useState(USERS_URL)
  const [requestId, setRequestId] = useState(0)
  const [status, setStatus] = useState('loading')
  const [users, setUsers] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setStatus('loading')
      setError(null)

      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`)
        }
        const data = await response.json()
        setUsers(data)
        setStatus('success')
      } catch (err) {
        if (err.name === 'AbortError') return
        setUsers([])
        setError(err.message)
        setStatus('error')
      }
    }

    load()

    return () => controller.abort()
  }, [url, requestId])

  function reload() {
    setRequestId((current) => current + 1)
  }

  function showError() {
    setUrl(BROKEN_URL)
  }

  function showUsers() {
    setUrl(USERS_URL)
  }

  return (
    <section className="case">
      <p className="case-label">Case 13 · React 102</p>
      <h2>Data fetching</h2>
      <p className="case-lead">
        After render, <code>useEffect</code> calls <code>fetch</code>. The
        screen shows loading, then the list — or an error if the request fails.
      </p>

      <div className="case-actions">
        <button type="button" onClick={reload} disabled={status === 'loading'}>
          Reload
        </button>
        <button type="button" onClick={showUsers} disabled={url === USERS_URL}>
          Users
        </button>
        <button type="button" onClick={showError} disabled={url === BROKEN_URL}>
          Bad URL
        </button>
      </div>

      <div className="topic-list">
        <article className="topic">
          <h3>
            {status === 'loading' && 'Loading…'}
            {status === 'success' && `${users.length} users`}
            {status === 'error' && 'Could not load'}
          </h3>

          {status === 'loading' && (
            <p className="cond-off">Waiting for the response.</p>
          )}

          {status === 'error' && (
            <p className="cond-off">{error}. Try Users or Reload.</p>
          )}

          {status === 'success' && (
            <ul className="task-list">
              {users.map((user) => (
                <li key={user.id} className="task-item">
                  <span>
                    {user.name}
                    <br />
                    <span className="cond-off">{user.email}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>

      <p className="case-note">
        Open <code>src/cases/Case13DataFetching.jsx</code> — the effect depends
        on <code>url</code> and <code>requestId</code>. Cleanup calls{' '}
        <code>abort()</code> so an old response cannot overwrite a newer one.
      </p>
    </section>
  )
}
