# Orion Audit Console — regras técnicas

- Frontend only: all data flows through `src/services/api.ts` (USE_MOCK toggle → `src/mocks/mockApi.ts`); never call fetch from components. Why: the real Node backend is out of scope and must be swappable via env.
- `src/types/audit.ts` mirrors the backend verbatim; never rename/retype. Why: contract parity with the runner.
- Styling uses only Design System tokens/classes; app layout classes live in `src/styles.css`. No Tailwind/shadcn. Why: the attached DS is plain CSS and is the single source of truth.
- Use `@/components/ui/Modal` (wrapper that owns showModal via its own ref) instead of importing the DS Modal directly. Why: guarantees the native dialog opens regardless of ref forwarding in dev tooling.
- Page chrome is the `AppShell` component wrapped per route, not a layout route. Why: `__root` must stay providers-only for canvas preview routes.
- Explorer filter state lives in the URL (comma-separated lists, `src/lib/search.ts`). Why: shareable triage links and studio prev/next ordering.
- Screenshot gestures use react-zoom-pan-pinch for drag/pinch and a native non-passive, delta-normalized exponential wheel adapter in viewerZoom. Why: the library's additive wheel scaling overreacts at fitted screenshot scales; cursor anchoring and resize fitting must remain stable.
- Two UIs (ADR-044): SD "modo simples" routes (`/`, `/rotinas`, `/rotinas/$id`, `/equipe`, `/configuracoes`) use `src/sd.css` (light, scoped to `.sd-app`) and `src/components/sd/`, never DS components or technical jargon/tags; the original technical screens live untouched under `/tecnico/*` (dark DS theme, `AppShell`). Why: Service Desk users must not see engine concepts.
- SD work is stored only via `/api/sd/*` (`routine_sd_updates`/`routine_sd_log`), never in `routine_steps.validated_text`. Why: the engine's `sync-supabase.ts` rewrites those columns on every re-audit.
- `src/types/sd.ts` re-exports `../api/_lib/sdCore.ts` (single source with the API); keep `server.fs.allow: [".."]` in `vite.config.ts`. Why: the dev server blocks files outside the Console root otherwise.
- Manager panel (ADR-045) lives at the unlisted `/admin` routes (`AdminShell`), never asks for a name and is not linked from the SD nav; it is read-only except the "Abrir no editor" link. Why: the PO follows the SD work without being logged as a collaborator.
