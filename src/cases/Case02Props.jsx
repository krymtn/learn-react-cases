/**
 * Case 02 — Props
 *
 * Goals:
 * - Props are inputs a parent passes to a child
 * - The child reads props; it should not change them
 * - Same component + different props = different UI
 * - Destructure props for clarity: function UserCard({ name, role })
 */

function UserCard({ name, role, isActive }) {
  return (
    <article className="topic">
      <h3>{name}</h3>
      <p>
        {role}
        {isActive ? ' · active' : ' · inactive'}
      </p>
    </article>
  )
}

function TeamList({ title, members }) {
  return (
    <div>
      <p className="case-lead">{title}</p>
      <div className="topic-list">
        {members.map((member) => (
          <UserCard
            key={member.id}
            name={member.name}
            role={member.role}
            isActive={member.isActive}
          />
        ))}
      </div>
    </div>
  )
}

export default function Case02Props() {
  // Parent owns the data. Children only receive what they need.
  const frontendTeam = [
    { id: 1, name: 'Ada', role: 'UI engineer', isActive: false },
    { id: 2, name: 'Lin', role: 'Design systems', isActive: false },
    { id: 3, name: 'Sam', role: 'React learner', isActive: true },
  ]

  return (
    <section className="case">
      <p className="case-label">Case 02</p>
      <h2>Props</h2>
      <p className="case-lead">
        Parent passes data down. Child renders from those values.
      </p>

      <TeamList title="Frontend team" members={frontendTeam} />

      <p className="case-note">
        Open <code>src/cases/Case02Props.jsx</code> — change a{' '}
        <code>name</code> or <code>isActive</code> in <code>frontendTeam</code>{' '}
        and watch only that card update.
      </p>
    </section>
  )
}
