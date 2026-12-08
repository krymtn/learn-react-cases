import { useState } from 'react'

/**
 * Case 05 — Lists & Keys
 *
 * Goals:
 * - Render lists with array.map(() => <Component />)
 * - Each sibling in a list needs a stable key
 * - Prefer unique ids as keys — not the array index when the list changes
 * - Keys help React match items across re-renders (add / remove / reorder)
 */

let nextId = 4

function TaskItem({ task, onRemove }) {
  return (
    <li className="task-item">
      <span>{task.text}</span>
      <button type="button" onClick={() => onRemove(task.id)}>
        Remove
      </button>
    </li>
  )
}

export default function Case05ListsAndKeys() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn map()' },
    { id: 2, text: 'Add stable keys' },
    { id: 3, text: 'Avoid index keys when list changes' },
  ])
  const [draft, setDraft] = useState('')

  function handleAdd(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    setTasks([...tasks, { id: nextId, text }])
    nextId += 1
    setDraft('')
  }

  function handleRemove(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  function handleReverse() {
    setTasks([...tasks].reverse())
  }

  return (
    <section className="case">
      <p className="case-label">Case 05</p>
      <h2>Lists &amp; Keys</h2>
      <p className="case-lead">
        Turn an array into UI with <code>map</code>. Give each item a stable{' '}
        <code>key</code> so React can track it when the list changes.
      </p>

      <article className="topic">
        <h3>Task list</h3>

        <form className="case-form" onSubmit={handleAdd}>
          <label htmlFor="case05-draft">
            New task
            <input
              id="case05-draft"
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type a task"
              autoComplete="off"
            />
          </label>
          <div className="case-actions">
            <button type="submit">Add</button>
            <button type="button" onClick={handleReverse}>
              Reverse order
            </button>
          </div>
        </form>

        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onRemove={handleRemove} />
          ))}
        </ul>

        {tasks.length === 0 ? (
          <p className="case-form-result">No tasks — add one above.</p>
        ) : (
          <p className="case-form-result">
            {tasks.length} task{tasks.length === 1 ? '' : 's'} · keys use{' '}
            <code>task.id</code>
          </p>
        )}
      </article>

      <p className="case-note">
        Open <code>src/cases/Case05ListsAndKeys.jsx</code> — add, remove, and
        reverse items. Keys stay on <code>task.id</code>, not the array index.
      </p>
    </section>
  )
}
