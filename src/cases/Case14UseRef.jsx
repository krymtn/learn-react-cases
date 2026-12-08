import { useRef, useState } from 'react'

/**
 * Case 14 — useRef
 *
 * Goals:
 * - useRef returns a box: { current: ... } that survives re-renders
 * - Changing ref.current does not re-render
 * - A ref can point at a DOM node (focus, read an uncontrolled input)
 * - Use state when the screen must update; use a ref when it should not
 */

function FocusDemo() {
  const inputRef = useRef(null)

  function focusInput() {
    inputRef.current.focus()
  }

  return (
    <article className="topic case-form">
      <h3>DOM ref</h3>
      <p>The ref points at the input. React does not store its text in state.</p>
      <label>
        Name
        <input ref={inputRef} type="text" placeholder="Click Focus" />
      </label>
      <div className="case-actions">
        <button type="button" onClick={focusInput}>
          Focus input
        </button>
      </div>
    </article>
  )
}

function UncontrolledDemo() {
  const nameRef = useRef(null)
  const [submitted, setSubmitted] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(nameRef.current.value)
  }

  return (
    <article className="topic case-form">
      <h3>Read the DOM on submit</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Uncontrolled input
          <input ref={nameRef} type="text" defaultValue="" />
        </label>
        <div className="case-actions">
          <button type="submit">Read value</button>
        </div>
      </form>
      <p className="case-form-result">
        {submitted ? (
          <>
            Submitted: <strong>{submitted}</strong>
          </>
        ) : (
          'Type, then submit — keystrokes are not React state.'
        )}
      </p>
    </article>
  )
}

function RefVsStateDemo() {
  const refClicks = useRef(0)
  const [revealed, setRevealed] = useState(0)
  const [stateClicks, setStateClicks] = useState(0)

  function addRefClick() {
    refClicks.current += 1
  }

  return (
    <article className="topic">
      <h3>Ref vs state</h3>
      <p>
        Ref tally (updates only when you reveal): <strong>{revealed}</strong>
      </p>
      <p>
        State tally (updates every click): <strong>{stateClicks}</strong>
      </p>
      <div className="case-actions">
        <button type="button" onClick={addRefClick}>
          +1 ref
        </button>
        <button type="button" onClick={() => setRevealed(refClicks.current)}>
          Reveal ref
        </button>
        <button type="button" onClick={() => setStateClicks((n) => n + 1)}>
          +1 state
        </button>
      </div>
    </article>
  )
}

export default function Case14UseRef() {
  return (
    <section className="case">
      <p className="case-label">Case 14 · React 102</p>
      <h2>useRef</h2>
      <p className="case-lead">
        A ref is a box (<code>ref.current</code>) that stays between renders.
        Writing to it does not redraw the screen. Use it for DOM nodes and
        values the UI does not need to show immediately.
      </p>

      <div className="topic-list">
        <FocusDemo />
        <UncontrolledDemo />
        <RefVsStateDemo />
      </div>

      <p className="case-note">
        Open <code>src/cases/Case14UseRef.jsx</code> — <code>inputRef.current</code>{' '}
        is the real input. <code>+1 ref</code> changes a number React does not
        watch; <code>+1 state</code> calls <code>setState</code> and re-renders.
      </p>
    </section>
  )
}
