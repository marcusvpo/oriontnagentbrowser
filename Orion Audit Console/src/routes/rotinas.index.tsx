import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronRight, Search, X } from "lucide-react";
import { SdShell } from "@/components/sd/SdShell";
import { LoadError } from "@/components/sd/LoadError";
import { Card, ProgressBar, Skel, StatusPill, VerdictChip } from "@/components/sd/bits";
import { useSdRotinas } from "@/hooks/useSd";
import { useCollaboratorName } from "@/lib/identity";
import { fold, fullDate, moduloNome, SD_STATUS, SD_STATUS_ORDER, timeAgo } from "@/lib/sdLabels";
import { nameKey, type SdRoutineItem, type SdStatus } from "@/types/sd";

/** Agrupa as verificações automáticas em 3 perguntas simples. */
const ACHADOS = {
  manual: { label: "Manual desatualizado", match: (r: SdRoutineItem) => r.statusAuditoria === "atualizacao_editorial" },
  testar: {
    label: "Não foi possível testar tudo",
    match: (r: SdRoutineItem) =>
      ["dependencia_cruzada_rotina", "dependencia_dados_banco", "comunicacao_externa", "nao_auditada"].includes(r.statusAuditoria),
  },
  ok: {
    label: "Sem diferenças ou ajustes pequenos",
    match: (r: SdRoutineItem) => r.statusAuditoria === "validado_inalterado" || r.statusAuditoria === "validado_com_ajustes",
  },
} as const;
type Achado = keyof typeof ACHADOS;

interface RotinasSearch {
  q?: string;
  status?: SdStatus;
  modulo?: string;
  achado?: Achado;
  pessoa?: string;
}

export const Route = createFileRoute("/rotinas/")({
  head: () => ({ meta: [{ title: "Rotinas · Orion Rotinas" }] }),
  validateSearch: (s: Record<string, unknown>): RotinasSearch => ({
    q: typeof s.q === "string" && s.q ? s.q : undefined,
    status: SD_STATUS_ORDER.includes(s.status as SdStatus) ? (s.status as SdStatus) : undefined,
    modulo: typeof s.modulo === "string" && s.modulo ? s.modulo : undefined,
    achado: typeof s.achado === "string" && s.achado in ACHADOS ? (s.achado as Achado) : undefined,
    pessoa: typeof s.pessoa === "string" && s.pessoa ? s.pessoa : undefined,
  }),
  component: Rotinas,
});

const natural = (a: string, b: string) => a.localeCompare(b, "pt-BR", { numeric: true });

function Rotinas() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/rotinas/" });
  const { data, isLoading, error, refetch } = useSdRotinas();
  const [name] = useCollaboratorName();
  const [openMods, setOpenMods] = useState<Set<string>>(new Set());
  const set = (patch: Partial<RotinasSearch>) =>
    navigate({ search: (prev: RotinasSearch) => ({ ...prev, ...patch }), replace: true });

  const all = data?.rotinas ?? [];

  // filtros que não dependem do status (contagens das abas)
  const base = useMemo(() => {
    const q = fold(search.q ?? "").trim();
    return all.filter((r) => {
      if (search.modulo && r.modulo !== search.modulo) return false;
      if (search.achado && !ACHADOS[search.achado].match(r)) return false;
      if (search.pessoa && !r.colaboradores.some((c) => nameKey(c) === nameKey(search.pessoa!))) return false;
      if (q && !fold(`${r.titulo} ${r.id} ${moduloNome(r.modulo)}`).includes(q)) return false;
      return true;
    });
  }, [all, search.q, search.modulo, search.achado, search.pessoa]);

  const counts = useMemo(() => {
    const c = { a_atualizar: 0, em_andamento: 0, atualizada: 0 } as Record<SdStatus, number>;
    for (const r of base) c[r.sdStatus]++;
    return c;
  }, [base]);

  const rows = useMemo(() => (search.status ? base.filter((r) => r.sdStatus === search.status) : base), [base, search.status]);

  const groups = useMemo(() => {
    const m = new Map<string, SdRoutineItem[]>();
    for (const r of rows) m.set(r.modulo, [...(m.get(r.modulo) ?? []), r]);
    // progresso do módulo considera todas as rotinas dele, não só as filtradas
    const full = new Map<string, { total: number; done: number; doing: number }>();
    for (const r of all) {
      const e = full.get(r.modulo) ?? { total: 0, done: 0, doing: 0 };
      e.total++;
      if (r.sdStatus === "atualizada") e.done++;
      if (r.sdStatus === "em_andamento") e.doing++;
      full.set(r.modulo, e);
    }
    return [...m.entries()]
      .map(([modulo, list]) => ({ modulo, list: list.sort((a, b) => natural(a.id, b.id)), prog: full.get(modulo)! }))
      .sort((a, b) => moduloNome(a.modulo).localeCompare(moduloNome(b.modulo), "pt-BR"));
  }, [rows, all]);

  const narrowed = Boolean(search.q || search.modulo || search.pessoa || groups.length === 1);
  const isOpen = (m: string) => narrowed || openMods.has(m);
  const toggle = (m: string) =>
    setOpenMods((s) => {
      const n = new Set(s);
      if (n.has(m)) n.delete(m);
      else n.add(m);
      return n;
    });

  const modulos = useMemo(
    () => [...new Set(all.map((r) => r.modulo))].sort((a, b) => moduloNome(a).localeCompare(moduloNome(b), "pt-BR")),
    [all],
  );
  const hasFilters = Boolean(search.q || search.modulo || search.achado || search.pessoa || search.status);

  return (
    <SdShell>
      <div className="sd-stack-lg">
        <div className="sd-stack-sm">
          <h1 className="sd-h1">Rotinas</h1>
          <p className="sd-sub">Escolha um módulo, abra a rotina e compare com o manual original.</p>
        </div>

        <div className="sd-stack">
          <div className="sd-tabs" role="group" aria-label="Filtrar por status">
            <button type="button" aria-pressed={!search.status} onClick={() => set({ status: undefined })}>
              Todas <span className="n">{base.length}</span>
            </button>
            {SD_STATUS_ORDER.map((s) => (
              <button key={s} type="button" aria-pressed={search.status === s} onClick={() => set({ status: s })}>
                {SD_STATUS[s].label} <span className="n">{counts[s]}</span>
              </button>
            ))}
          </div>

          <div className="sd-row">
            <label className="sd-search">
              <Search size={16} aria-hidden />
              <input
                className="sd-input"
                placeholder="Buscar pelo nome da rotina…"
                value={search.q ?? ""}
                onChange={(e) => set({ q: e.target.value || undefined })}
                aria-label="Buscar rotina"
              />
            </label>
            <select
              className="sd-select"
              style={{ width: 200 }}
              value={search.modulo ?? ""}
              onChange={(e) => set({ modulo: e.target.value || undefined })}
              aria-label="Módulo"
            >
              <option value="">Todos os módulos</option>
              {modulos.map((m) => (
                <option key={m} value={m}>{moduloNome(m)}</option>
              ))}
            </select>
            <select
              className="sd-select"
              style={{ width: 290 }}
              value={search.achado ?? ""}
              onChange={(e) => set({ achado: (e.target.value || undefined) as Achado | undefined })}
              aria-label="O que a verificação automática encontrou"
            >
              <option value="">Qualquer resultado da verificação</option>
              {(Object.keys(ACHADOS) as Achado[]).map((k) => (
                <option key={k} value={k}>{ACHADOS[k].label}</option>
              ))}
            </select>
          </div>

          {(search.pessoa || hasFilters) && (
            <div className="sd-row">
              {search.pessoa && (
                <button type="button" className="sd-chip sd-chip--info" style={{ border: 0, cursor: "pointer" }} onClick={() => set({ pessoa: undefined })}>
                  Rotinas com participação de {search.pessoa} <X size={12} />
                </button>
              )}
              {name && search.pessoa === undefined && (
                <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm" onClick={() => set({ pessoa: name })}>
                  Só as que eu participei
                </button>
              )}
              {hasFilters && (
                <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm" onClick={() => navigate({ search: {}, replace: true })}>
                  Limpar filtros
                </button>
              )}
            </div>
          )}
          {!hasFilters && name && (
            <div>
              <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm" onClick={() => set({ pessoa: name })}>
                Só as que eu participei
              </button>
            </div>
          )}
        </div>

        {error && <LoadError error={error} onRetry={() => void refetch()} />}

        {isLoading ? (
          <div className="sd-stack">
            {Array.from({ length: 5 }, (_, i) => (
              <Skel key={i} h={58} />
            ))}
          </div>
        ) : groups.length === 0 ? (
          <Card>
            <div className="sd-empty">Nenhuma rotina encontrada com esses filtros.</div>
          </Card>
        ) : (
          <div className="sd-stack">
            {groups.map((g) => {
              const open = isOpen(g.modulo);
              return (
                <Card key={g.modulo} className="sd-module">
                  <div data-open={open} className="sd-module">
                    <button type="button" className="sd-module-head" onClick={() => toggle(g.modulo)} aria-expanded={open}>
                      <ChevronRight size={18} className="sd-chevron" aria-hidden />
                      <span className="sd-module-name">{moduloNome(g.modulo)}</span>
                      <span className="sd-module-bar">
                        <ProgressBar done={g.prog.done} doing={g.prog.doing} total={g.prog.total} small />
                      </span>
                      <span className="sd-module-count" style={{ marginLeft: "auto" }}>
                        {g.prog.done} de {g.prog.total} atualizadas
                        {g.list.length !== g.prog.total && ` · ${g.list.length} no filtro`}
                      </span>
                    </button>
                    {open && (
                      <div className="sd-list">
                        {g.list.map((r) => (
                          <RoutineRow key={r.id} r={r} />
                        ))}
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </SdShell>
  );
}

function RoutineRow({ r }: { r: SdRoutineItem }) {
  return (
    <Link to="/rotinas/$id" params={{ id: r.id }} className="sd-item">
      <div className="sd-item-main">
        <span className="sd-item-title">{r.titulo}</span>
        <span className="sd-item-meta">
          <VerdictChip status={r.statusAuditoria} tags={r.reviewTags} />
          <span>{r.totalPassos} passo{r.totalPassos === 1 ? "" : "s"}</span>
        </span>
      </div>
      <span className="sd-item-side">
        {r.sdStatus === "atualizada" && r.concluidoPor && (
          <span className="sd-credit" title={fullDate(r.concluidoEm)}>
            por <strong>{r.concluidoPor}</strong> · {fullDate(r.concluidoEm)}
          </span>
        )}
        {r.sdStatus === "em_andamento" && r.atualizadoPor && (
          <span className="sd-credit" title={fullDate(r.atualizadoEm)}>
            <strong>{r.atualizadoPor}</strong> · {timeAgo(r.atualizadoEm)}
          </span>
        )}
        <StatusPill status={r.sdStatus} />
      </span>
    </Link>
  );
}
