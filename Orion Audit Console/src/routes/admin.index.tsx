import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AlertTriangle, Check, Download, PencilLine, RotateCcw, Search } from "lucide-react";
import { AdminShell, type AdminTab } from "@/components/sd/AdminShell";
import { Avatar, Card, ProgressBar, Skel, StatusPill, VerdictChip } from "@/components/sd/bits";
import { LoadError } from "@/components/sd/LoadError";
import { useSdAdmin } from "@/hooks/useSd";
import { byModule, byPerson, dailySeries, downloadText, pace, stalled, toCsv } from "@/lib/adminStats";
import { fold, fullDate, moduloNome, SD_STATUS, SD_STATUS_ORDER, timeAgo, VERDICT } from "@/lib/sdLabels";
import { nameKey, type SdLogItem, type SdRoutineItem, type SdStatus } from "@/types/sd";

type Periodo = "hoje" | "7d" | "30d" | "tudo";
interface AdminSearch {
  aba?: AdminTab;
  pessoa?: string;
  acao?: SdLogItem["acao"];
  modulo?: string;
  periodo?: Periodo;
  q?: string;
  status?: SdStatus;
}

const ABAS: AdminTab[] = ["geral", "historico", "rotinas", "equipe"];
const ACOES: SdLogItem["acao"][] = ["salvou", "concluiu", "reabriu"];
const PERIODOS: Periodo[] = ["hoje", "7d", "30d", "tudo"];
const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Painel do gestor · Orion Rotinas" }, { name: "robots", content: "noindex, nofollow" }] }),
  validateSearch: (s: Record<string, unknown>): AdminSearch => ({
    aba: ABAS.includes(s.aba as AdminTab) ? (s.aba as AdminTab) : undefined,
    pessoa: str(s.pessoa),
    acao: ACOES.includes(s.acao as SdLogItem["acao"]) ? (s.acao as SdLogItem["acao"]) : undefined,
    modulo: str(s.modulo),
    periodo: PERIODOS.includes(s.periodo as Periodo) ? (s.periodo as Periodo) : undefined,
    q: str(s.q),
    status: SD_STATUS_ORDER.includes(s.status as SdStatus) ? (s.status as SdStatus) : undefined,
  }),
  component: Admin,
});

const ACAO_META = {
  salvou: { label: "Salvou edições", icon: PencilLine },
  concluiu: { label: "Marcou como atualizada", icon: Check },
  reabriu: { label: "Reabriu", icon: RotateCcw },
} as const;

function Admin() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/admin/" });
  const { data, isLoading, error, refetch } = useSdAdmin();
  const tab = search.aba ?? "geral";
  const set = (p: Partial<AdminSearch>) => navigate({ search: (prev: AdminSearch) => ({ ...prev, ...p }), replace: true });

  return (
    <AdminShell tab={tab}>
      <div className="sd-stack-lg">
        {error && <LoadError error={error} onRetry={() => void refetch()} what="o painel" />}
        {isLoading || !data ? (
          !error && (
            <div className="sd-stack">
              <Skel h={32} w={260} />
              <Skel h={90} />
              <Skel h={220} />
            </div>
          )
        ) : tab === "geral" ? (
          <Geral rotinas={data.rotinas} log={data.historico} geradoEm={data.geradoEm} />
        ) : tab === "historico" ? (
          <Historico rotinas={data.rotinas} log={data.historico} search={search} set={set} />
        ) : tab === "rotinas" ? (
          <Rotinas rotinas={data.rotinas} search={search} set={set} />
        ) : (
          <Equipe rotinas={data.rotinas} log={data.historico} />
        )}
      </div>
    </AdminShell>
  );
}

/* ============================== Visão geral ============================== */
function Geral({ rotinas, log, geradoEm }: { rotinas: SdRoutineItem[]; log: SdLogItem[]; geradoEm: string }) {
  const total = rotinas.length;
  const count = (s: SdStatus) => rotinas.filter((r) => r.sdStatus === s).length;
  const done = count("atualizada");
  const doing = count("em_andamento");
  const todo = count("a_atualizar");
  const p = pace(log, total - done);
  const people = byPerson(rotinas, log);
  const active7 = people.filter((x) => x.ultima && Date.now() - new Date(x.ultima).getTime() < 7 * 86_400_000).length;
  const series = dailySeries(log, 30);
  const max = Math.max(1, ...series.map((d) => d.concluidas + d.salvamentos));
  const late = stalled(rotinas, 3);
  const recent = rotinas
    .filter((r) => r.sdStatus === "atualizada")
    .sort((a, b) => (b.concluidoEm ?? "").localeCompare(a.concluidoEm ?? ""))
    .slice(0, 8);
  const modules = byModule(rotinas).sort((a, b) => moduloNome(a.modulo).localeCompare(moduloNome(b.modulo), "pt-BR"));
  const verdicts = Object.keys(VERDICT)
    .map((k) => {
      const list = rotinas.filter((r) => r.statusAuditoria === k);
      return { k: k as keyof typeof VERDICT, total: list.length, done: list.filter((r) => r.sdStatus === "atualizada").length, todo: list.filter((r) => r.sdStatus === "a_atualizar").length };
    })
    .filter((v) => v.total > 0)
    .sort((a, b) => b.total - a.total);

  return (
    <>
      <div className="sd-row-between">
        <div className="sd-stack-sm">
          <h1 className="sd-h1">Visão geral</h1>
          <p className="sd-sub">Acompanhe o andamento da atualização das {total} rotinas. Atualizado {timeAgo(geradoEm)}.</p>
        </div>
      </div>

      <div className="sd-kpis">
        <Card className="sd-kpi">
          <span className="sd-eyebrow">Atualizadas</span>
          <span className="sd-kpi-num" style={{ color: "var(--sd-done)" }}>{done}</span>
          <span className="sd-kpi-sub">{total ? Math.round((done / total) * 100) : 0}% de {total}</span>
        </Card>
        <Card className="sd-kpi">
          <span className="sd-eyebrow">Em andamento</span>
          <span className="sd-kpi-num" style={{ color: "var(--sd-doing)" }}>{doing}</span>
          <span className="sd-kpi-sub">{late.length} parada{late.length === 1 ? "" : "s"} há mais de 3 dias</span>
        </Card>
        <Card className="sd-kpi">
          <span className="sd-eyebrow">A atualizar</span>
          <span className="sd-kpi-num">{todo}</span>
          <span className="sd-kpi-sub">ninguém começou</span>
        </Card>
        <Card className="sd-kpi">
          <span className="sd-eyebrow">Ritmo</span>
          <span className="sd-kpi-num">{p.porDia.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}<span style={{ fontSize: 14, fontWeight: 500 }}> /dia</span></span>
          <span className="sd-kpi-sub">
            {p.previsao ? `previsão de término: ${p.previsao.toLocaleDateString("pt-BR")}` : "sem conclusões nos últimos 7 dias"}
          </span>
        </Card>
        <Card className="sd-kpi">
          <span className="sd-eyebrow">Colaboradores</span>
          <span className="sd-kpi-num">{people.length}</span>
          <span className="sd-kpi-sub">{active7} ativo{active7 === 1 ? "" : "s"} nos últimos 7 dias</span>
        </Card>
      </div>

      <Card pad>
        <div className="sd-stack-sm">
          <div className="sd-row-between">
            <h2 className="sd-h2">Últimos 30 dias</h2>
            <div className="sd-legend">
              <span><i style={{ background: "var(--sd-done)" }} />Rotinas concluídas</span>
              <span><i style={{ background: "#e8a33c", opacity: 0.55 }} />Salvamentos</span>
            </div>
          </div>
          <div className="sd-bars" role="img" aria-label="Rotinas concluídas e salvamentos por dia nos últimos 30 dias">
            {series.map((d) => {
              const t = d.concluidas + d.salvamentos;
              const [y, m, dd] = d.dia.split("-");
              return (
                <div key={d.dia} title={`${dd}/${m}/${y}: ${d.concluidas} concluída(s), ${d.salvamentos} salvamento(s)`}>
                  {t === 0 ? (
                    <span className="b-zero" />
                  ) : (
                    <>
                      <span className="b-save" style={{ height: `${(d.salvamentos / max) * 100}%`, borderRadius: d.concluidas ? 0 : "3px 3px 0 0" }} />
                      <span className="b-done" style={{ height: `${(d.concluidas / max) * 100}%` }} />
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <div className="sd-bars-axis">
            <span>{series[0].dia.split("-").reverse().slice(0, 2).join("/")}</span>
            <span>hoje</span>
          </div>
        </div>
      </Card>

      <div className="sd-grid-2 sd-grid-2--even">
        <section className="sd-stack-sm">
          <h2 className="sd-h2">Precisam de atenção</h2>
          <Card>
            {late.length === 0 ? (
              <div className="sd-empty">Nenhuma rotina parada há mais de 3 dias.</div>
            ) : (
              <div className="sd-list">
                {late.slice(0, 10).map((r) => (
                  <Link key={r.id} to="/admin/rotina/$id" params={{ id: r.id }} className="sd-item">
                    <AlertTriangle size={16} color="var(--sd-doing)" style={{ flex: "none" }} />
                    <div className="sd-item-main">
                      <span className="sd-item-title">{r.titulo}</span>
                      <span className="sd-item-meta">
                        Em andamento com <strong style={{ color: "var(--sd-text)" }}>{r.atualizadoPor}</strong> · sem salvar {timeAgo(r.atualizadoEm)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </section>
        <section className="sd-stack-sm">
          <h2 className="sd-h2">Últimas concluídas</h2>
          <Card>
            {recent.length === 0 ? (
              <div className="sd-empty">Nenhuma rotina concluída ainda.</div>
            ) : (
              <div className="sd-list">
                {recent.map((r) => (
                  <Link key={r.id} to="/admin/rotina/$id" params={{ id: r.id }} className="sd-item">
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
      </div>

      <div className="sd-grid-2 sd-grid-2--wide">
        <section className="sd-stack-sm">
          <h2 className="sd-h2">Por módulo</h2>
          <Card>
            <table className="sd-table">
              <thead>
                <tr><th>Módulo</th><th>Progresso</th><th className="num">Atualizadas</th><th className="num">Em andamento</th></tr>
              </thead>
              <tbody>
                {modules.map((m) => (
                  <tr key={m.modulo}>
                    <td><Link to="/admin" search={{ aba: "rotinas", modulo: m.modulo }} className="sd-strong">{moduloNome(m.modulo)}</Link></td>
                    <td style={{ width: "40%", verticalAlign: "middle" }}><ProgressBar done={m.atualizadas} doing={m.andamento} total={m.total} small /></td>
                    <td className="num">{m.atualizadas} / {m.total}</td>
                    <td className="num">{m.andamento}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
        <section className="sd-stack-sm">
          <h2 className="sd-h2">Pelo resultado da verificação</h2>
          <Card>
            <table className="sd-table">
              <thead>
                <tr><th>Verificação automática</th><th className="num">Total</th><th className="num">Atualizadas</th><th className="num">Faltam</th></tr>
              </thead>
              <tbody>
                {verdicts.map((v) => (
                  <tr key={v.k}>
                    <td><span className={`sd-chip sd-chip--${VERDICT[v.k].tone}`}>{VERDICT[v.k].label}</span></td>
                    <td className="num">{v.total}</td>
                    <td className="num">{v.done}</td>
                    <td className="num">{v.total - v.done}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      </div>
    </>
  );
}

/* ============================== Histórico ============================== */
function inPeriod(iso: string, p?: Periodo) {
  if (!p || p === "tudo") return true;
  const t = new Date(iso).getTime();
  if (p === "hoje") return new Date(iso).toDateString() === new Date().toDateString();
  return Date.now() - t <= (p === "7d" ? 7 : 30) * 86_400_000;
}

function Historico({ rotinas, log, search, set }: { rotinas: SdRoutineItem[]; log: SdLogItem[]; search: AdminSearch; set: (p: Partial<AdminSearch>) => void }) {
  const [limit, setLimit] = useState(100);
  const people = useMemo(() => byPerson(rotinas, log).map((p) => p.nome), [rotinas, log]);
  const modulos = useMemo(() => [...new Set(rotinas.map((r) => r.modulo))].sort((a, b) => moduloNome(a).localeCompare(moduloNome(b), "pt-BR")), [rotinas]);
  const rows = useMemo(() => {
    const q = fold(search.q ?? "").trim();
    return log.filter(
      (l) =>
        (!search.pessoa || nameKey(l.autor) === nameKey(search.pessoa)) &&
        (!search.acao || l.acao === search.acao) &&
        (!search.modulo || l.rotinaModulo === search.modulo) &&
        inPeriod(l.em, search.periodo) &&
        (!q || fold(`${l.rotinaTitulo ?? ""} ${l.routineId} ${l.resumo ?? ""}`).includes(q)),
    );
  }, [log, search]);

  const exportCsv = () =>
    downloadText(
      `historico-rotinas-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(
        ["Data e hora", "Colaborador", "Ação", "Código", "Rotina", "Módulo", "Versão", "O que mudou"],
        rows.map((l) => [fullDate(l.em), l.autor, ACAO_META[l.acao].label, l.routineId, l.rotinaTitulo, moduloNome(l.rotinaModulo ?? ""), l.versao, l.resumo]),
      ),
    );

  return (
    <>
      <div className="sd-row-between">
        <div className="sd-stack-sm">
          <h1 className="sd-h1">Histórico</h1>
          <p className="sd-sub">Tudo o que foi salvo, concluído ou reaberto, por quem e quando.</p>
        </div>
        <button type="button" className="sd-btn" onClick={exportCsv} disabled={rows.length === 0}>
          <Download size={16} /> Baixar planilha (.csv)
        </button>
      </div>

      <div className="sd-filters">
        <label className="sd-search" style={{ flex: "1 1 240px" }}>
          <Search size={16} aria-hidden />
          <input className="sd-input" style={{ width: "100%" }} placeholder="Buscar rotina ou alteração…" value={search.q ?? ""} onChange={(e) => set({ q: e.target.value || undefined })} aria-label="Buscar" />
        </label>
        <select className="sd-select" value={search.pessoa ?? ""} onChange={(e) => set({ pessoa: e.target.value || undefined })} aria-label="Colaborador">
          <option value="">Todos os colaboradores</option>
          {people.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <select className="sd-select" value={search.acao ?? ""} onChange={(e) => set({ acao: (e.target.value || undefined) as SdLogItem["acao"] | undefined })} aria-label="Ação">
          <option value="">Todas as ações</option>
          {ACOES.map((a) => <option key={a} value={a}>{ACAO_META[a].label}</option>)}
        </select>
        <select className="sd-select" value={search.modulo ?? ""} onChange={(e) => set({ modulo: e.target.value || undefined })} aria-label="Módulo">
          <option value="">Todos os módulos</option>
          {modulos.map((m) => <option key={m} value={m}>{moduloNome(m)}</option>)}
        </select>
        <select className="sd-select" value={search.periodo ?? "tudo"} onChange={(e) => set({ periodo: e.target.value === "tudo" ? undefined : (e.target.value as Periodo) })} aria-label="Período">
          <option value="tudo">Todo o período</option>
          <option value="hoje">Hoje</option>
          <option value="7d">Últimos 7 dias</option>
          <option value="30d">Últimos 30 dias</option>
        </select>
      </div>

      <Card>
        {rows.length === 0 ? (
          <div className="sd-empty">Nenhum registro com esses filtros.</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="sd-table">
              <thead>
                <tr><th>Quando</th><th>Colaborador</th><th>Ação</th><th>Rotina</th><th>O que mudou</th></tr>
              </thead>
              <tbody>
                {rows.slice(0, limit).map((l) => {
                  const A = ACAO_META[l.acao];
                  return (
                    <tr key={l.id}>
                      <td style={{ whiteSpace: "nowrap" }} title={timeAgo(l.em)}>{fullDate(l.em)}</td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <span className="sd-row" style={{ gap: 8, flexWrap: "nowrap" }}><Avatar name={l.autor} size="sm" />{l.autor}</span>
                      </td>
                      <td><span className={`sd-acao sd-acao--${l.acao}`}><A.icon size={14} />{A.label}</span></td>
                      <td className="wrap">
                        <Link to="/admin/rotina/$id" params={{ id: l.routineId }} className="sd-strong">{l.rotinaTitulo ?? l.routineId}</Link>
                        <div className="sd-muted">{moduloNome(l.rotinaModulo ?? "")} · {l.routineId}</div>
                      </td>
                      <td className="wrap sd-muted">{l.resumo}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      {rows.length > limit && (
        <button type="button" className="sd-btn" style={{ alignSelf: "center" }} onClick={() => setLimit((n) => n + 200)}>
          Mostrar mais ({rows.length - limit} restantes)
        </button>
      )}
    </>
  );
}

/* ============================== Rotinas ============================== */
function Rotinas({ rotinas, search, set }: { rotinas: SdRoutineItem[]; search: AdminSearch; set: (p: Partial<AdminSearch>) => void }) {
  const [limit, setLimit] = useState(150);
  const modulos = useMemo(() => [...new Set(rotinas.map((r) => r.modulo))].sort((a, b) => moduloNome(a).localeCompare(moduloNome(b), "pt-BR")), [rotinas]);
  const people = useMemo(() => [...new Set(rotinas.flatMap((r) => r.colaboradores))].sort((a, b) => a.localeCompare(b, "pt-BR")), [rotinas]);
  const rows = useMemo(() => {
    const q = fold(search.q ?? "").trim();
    return rotinas
      .filter(
        (r) =>
          (!search.status || r.sdStatus === search.status) &&
          (!search.modulo || r.modulo === search.modulo) &&
          (!search.pessoa || r.colaboradores.some((c) => nameKey(c) === nameKey(search.pessoa!))) &&
          (!q || fold(`${r.titulo} ${r.id}`).includes(q)),
      )
      .sort((a, b) => (b.atualizadoEm ?? "").localeCompare(a.atualizadoEm ?? "") || a.id.localeCompare(b.id, "pt-BR", { numeric: true }));
  }, [rotinas, search]);

  const exportCsv = () =>
    downloadText(
      `rotinas-status-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(
        ["Código", "Rotina", "Módulo", "Verificação automática", "Status", "Iniciada por", "Iniciada em", "Última edição por", "Última edição em", "Atualizada por", "Atualizada em", "Participantes", "Versões"],
        rows.map((r) => [r.id, r.titulo, moduloNome(r.modulo), VERDICT[r.statusAuditoria]?.label, SD_STATUS[r.sdStatus].label, r.iniciadoPor, fullDate(r.iniciadoEm), r.atualizadoPor, fullDate(r.atualizadoEm), r.concluidoPor, fullDate(r.concluidoEm), r.colaboradores.join(", "), r.versao ?? 0]),
      ),
    );

  return (
    <>
      <div className="sd-row-between">
        <div className="sd-stack-sm">
          <h1 className="sd-h1">Rotinas</h1>
          <p className="sd-sub">{rows.length} de {rotinas.length} rotinas · as editadas mais recentemente primeiro.</p>
        </div>
        <button type="button" className="sd-btn" onClick={exportCsv}>
          <Download size={16} /> Baixar planilha (.csv)
        </button>
      </div>
      <div className="sd-filters">
        <label className="sd-search" style={{ flex: "1 1 240px" }}>
          <Search size={16} aria-hidden />
          <input className="sd-input" style={{ width: "100%" }} placeholder="Buscar rotina…" value={search.q ?? ""} onChange={(e) => set({ q: e.target.value || undefined })} aria-label="Buscar rotina" />
        </label>
        <select className="sd-select" value={search.status ?? ""} onChange={(e) => set({ status: (e.target.value || undefined) as SdStatus | undefined })} aria-label="Status">
          <option value="">Todos os status</option>
          {SD_STATUS_ORDER.map((s) => <option key={s} value={s}>{SD_STATUS[s].label}</option>)}
        </select>
        <select className="sd-select" value={search.modulo ?? ""} onChange={(e) => set({ modulo: e.target.value || undefined })} aria-label="Módulo">
          <option value="">Todos os módulos</option>
          {modulos.map((m) => <option key={m} value={m}>{moduloNome(m)}</option>)}
        </select>
        <select className="sd-select" value={search.pessoa ?? ""} onChange={(e) => set({ pessoa: e.target.value || undefined })} aria-label="Colaborador">
          <option value="">Qualquer colaborador</option>
          {people.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <Card>
        <div style={{ overflowX: "auto" }}>
          <table className="sd-table">
            <thead>
              <tr><th>Rotina</th><th>Status</th><th>Última edição</th><th>Atualizada por</th></tr>
            </thead>
            <tbody>
              {rows.slice(0, limit).map((r) => (
                <tr key={r.id}>
                  <td className="wrap">
                    <Link to="/admin/rotina/$id" params={{ id: r.id }} className="sd-strong">{r.titulo}</Link>
                    <div className="sd-row" style={{ gap: 6, marginTop: 4 }}>
                      <span className="sd-muted">{moduloNome(r.modulo)} · {r.id}</span>
                      <VerdictChip status={r.statusAuditoria} tags={r.reviewTags} />
                    </div>
                  </td>
                  <td><StatusPill status={r.sdStatus} /></td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    {r.atualizadoPor ? (<><strong>{r.atualizadoPor}</strong><div className="sd-muted">{fullDate(r.atualizadoEm)}</div></>) : <span className="sd-muted">—</span>}
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    {r.concluidoPor ? (<><strong style={{ color: "var(--sd-done)" }}>{r.concluidoPor}</strong><div className="sd-muted">{fullDate(r.concluidoEm)}</div></>) : <span className="sd-muted">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {rows.length > limit && (
        <button type="button" className="sd-btn" style={{ alignSelf: "center" }} onClick={() => setLimit((n) => n + 300)}>
          Mostrar mais ({rows.length - limit} restantes)
        </button>
      )}
    </>
  );
}

/* ============================== Equipe ============================== */
function Equipe({ rotinas, log }: { rotinas: SdRoutineItem[]; log: SdLogItem[] }) {
  const people = byPerson(rotinas, log);
  const exportCsv = () =>
    downloadText(
      `equipe-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(
        ["Colaborador", "Atualizadas", "Em andamento", "Rotinas em que participou", "Salvamentos", "Concluídas nos últimos 7 dias", "Primeira atividade", "Última atividade"],
        people.map((p) => [p.nome, p.atualizadas, p.emAndamento, p.rotinasTocadas, p.salvamentos, p.ultimos7, fullDate(p.primeira), fullDate(p.ultima)]),
      ),
    );
  return (
    <>
      <div className="sd-row-between">
        <div className="sd-stack-sm">
          <h1 className="sd-h1">Equipe</h1>
          <p className="sd-sub">Produção de cada colaborador. Clique em um nome para ver o histórico dele.</p>
        </div>
        <button type="button" className="sd-btn" onClick={exportCsv} disabled={people.length === 0}>
          <Download size={16} /> Baixar planilha (.csv)
        </button>
      </div>
      <Card>
        {people.length === 0 ? (
          <div className="sd-empty">Ninguém começou ainda.</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="sd-table">
              <thead>
                <tr>
                  <th>Colaborador</th><th className="num">Atualizadas</th><th className="num">Em andamento</th>
                  <th className="num">Participou</th><th className="num">Salvamentos</th><th className="num">Últimos 7 dias</th>
                  <th>Primeira atividade</th><th>Última atividade</th>
                </tr>
              </thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p.nome}>
                    <td>
                      <Link to="/admin" search={{ aba: "historico", pessoa: p.nome }} className="sd-row" style={{ gap: 10, flexWrap: "nowrap", textDecoration: "none" }}>
                        <Avatar name={p.nome} size="sm" /><strong>{p.nome}</strong>
                      </Link>
                    </td>
                    <td className="num"><strong style={{ color: "var(--sd-done)" }}>{p.atualizadas}</strong></td>
                    <td className="num">{p.emAndamento}</td>
                    <td className="num">{p.rotinasTocadas}</td>
                    <td className="num">{p.salvamentos}</td>
                    <td className="num">{p.ultimos7}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{fullDate(p.primeira)}</td>
                    <td style={{ whiteSpace: "nowrap" }} title={fullDate(p.ultima)}>{timeAgo(p.ultima)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
