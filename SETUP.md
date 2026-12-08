# learn-react-cases — Setup & Talking Points for Lead Engineer

Use this doc when explaining the project to a lead engineer.  
Each section has: **what we did**, **why**, and **what to say**.

---

## 1. Goal of this repo

**What we did**  
Created a single React app (`learn-react-cases`) where we learn React **case by case** in one running application — Phase 1 (basics) then Phase 2 (intermediate).

**Why**  
One app keeps context. Concepts connect (components → state → effects → shared state → custom hooks → …) instead of jumping between disconnected demos.

**What to say**
> “We’re not shipping a product yet. This is a learning sandbox. Each case is a focused lesson inside the same Vite + React app, so I can practice and demo progress without resetting the project every time.”

---

## 2. Tooling choice: Vite + React

**What we did**
```bash
npm create vite@latest . -- --template react
npm install
```

**Why**
| Choice | Reason |
|--------|--------|
| **Vite** | Fast dev server, instant HMR, standard for modern React apps |
| **React 19** | Current stable React |
| **JSX (not TypeScript yet)** | Lower friction for learning basics first |
| **No Next.js / CRA** | CRA is deprecated; Next adds routing/SSR complexity we don’t need yet |

**What to say**
> “We scaffolded with Vite’s React template. It’s the current recommended starter: fast feedback loop, minimal config, and close to what teams use in real projects. We’ll add TypeScript later once the React mental model is solid.”

---

## 3. How the app boots (explain the entry chain)

```
index.html
   └── <div id="root">
         └── src/main.jsx   ← createRoot(...).render(<App />)
               └── src/App.jsx
                     └── cases/Case14... (current lesson)
```

**What each file does**

| File | Role |
|------|------|
| `index.html` | Only HTML page. Holds the empty `#root` mount point. |
| `src/main.jsx` | React entry. Mounts `<App />` into `#root`. |
| `src/App.jsx` | App shell. Switches which learning case is active. |
| `src/cases/` | One folder/file per lesson (Case 01, 02, …). |

**What to say**
> “React doesn’t own the whole page by default. Vite serves `index.html`, then `main.jsx` tells React to take over the `#root` div. From there everything is components.”

---

## 4. Run & verify

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local development with hot reload |
| `npm run build` | Production bundle |
| `npm run preview` | Serve the production build locally |

**What to say**
> “Dev mode uses HMR — edit a component, save, and the UI updates without a full refresh. That’s how we’ll iterate through each case.”

---

## 5. Learning plan (cases)

We advance one case at a time. Only one case is “active” in the UI; previous cases stay in the repo as reference.

Each finished case gets a lesson brief under `docs/cases/` (goal, demo script, what to say).

### Phase 1 — React 101 (basics)

| Case | Topic | Status | Lesson doc |
|------|-------|--------|------------|
| 01 | JSX & components | Complete | [docs/cases/CASE-01.md](./docs/cases/CASE-01.md) |
| 02 | Props | Complete | [docs/cases/CASE-02.md](./docs/cases/CASE-02.md) |
| 03 | State (`useState`) | Complete | [docs/cases/CASE-03.md](./docs/cases/CASE-03.md) |
| 04 | Events & forms | Complete | [docs/cases/CASE-04.md](./docs/cases/CASE-04.md) |
| 05 | Lists & keys | Complete | [docs/cases/CASE-05.md](./docs/cases/CASE-05.md) |
| 06 | Conditional rendering | Complete | [docs/cases/CASE-06.md](./docs/cases/CASE-06.md) |
| 07 | Side effects (`useEffect`) | Complete | [docs/cases/CASE-07.md](./docs/cases/CASE-07.md) |
| 08 | Lifting state / simple composition | Complete | [docs/cases/CASE-08.md](./docs/cases/CASE-08.md) |

### Phase 2 — React 102 (intermediate)

| Case | Topic | Status | Lesson doc |
|------|-------|--------|------------|
| 09 | Custom hooks | Complete | [docs/cases/CASE-09.md](./docs/cases/CASE-09.md) |
| 10 | `useReducer` | Complete | [docs/cases/CASE-10.md](./docs/cases/CASE-10.md) |
| 11 | Context | Complete | [docs/cases/CASE-11.md](./docs/cases/CASE-11.md) |
| 12 | React Router | Complete | [docs/cases/CASE-12.md](./docs/cases/CASE-12.md) |
| 13 | Data fetching + async UI | Complete | [docs/cases/CASE-13.md](./docs/cases/CASE-13.md) |
| 14 | Refs (`useRef`) | Active | [docs/cases/CASE-14.md](./docs/cases/CASE-14.md) |

**What to say**
> “Phase 2 closes with `useRef` — a DOM focus, an uncontrolled input, and a value that changes without re-rendering. Case 14 is active now.”

---

## 6. Folder conventions (keep it tidy)

```
learn-react-cases/
├── SETUP.md                 ← project briefing for lead reviews
├── README.md                ← how to run + case index
├── docs/
│   └── cases/
│       ├── CASE-01.md … CASE-08.md   ← Phase 1
│       ├── CASE-09.md … CASE-13.md
│       └── CASE-14.md                ← Phase 2 (active)
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx             ← bootstrap only
    ├── App.jsx              ← case switcher / shell
    ├── App.css
    ├── index.css
    └── cases/
        ├── Case01…Case08…   ← Phase 1 (reference)
        ├── Case09CustomHooks.jsx
        ├── Case10UseReducer.jsx
        ├── Case11Context.jsx
        ├── Case12ReactRouter.jsx
        ├── Case13DataFetching.jsx
        └── Case14UseRef.jsx
```

**Rules we follow**
- One concept per case file in `src/cases/`
- Matching lesson brief in `docs/cases/CASE-XX.md` when the case is done
- Comments in code explain *why*, not just *what*
- No extra libraries until a case needs them
- Keep styling simple so focus stays on React

**What to say**
> “Each case is isolated in `src/cases/`. `App.jsx` only decides which case to show. The `docs/cases/` notes are what I use when walking a lead through the lesson.”

---

## 7. How we’ll work case by case

1. Agree the next case topic  
2. Implement a small demo in `src/cases/`  
3. Wire it in `App.jsx`  
4. Run `npm run dev` and walk through the behavior  
5. Update the case table status in this file / README  
6. Move to the next case when the concept is clear  

**What to say**
> “I’m treating this like incremental PRs conceptually: small change, clear lesson, demo, then next. Happy to pause on any case if you want deeper questions.”

---

## 8. Out of scope (for now)

Be clear with the lead so expectations stay aligned:

- No real backend (stubs / public APIs when we fetch)  
- No Redux / Zustand until Context + reducer patterns are clear  
- No TypeScript until intermediate patterns click  
- No design-system polish — readability over visuals  

**What to say**
> “Phase 2 cases are in: custom hooks through refs. Global stores and TypeScript are still later.”

---

## 9. Quick checklist before a review

- [ ] `npm run dev` starts cleanly  
- [ ] Current case renders and matches the topic  
- [ ] I can explain: entry chain, component, JSX  
- [ ] I know what the *next* case unlocks  
- [ ] No unrelated refactors mixed into the lesson  

---

## 10. One-liner opener for the lead

> “This is `learn-react-cases` — one Vite app for React lessons by case. Phase 1 covered the basics; we’re on Case 14 (`useRef`) — DOM access and values that do not re-render.”
