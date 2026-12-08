# Case 02 — Props

**Status:** Complete  



**Code:** `src/cases/Case02Props.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 01 — JSX & Components](./CASE-01.md)

Use this page when explaining Case 02 to a lead engineer.

---

## Goal

Understand how data moves from parent → child:

1. **Props** are inputs passed into a component (like function arguments).
2. The **parent owns the data**; the child only reads what it receives.
3. The **same component** with different props renders different UI.
4. Prefer **destructuring** props in the function signature for clarity.

---

## What we built

| Piece | What it is |
|-------|------------|
| `UserCard` | Child — receives `name`, `role`, `isActive` and renders one person |
| `TeamList` | Middle parent — receives `title` + `members`, maps to `UserCard`s |
| `Case02Props` | Case screen — owns `frontendTeam` data and passes it down |

**Data flow:**
```
Case02Props
  └── owns frontendTeam[]
        └── TeamList(title, members)
              └── UserCard(name, role, isActive)  × N
```

One-way data flow: **down only**. Children do not push changes back up in this case.

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case02Props.jsx` | New — Case 02 lesson UI |
| `src/App.jsx` | Active case switched from 01 → 02 |
| `docs/cases/CASE-02.md` | This lesson brief |
| `docs/cases/CASE-01.md` | Status → Complete |

Case 01 code stays in the repo for reference; it is just not the active screen.

---

## Concepts to explain

### Props = function arguments for UI
> “When I write `<UserCard name="Ada" role="UI engineer" />`, React calls `UserCard` with an object of those values. Props are how a parent configures a child.”

### Parent owns the data
> “`frontendTeam` lives in `Case02Props`. `UserCard` doesn’t fetch or invent that data — it only displays what it was given. That keeps a single source of truth.”

### Read-only
> “A child should treat props as read-only. If we need the UI to change later, the parent updates its data and passes new props. That’s Case 03 territory with state.”

### Reuse through props
> “One `UserCard` component, three different people — same markup shape, different props. That’s the point of reusable components.”

### Destructuring
> “`function UserCard({ name, role, isActive })` pulls fields off the props object so the JSX stays readable.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 02 should be on screen.
2. Show the tree: case owns array → `TeamList` → `UserCard`.
3. Open `Case02Props.jsx`, change Ada’s `name` or flip `isActive` — save, show HMR.
4. Point at `UserCard` — same component used three times, different props each time.
5. Contrast with Case 01: there we *built* components; here we focus on **passing data into** them.
6. Tease next: “If the user clicks to toggle active, we’ll need state — Case 03.”

**Closing line**
> “Case 02 proves props: parent-owned data flows down, children render from inputs, and reuse comes from the same component with different props.”

---

## Check yourself

- [ ] I can explain props as “arguments for a component.”
- [ ] I can point to where data is owned vs only displayed.
- [ ] I know children should not mutate props.
- [ ] I can change team data in the parent and see cards update.
- [ ] I can say why we destructure props.

---

## Out of scope for this case

- Updating UI from user clicks (`useState` — Case 03)
- Forms and controlled inputs (Case 04)
- Deep lists/keys theory (Case 05 — we use `key` here but don’t focus on it)
- Context / global state

---

## One-liner for the lead

> “Case 02 is props: the parent owns the team data, passes it down through `TeamList` into `UserCard`, and the same child component renders differently based on what it receives.”
