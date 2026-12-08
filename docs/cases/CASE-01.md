# Case 01 — JSX & Components

**Status:** Complete  



**Code:** `src/cases/Case01JsxAndComponents.jsx`  
**Wired in:** `src/App.jsx`

Use this page when explaining Case 01 to a lead engineer.

---

## Goal

Understand the smallest building blocks of React UI:

1. A **component** is a function that returns UI.
2. **JSX** is the HTML-like syntax that describes that UI.
3. Screens are built by **composing** small components.
4. In JSX: use `className` (not `class`), and put JS expressions inside `{ }`.

---

## What we built

| Piece | What it is |
|-------|------------|
| `Greeting` | Small component — holds a `name` and renders a hello line |
| `TopicCard` | Reusable card — receives `title` and `detail` (preview of props) |
| `Case01JsxAndComponents` | Case screen — composes `Greeting` + a list of `TopicCard`s |

**Data flow in this case (simple):**
```
Case01JsxAndComponents
  ├── Greeting          ← own local `name`
  └── topics.map → TopicCard(title, detail)
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case01JsxAndComponents.jsx` | New — Case 01 lesson UI |
| `src/App.jsx` | Imports and renders Case 01 inside the app shell |
| `src/App.css` / `src/index.css` | Simple layout styles for the learning shell |

Vite starter demo UI was replaced so the app shows the current case only.

---

## Concepts to explain

### Component
> “A component is a JavaScript function whose name starts with a capital letter and that returns JSX. React calls that function and puts the result on the screen.”

### JSX
> “JSX looks like HTML, but it’s JavaScript. The build tool turns it into `React.createElement` calls. That’s why we write `className` and wrap expressions in curly braces.”

### Composition
> “Instead of one huge function, we split UI into `Greeting` and `TopicCard`, then nest them. That’s how React apps stay readable as they grow.”

### `{ }` expressions
> “Anything inside `{ }` is JavaScript — a variable, a calculation, or a `.map()`. That’s how data gets into the markup.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` and open the app.
2. Point at the header (`react101`) vs the case body — shell vs lesson.
3. Open `Case01JsxAndComponents.jsx`.
4. Show `Greeting` — change `name`, save, show HMR update.
5. Show `TopicCard` used three times via `.map()` — same component, different data.
6. Mention: props are used lightly here; **Case 02** will focus on props properly.

**Closing line**
> “Case 01 proves I can define components, return JSX, and compose them. Next case is props — passing data from parent to child on purpose.”

---

## Check yourself

- [ ] I can point to where React mounts (`main.jsx` → `#root`).
- [ ] I can explain why `Greeting` is a component.
- [ ] I know why we use `className` instead of `class`.
- [ ] I can change the greeting name and see the UI update.
- [ ] I can describe composition in one sentence.

---

## Out of scope for this case

- Deep props rules (Case 02)
- State / `useState` (Case 03)
- Forms, effects, routing

---

## One-liner for the lead

> “Case 01 is JSX and components: functions that return UI, composed into one screen, with live reload so we can change markup and data and see it immediately.”
