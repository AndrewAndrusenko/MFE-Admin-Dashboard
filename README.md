# remote-admin (MFE-Admin-Dashboard)

Remote microfrontend (Angular 20.3.25) built with `@angular-architects/native-federation`. Provides administrative user management and refresh token revocation UI, lazily loaded by `MFE-Shell` under `/admin`.

## Architectural Responsibilities

* **Federated Route Module:** Exposes `./routes` (`app.routes.ts`) consumed by `MFE-Shell` via `loadRemoteModule('remote-admin', './routes')`.
* **Route-Scoped State & Services:** Registers `ConfigService`, `AdminDataAPIService`, NgRx feature slices (`provideState`), and functional effects (`provideEffects`) at the route level so they stay isolated from `MFE-Shell`'s root injector and tear down cleanly when leaving `/admin`.
* **Runtime Config Resolution:** Loads `env.config.prod.json` via `import.meta.url` inside a route `resolve` guard before activating `AdminDashboardComponent`.
* **Star Topology Consumer:** Reads session state via `AUTH_SESSION` and dispatches notifications via `MFE_EVENT_BUS` from `@mfe/contracts`. Never calls `provideHttpClient()` or communicates directly with other remotes.

## Ports & Routing Topology

| Mode | URL / Path | Notes |
| :--- | :--- | :--- |
| **Federated (Local Dev)** | `http://localhost:4200/admin` | Loaded inside `MFE-Shell` (guarded by `authCanMatchGuard` + `roleCanMatchGuard(['admin'])`) |
| **Remote Dev Server** | `http://localhost:4212` | Serves `remoteEntry.json` and remote chunks (`serve-original` on port `4212`) |
| **Production Single-Origin** | `/remotes/admin/` | Served statically on port `5001` without SPA fallback |

## Key Project Structure

```text
src/
├── main.ts                                   # Initializes Native Federation (standalone dev only)
├── bootstrap.ts                              # Bootstraps AppComponent (standalone dev only)
├── app/
│   ├── app.component.ts                      # Minimal <router-outlet /> wrapper for :4212 standalone dev
│   ├── app.config.ts                         # Standalone root providers (ignored when loaded by MFE-Shell)
│   ├── app.routes.ts                         # Exposed ./routes with route-scoped providers, NgRx & resolve guard
│   ├── core/
│   │   └── services/
│   │       └── config.service.ts             # Loads env.config.prod.json via import.meta.url
│   └── features/
│       └── admin-dashboard/
│           ├── admin-dashboard.component.ts  # Main Admin UI (users CRUD & token revocation)
│           ├── data-access/
│           │   └── admin-data-api.service.ts # Admin REST API calls using MFE-Shell's HttpClient
│           └── ngrx/
│               ├── admin.reducer.ts          # usersDataFeature & tokenFeature slices
│               ├── admin-users.effects.ts    # User management side effects
│               └── admin-tokens.effects.ts   # Refresh token revocation side effects
public/
└── env.config.prod.json                      # Runtime API endpoints & UI timeouts
```

## Setup & Development

1. **Install dependencies** (ensure `@mfe/contracts` tarball version matches `MFE-Shell` and `remote-quotes`):

```bash
npm install
```

2. **Start the remote dev server** on port `4212`:

```bash
npm start
```

3. **Verify federation entry:** Confirm `http://localhost:4212/remoteEntry.json` is reachable and registered in `MFE-Shell/public/federation.manifest.json`.

## Native Federation Rules

* **Single NgRx Store:** Never call `provideStore()` inside `app.routes.ts`. `remote-admin` attaches its slices (`provideState`) to `MFE-Shell`'s root store (`provideStore()` is used only in `app.config.ts` for standalone `:4212` dev).
* **Single `HttpClient`:** Never call `provideHttpClient()` inside `app.routes.ts`; all API requests inherit `MFE-Shell`'s `HttpClient` and credential/error interceptors.
* **No `providedIn: 'root'` on Feature Services:** Keep `ConfigService` and `AdminDataAPIService` registered in `app.routes.ts` `providers` to avoid root injector collisions.

## Production Build

```bash
npm run build
```

Deploy `dist/browser/` to `/remotes/admin/` on the Node.js static server (`port 5001`) with `404` responses (no `index.html` fallback) for missing static assets.
