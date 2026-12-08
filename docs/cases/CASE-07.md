# Case 07 — Side effects (`useEffect`)

**Status:** Complete  

**Code:** `src/cases/Case07UseEffect.jsx`  
**Wired in:** `src/App.jsx`  
**Builds on:** [Case 06 — Conditional Rendering](./CASE-06.md)

Use this page when explaining Case 07 to a lead engineer.

---

## Goal

Understand work that happens **after** render, outside pure UI:

1. **`useEffect(fn, deps)`** runs after React paints.
2. **`[]`** — run on mount (dev Strict Mode may run twice).
3. **`[value]`** — re-run when `value` changes.
4. **Cleanup** `return () => { … }` undoes timers/subscriptions/title, etc.

---

## What we built

| Piece | What it shows |
|-------|----------------|
| `DocumentTitleEffect` | Sync `document.title` when `title` prop changes + cleanup |
| `Clock` | `setInterval` while running; `clearInterval` on pause/unmount |
| `Case07UseEffect` | Controls title text + composes both demos |

**Effect lifecycle (clock):**
```
isRunning true
  → effect runs → setInterval
isRunning false (or deps change / unmount)
  → cleanup → clearInterval
  → (if still running) effect runs again
```

---

## What changed in the project

| File | Change |
|------|--------|
| `src/cases/Case07UseEffect.jsx` | New — Case 07 lesson UI |
| `src/App.jsx` | Active case switched from 06 → 07 |
| `docs/cases/CASE-07.md` | This lesson brief |
| `docs/cases/CASE-06.md` | Status → Complete |

---

## Concepts to explain

### Render vs effect
> “The component function should compute UI from props/state. Talking to the browser tab title or starting a timer is a side effect — that belongs in `useEffect`, after paint.”

### Dependency array
> “React re-runs the effect when a dependency changes. `[title]` means: keep the title in sync whenever `title` changes. Forget a dependency and you get stale bugs.”

### Cleanup
> “Before the effect re-runs, or when the component unmounts, React calls the cleanup function. That’s how we clear intervals so we don’t leak timers.”

### Strict Mode in dev
> “In development, Strict Mode may mount → cleanup → mount again on purpose. Seeing effects twice in dev is normal; production won’t double-invoke that way.”

---

## Demo script (2–3 minutes)

1. Run `npm run dev` — Case 07 on screen.
2. Change the title input — show the browser tab title update.
3. Open the file: point at `useEffect` + cleanup restoring `document.title`.
4. Watch the clock tick; click **Pause** — ticks stop (cleanup cleared the interval).
5. **Resume** — new interval starts.
6. Tease next: “Case 08 — lifting state so siblings can share data.”

**Closing line**
> “Case 07 proves `useEffect`: after render we sync with the outside world, re-run when deps change, and clean up timers and title changes.”

---

## Check yourself

- [ ] I know effects run after paint, not during render.
- [ ] I can explain what the dependency array controls.
- [ ] I can write a cleanup that clears an interval.
- [ ] I know why title sync belongs in an effect, not in the render body.
- [ ] I expect possible double-invoke in Strict Mode (dev only).
- [ ] I know cleanup runs when deps change (e.g. each title keystroke) and on unmount.
- [ ] I know why restoring `previous` is different from setting `document.title = ''`.

---

## FAQ — questions from practice

### How does `useEffect` work in plain words? / Effect nasıl çalışıyor?

React has two moments:

1. **Render** → draw the UI (`return ...`)
2. **Effect** → after paint, do outside work (`useEffect`)

```js
useEffect(() => {
  // run after render
  return () => {
    // cleanup: before next effect, or on unmount
  }
}, [deps])
```

| Piece | Meaning |
|-------|---------|
| Effect body | Runs **after** the screen updates |
| Re-runs when | Something in `[deps]` **changes** |
| Cleanup | Runs **before** the next effect, or when the component unmounts |

**Clock version (clearest mental model):**

```text
isRunning = true  → effect → setInterval starts
isRunning = false → cleanup → clearInterval (stops)
isRunning = true  → effect → new setInterval
```

**One line:** after UI paints, do the outside job; when deps change, undo the old job first, then do the new one.

---

### Where is the title `<form>`?

In `src/cases/Case07UseEffect.jsx` (inside `Case07UseEffect`), roughly:

```js
<form
  className="case-form"
  style={{ marginBottom: '1rem' }}
  onSubmit={(event) => event.preventDefault()}
>
```

It only holds the controlled input. `preventDefault` stops Enter from reloading the page. The tab title update happens in `DocumentTitleEffect` via `useEffect`.

---

### How does the title effect work?

```js
useEffect(() => {
  const previous = document.title
  document.title = title

  return () => {
    document.title = previous
  }
}, [title])
```

1. Save the current tab title as `previous`
2. Set `document.title = title`
3. On cleanup: put `previous` back
4. `[title]` → do this again whenever `title` changes

**Timeline**

```text
title: "Case 07 · react101"
  → effect: save original, write "Case 07 · react101"

title: "Case 07 · Ada"
  → cleanup: restore previous
  → effect: save current, write "Case 07 · Ada"

leave Case 07 (unmount)
  → cleanup: restore previous
```

---

### When I type "Ada", doesn’t `previous` change too? / Ada yazınca previous değişmiyor mu?

Yes — a **new** `previous` is created in the **new** effect run. But it is usually **not** `"Case 07 · Ada"`.

Order when `title` changes:

1. **Old cleanup runs first** → restores the old `previous` (often the original page title)
2. **New effect runs** → `const previous = document.title` reads that restored value
3. Then writes the new `title`

```text
First effect:  previous = original,  tab → "… react101"
Type Ada:      cleanup → original
New effect:    previous = original,  tab → "… Ada"
```

So `previous` is recalculated, but because cleanup runs first, it typically captures the **original** tab title again — not the string you just typed.

Without cleanup, the next `previous` would become `"Case 07 · react101"`, and unmount would restore that instead of the real original.

---

### I set cleanup to `document.title = ''` and it looked the same — why?

While you stay on Case 07 and type:

1. Cleanup → tab becomes `''` (briefly)
2. New effect → immediately sets `document.title = title` again

The **final** thing you see is still the new title — so it feels identical.

| Situation | `document.title = previous` | `document.title = ''` |
|-----------|----------------------------|------------------------|
| Typing on Case 07 | Ends on new title | Ends on new title *(looks same)* |
| Leave Case 07 (unmount) | Restores original title | Tab stays **empty** / wrong |
| Between keystrokes | May flash original | May flash empty |

**Try it:** change the title, switch `App.jsx` back to Case 06, look at the browser tab.

`previous` = undo what this effect changed.  
`''` = always wipe — not a real restore.

---

### Does cleanup run every time I type? / Her yazdığımda mı tetikleniyor?

**Yes, in this example** — because deps are `[title]`, and `title` changes on (almost) every keystroke.

```text
Keypress
  → name state updates
  → title prop updates
  → [title] changed
  → 1) cleanup (old effect)
  → 2) new effect
```

| When does cleanup run? | In this case |
|------------------------|--------------|
| When `title` changes | Yes — basically each key |
| When clock `isRunning` changes | On Pause / Resume |
| When leaving the case (unmount) | Yes — one last time |

Cleanup is **not** “every render”. It runs when the **effect’s dependency changes** (or on unmount).

---

## Out of scope for this case

- Data fetching libraries / Suspense
- `useLayoutEffect`
- Global state stores
- Lifting state across siblings (Case 08)

---

## One-liner for the lead

> “Case 07 is `useEffect`: we sync the document title from state and run a clock with `setInterval`, both with proper cleanup when deps change or the UI pauses.”
