import { useState } from 'react'

/**
 * Case 04 — Events & Forms
 *
 * Goals:
 * - React events use camelCase: onClick, onChange, onSubmit
 * - Handlers are functions you pass to those props
 * - Controlled inputs: value comes from state, onChange updates state
 * - Prevent full page reload on submit with event.preventDefault()
 */

function ClickDemo() {
  const [message, setMessage] = useState('Click a button')

  function handleSave() {
    setMessage('Saved')
  }

  function handleClear() {
    setMessage('Cleared')
  }

  return (
    <article className="topic">
      <h3>Events</h3>
      <p>{message}</p>
      <div className="case-actions">
        <button type="button" onClick={handleSave}>
          Save
        </button>
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      </div>
    </article>
  )
}

function NameForm() {
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState('')

  function handleChange(event) {
    setName(event.target.value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(name.trim() || '(empty)')
  }
  console.log('name---', name)
  return (
    <article className="topic">
      <h3>Controlled form</h3>
      <form className="case-form" onSubmit={handleSubmit}>
        <label htmlFor="case04-name">
          Name
          <input
            id="case04-name"
            type="text"
            value={name}
            onChange={handleChange}
            placeholder="Type your name"
            autoComplete="off"
          />
        </label>
        <div className="case-actions">
          <button type="submit">Submit</button>
        </div>
      </form>
      <p className="case-form-result">
        Live: <strong>{name || '…'}</strong>
        {submitted ? (
          <>
            {' '}
            · Last submit: <strong>{submitted}</strong>
          </>
        ) : null}
      </p>
    </article>
  )
}

export default function Case04EventsAndForms() {
  return (
    <section className="case">
      <p className="case-label">Case 04</p>
      <h2>Events &amp; Forms</h2>
      <p className="case-lead">
        User actions call your handlers. Form fields stay in sync with state
        (controlled inputs).
      </p>

      <div className="topic-list">
        <ClickDemo />
        <NameForm />
      </div>

      <p className="case-note">
        Open <code>src/cases/Case04EventsAndForms.jsx</code> — type in the
        input and watch <code>name</code> state drive both the field and the
        “Live” line.
      </p>
    </section>
  )
}
