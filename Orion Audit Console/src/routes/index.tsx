import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, PencilLine, RotateCcw } from "lucide-react";
import { SdShell } from "@/components/sd/SdShell";
import { LoadError } from "@/components/sd/LoadError";
import { Avatar, Card, ProgressBar, Skel, StatusPill } from "@/components/sd/bits";
import { useSdRotinas } from "@/hooks/useSd";
import { useCollaboratorName } from "@/lib/identity";
import { moduloNome, SD_STATUS, timeAgo } from "@/lib/sdLabels";
import { nameKey, type SdLogItem, type SdStatus } from "@/types/sd";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Início · Orion Rotinas" }] }),
  component: Inicio,
});

const ACTION_TEXT: Record<SdLogItem["acao"], string> = {
  salvou: "salvou edições em",
  concluiu: "marcou como atualizada",
  reabriu: "reabriu",
};
const ACTION_ICON = { salvou: PencilLine, concluiu: Check, reabriu: RotateCcw } as const;

function Inicio() {
  const { data, isLoading, error, refetch } = useSdRotinas();
  const [name] = useCollaboratorName();

  const totals = useMemo(() => {
    const t = { a_atualizar: 0, em_andamento: 0, atualizada: 0 } as Record<SdStatus, number>;
    for (const r of data?.rotinas ?? []) t[r.sdStatus]++;
    return t;
  }, [data]);
  const total = data?.rotinas.length ?? 0;

  const modules = useMemo(() => {
    const m = new Map<string, { modulo: string; total: number; done: number; doing: number }>();
    for (const r of data?.rotinas ?? []) {
      const e = m.get(r.modulo) ?? { modulo: r.modulo, total: 0, done: 0, doing: 0 };
      e.total++;
      if (r.sdStatus === "atualizada") e.done++;
      if (r.sdStatus === "em_andamento") e.doing++;
      m.set(r.modulo, e);
    }
    return [...m.values()].sort((a, b) => moduloNome(a.modulo).localeCompare(moduloNome(b.modulo), "pt-BR"));
  }, [data]);

  const mine = useMemo(
    () =>
      (data?.rotinas ?? [])
        .filter((r) => r.sdStatus === "em_andamento" && name && nameKey(r.atualizadoPor ?? "") === nameKey(name))
        .sort((a, b) => (b.atualizadoEm ?? "").localeCompare(a.atualizadoEm ?? ""))
        .slice(0, 6),
    [data, name],
  );

  const firstName = name.split(" ")[0];
  const pctDone = total ? Math.round((totals.atualizada / total) * 100) : 0;

  return (
    <SdShell>
      <div className="sd-stack-lg">
        <div className="sd-stack-sm">
          <h1 className="sd-h1">{firstName ? `Olá, ${firstName}` : "Olá"}</h1>
          <p className="sd-sub">
            Confira cada rotina com o manual original, ajuste o texto e marque como atualizada quando terminar.
          </p>
        </div>

        {error && <LoadError error={error} onRetry={() => void refetch()} />}

        <Card pad>
          <div className="sd-stack">
            <div className="sd-row-between">
              <div>
                <span className="sd-eyebrow">Progresso geral</span>
                <div className="sd-h2" style={{ marginTop: 4 }}>
                  {isLoading ? "…" : `${totals.atualizada} de ${total} rotinas atualizadas`}
                  {!isLoading && <span className="sd-muted" style={{ marginLeft: 8, fontSize: 15 }}>{pctDone}%</span>}
                </div>
              </div>
              <Link to="/rotinas" search={{ status: "a_atualizar" }} className="sd-btn sd-btn--primary">
                Pegar uma rotina <ArrowRight size={16} />
              </Link>
            </div>
            {isLoading ? <Skel h={10} /> : <ProgressBar done={totals.atualizada} doing={totals.em_andamento} total={total} />}
            <div className="sd-legend">
              <span><i style={{ background: "var(--sd-done)" }} />Atualizadas</span>
              <span><i style={{ background: "#e8a33c" }} />Em andamento</span>
              <span><i style={{ background: "var(--sd-todo-wash)", border: "1px solid var(--sd-line-strong)" }} />A atualizar</span>
            </div>
          </div>
        </Card>

        <div className="sd-grid-3">
          {(["a_atualizar", "em_andamento", "atualizada"] as const).map((s) => (
            <Link key={s} to="/rotinas" search={{ status: s }} className={`sd-stat sd-stat--${SD_STATUS[s].tone}`}>
              <StatusPill status={s} />
              <span className="sd-stat-num">{isLoading ? "…" : totals[s]}</span>
              <span className="sd-muted">{SD_STATUS[s].help}</span>
            </Link>
          ))}
        </div>

        {mine.length > 0 && (
          <section className="sd-stack-sm">
            <h2 className="sd-h2">Continue de onde parou</h2>
            <Card>
              <div className="sd-list">
                {mine.map((r) => (
                  <Link key={r.id} to="/rotinas/$id" params={{ id: r.id }} className="sd-item">
                    <div className="sd-item-main">
                      <span className="sd-item-title">{r.titulo}</span>
                      <span className="sd-item-meta">
                        {moduloNome(r.modulo)} · salvo {timeAgo(r.atualizadoEm)}
                      </span>
                    </div>
                    <span className="sd-item-side">
                      <StatusPill status={r.sdStatus} />
                      <ArrowRight size={16} color="var(--sd-text-3)" />
                    </span>
                  </Link>
                ))}
              </div>
            </Card>
          </section>
        )}

        <div className="sd-grid-2">
          <section className="sd-stack-sm">
            <h2 className="sd-h2">Por módulo</h2>
            <Card>
              <div className="sd-list">
                {isLoading
                  ? Array.from({ length: 6 }, (_, i) => (
                      <div key={i} className="sd-item"><Skel /></div>
                    ))
                  : modules.map((m) => (
                      <Link key={m.modulo} to="/rotinas" search={{ modulo: m.modulo }} className="sd-item">
                        <span className="sd-strong" style={{ width: 130, flex: "none" }}>{moduloNome(m.modulo)}</span>
                        <span style={{ flex: 1 }}>
                          <ProgressBar done={m.done} doing={m.doing} total={m.total} small />
                        </span>
                        <span className="sd-module-count" style={{ width: 120, textAlign: "right" }}>
                          {m.done} de {m.total}
                        </span>
                      </Link>
                    ))}
              </div>
            </Card>
          </section>

          <section className="sd-stack-sm">
            <div className="sd-row-between">
              <h2 className="sd-h2">Atividade recente</h2>
              <Link to="/equipe" className="sd-muted">Ver equipe</Link>
            </div>
            <Card>
              {isLoading ? (
                <div className="sd-item"><Skel /></div>
              ) : (data?.atividade.length ?? 0) === 0 ? (
                <div className="sd-empty">Nenhuma atualização ainda. Seja o primeiro!</div>
              ) : (
                <div className="sd-list">
                  {data!.atividade.slice(0, 10).map((a) => {
                    const Icon = ACTION_ICON[a.acao];
                    return (
                      <Link key={a.id} to="/rotinas/$id" params={{ id: a.routineId }} className="sd-item" style={{ alignItems: "flex-start" }}>
                        <Avatar name={a.autor} size="sm" />
                        <div className="sd-item-main">
                          <span style={{ fontSize: 14 }}>
                            <strong>{a.autor}</strong> {ACTION_TEXT[a.acao]}
                          </span>
                          <span className="sd-item-title" style={{ fontSize: 14, color: "var(--sd-text-2)" }}>
                            {a.rotinaTitulo ?? a.routineId}
                          </span>
                          <span className="sd-item-meta">
                            <Icon size={12} /> {timeAgo(a.em)}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </Card>
          </section>
        </div>
      </div>
    </SdShell>
  );
}
