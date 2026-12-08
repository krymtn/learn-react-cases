import { createContext, useContext, useState } from 'react'

/**
 * Case 11 — Context
 *
 * Goals:
 * - Context lets deep children read shared data without prop drilling
 * - createContext → Provider (value) → useContext in consumers
 * - Middle components don’t have to pass props they don’t use
 * - Use for app-wide concerns (theme, locale, current user) — not every piece of state
 */

const ThemeContext = createContext(null)

function useTheme() {
  const value = useContext(ThemeContext)
  if (value == null) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }
  return value
}

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  // data-theme drives CSS variables on this wrapper (see App.css)
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="theme-scope" data-theme={theme}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

/** Middle layer — no theme props. Context skips over it. */
function PanelShell({ children }) {
  return (
    <article className="topic">
      <h3>Theme via Context</h3>
      <p className="case-form-result">
        This shell does not receive or pass a <code>theme</code> prop.
      </p>
      {children}
    </article>
  )
}

function ThemeStatus() {
  const { theme } = useTheme()
  return (
    <p>
      Current theme:{' '}
      <strong className={theme === 'dark' ? 'cond-ok' : undefined}>
        {theme}
      </strong>
    </p>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="case-actions">
      <button type="button" onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'}
      </button>
    </div>
  )
}

const AuthContext = createContext(null)

function useAuth() {
  const value = useContext(AuthContext)
  if (value == null) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return value
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  function login(name) {
    setUser({ name })
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

function AuthToolbar() {
  // Middle component again — no auth props
  return (
    <article className="topic">
      <h3>Auth via Context</h3>
      <AuthGreeting />
      <AuthActions />
    </article>
  )
}

function AuthGreeting() {
  const { user } = useAuth()
  return (
    <p>
      {user ? (
        <>
          Signed in as <strong>{user.name}</strong>
        </>
      ) : (
        <span className="cond-off">Not signed in</span>
      )}
    </p>
  )
}

function AuthActions() {
  const { user, login, logout } = useAuth()

  if (user) {
    return (
      <div className="case-actions">
        <button type="button" onClick={logout}>
          Log out
        </button>
      </div>
    )
  }

  return (
    <div className="case-actions">
      <button type="button" onClick={() => login('Ada')}>
        Sign in as Ada
      </button>
    </div>
  )
}

export default function Case11Context() {
  return (
    <section className="case">
      <p className="case-label">Case 11 · React 102</p>
      <h2>Context</h2>
      <p className="case-lead">
        Share values with deep children without threading props through every
        middle component. Provider sets the value; <code>useContext</code> reads
        it.
      </p>

      <div className="topic-list">
        <ThemeProvider>
          <PanelShell>
            <ThemeStatus />
            <ThemeToggle />
          </PanelShell>
        </ThemeProvider>

        <AuthProvider>
          <AuthToolbar />
        </AuthProvider>
      </div>

      <p className="case-note">
        Open <code>src/cases/Case11Context.jsx</code> — Context sets{' '}
        <code>data-theme</code>; CSS in <code>App.css</code> swaps variables.{' '}
        <code>useTheme</code> / <code>useAuth</code> wrap <code>useContext</code>.
      </p>
    </section>
  )
}
