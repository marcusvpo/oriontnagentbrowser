import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Download, ExternalLink, PencilLine, RotateCcw } from "lucide-react";
import { AdminShell } from "@/components/sd/AdminShell";
import { Avatar, Card, Skel, StatusPill, UiText, VerdictChip } from "@/components/sd/bits";
import { LoadError } from "@/components/sd/LoadError";
import { useRotina } from "@/hooks/useRotinas";
import { useSdRotina } from "@/hooks/useSd";
import { downloadText } from "@/lib/adminStats";
import { wordDiff } from "@/lib/diff";
import { fullDate, moduloNome, timeAgo } from "@/lib/sdLabels";
import { initialDraft } from "@/lib/sdDraft";
import { ApiError } from "@/services/api";

export const Route = createFileRoute("/admin/rotina/$id")({
  head: ({ params }) => ({ meta: [{ title: `${params.id} · Painel do gestor` }, { name: "robots", content: "noindex, nofollow" }] }),
  component: AdminRotina,
});

const ACAO = {
  salvou: { label: "Salvou edições", icon: PencilLine },
  concluiu: { label: "Marcou como atualizada", icon: Check },
  reabriu: { label: "Reabriu", icon: RotateCcw },
} as const;

/** Texto com as diferenças em relação ao manual original destacadas palavra a palavra. */
function Diff({ from, to }: { from: string; to: string }) {
  const parts = useMemo(() => wordDiff(from, to), [from, to]);
  return (
    <div>
      {parts.map((p, i) =>
        p.added ? <ins key={i} className="sd-diff-ins" style={{ textDecoration: "none" }}><UiText text={p.value} /></ins>
        : p.removed ? <del key={i} className="sd-diff-del"><UiText text={p.value} /></del>
        : <span key={i}><UiText text={p.value} /></span>,
      )}
    </div>
  );
}

type Row =
  | { kind: "same" | "chg"; n: number; original: string; atual: string }
  | { kind: "ins"; n: number; atual: string }
  | { kind: "del"; original: string; origem: number };

function AdminRotina() {
  const { id } = Route.useParams();
  const detailQ = useRotina(id);
  const sdQ = useSdRotina(id);
  const [soMudancas, setSoMudancas] = useState(false);

  const detail = detailQ.data;
  const saved = sdQ.data?.atualizacao ?? null;
  const historico = sdQ.data?.historico ?? [];

  const rows = useMemo<Row[]>(() => {
    if (!detail) return [];
    const draft = initialDraft(detail, saved);
    const byNum = new Map(detail.steps.map((s) => [s.stepNumber, s]));
    const out: Row[] = draft.passos.map((p, i) => {
      const o = p.origem != null ? byNum.get(p.origem) : undefined;
      if (!o) return { kind: "ins", n: i + 1, atual: p.texto };
      return { kind: o.originalText.trim() === p.texto.trim() ? "same" : "chg", n: i + 1, original: o.originalText, atual: p.texto };
    });
    const used = new Set(draft.passos.map((p) => p.origem));
    for (const s of detail.steps) if (!used.has(s.stepNumber)) out.push({ kind: "del", original: s.originalText, origem: s.stepNumber });
    return out;
  }, [detail, saved]);

  const err = detailQ.error ?? sdQ.error;
  if (err) {
    return (
      <AdminShell tab="rotinas">
        <div className="sd-stack">
          <Link to="/admin" search={{ aba: "rotinas" }} className="sd-back"><ArrowLeft size={16} /> Rotinas</Link>
          {err instanceof ApiError && err.status === 404 ? (
            <div className="sd-alert">Não existe rotina com o código {id}.</div>
          ) : (
            <LoadError error={err} what="a rotina" onRetry={() => { void detailQ.refetch(); void sdQ.refetch(); }} />
          )}
        </div>
      </AdminShell>
    );
  }
  if (!detail || !sdQ.data) {
    return (
      <AdminShell tab="rotinas">
        <div className="sd-stack"><Skel h={20} w={120} /><Skel h={36} w="60%" /><Skel h={80} /><Skel h={300} /></div>
      </AdminShell>
    );
  }

  const s = detail.summary;
  const status = saved?.status ?? "a_atualizar";
  const descOriginal = detail.descricaoOriginal || detail.original.descricao || "";
  const descAtual = saved?.descricao ?? descOriginal;
  const obsOriginal = (detail.original.observacoes ?? []).join("\n");
  const obsAtual = (saved?.observacoes ?? detail.original.observacoes ?? []).join("\n");
  const nChg = rows.filter((r) => r.kind !== "same").length;
  const visible = soMudancas ? rows.filter((r) => r.kind !== "same") : rows;

  const exportMd = () => {
    const passos = rows.filter((r): r is Exclude<Row, { kind: "del" }> => r.kind !== "del").map((r) => `${r.n}. ${r.atual}`);
    const md = [
      `# ${s.titulo}`,
      "",
      `Código: ${id} · Módulo: ${moduloNome(s.modulo)}`,
      saved?.concluidoPor ? `Atualizada por ${saved.concluidoPor} em ${fullDate(saved.concluidoEm)}` : saved ? `Última edição por ${saved.atualizadoPor} em ${fullDate(saved.atualizadoEm)}` : "Ainda não editada pelo Service Desk.",
      "",
      "## Descrição",
      "",
      descAtual,
      "",
      "## Passo a passo",
      "",
      ...passos,
      ...(obsAtual ? ["", "## Observações", "", ...obsAtual.split("\n").map((o) => `- ${o}`)] : []),
      "",
    ].join("\n");
    downloadText(`${id}.md`, md, "text/markdown;charset=utf-8");
  };

  return (
    <AdminShell tab="rotinas">
      <div className="sd-stack-lg">
        <div className="sd-stack">
          <div className="sd-row-between">
            <Link to="/admin" search={{ aba: "rotinas" }} className="sd-back"><ArrowLeft size={16} /> Rotinas</Link>
            <div className="sd-row" style={{ gap: 8 }}>
              <button type="button" className="sd-btn" onClick={exportMd}><Download size={16} /> Baixar texto (.md)</button>
              <Link to="/rotinas/$id" params={{ id }} className="sd-btn sd-btn--primary"><ExternalLink size={16} /> Abrir no editor</Link>
            </div>
          </div>
          <div className="sd-stack-sm">
            <span className="sd-muted">{moduloNome(s.modulo)} · {id}</span>
            <h1 className="sd-h1">{s.titulo}</h1>
            <div className="sd-row" style={{ gap: 8 }}>
              <StatusPill status={status} />
              <VerdictChip status={s.statusAuditoria} tags={s.reviewTags} />
            </div>
          </div>
        </div>

        <div className="sd-kpis" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
          <Card className="sd-kpi">
            <span className="sd-eyebrow">Iniciada por</span>
            <strong>{saved?.iniciadoPor ?? "—"}</strong>
            <span className="sd-kpi-sub">{saved ? fullDate(saved.iniciadoEm) : "ninguém começou"}</span>
          </Card>
          <Card className="sd-kpi">
            <span className="sd-eyebrow">Última edição</span>
            <strong>{saved?.atualizadoPor ?? "—"}</strong>
            <span className="sd-kpi-sub">{saved ? fullDate(saved.atualizadoEm) : "—"}</span>
          </Card>
          <Card className="sd-kpi">
            <span className="sd-eyebrow">Atualizada por</span>
            <strong style={{ color: saved?.concluidoPor ? "var(--sd-done)" : undefined }}>{saved?.concluidoPor ?? "—"}</strong>
            <span className="sd-kpi-sub">{saved?.concluidoPor ? fullDate(saved.concluidoEm) : "ainda não concluída"}</span>
          </Card>
          <Card className="sd-kpi">
            <span className="sd-eyebrow">Mudanças</span>
            <strong>{nChg} de {rows.length} passo{rows.length === 1 ? "" : "s"}</strong>
            <span className="sd-kpi-sub">{saved ? `${saved.versao} versão(ões) salvas` : "texto sugerido pela verificação"}</span>
          </Card>
        </div>

        <div className="sd-grid-2">
          <div className="sd-stack">
            <div className="sd-row-between">
              <h2 className="sd-h2">Manual original × texto atualizado</h2>
              <label className="sd-row" style={{ gap: 6, fontSize: 14, cursor: "pointer" }}>
                <input type="checkbox" checked={soMudancas} onChange={(e) => setSoMudancas(e.target.checked)} /> Só o que mudou
              </label>
            </div>
            <div className="sd-legend">
              <span><span className="sd-diff-del">riscado</span>&nbsp; saiu do manual</span>
              <span><span className="sd-diff-ins">verde</span>&nbsp; entrou no texto atualizado</span>
            </div>
            {!saved && (
              <div className="sd-banner sd-banner--todo">Ninguém editou esta rotina ainda. Abaixo está o texto sugerido pela verificação automática comparado ao manual.</div>
            )}

            <Card>
              <div className="sd-cmp">
                <span className="sd-cmp-n">Desc.</span>
                <div className="sd-cmp-body">
                  {descOriginal === descAtual ? <span>{descAtual || <span className="sd-muted">Sem descrição</span>}</span> : (<><span className="sd-tag sd-tag--chg">Alterada</span><Diff from={descOriginal} to={descAtual} /></>)}
                </div>
              </div>
            </Card>

            <Card>
              {visible.length === 0 ? (
                <div className="sd-empty">Nenhum passo mudou em relação ao manual.</div>
              ) : (
                visible.map((r, i) =>
                  r.kind === "del" ? (
                    <div className="sd-cmp" key={`d${r.origem}`}>
                      <span className="sd-cmp-n">—</span>
                      <div className="sd-cmp-body"><span className="sd-tag sd-tag--del">Removido (era o passo {r.origem})</span><del className="sd-diff-del"><UiText text={r.original} /></del></div>
                    </div>
                  ) : r.kind === "ins" ? (
                    <div className="sd-cmp" key={`i${i}`}>
                      <span className="sd-cmp-n">{r.n}</span>
                      <div className="sd-cmp-body"><span className="sd-tag sd-tag--ins">Passo novo</span><ins className="sd-diff-ins" style={{ textDecoration: "none" }}><UiText text={r.atual} /></ins></div>
                    </div>
                  ) : (
                    <div className="sd-cmp" key={`s${i}`}>
                      <span className="sd-cmp-n">{r.n}</span>
                      <div className="sd-cmp-body">
                        {r.kind === "chg" ? (<><span className="sd-tag sd-tag--chg">Alterado</span><Diff from={r.original} to={r.atual} /></>) : <span><UiText text={r.atual} /></span>}
                      </div>
                    </div>
                  ),
                )
              )}
            </Card>

            {(obsOriginal || obsAtual) && (
              <Card>
                <div className="sd-cmp">
                  <span className="sd-cmp-n">Obs.</span>
                  <div className="sd-cmp-body">
                    {obsOriginal === obsAtual ? <span>{obsAtual}</span> : (<><span className="sd-tag sd-tag--chg">Alteradas</span><Diff from={obsOriginal} to={obsAtual} /></>)}
                  </div>
                </div>
              </Card>
            )}
          </div>

          <section className="sd-stack">
            <h2 className="sd-h2">Histórico desta rotina</h2>
            <Card>
              {historico.length === 0 ? (
                <div className="sd-empty">Sem registros ainda.</div>
              ) : (
                <div className="sd-list">
                  {historico.map((l) => {
                    const A = ACAO[l.acao];
                    return (
                      <div key={l.id} className="sd-item" style={{ cursor: "default" }}>
                        <Avatar name={l.autor} size="sm" />
                        <div className="sd-item-main">
                          <span className="sd-item-title">{l.autor}</span>
                          <span className={`sd-acao sd-acao--${l.acao}`}><A.icon size={14} />{A.label}{l.versao ? ` · versão ${l.versao}` : ""}</span>
                          {l.resumo && <span className="sd-item-meta">{l.resumo}</span>}
                          <span className="sd-item-meta" title={timeAgo(l.em)}>{fullDate(l.em)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
            {saved && saved.colaboradores.length > 0 && (
              <Card pad>
                <div className="sd-stack-sm">
                  <span className="sd-eyebrow">Participaram</span>
                  <div className="sd-row" style={{ gap: 8 }}>
                    {saved.colaboradores.map((c) => (
                      <Link key={c} to="/admin" search={{ aba: "historico", pessoa: c }} className="sd-row" style={{ gap: 6, textDecoration: "none" }}>
                        <Avatar name={c} size="sm" /> {c}
                      </Link>
                    ))}
                  </div>
                </div>
              </Card>
            )}
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
