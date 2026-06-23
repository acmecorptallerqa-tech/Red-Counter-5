# Red Counter 2

A production-ready, browser-based counter application built with pure HTML, CSS, and vanilla JavaScript, structured using **Clean Architecture** principles.

---

## Description

Red Counter 2 is a sleek, minimal counter application with a bold red aesthetic. It supports incrementing, decrementing, and resetting a counter value, with a configurable minimum/maximum boundary enforced at the domain level. The project demonstrates how Clean Architecture can be applied even in a simple frontend project — keeping business rules isolated from UI concerns.

---

## Features

- Increment, decrement, and reset counter
- Configurable min/max counter bounds (enforced in the domain)
- Persistent counter state via `localStorage`
- Accessible, keyboard-navigable UI
- Fully responsive layout
- Zero external dependencies

---

## Setup & Usage

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A local HTTP server (optional, but recommended)

### Running Locally

**Option 1 — Open directly:**
```bash
open index.html
# or just double-click index.html in your file manager
```

**Option 2 — Use a simple HTTP server (recommended):**
```bash
# Python 3
python3 -m http.server 8080

# Node.js (npx)
npx serve .

# Then open http://localhost:8080
```

### Linting & Formatting

```bash
# ESLint (requires Node.js)
npx eslint src/**/*.js

# Prettier
npx prettier --check .
npx prettier --write .
```

---

## Project Structure

```
red-counter-2/
├── index.html                        ← App shell / entry point
├── README.md
├── .gitignore
├── .eslintrc.json
├── .prettierrc
├── architecture.json                 ← Machine-readable layer rules
├── CLAUDE.md                         ← Global architecture contract
│
└── src/
    ├── domain/                       ← Business rules, entities, interfaces
    │   ├── entities/
    │   │   └── Counter.js
    │   ├── value-objects/
    │   │   └── CounterValue.js
    │   ├── repositories/
    │   │   └── ICounterRepository.js
    │   └── services/
    │       └── CounterDomainService.js
    │
    ├── application/                  ← Use cases & DTOs
    │   ├── dtos/
    │   │   ├── CounterInputDto.js
    │   │   └── CounterOutputDto.js
    │   └── use-cases/
    │       ├── IncrementCounterUseCase.js
    │       ├── DecrementCounterUseCase.js
    │       ├── ResetCounterUseCase.js
    │       └── GetCounterUseCase.js
    │
    ├── infrastructure/               ← Storage adapters
    │   └── repositories/
    │       └── LocalStorageCounterRepository.js
    │
    └── interfaces/                   ← UI controllers & entry point
        ├── controllers/
        │   └── CounterController.js
        └── app.js                    ← Wires everything together
```

---

## Clean Architecture Layers

### `src/domain/` — The Core
Contains **all business rules**. Has zero knowledge of the browser, storage, or UI.

- **Entities** (`Counter.js`) — The counter object with identity and lifecycle. Enforces invariants (e.g., bounds checking).
- **Value Objects** (`CounterValue.js`) — Immutable wrapper around a numeric counter value with equality-by-value semantics.
- **Repository Interfaces** (`ICounterRepository.js`) — Describes *what* persistence operations are needed, not *how* they work.
- **Domain Services** (`CounterDomainService.js`) — Logic that spans multiple entities or doesn't belong to a single entity.

### `src/application/` — Orchestration
Coordinates domain objects to fulfil use cases. Knows *what* to do, not *how*.

- **Use Cases** — One class per operation (`IncrementCounterUseCase`, `DecrementCounterUseCase`, etc.), each with a single `execute(dto)` method.
- **DTOs** — Plain data objects used as input/output contracts, decoupling the domain from the UI.

### `src/infrastructure/` — I/O Adapters
Implements the interfaces defined in the domain. All side-effects live here.

- **`LocalStorageCounterRepository.js`** — Fulfils `ICounterRepository` using the browser's `localStorage` API.

### `src/interfaces/` — Entry Points & Controllers
Translates user actions into use case calls, and use case results into DOM updates.

- **`CounterController.js`** — Thin controller: captures events → calls use case → updates the view. Contains **no business logic**.
- **`app.js`** — Composition root. Wires up all dependencies (DI by hand) and boots the application.

### Dependency Rule
```
interfaces → application → domain
infrastructure → application → domain
domain imports NOTHING from outside itself
```

---

## License

MIT
