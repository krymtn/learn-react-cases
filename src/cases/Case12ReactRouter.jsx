import { useState } from 'react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom'

/**
 * Case 12 — React Router
 *
 * Goals:
 * - One HTML page can show different screens based on the URL
 * - <Link> / <NavLink> change the URL without a full reload
 * - <Routes> + <Route> pick which component to render
 * - useParams reads dynamic segments (:name)
 * - <Navigate> sends the user elsewhere (e.g. protected page → login)
 */

function HomePage() {
  return (
    <article className="topic">
      <h3>Home</h3>
      <p>
        The URL is <code>/</code>. React swapped this view in place — the
        browser did not reload the whole app.
      </p>
    </article>
  )
}

function AboutPage() {
  return (
    <article className="topic">
      <h3>About</h3>
      <p>
        Same app shell, different route. The header above stays mounted;
        only this panel changes.
      </p>
    </article>
  )
}

function UserPage() {
  const { name } = useParams()

  return (
    <article className="topic">
      <h3>User</h3>
      <p>
        <code>useParams()</code> read <code>:name</code> from the URL →{' '}
        <strong>{name}</strong>
      </p>
      <p className="case-form-result">
        Try <Link to="/users/lin">/users/lin</Link> — same component, new
        param.
      </p>
    </article>
  )
}

function LoginPage({ user, onLogin, onLogout }) {
  const navigate = useNavigate()

  if (user) {
    return (
      <article className="topic">
        <h3>Login</h3>
        <p className="cond-ok">Signed in as {user}.</p>
        <div className="case-actions">
          <button
            type="button"
            onClick={() => {
              onLogout()
            }}
          >
            Log out
          </button>
          <Link to="/dashboard">Open dashboard</Link>
        </div>
      </article>
    )
  }

  return (
    <article className="topic">
      <h3>Login</h3>
      <p>Demo only — no server. Signing in stores a name in React state.</p>
      <div className="case-actions">
        <button
          type="button"
          onClick={() => {
            onLogin('Ada')
            navigate('/dashboard')
          }}
        >
          Sign in as Ada
        </button>
      </div>
    </article>
  )
}

function DashboardPage({ user }) {
  return (
    <article className="topic">
      <h3>Dashboard</h3>
      <p className="cond-ok">Welcome, {user}. This route is protected.</p>
      <p className="case-form-result">
        Log out, then open <code>/dashboard</code> again — you get sent to
        login.
      </p>
    </article>
  )
}

/** If there is no user, replace this URL with /login. */
function RequireUser({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />
  }
  return children
}

function NotFoundPage() {
  return (
    <article className="topic">
      <h3>Not found</h3>
      <p>
        No route matched. <Link to="/">Back home</Link>
      </p>
    </article>
  )
}

export default function Case12ReactRouter() {
  const [user, setUser] = useState(null)

  return (
    <section className="case">
      <p className="case-label">Case 12 · React 102</p>
      <h2>React Router</h2>
      <p className="case-lead">
        The URL picks the screen. <code>NavLink</code> changes it;{' '}
        <code>Routes</code> renders the match. A protected route uses{' '}
        <code>Navigate</code> when you are signed out.
      </p>

      <BrowserRouter>
        <nav className="case-nav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/users/ada">User</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/users/:name" element={<UserPage />} />
          <Route
            path="/login"
            element={
              <LoginPage
                user={user}
                onLogin={setUser}
                onLogout={() => setUser(null)}
              />
            }
          />
          <Route
            path="/dashboard"
            element={
              <RequireUser user={user}>
                <DashboardPage user={user} />
              </RequireUser>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>

      <p className="case-note">
        Open <code>src/cases/Case12ReactRouter.jsx</code> — watch the address
        bar as you click. <code>RequireUser</code> is why Dashboard redirects
        when <code>user</code> is null.
      </p>
    </section>
  )
}
