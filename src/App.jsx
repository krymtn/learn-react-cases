import Case08LiftingState from './cases/Case08LiftingState'
import './App.css'

/**
 * App shell — switches which learning case is visible.
 * Previous cases stay in src/cases/ for reference.
 */
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <p className="brand">react101</p>
        <p className="tagline">Learn React basics, one case at a time</p>
      </header>

      <main>
        <Case08LiftingState />
      </main>
    </div>
  )
}

export default App
