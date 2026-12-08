import { useReducer } from 'react'

/**
 * Case 10 — useReducer
 *
 * Goals:
 * - useReducer is for state that updates in several clear ways (actions)
 * - You write: (state, action) => nextState  — a reducer
 * - dispatch({ type: '...' }) describes *what happened*; the reducer decides *how state changes*
 * - Prefer useReducer when many related fields change together, or status machines
 */

function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'reset':
      return { count: 0 }
    default:
      return state
  }
}

function CounterDemo() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 })

  return (
    <article className="topic">
      <h3>Counter with actions</h3>
      <p>
        Count is <strong>{state.count}</strong>
      </p>
      <div className="case-actions">
        <button type="button" onClick={() => dispatch({ type: 'decrement' })}>
          −1
        </button>
        <button type="button" onClick={() => dispatch({ type: 'increment' })}>
          +1
        </button>
        <button type="button" onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
      </div>
    </article>
  )
}

/**
 * Login-style status machine — several fields move together.
 * status: 'idle' | 'submitting' | 'success' | 'error'
 */
function loginReducer(state, action) {
  switch (action.type) {
    case 'set_field':
      return {
        ...state,
        [action.field]: action.value,
        error: null,
        status: 'idle',
      }
    case 'submit':
      return { ...state, status: 'submitting', error: null }
    case 'success':
      return { ...state, status: 'success', error: null }
    case 'fail':
      return { ...state, status: 'error', error: action.error }
    case 'logout':
      return {
        email: '',
        password: '',
        status: 'idle',
        error: null,
      }
    default:
      return state
  }
}

const initialLogin = {
  email: '',
  password: '',
  status: 'idle',
  error: null,
}

function FakeLoginDemo() {
  const [state, dispatch] = useReducer(loginReducer, initialLogin)
  const busy = state.status === 'submitting'

  function handleSubmit(event) {
    event.preventDefault()
    const password = state.password
    dispatch({ type: 'submit' })

    // Fake network — reducer stays pure; async work lives outside it
    window.setTimeout(() => {
      if (password.length >= 6) {
        dispatch({ type: 'success' })
      } else {
        dispatch({
          type: 'fail',
          error: 'Password must be at least 6 characters (demo rule).',
        })
      }
    }, 600)
  }

  if (state.status === 'success') {
    return (
      <article className="topic">
        <h3>Fake login</h3>
        <p className="cond-ok">Signed in as {state.email || 'guest'}.</p>
        <div className="case-actions">
          <button type="button" onClick={() => dispatch({ type: 'logout' })}>
            Log out
          </button>
        </div>
      </article>
    )
  }

  return (
    <article className="topic case-form">
      <h3>Fake login (status machine)</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={state.email}
            disabled={busy}
            onChange={(event) =>
              dispatch({
                type: 'set_field',
                field: 'email',
                value: event.target.value,
              })
            }
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={state.password}
            disabled={busy}
            onChange={(event) =>
              dispatch({
                type: 'set_field',
                field: 'password',
                value: event.target.value,
              })
            }
          />
        </label>
        <div className="case-actions">
          <button type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </div>
      </form>
      {state.status === 'error' && (
        <p className="case-form-result cond-off">{state.error}</p>
      )}
      {state.status === 'idle' && (
        <p className="case-form-result">
          Demo only — try password length ≥ 6 to succeed.
        </p>
      )}
    </article>
  )
}

export default function Case10UseReducer() {
  return (
    <section className="case">
      <p className="case-label">Case 10 · React 102</p>
      <h2>useReducer</h2>
      <p className="case-lead">
        Instead of many <code>setState</code> calls, you <code>dispatch</code>{' '}
        actions. A reducer maps <code>(state, action) → nextState</code>.
      </p>

      <div className="topic-list">
        <CounterDemo />
        <FakeLoginDemo />
      </div>

      <p className="case-note">
        Open <code>src/cases/Case10UseReducer.jsx</code> — look at{' '}
        <code>switch (action.type)</code>. Keep reducers pure; put timers /
        fetch outside, then dispatch the result.
      </p>
    </section>
  )
}
