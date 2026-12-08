import { useState } from 'react'

/**
 * Case 03 — State (useState)
 *
 * Goals:
 * - State is data a component owns and can change over time
 * - useState returns [currentValue, setValue]
 * - Calling setValue triggers a re-render with the new value
 * - Props come from the parent; state lives inside the component
 */

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <article className="topic">
      <h3>Counter</h3>
      <p>Count is {count}</p>
      <div className="case-actions">
        <button type="button" onClick={() => setCount(count + 1)}>
          +1
        </button>
        <button type="button" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </article>
  )
}

function ActiveToggle({ name }) {
  // name is a prop (from parent). isActive is state (owned here).
  const [isActive, setIsActive] = useState(false)

  return (
    <article className="topic">
      <h3>{name}</h3>
      <p>{isActive ? 'Active' : 'Inactive'}</p>
      <div className="case-actions">
        <button type="button" onClick={() => setIsActive(!isActive)}>
          Toggle
        </button>
      </div>
    </article>
  )
}

export default function Case03State() {
  return (
    <section className="case">
      <p className="case-label">Case 03</p>
      <h2>State (useState)</h2>
      <p className="case-lead">
        Props come in from outside. State is data this component can update
        itself — and React re-renders when it changes.
      </p>

      <div className="topic-list">
        <Counter />
        <ActiveToggle name="Sam" />
      </div>

      <p className="case-note">
        Open <code>src/cases/Case03State.jsx</code> — click the buttons, then
        find the <code>useState</code> lines that make those updates stick.
      </p>
    </section>
  )
}
