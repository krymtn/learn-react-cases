import Case14UseRef from './cases/Case14UseRef'
import './App.css'

/**
 * App shell — switches which learning case is visible.
 * Previous cases stay in src/cases/ for reference.
 */
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <p className="brand">learn-react-cases</p>
        <p className="tagline">React 102 — intermediate, one case at a time</p>
      </header>

      <main>
        <Case14UseRef />
      </main>
    </div>
  )
}

export default App
