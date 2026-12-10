import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link, useBlocker } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Bold,
  Check,
  ChevronRight,
  CircleDashed,
  Globe,
  History,
  ImageOff,
  Loader2,
  PencilLine,
  Plus,
  RotateCcw,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import { SdShell } from "@/components/sd/SdShell";
import { LoadError } from "@/components/sd/LoadError";
import { Avatar, Card, Skel, StatusPill, UiText, VerdictChip } from "@/components/sd/bits";
import { useRotina } from "@/hooks/useRotinas";
import { useSalvarSd, useSdRotina } from "@/hooks/useSd";
import { useCollaboratorName, useTechMode } from "@/lib/identity";
import { fullDate, moduloNome, timeAgo, VERDICT } from "@/lib/sdLabels";
import { toast } from "@/lib/toast";
import { ApiError } from "@/services/api";
import { initialDraft, type Draft } from "@/lib/sdDraft";
import type { StepView } from "@/types/api";
import type { SdAction, SdUpdate } from "@/types/sd";

export const Route = createFileRoute("/rotinas/$id")({
  head: ({ params }) => ({ meta: [{ title: `Rotina ${params.id} · Orion Rotinas` }] }),
  component: Editor,
});

const backupKey = (id: string) => `orion.sd.rascunho.${id}`;
const sameDraft = (a: Draft | null, b: Draft | null) => JSON.stringify(a) === JSON.stringify(b);
let newSeq = 0;
const newId = () => `n${Date.now().toString(36)}${(newSeq++).toString(36)}`;

function readBackup(id: string): { baseVersao: number; draft: Draft } | null {
  try {
    const raw = window.localStorage.getItem(backupKey(id));
    return raw ? (JSON.parse(raw) as { baseVersao: number; draft: Draft }) : null;
  } catch {
    return null;
  }
}
function writeBackup(id: string, value: { baseVersao: number; draft: Draft } | null) {
  try {
    if (value) window.localStorage.setItem(backupKey(id), JSON.stringify(value));
    else window.localStorage.removeItem(backupKey(id));
  } catch {
    /* sem armazenamento local: segue sem cópia de segurança */
  }
}

function Editor() {
  const { id } = Route.useParams();
  const detailQ = useRotina(id);
  const sdQ = useSdRotina(id);
  const save = useSalvarSd(id);
  const [name] = useCollaboratorName();
  const [tech] = useTechMode();

  const [draft, setDraft] = useState<Draft | null>(null);
  const [pristine, setPristine] = useState<Draft | null>(null);
  const [baseVersao, setBaseVersao] = useState(0);
  const [confirmDone, setConfirmDone] = useState(false);
  const [conflict, setConflict] = useState<null | { acao: SdAction; por?: string; em?: string; versao?: number }>(null);
  const [lightbox, setLightbox] = useState<StepView | null>(null);
  const initFor = useRef<string | null>(null);

  const detail = detailQ.data;
  const saved = sdQ.data?.atualizacao ?? null;
  const serverVersao = saved?.versao ?? 0;
  const dirty = Boolean(draft && pristine && !sameDraft(draft, pristine));

  // Inicializa o texto de trabalho (e recupera rascunho local não salvo).
  useEffect(() => {
    if (!detail || !sdQ.data || initFor.current === id) return;
    initFor.current = id;
    const start = initialDraft(detail, saved);
    setPristine(start);
    setBaseVersao(serverVersao);
    const backup = readBackup(id);
    if (backup && backup.baseVersao === serverVersao && !sameDraft(backup.draft, start)) {
      setDraft(backup.draft);
      toast("Recuperamos suas edições", "Havia alterações não salvas desta rotina neste navegador.");
    } else {
      if (backup) writeBackup(id, null);
      setDraft(start);
    }
  }, [id, detail, sdQ.data, saved, serverVersao]);

  // Outra pessoa salvou: sem edições locais, adota a versão nova na hora.
  const newerOnServer = Boolean(draft && serverVersao > baseVersao);
  useEffect(() => {
    if (!detail || !newerOnServer || dirty) return;
    const start = initialDraft(detail, saved);
    setPristine(start);
    setDraft(start);
    setBaseVersao(serverVersao);
  }, [newerOnServer, dirty, detail, saved, serverVersao]);

  // Cópia de segurança local enquanto edita.
  useEffect(() => {
    if (!draft || initFor.current !== id) return;
    const t = setTimeout(() => writeBackup(id, dirty ? { baseVersao, draft } : null), 400);
    return () => clearTimeout(t);
  }, [draft, dirty, baseVersao, id]);

  useBlocker({
    shouldBlockFn: () => !window.confirm("Você tem alterações não salvas. Sair mesmo assim?"),
    disabled: !dirty,
  });
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const loadServerVersion = useCallback(() => {
    if (!detail) return;
    const start = initialDraft(detail, saved);
    setPristine(start);
    setDraft(start);
    setBaseVersao(serverVersao);
    writeBackup(id, null);
  }, [detail, saved, serverVersao, id]);

  const doSave = (acao: SdAction, base = baseVersao) => {
    if (!draft) return;
    if (!name) {
      toast.error("Informe o seu nome", "Recarregue a página e digite o seu nome para salvar.");
      return;
    }
    save.mutate(
      { autor: name, acao, baseVersao: base, ...draft },
      {
        onSuccess: (res) => {
          const a = res.atualizacao!;
          const next = { descricao: a.descricao, passos: a.passos, observacoes: a.observacoes };
          setPristine(next);
          setDraft(next);
          setBaseVersao(a.versao);
          writeBackup(id, null);
          setConfirmDone(false);
          setConflict(null);
          toast(
            acao === "concluir" ? "Rotina marcada como atualizada" : acao === "reabrir" ? "Rotina reaberta" : "Alterações salvas",
            acao === "concluir" ? `Registrado: ${name}, ${fullDate(a.atualizadoEm)}.` : undefined,
          );
        },
        onError: (e) => {
          setConfirmDone(false);
          if (e instanceof ApiError && e.status === 409) {
            const d = (e.details ?? {}) as { atualizadoPor?: string; atualizadoEm?: string; versao?: number };
            setConflict({ acao, por: d.atualizadoPor, em: d.atualizadoEm, versao: d.versao });
            void sdQ.refetch();
            return;
          }
          toast.error("Não foi possível salvar", (e as Error).message);
        },
      },
    );
  };

  // --------- edição ---------
  const patchStep = (i: number, texto: string) =>
    setDraft((d) => d && { ...d, passos: d.passos.map((p, j) => (j === i ? { ...p, texto } : p)) });
  const moveStep = (i: number, dir: -1 | 1) =>
    setDraft((d) => {
      if (!d) return d;
      const j = i + dir;
      if (j < 0 || j >= d.passos.length) return d;
      const passos = [...d.passos];
      [passos[i], passos[j]] = [passos[j], passos[i]];
      return { ...d, passos };
    });
  const removeStep = (i: number) => setDraft((d) => d && { ...d, passos: d.passos.filter((_, j) => j !== i) });
  const addStep = (after: number) =>
    setDraft((d) => {
      if (!d) return d;
      const passos = [...d.passos];
      passos.splice(after + 1, 0, { id: newId(), texto: "", origem: null });
      return { ...d, passos };
    });
  const restoreStep = (s: StepView) =>
    setDraft((d) => {
      if (!d) return d;
      const passos = [...d.passos];
      const at = passos.findIndex((p) => p.origem !== null && p.origem > s.stepNumber);
      const item = { id: `p${s.stepNumber}`, texto: s.validatedText || s.originalText, origem: s.stepNumber };
      if (passos.some((p) => p.id === item.id)) item.id = newId();
      passos.splice(at === -1 ? passos.length : at, 0, item);
      return { ...d, passos };
    });

  const stepsByNumber = useMemo(() => new Map((detail?.steps ?? []).map((s) => [s.stepNumber, s])), [detail]);
  const removedOriginals = useMemo(() => {
    if (!detail || !draft) return [];
    const used = new Set(draft.passos.map((p) => p.origem));
    return detail.steps.filter((s) => !used.has(s.stepNumber));
  }, [detail, draft]);
  const pristineById = useMemo(() => new Map((pristine?.passos ?? []).map((p) => [p.id, p.texto])), [pristine]);

  const err = detailQ.error ?? sdQ.error;
  if (err) {
    const nf = err instanceof ApiError && err.status === 404;
    return (
      <SdShell>
        <div className="sd-stack">
          <Link to="/rotinas" className="sd-back"><ArrowLeft size={16} /> Rotinas</Link>
          {nf ? (
            <div className="sd-alert">Não existe rotina com o código {id}.</div>
          ) : (
            <LoadError error={err} what="a rotina" onRetry={() => { void detailQ.refetch(); void sdQ.refetch(); }} />
          )}
        </div>
      </SdShell>
    );
  }

  if (!detail || !sdQ.data || !draft) {
    return (
      <SdShell wide>
        <div className="sd-stack">
          <Skel h={20} w={120} />
          <Skel h={36} w="60%" />
          <Skel h={64} />
          <Skel h={320} />
        </div>
      </SdShell>
    );
  }

  const summary = detail.summary;
  const status = saved?.status ?? "a_atualizar";
  const verdict = VERDICT[summary.statusAuditoria] ?? VERDICT.nao_auditada;
  const descOriginal = detail.descricaoOriginal || detail.original.descricao;

  return (
    <SdShell wide>
      <div className="sd-stack-lg">
        {/* ---------- cabeçalho ---------- */}
        <div className="sd-stack">
          <div className="sd-row-between">
            <Link to="/rotinas" search={{ modulo: summary.modulo }} className="sd-back">
              <ArrowLeft size={16} /> {moduloNome(summary.modulo)}
            </Link>
            {tech && (
              <Link to="/tecnico/rotinas/$id" params={{ id }} className="sd-tech-link">
                Abrir visão técnica
              </Link>
            )}
          </div>
          <div className="sd-row-between" style={{ alignItems: "flex-start" }}>
            <div className="sd-stack-sm" style={{ minWidth: 0, flex: 1 }}>
              <h1 className="sd-h1">{summary.titulo}</h1>
              <div className="sd-row" style={{ gap: 8 }}>
                <span className="sd-mono">{summary.id}</span>
                <VerdictChip status={summary.statusAuditoria} tags={summary.reviewTags} />
              </div>
            </div>
            <StatusPill status={status} size="lg" />
          </div>

          <StatusBanner saved={saved} />

          {newerOnServer && dirty && (
            <div className="sd-banner sd-banner--warn">
              <History size={20} className="sd-banner-icon" />
              <div style={{ flex: 1 }}>
                <strong>{saved?.atualizadoPor}</strong> salvou uma versão mais nova {timeAgo(saved?.atualizadoEm)}. Suas
                alterações ainda não foram salvas.
              </div>
              <button type="button" className="sd-btn sd-btn--sm" onClick={loadServerVersion}>
                Ver a versão nova (descarta as minhas)
              </button>
            </div>
          )}

          <details className="sd-details">
            <summary>
              <ChevronRight size={14} /> O que a verificação automática encontrou nesta rotina
            </summary>
            <div className="sd-card sd-card-pad sd-stack-sm" style={{ marginTop: 10 }}>
              <strong>{verdict.label}</strong>
              <p className="sd-sub">{verdict.help}</p>
              {detail.bloqueio?.motivo && (
                <p className="sd-muted" style={{ whiteSpace: "pre-wrap" }}>
                  Detalhe: {detail.bloqueio.motivo}
                </p>
              )}
              <p className="sd-muted">
                O texto à direita já começa com as correções que a verificação sugeriu. Você tem total liberdade para
                mudar qualquer coisa.
              </p>
            </div>
          </details>
        </div>

        {/* ---------- descrição ---------- */}
        <Card>
          <div className="sd-compare-head" style={{ paddingTop: 16 }}>
            <span />
            <span className="sd-eyebrow">Manual original (defasado)</span>
            <span className="sd-eyebrow">Texto atualizado (editável)</span>
          </div>
          <div className="sd-step" data-changed={draft.descricao !== pristine?.descricao}>
            <span className="sd-step-num" title="Descrição" style={{ fontSize: 11 }}>Desc.</span>
            <div className="sd-original">{descOriginal ? <UiText text={descOriginal} /> : <span className="sd-original--empty">Sem descrição.</span>}</div>
            <div>
              <EditableText
                label="Descrição"
                value={draft.descricao}
                onChange={(v) => setDraft((d) => d && { ...d, descricao: v })}
                placeholder="Descreva para que serve esta rotina…"
              />
            </div>
          </div>
        </Card>

        {/* ---------- passos ---------- */}
        <section className="sd-stack-sm">
          <div className="sd-row-between">
            <h2 className="sd-h2">Passo a passo</h2>
            <span className="sd-muted">Use <strong>**texto**</strong> ou o botão <Bold size={12} /> para destacar menus, botões e campos.</span>
          </div>
          <Card>
            <div className="sd-compare-head" style={{ paddingTop: 16 }}>
              <span />
              <span className="sd-eyebrow">Manual original e print da tela</span>
              <span className="sd-eyebrow">Texto atualizado</span>
            </div>
            {draft.passos.length === 0 && <div className="sd-empty">Nenhum passo. Adicione o primeiro abaixo.</div>}
            {draft.passos.map((p, i) => {
              const orig = p.origem !== null ? stepsByNumber.get(p.origem) : undefined;
              const changed = pristineById.get(p.id) !== p.texto;
              return (
                <div key={p.id} className="sd-step" data-new={p.origem === null} data-changed={changed}>
                  <span className="sd-step-num" title={p.origem === null ? "Passo novo" : `Passo ${p.origem} do manual`}>
                    {i + 1}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    {orig ? (
                      <OriginalStep step={orig} onOpen={() => setLightbox(orig)} />
                    ) : (
                      <p className="sd-original sd-original--empty">Passo novo — não existe no manual original.</p>
                    )}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <EditableText
                      label={`Passo ${i + 1}`}
                      value={p.texto}
                      onChange={(v) => patchStep(i, v)}
                      placeholder="Escreva o passo…"
                      tools={
                        <>
                          <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm sd-btn--icon" onClick={() => moveStep(i, -1)} disabled={i === 0} title="Subir passo" aria-label="Subir passo">
                            <ArrowUp size={15} />
                          </button>
                          <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm sd-btn--icon" onClick={() => moveStep(i, 1)} disabled={i === draft.passos.length - 1} title="Descer passo" aria-label="Descer passo">
                            <ArrowDown size={15} />
                          </button>
                          <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm" onClick={() => addStep(i)} title="Adicionar passo abaixo">
                            <Plus size={15} /> Passo abaixo
                          </button>
                          {orig && p.texto !== orig.originalText && (
                            <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm" onClick={() => patchStep(i, orig.originalText)} title="Voltar ao texto do manual original">
                              <Undo2 size={15} /> Original
                            </button>
                          )}
                          <span className="sd-spacer" />
                          <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm sd-btn--danger-text" onClick={() => removeStep(i)} title="Remover passo">
                            <Trash2 size={15} /> Remover
                          </button>
                        </>
                      }
                    />
                  </div>
                </div>
              );
            })}
            <div style={{ padding: "14px 20px 20px" }}>
              <button type="button" className="sd-add-step" onClick={() => addStep(draft.passos.length - 1)}>
                <Plus size={16} /> Adicionar passo no final
              </button>
            </div>
          </Card>

          {removedOriginals.length > 0 && (
            <Card pad>
              <div className="sd-stack-sm">
                <span className="sd-eyebrow">Passos do manual original que você removeu</span>
                {removedOriginals.map((s) => (
                  <div key={s.stepNumber} className="sd-row-between" style={{ alignItems: "flex-start" }}>
                    <span className="sd-original" style={{ flex: 1 }}>
                      <strong>{s.stepNumber}.</strong> <UiText text={s.originalText} />
                    </span>
                    <button type="button" className="sd-btn sd-btn--sm" onClick={() => restoreStep(s)}>
                      <RotateCcw size={14} /> Restaurar
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </section>

        {/* ---------- observações ---------- */}
        <section className="sd-stack-sm">
          <h2 className="sd-h2">Observações</h2>
          <Card>
            <div className="sd-step">
              <span />
              <div className="sd-stack-sm">
                <span className="sd-eyebrow">Manual original</span>
                {(detail.original.observacoes ?? []).length === 0 ? (
                  <span className="sd-original sd-original--empty">Sem observações.</span>
                ) : (
                  detail.original.observacoes.map((o, i) => (
                    <p key={i} className="sd-original">• <UiText text={o} /></p>
                  ))
                )}
              </div>
              <div className="sd-stack-sm">
                <span className="sd-eyebrow">Texto atualizado</span>
                {draft.observacoes.map((o, i) => (
                  <div key={i} className="sd-row" style={{ alignItems: "flex-start", flexWrap: "nowrap" }}>
                    <div style={{ flex: 1 }}>
                      <EditableText
                        label={`Observação ${i + 1}`}
                        value={o}
                        onChange={(v) => setDraft((d) => d && { ...d, observacoes: d.observacoes.map((x, j) => (j === i ? v : x)) })}
                        placeholder="Observação…"
                        compact
                      />
                    </div>
                    <button
                      type="button"
                      className="sd-btn sd-btn--ghost sd-btn--sm sd-btn--icon"
                      aria-label="Remover observação"
                      title="Remover observação"
                      onClick={() => setDraft((d) => d && { ...d, observacoes: d.observacoes.filter((_, j) => j !== i) })}
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
                <button type="button" className="sd-add-step" onClick={() => setDraft((d) => d && { ...d, observacoes: [...d.observacoes, ""] })}>
                  <Plus size={16} /> Adicionar observação
                </button>
              </div>
            </div>
          </Card>
        </section>

        {/* ---------- histórico ---------- */}
        <section className="sd-stack-sm">
          <h2 className="sd-h2">Histórico desta rotina</h2>
          <Card pad>
            {sdQ.data.historico.length === 0 ? (
              <p className="sd-muted">Ninguém editou esta rotina ainda.</p>
            ) : (
              <div className="sd-timeline">
                {sdQ.data.historico.map((h) => (
                  <div key={h.id} className="sd-tl-item">
                    <Avatar name={h.autor} size="sm" />
                    <div className="sd-stack-sm" style={{ gap: 2 }}>
                      <span>
                        <strong>{h.autor}</strong>{" "}
                        {h.acao === "concluiu" ? "marcou como atualizada" : h.acao === "reabriu" ? "reabriu a rotina" : "salvou edições"}
                      </span>
                      <span className="sd-muted">
                        {fullDate(h.em)}
                        {h.resumo ? ` · ${h.resumo}` : ""}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </section>
      </div>

      {/* ---------- barra de salvar ---------- */}
      <div className="sd-savebar">
        <div className="sd-savebar-inner">
          <span className="sd-savebar-msg">
            {dirty ? (
              <>
                <span className="sd-unsaved" /> Alterações não salvas
              </>
            ) : (
              <>
                <Check size={16} color="var(--sd-done)" /> Tudo salvo
              </>
            )}
          </span>
          {dirty && (
            <button type="button" className="sd-btn sd-btn--ghost" onClick={() => pristine && setDraft(pristine)} disabled={save.isPending}>
              Descartar
            </button>
          )}
          {status === "atualizada" ? (
            <>
              <button type="button" className="sd-btn" onClick={() => doSave("reabrir")} disabled={save.isPending} title="Volta a rotina para Em andamento">
                <RotateCcw size={16} /> Reabrir
              </button>
              <button type="button" className="sd-btn sd-btn--primary" onClick={() => doSave("salvar")} disabled={!dirty || save.isPending}>
                {save.isPending ? <Loader2 size={16} className="sd-spin" /> : null} Salvar alterações
              </button>
            </>
          ) : (
            <>
              <button type="button" className="sd-btn" onClick={() => doSave("salvar")} disabled={!dirty || save.isPending}>
                {save.isPending ? <Loader2 size={16} className="sd-spin" /> : <PencilLine size={16} />} Salvar rascunho
              </button>
              <button type="button" className="sd-btn sd-btn--done" onClick={() => setConfirmDone(true)} disabled={save.isPending}>
                <Check size={16} /> Marcar como atualizada
              </button>
            </>
          )}
        </div>
      </div>

      {confirmDone && (
        <div className="sd-overlay" role="dialog" aria-modal="true" aria-labelledby="sd-done-t">
          <div className="sd-dialog sd-stack">
            <h2 id="sd-done-t" className="sd-h2">Marcar como atualizada?</h2>
            <p className="sd-sub">
              Confirme que o texto de <strong>{summary.titulo}</strong> está 100% atualizado.
              {dirty && " Suas alterações também serão salvas."}
            </p>
            <div className="sd-banner sd-banner--done">
              <Avatar name={name || "?"} />
              <span>
                Ficará registrado: <strong>Atualizada por {name || "—"}</strong>, agora.
              </span>
            </div>
            <div className="sd-row" style={{ justifyContent: "flex-end" }}>
              <button type="button" className="sd-btn sd-btn--ghost" onClick={() => setConfirmDone(false)}>
                Voltar
              </button>
              <button type="button" className="sd-btn sd-btn--done" onClick={() => doSave("concluir")} disabled={save.isPending}>
                {save.isPending ? <Loader2 size={16} className="sd-spin" /> : <Check size={16} />} Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {conflict && (
        <div className="sd-overlay" role="dialog" aria-modal="true" aria-labelledby="sd-conf-t">
          <div className="sd-dialog sd-stack">
            <h2 id="sd-conf-t" className="sd-h2">Outra pessoa salvou esta rotina</h2>
            <p className="sd-sub">
              <strong>{conflict.por ?? "Outro colaborador"}</strong> salvou uma versão mais nova
              {conflict.em ? ` em ${fullDate(conflict.em)}` : ""} enquanto você editava. Nada foi perdido: o seu texto
              continua aberto aqui.
            </p>
            <div className="sd-stack-sm">
              <button type="button" className="sd-btn" onClick={() => { setConflict(null); loadServerVersion(); }}>
                Ver a versão de {conflict.por ?? "outro colaborador"} (descarta as minhas)
              </button>
              <button
                type="button"
                className="sd-btn sd-btn--primary"
                disabled={save.isPending}
                onClick={() => doSave(conflict.acao, conflict.versao ?? serverVersao)}
              >
                Salvar a minha versão por cima
              </button>
              <button type="button" className="sd-btn sd-btn--ghost" onClick={() => setConflict(null)}>
                Continuar editando
              </button>
            </div>
          </div>
        </div>
      )}

      {lightbox && <Lightbox step={lightbox} onClose={() => setLightbox(null)} />}
    </SdShell>
  );
}

function StatusBanner({ saved }: { saved: SdUpdate | null }) {
  if (!saved) {
    return (
      <div className="sd-banner sd-banner--todo">
        <CircleDashed size={22} className="sd-banner-icon" />
        <div>
          <div className="sd-banner-big">Ninguém começou esta rotina ainda</div>
          <span className="sd-muted">Compare com o manual original, ajuste o texto e salve.</span>
        </div>
      </div>
    );
  }
  if (saved.status === "atualizada") {
    return (
      <div className="sd-banner sd-banner--done">
        <Avatar name={saved.concluidoPor ?? saved.atualizadoPor} size="lg" />
        <div>
          <div className="sd-banner-big">
            Atualizada por {saved.concluidoPor ?? saved.atualizadoPor} em {fullDate(saved.concluidoEm ?? saved.atualizadoEm)}
          </div>
          {saved.atualizadoEm !== saved.concluidoEm && (
            <span>
              Última alteração por {saved.atualizadoPor} em {fullDate(saved.atualizadoEm)}.
            </span>
          )}
          {saved.colaboradores.length > 1 && <span> Participaram: {saved.colaboradores.join(", ")}.</span>}
        </div>
      </div>
    );
  }
  return (
    <div className="sd-banner sd-banner--doing">
      <Avatar name={saved.atualizadoPor} size="lg" />
      <div>
        <div className="sd-banner-big">
          Em andamento — salvo por {saved.atualizadoPor} em {fullDate(saved.atualizadoEm)}
        </div>
        <span>
          Ainda não foi marcada como atualizada.
          {saved.colaboradores.length > 1 && ` Participaram: ${saved.colaboradores.join(", ")}.`}
        </span>
      </div>
    </div>
  );
}

function OriginalStep({ step, onOpen }: { step: StepView; onOpen: () => void }) {
  const img = step.media?.webpUrl || step.media?.pngUrl;
  const extra = step.subCapturas?.length ?? 0;
  return (
    <>
      <p className="sd-original">
        <UiText text={step.originalText} />
      </p>
      {step.stepScope === "external_portal" ? (
        <p className="sd-thumb-note">
          <Globe size={13} /> Etapa fora do Orion{step.portalExterno ? ` (${step.portalExterno})` : ""} — sem print.
        </p>
      ) : img ? (
        <>
          <button type="button" className="sd-thumb" onClick={onOpen} aria-label={`Ampliar print do passo ${step.stepNumber}`}>
            <img src={img} alt={`Print do passo ${step.stepNumber}`} loading="lazy" />
          </button>
          {extra > 0 && <p className="sd-thumb-note">+ {extra} print{extra > 1 ? "s" : ""} deste passo (clique para ver)</p>}
        </>
      ) : (
        <p className="sd-thumb-note">
          <ImageOff size={13} /> Sem print para este passo.
        </p>
      )}
    </>
  );
}

function Lightbox({ step, onClose }: { step: StepView; onClose: () => void }) {
  const frames = [
    ...(step.media ? [{ label: "Print do passo", src: step.media.webpUrl || step.media.pngUrl }] : []),
    ...(step.subCapturas ?? []).map((s, i) => ({ label: `Print ${i + 2}`, src: s.media.webpUrl || s.media.pngUrl })),
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((x) => Math.min(frames.length - 1, x + 1));
      if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [frames.length, onClose]);
  const f = frames[i];
  return (
    <div className="sd-overlay" role="dialog" aria-modal="true" aria-label={`Prints do passo ${step.stepNumber}`} onClick={onClose}>
      <div className="sd-dialog sd-dialog--wide sd-lightbox sd-stack-sm" onClick={(e) => e.stopPropagation()}>
        <div className="sd-row-between">
          <strong>Passo {step.stepNumber}{frames.length > 1 ? ` · ${f?.label}` : ""}</strong>
          <div className="sd-row" style={{ gap: 6 }}>
            {frames.length > 1 && (
              <>
                <button type="button" className="sd-btn sd-btn--sm" disabled={i === 0} onClick={() => setI(i - 1)}>Anterior</button>
                <span className="sd-muted">{i + 1} de {frames.length}</span>
                <button type="button" className="sd-btn sd-btn--sm" disabled={i === frames.length - 1} onClick={() => setI(i + 1)}>Próxima</button>
              </>
            )}
            <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm sd-btn--icon" onClick={onClose} aria-label="Fechar">
              <X size={16} />
            </button>
          </div>
        </div>
        {f && <img src={f.src} alt={`Print do passo ${step.stepNumber}`} />}
        <p className="sd-original"><UiText text={step.originalText} /></p>
      </div>
    </div>
  );
}

/** Campo de texto com botão de negrito (Ctrl+B) e prévia de como fica. */
function EditableText({
  label,
  value,
  onChange,
  placeholder,
  tools,
  compact,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  tools?: React.ReactNode;
  compact?: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const bold = () => {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: a, selectionEnd: b } = el;
    const sel = value.slice(a, b);
    const next = sel
      ? `${value.slice(0, a)}**${sel}**${value.slice(b)}`
      : `${value.slice(0, a)}****${value.slice(b)}`;
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      if (sel) el.setSelectionRange(a, b + 4);
      else el.setSelectionRange(a + 2, a + 2);
    });
  };
  // altura acompanha o conteúdo
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(compact ? 44 : 72, el.scrollHeight + 2)}px`;
  }, [value, compact]);

  return (
    <div>
      <textarea
        ref={ref}
        className="sd-textarea"
        aria-label={label}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
            e.preventDefault();
            bold();
          }
        }}
        style={{ minHeight: compact ? 44 : 72, overflow: "hidden" }}
      />
      {value.includes("**") && (
        <p className="sd-preview">
          <span className="sd-muted">Como fica: </span>
          <UiText text={value} />
        </p>
      )}
      <div className="sd-edit-tools">
        <button type="button" className="sd-btn sd-btn--ghost sd-btn--sm" onClick={bold} title="Negrito (Ctrl+B): destaca menus, botões e campos">
          <Bold size={15} /> Negrito
        </button>
        {tools}
      </div>
    </div>
  );
}
