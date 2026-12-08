import { useState } from 'react'

/**
 * Case 08 — Lifting state
 *
 * Goals:
 * - When siblings need the same data, move state up to their closest parent
 * - Parent owns state; children get values + setters via props
 * - Data still flows down; events / callbacks flow up
 * - “Lifting state” = finding the shared owner, not a new React API
 */

function TemperatureInput({ label, value, onChange }) {
  return (
    <article className="topic case-form">
      <h3>{label}</h3>
      <label>
        Value
        <input
          type="number"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </label>
    </article>
  )
}

function BoilingVerdict({ celsius }) {
  const isBoiling = celsius >= 100

  return (
    <article className="topic">
      <h3>Verdict</h3>
      <p className={isBoiling ? 'cond-ok' : 'cond-off'}>
        {isBoiling
          ? 'Water would boil at this temperature.'
          : 'Not boiling yet.'}
      </p>
    </article>
  )
}

function toCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9
}

function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32
}

export default function Case08LiftingState() {
  // Lifted state: one source of truth for both inputs + verdict
  const [celsius, setCelsius] = useState(60)

  function handleCelsiusChange(next) {
    setCelsius(next)
  }

  function handleFahrenheitChange(next) {
    setCelsius(toCelsius(next))
  }

  const fahrenheit = Math.round(toFahrenheit(celsius) * 10) / 10

  return (
    <section className="case">
      <p className="case-label">Case 08</p>
      <h2>Lifting state</h2>
      <p className="case-lead">
        Both inputs and the verdict share one temperature. State lives in the
        parent; children only receive props.
      </p>

      <div className="topic-list">
        <TemperatureInput
          label="Celsius"
          value={celsius}
          onChange={handleCelsiusChange}
        />
        <TemperatureInput
          label="Fahrenheit"
          value={fahrenheit}
          onChange={handleFahrenheitChange}
        />
        <BoilingVerdict celsius={celsius} />
      </div>

      <p className="case-note">
        Open <code>src/cases/Case08LiftingState.jsx</code> — change either
        input; both stay in sync because <code>celsius</code> is owned above
        them.
      </p>
    </section>
  )
}
