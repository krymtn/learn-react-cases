# Case 04 — Events & Forms

**Status:** Complete  

**Code:** `src/cases/Case04EventsAndForms.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 03 — State](./CASE-03.md)

Use this page when explaining Case 04 to a lead engineer.

---

## Goal

Connect user interaction to state:

1. React event props are **camelCase**: `onClick`, `onChange`, `onSubmit`.
2. A **handler** is a function you pass to those props.
3. A **controlled input** uses `value={state}` + `onChange` → `setState`.
4. On submit, call **`event.preventDefault()`** so the page doesn’t reload.

---

## What we built

| Piece | What it is |
|-------|------------|
| `ClickDemo` | Buttons with `onClick` handlers that update a message |
| `NameForm` | Controlled text input + `onSubmit` that keeps the last submitted value |
| `Case04EventsAndForms` | Case screen composing both demos |

**Data / event flow (form):**
```
input keystroke
  → onChange(event)
  → setName(event.target.value)
  → re-render (input value + “Live” line stay in sync)

form submit
  → onSubmit(event)
  → event.preventDefault()
  → setSubmitted(name)
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case04EventsAndForms.jsx` | New — Case 04 lesson UI |
| `src/App.jsx` | Active case switched from 03 → 04 |
| `src/App.css` | Form field styles |
| `docs/cases/CASE-04.md` | This lesson brief |
| `docs/cases/CASE-03.md` | Status → Complete |

---

## Concepts to explain

### Events as props
> “In the DOM you’d use `onclick`. In React it’s `onClick={handler}` — a prop whose value is a function. React wires the browser event to that function.”

### Pass the function, don’t call it
> “Write `onClick={handleSave}`, not `onClick={handleSave()}`. Passing `handleSave()` would run it during render; we want it to run when the user clicks.”

### Controlled input
> “React state is the source of truth for the field. `value={name}` shows state; `onChange` writes back into state. That’s why the input and the ‘Live’ line always match.”

### preventDefault on submit
> “A normal HTML form navigates/reloads. `event.preventDefault()` keeps us in the SPA so we can handle the data in React instead.”

### htmlFor
> “In JSX, `for` becomes `htmlFor` on labels — same idea as `class` → `className`.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 04 on screen.
2. Click **Save** / **Clear** — show handlers updating message state.
3. Type in the name field — show “Live” updating on every keystroke.
4. Open the file: point at `value={name}` and `onChange={handleChange}`.
5. Submit the form — show “Last submit” update and that the page did **not** reload.
6. Tease next: “Case 05 — lists & keys, when you’re rendering many items from arrays.”

**Closing line**
> “Case 04 proves events and controlled forms: handlers respond to user actions, and input state stays the single source of truth.”

---

## Check yourself

- [ ] I know React uses `onClick` / `onChange`, not lowercase HTML attributes.
- [ ] I pass the handler function, I don’t invoke it in JSX.
- [ ] I can explain what makes an input “controlled.”
- [ ] I use `preventDefault` on form submit.
- [ ] I know why `htmlFor` is used instead of `for`.
- [ ] I know why `console.log(name)` right after `setName` shows the old value.
- [ ] I know why a render-body `console.log` can print twice in dev.
- [ ] I can explain `name.trim() || '(empty)'`.

---

## FAQ — questions from practice

### Why doesn’t `console.log('name', name)` show the new value after `setName`?

Common code:

```js
function handleChange(event) {
  setName(event.target.value)
  console.log('name', name) // still the OLD value
}
```

`setName(...)` does **not** update `name` immediately. It schedules a re-render; `name` only becomes the new value on the **next** render.

So if you type `a`:
- `event.target.value` → `"a"`
- `name` in that same function → still `""`

Logs look one keystroke behind (or empty on the first character).

**Log the new value instead:**

```js
function handleChange(event) {
  const nextName = event.target.value
  setName(nextName)
  console.log('name', nextName)
}
```

Also: React `console.log` appears in the **browser DevTools Console**, not in the `npm run dev` terminal.

---

### Why does `console.log` before `return` print twice?

Example:

```js
function NameForm() {
  const [name, setName] = useState('')
  console.log('name---', name) // runs every render
  return ( ... )
}
```

Two reasons it feels “duplicated”:

1. **It runs on every render** — each keystroke re-renders, so you get a new log each time.
2. **React Strict Mode (development only)** — in `main.jsx` the app is wrapped in `<StrictMode>`. In React 18+ **dev**, Strict Mode intentionally renders components **twice** to surface unsafe side effects. So one update can produce **two identical logs**.

| Environment | Behavior |
|-------------|----------|
| Dev + `StrictMode` | Double render / duplicate logs — normal |
| Production build | No Strict Mode double-invoke |

Don’t put real side effects (API calls, writing storage, etc.) directly in the render body. Logging for learning is fine; the double print is Strict Mode, not state updating twice.

---

### What is the purpose of `event.preventDefault()`? / `event.preventDefault()` amacı nedir?

It cancels the browser’s **default** action for that event.

On form **Submit**, the browser normally:
1. Submits the form
2. **Reloads** the page / navigates to a new URL

In a React SPA we don’t want that — we handle the data in state ourselves:

```js
function handleSubmit(event) {
  event.preventDefault() // stop page reload
  setSubmitted(name.trim() || '(empty)')
}
```

**Short version:** stop the “reload the page” default so your React handler can run instead.

Same idea elsewhere (e.g. `preventDefault` on a link click → don’t navigate). In Case 04 the main use is **form submit**.

---

### How does `setSubmitted(name.trim() || '(empty)')` work? / Bu nasıl çalışıyor?

Two steps: build a value, then write it into state.

**1. `name.trim()`** — removes leading/trailing spaces.

| `name` | `name.trim()` |
|--------|----------------|
| `"Ada"` | `"Ada"` |
| `"  Ada  "` | `"Ada"` |
| `"   "` | `""` (empty string) |
| `""` | `""` |

**2. `... || '(empty)'`** — JavaScript `||` means:
- If the left side is **truthy** → use it
- If the left side is **falsy** → use the right side

Empty string `""` is falsy.

| `name.trim()` | Result passed to `setSubmitted` |
|---------------|----------------------------------|
| `"Ada"` | `"Ada"` |
| `""` | `"(empty)"` |

**3. `setSubmitted(...)`** — stores that result in `submitted` state → “Last submit” in the UI updates.

**In one sentence:** trim the name; if nothing useful is left, save `'(empty)'` instead.

---

## Out of scope for this case

- Uncontrolled inputs / refs (`useRef`)
- Form libraries (Formik, React Hook Form, etc.)
- Validation schemas
- Lists of dynamic fields (Case 05 builds list fluency first)

---

## One-liner for the lead

> “Case 04 is events and controlled forms: `onClick`/`onChange`/`onSubmit` handlers update state, and the text input’s value is driven by React state so the UI stays in sync.”
