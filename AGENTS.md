# Repository Guidelines

## Project Structure & Module Organization
- `app/`: UI and client/server routes (`routes/`, `components/`, `lib/`, `hooks/`, `styles/`). Route files map to URLs; params use `$` (e.g., `share.$shareId.tsx`, `dashboard/layout.tsx`, `dashboard/index.tsx`).
- `convex/`: Convex functions, schema, and generated types. Don’t edit `convex/_generated/`.
- `public/`: Static assets.  
- Config: `react-router.config.ts`, `vite.config.ts`, `tsconfig.json` (path alias `~/*` → `app/*`).
- Build output: `build/client/` (static) and `build/server/` (SSR).

## Build, Test, and Development Commands
- `npm run dev`: Start React Router dev server (HMR). Run Convex locally in another terminal.
- `npx convex dev`: Start Convex backend in dev mode (generates types).
- `npm run typecheck`: Generate route types and run TypeScript in strict mode.
- `npm run build`: Build client + server bundles.
- `npm run start`: Serve the built server (`react-router-serve ./build/server/index.js`).

## Coding Style & Naming Conventions
- Language: TypeScript (strict). Prefer 2‑space indentation, single quotes, trailing commas where reasonable.
- Components: PascalCase filenames in `app/components/*` (`MyWidget.tsx`). Functions/vars camelCase.
- Routes: Use file‑based patterns in `app/routes/` with `$` for params and `layout.tsx`/`index.tsx` where applicable.
- Convex: `.ts` modules in `convex/` exporting queries/mutations/actions; keep server logic there.
- Styling: Tailwind CSS v4; prefer utility classes over ad‑hoc CSS. Keep shared styles in `app/app.css`.

## Testing Guidelines
- Automated tests are not configured yet. Contributions adding Vitest + React Testing Library are welcome.
- Suggested pattern: colocate tests or use `__tests__/`, name files `*.test.ts(x)`. Add `npm test` and CI later.

## Commit & Pull Request Guidelines
- Commits: Imperative, concise subject (≤72 chars). Example: `feat(dashboard): add project filters`. Reference issues (`Fixes #123`).
- PRs: Clear description, screenshots/GIFs for UI, steps to reproduce/test, notes on env vars or schema changes. Keep diffs focused and pass `npm run typecheck`.

## Security & Configuration Tips
- Never commit secrets. Use `.env.local`; mirror keys in `.env.example` when adding new ones.
- Set sensitive Convex vars (e.g., `OPENAI_API_KEY`, `ELEVENLABS_API_KEY`) in the Convex dashboard.
- Avoid editing generated files; prefer typed imports (`~/*`) and verify builds locally before pushing.
