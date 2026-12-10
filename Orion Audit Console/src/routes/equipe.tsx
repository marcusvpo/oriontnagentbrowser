import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, PencilLine, RotateCcw } from "lucide-react";
import { SdShell } from "@/components/sd/SdShell";
import { LoadError } from "@/components/sd/LoadError";
import { Avatar, Card, Skel } from "@/components/sd/bits";
import { useSdRotinas } from "@/hooks/useSd";
import { useCollaboratorName } from "@/lib/identity";
import { fullDate, timeAgo } from "@/lib/sdLabels";
import { nameKey } from "@/types/sd";

export const Route = createFileRoute("/equipe")({
  head: () => ({ meta: [{ title: "Equipe · Orion Rotinas" }] }),
  component: Equipe,
});

const ICON = { salvou: PencilLine, concluiu: Check, reabriu: RotateCcw } as const;
const TEXT = { salvou: "salvou edições em", concluiu: "marcou como atualizada", reabriu: "reabriu" } as const;

function Equipe() {
  const { data, isLoading, error, refetch } = useSdRotinas();
  const [me] = useCollaboratorName();
  const people = data?.colaboradores ?? [];
  const done = (data?.rotinas ?? []).filter((r) => r.sdStatus === "atualizada");

  return (
    <SdShell>
      <div className="sd-stack-lg">
        <div className="sd-stack-sm">
          <h1 className="sd-h1">Equipe</h1>
          <p className="sd-sub">Quem atualizou o quê, e quando.</p>
        </div>
        {error && <LoadError error={error} onRetry={() => void refetch()} what="a equipe" />}

        <Card>
          {isLoading ? (
            <div className="sd-card-pad"><Skel h={120} /></div>
          ) : people.length === 0 ? (
            <div className="sd-empty">Ninguém atualizou rotinas ainda.</div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table className="sd-table">
                <thead>
                  <tr>
                    <th>Colaborador</th>
                    <th className="num">Atualizadas</th>
                    <th className="num">Em andamento</th>
                    <th className="num">Rotinas que participou</th>
                    <th>Última atividade</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {people.map((p) => (
                    <tr key={p.nome}>
                      <td>
                        <span className="sd-row" style={{ gap: 10, flexWrap: "nowrap" }}>
                          <Avatar name={p.nome} size="sm" />
                          <strong>{p.nome}</strong>
                          {me && nameKey(me) === nameKey(p.nome) && <span className="sd-chip">você</span>}
                        </span>
                      </td>
                      <td className="num"><strong style={{ color: "var(--sd-done)" }}>{p.atualizadas}</strong></td>
                      <td className="num">{p.emAndamento}</td>
                      <td className="num">{p.rotinasTocadas}</td>
                      <td title={fullDate(p.ultimaAtividade)}>{timeAgo(p.ultimaAtividade)}</td>
                      <td>
                        <Link to="/rotinas" search={{ pessoa: p.nome }} className="sd-btn sd-btn--sm">
                          Ver rotinas
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <div className="sd-grid-2">
          <section className="sd-stack-sm">
            <h2 className="sd-h2">Rotinas atualizadas{isLoading ? "" : ` (${done.length})`}</h2>
            <Card>
              {isLoading ? (
                <div className="sd-card-pad"><Skel h={60} /></div>
              ) : done.length === 0 ? (
                <div className="sd-empty">Nenhuma rotina marcada como atualizada ainda.</div>
              ) : (
                <div className="sd-list">
                  {[...done]
                    .sort((a, b) => (b.concluidoEm ?? "").localeCompare(a.concluidoEm ?? ""))
                    .map((r) => (
                      <Link key={r.id} to="/rotinas/$id" params={{ id: r.id }} className="sd-item">
                        <Avatar name={r.concluidoPor ?? "?"} size="sm" />
                        <div className="sd-item-main">
                          <span className="sd-item-title">{r.titulo}</span>
                          <span className="sd-item-meta">
                            <strong style={{ color: "var(--sd-text)" }}>{r.concluidoPor}</strong> · {fullDate(r.concluidoEm)}
                          </span>
                        </div>
                      </Link>
                    ))}
                </div>
              )}
            </Card>
          </section>
          <section className="sd-stack-sm">
            <h2 className="sd-h2">Atividade recente</h2>
            <Card>
              {isLoading ? (
                <div className="sd-card-pad"><Skel h={60} /></div>
              ) : (data?.atividade.length ?? 0) === 0 ? (
                <div className="sd-empty">Sem atividade ainda.</div>
              ) : (
                <div className="sd-list">
                  {data!.atividade.map((a) => {
                    const Icon = ICON[a.acao];
                    return (
                      <Link key={a.id} to="/rotinas/$id" params={{ id: a.routineId }} className="sd-item" style={{ alignItems: "flex-start" }}>
                        <Avatar name={a.autor} size="sm" />
                        <div className="sd-item-main">
                          <span style={{ fontSize: 14 }}><strong>{a.autor}</strong> {TEXT[a.acao]}</span>
                          <span className="sd-item-title" style={{ fontSize: 14, color: "var(--sd-text-2)" }}>{a.rotinaTitulo ?? a.routineId}</span>
                          <span className="sd-item-meta"><Icon size={12} /> {fullDate(a.em)}{a.resumo ? ` · ${a.resumo}` : ""}</span>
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
