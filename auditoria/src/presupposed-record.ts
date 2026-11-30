/**
 * Registro pressuposto aberto (Fase 5, `notas`): o manual começa DENTRO de um protocolo já existente
 * ("Na tela do Protocolo aberto, acesse o card **Qualificação das Partes**", "No protocolo ativo, selecione...").
 *
 * Antes, o executor procurava o card na Home (`#/inicio`) e emitia `[ATT]` com evidência lida em `#/inicio`:
 * afirmação editorial falsa sobre uma tela que nunca foi aberta. Agora, antes do 1º passo do Orion TN, o executor
 * abre um protocolo EXISTENTE só em leitura:
 *
 *   `#/protocolo` (Notas > Consultas > Protocolos) -> Escrevente + Mês de recepção (o filtro exige os dois) -> Pré-Filtro de Grade
 *   (ADR-029, nunca grava) -> ação de linha Alterar/Consultar da 1ª linha (ADR-020; Excluir nunca)
 *   -> tela do protocolo.
 *
 * Nada é gravado e o texto do manual não muda (Evidência Estrita, ADR-017): o contexto aberto vai para o
 * frontmatter (`contexto_pressuposto`) e os alvos do passo continuam sendo medidos ao vivo na tela aberta. Se não
 * houver protocolo a abrir, o classificador trata a tela pressuposta como dependência de outra rotina (`[XRX]`).
 */
import type { AgentBrowserClient } from './browser.js';
import { NAV_ZONE_SELECTOR } from './dom-geometry.js';
import { autoFilterEmptyGrid, findMonthSelect, orderMonthsFromCurrent, selectMonthOption, type MonthSelectOption } from './grid-prefilter.js';
import { actionKindOfTerm, type GridActionKind } from './icon-action-resolver.js';
import type { RoutineStep } from './types.js';

export interface PresupposedRecordContext {
  entity: 'protocolo';
  /** Trecho do passo que pressupõe o registro aberto */
  cue: string;
  stepNumber: number;
  /**
   * `existing`: protocolo já existente ("Na tela do Protocolo aberto"); `new`: formulário de abertura ("Abra o novo
   * protocolo"); `existing_or_new`: a tela de cadastro/abertura serve, um existente é preferido ("No cadastro do protocolo").
   */
  mode: 'existing' | 'new' | 'existing_or_new';
  /**
   * Rodada Global de Sanitização (ADR-043): `before_step` (padrão) abre o registro ANTES do passo pressuposto, que
   * começa dentro dele ("Na tela do Protocolo aberto, ..."). `after_navigation`: o passo percorre um caminho de menu
   * até a listagem e manda abrir/localizar o registro ("acesse **Notas** > **Protocolo** e abra o ato"); o caminho é
   * percorrido e demarcado normalmente e o registro é aberto em leitura antes do passo SEGUINTE.
   */
  timing?: 'before_step' | 'after_navigation';
}

export interface PresupposedRecordOutcome {
  entity: 'protocolo';
  stepNumber: number;
  opened: boolean;
  /** A sessão já estava na tela de um protocolo */
  alreadyOpen?: boolean;
  listRoute?: string;
  action?: string;
  rowText?: string;
  route?: string;
  reason: string;
}

const strip = (s: string) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

/** Locuções de abertura do passo (texto sem acento, minúsculo, sem asteriscos), na ordem de teste. */
const PROTOCOL_CUES: Array<{ re: RegExp; mode: PresupposedRecordContext['mode'] }> = [
  // Formulário de abertura: "Abra o novo protocolo", "crie um novo protocolo", "Estando na tela de Novo Protocolo"
  { re: /^(?:\d+\.\s*)?((?:[a-z,]+ ){0,6}?(?:abra|abrir|crie|criar) (?:o|um) novo protocolo|estando na tela de novo protocolo)\b/, mode: 'new' },
  // Tela de abertura/cadastro: o formulário serve, um protocolo existente é preferido
  {
    re: /^(?:\d+\.\s*)?(na tela de (?:abertura|cadastro)(?: de partes)?(?: ou (?:de )?edicao)? do protocolo|no cadastro do protocolo)\b/,
    mode: 'existing_or_new'
  },
  // Protocolo existente: "Na tela do Protocolo (aberto|ativo)", "No protocolo ...", "Com o protocolo aberto ..."
  {
    re: /^(?:\d+\.\s*)?(na tela d[oe] (?:edicao d[oe] )?protocolo|no protocolo|com o protocolo|dentro do protocolo|a partir do protocolo|(?:localize|localizar|abra|abrir)(?: e (?:abra|abrir))? o protocolo)\b/,
    mode: 'existing'
  },
  // Contexto no meio do passo: "No card do **Editor de Texto** do protocolo", "Na aba **Editor** do protocolo"
  { re: /\b((?:aba|card|guia) (?:d[oa] )?[^.;:]{0,40}? do protocolo)\b/, mode: 'existing' }
];

/**
 * O fallback de `existing_or_new` abriu só o formulário de Novo protocolo (não gravado). Os cards/abas de trabalho
 * (Partes, Imóveis, Custas, Editor...) só aparecem depois de Salvar: a ausência deles ali não prova defasagem.
 */
export const openedOnlyUnsavedForm = (o: PresupposedRecordOutcome | undefined, ctx: PresupposedRecordContext | null): boolean =>
  !!o && o.opened && ctx?.mode === 'existing_or_new' && o.listRoute === NEW_FORM_ROUTE;

/** Telas do próprio protocolo (cadastro/edição aberta). A consulta `#/protocolo`, a agenda e o Editor não contam. */
/**
 * Com o registro pressuposto já aberto, o próprio nome da entidade em negrito no passo pressuposto
 * ("Na tela do **Protocolo**, acessar a guia **Partes**") descreve a tela em que a sessão está, não um alvo a
 * localizar. Só sai da lista de alvos (o texto do manual fica intacto, Evidência Estrita).
 */
export function stripPresupposedEntityTargets(step: RoutineStep, entity: PresupposedRecordContext['entity']): { step: RoutineStep; removed: string[] } {
  const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/["'*]/g, '').replace(/\s+/g, ' ').trim();
  const re = entity === 'protocolo' ? /^(o |do |no )?protocolos?( aberto| ativo| notarial| em edicao| desejado)?$/ : /^$/;
  const drop = (t: string) => re.test(norm(t));
  const removed = step.targets.filter(drop);
  if (removed.length === 0) return { step, removed };
  const mainCount = step.mainTargetCount ?? step.targets.length;
  const removedFromMain = step.targets.slice(0, mainCount).filter(drop).length;
  return { step: { ...step, targets: step.targets.filter(t => !drop(t)), mainTargetCount: mainCount - removedFromMain }, removed };
}

export const isProtocolRecordHash = (hash: string | null | undefined): boolean =>
  /^#\/protocolo\/(?!aberto\b|consultaTexto\b)[^/?]+/.test(String(hash ?? ''));

/** Registro aberto na listagem alcançada pelo passo: "o ato rejeitado", "a escritura imobiliária", "o protocolo afetado". */
const RECORD_NOUN = '(?:ato|atos|protocolo|escritura|lavratura|registro)';
const OPEN_VERB = '(?:abra|abrir|localize|localizar|selecione|selecionar|pesquise|pesquisar)';
/**
 * Passo que navega até a listagem de protocolos e manda abrir um registro dela (Rodada Global de Sanitização):
 * - "acesse o menu **Notas** > submenu **Protocolo** e localize o ato rejeitado" (C-GERAL-01/03/07, C-GERAL-06);
 * - "abra o protocolo afetado no menu **Notas** > **Protocolo**" (C-GERAL-02);
 * - "No módulo **Notas**, acesse a aba **Protocolos** e abra o protocolo originado..." (R-37.1).
 * O destino da navegação é uma listagem de protocolos (nunca "Novo protocolo") e o verbo de abertura vem depois dela
 * (ou o caminho vem depois de "abra o protocolo ... no menu").
 */
const NAVIGATE_THEN_OPEN_CUES: RegExp[] = [
  new RegExp(`((?<!novo )\\bprotocolos?\\b[^.;:]{0,40}?(?:\\be\\b|,|para|depois)\\s+(?:entao\\s+)?${OPEN_VERB}\\s+(?:o|a|os|as|um|uma)\\s+(?:[a-z]+\\s+){0,2}?${RECORD_NOUN}\\b)`),
  new RegExp(`(${OPEN_VERB}\\s+(?:o|a|um|uma)\\s+${RECORD_NOUN}\\b[^.;:]{0,50}?\\b(?:no|pelo|via|atraves do)\\s+(?:menu|submenu|modulo)\\b[^.;:]*?(?<!novo )\\bprotocolos?\\b)`)
];

/**
 * Detector PURO: o 1º passo executado no Orion TN pressupõe um protocolo aberto?
 * - Sem caminho de menu: locuções que começam dentro do protocolo (`before_step`, ADR-042).
 * - Com caminho de menu (`>`) ou aba/menu citado até a listagem de protocolos e verbo de abertura do registro:
 *   `after_navigation` (o caminho é percorrido pela árvore, ADR-016, e o registro é aberto antes do passo seguinte).
 *   Caminho de criação ("Notas > Protocolo > Novo Protocolo") nunca conta.
 */
export function detectPresupposedRecord(step: Pick<RoutineStep, 'stepNumber' | 'rawText'> | undefined): PresupposedRecordContext | null {
  if (!step) return null;
  const raw = String(step.rawText ?? '');
  const text = strip(raw.replace(/\*\*/g, ''));
  const navigateThenOpen = (): PresupposedRecordContext | null => {
    if (/\bnovo protocolo\b/.test(text)) return null;
    for (const re of NAVIGATE_THEN_OPEN_CUES) {
      const m = text.match(re);
      if (m) return { entity: 'protocolo', cue: m[1], stepNumber: step.stepNumber, mode: 'existing', timing: 'after_navigation' };
    }
    return null;
  };
  if (raw.includes('>')) return navigateThenOpen();
  for (const cue of PROTOCOL_CUES) {
    const m = text.match(cue.re);
    if (m) return { entity: 'protocolo', cue: m[1], stepNumber: step.stepNumber, mode: cue.mode, timing: 'before_step' };
  }
  // Sem `>`, a navegação até a listagem vem por aba/menu citado ("acesse a aba **Protocolos** e abra o protocolo")
  return /\b(?:acesse|acessar|va|entre|navegue)\b[^.;:]{0,30}\b(?:aba|menu|submenu|modulo|tela)\b/.test(text) ? navigateThenOpen() : null;
}

/** Prioridade da ação de linha: abrir para edição mostra todos os cards; Consultar é a alternativa. Excluir nunca. */
const ACTION_PRIORITY: GridActionKind[] = ['alterar', 'consultar'];
const ICON_KIND: Array<[GridActionKind, RegExp]> = [
  ['consultar', /(^|[-_\s])(eye|eye-open|search|zoom-in)([-_\s]|$)/],
  ['alterar', /(^|[-_\s])(pencil|edit|pencil-square|create)([-_\s]|$)/],
  ['excluir', /(^|[-_\s])(remove|remove-sign|remove-circle|trash|times|bin|delete)([-_\s]|$)/]
];
function kindOf(label: string, classes: string): GridActionKind | null {
  const byLabel = label ? actionKindOfTerm(label) : null;
  if (byLabel) return byLabel;
  const tokens = classes.split(/\s+/).filter(Boolean);
  for (const [kind, rx] of ICON_KIND) if (tokens.some(t => rx.test(t))) return kind;
  return null;
}

export interface ProtocolRowAction {
  selector: string;
  label: string;
  classes: string;
}

export interface ProtocolRowCandidate {
  rowText: string;
  actions: ProtocolRowAction[];
}

interface RawRowsScan {
  rowCount: number;
  rows: ProtocolRowCandidate[];
}

/**
 * Escolhe a melhor linha da grade de protocolos e a ação de abertura em leitura (`alterar` -> `consultar`; `excluir`
 * nunca). Prioriza protocolos `Em andamento` (todos os cards/controles liberados), depois ativos/lavrados (evitando
 * `Inutilizado`, `Cancelado` ou `Estornado`), e por último qualquer linha com ação válida.
 */
export function chooseProtocolRowAction(
  rows: ProtocolRowCandidate[]
): { rowText: string; action: ProtocolRowAction & { kind: GridActionKind } } | null {
  const ranked = rows
    .map((row, idx) => {
      const typed = row.actions.map(a => ({ ...a, kind: kindOf(a.label, a.classes) }));
      const pick = ACTION_PRIORITY.map(k => typed.find(a => a.kind === k)).find(Boolean) as
        | (ProtocolRowAction & { kind: GridActionKind })
        | undefined;
      if (!pick) return null;
      const t = strip(row.rowText);
      const isInProgress = /\bem andamento\b/.test(t);
      const isInactive = /\b(inutilizad|cancelad|estorn)/.test(t);
      const tier = isInProgress ? 0 : !isInactive ? 1 : 2;
      const actionRank = pick.kind === 'alterar' ? 0 : 1;
      return { rowText: row.rowText, action: pick, tier, actionRank, idx };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => a.tier - b.tier || a.actionRank - b.actionRank || a.idx - b.idx);

  return ranked[0] ? { rowText: ranked[0].rowText, action: ranked[0].action } : null;
}

/** Varre até 10 linhas visíveis da grade de protocolos e carimba as ações icônicas de cada linha. */
function buildProtocolRowsScanScript(token: string): string {
  return `
(() => {
  const NAV = ${JSON.stringify(NAV_ZONE_SELECTOR)};
  const vis = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.display !== 'none' && s.visibility !== 'hidden'; };
  const modal = Array.from(document.querySelectorAll('.modal.in, .modal.show, [role="dialog"]')).find(vis);
  const scope = modal || document;
  const trs = Array.from(scope.querySelectorAll('table tbody tr, [role="row"]'))
    .filter(vis).filter(r => !r.closest(NAV) && r.querySelector('td, [role="gridcell"]') && !r.querySelector('th'));
  if (trs.length === 0) return JSON.stringify({ rowCount: 0, rows: [] });
  const ICON = 'a, button, [role="button"], em, i, span[class*="glyphicon"], span[class*="halflings"], span[class*="fa-"]';
  const clsOf = e => String((e.className && e.className.baseVal !== undefined) ? e.className.baseVal : e.className || '');
  const rows = [];
  let seq = 0;
  for (const row of trs.slice(0, 10)) {
    const units = [];
    for (const el of Array.from(row.querySelectorAll(ICON)).filter(vis)) {
      const unit = el.closest('a, button, [role="button"]') && row.contains(el.closest('a, button, [role="button"]')) ? el.closest('a, button, [role="button"]') : el;
      if (units.includes(unit)) continue;
      if (unit.disabled || unit.getAttribute('aria-disabled') === 'true' || unit.classList.contains('disabled')) continue;
      const iconish = /glyphicon|halflings|fa-|fa |icon/.test(clsOf(unit) + ' ' + Array.from(unit.querySelectorAll('*')).map(clsOf).join(' ')) || unit.querySelector('em, i, span[class*="glyphicon"]');
      const labelled = unit.getAttribute('title') || unit.getAttribute('aria-label') || unit.getAttribute('data-original-title');
      if (!iconish && !labelled) continue;
      units.push(unit);
    }
    const actions = units.map(u => {
      const inner = u.querySelector('[title], [data-original-title], [aria-label], [alt]');
      const pick = [
        u.getAttribute('title'), u.getAttribute('data-original-title'),
        u.getAttribute('aria-label'), u.getAttribute('alt'),
        inner && inner.getAttribute('title'), inner && inner.getAttribute('data-original-title'),
        inner && inner.getAttribute('aria-label'), (u.innerText || '').trim()
      ].find(v => v && String(v).trim());
      const stamp = 'data-orion-proto-icon-${token}-' + (seq++);
      u.setAttribute(stamp, '1');
      const classes = (clsOf(u) + ' ' + Array.from(u.querySelectorAll('*')).map(clsOf).join(' ')).toLowerCase();
      return { selector: '[' + stamp + ']', label: pick ? String(pick).trim().slice(0, 60) : '', classes };
    });
    rows.push({ rowText: (row.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 140), actions });
  }
  return JSON.stringify({ rowCount: trs.length, rows });
})()`;
}

const readHash = async (client: AgentBrowserClient): Promise<string> =>
  (await client.evalJson<string>('JSON.stringify(window.location.hash || "")').catch(() => '')) || '';

/**
 * Listagem de protocolos existentes: Notas > Consultas > Protocolos. ("Protocolos em aberto", `#/protocolo/aberto`,
 * é uma agenda FullCalendar, sem linhas nem ações de linha.) O **Filtrar** exige **Escrevente** + **Mês de recepção**
 * (mês atual, regredindo); só o mês não basta.
 */
const LIST_ROUTE = '#/protocolo';
/** Formulário de abertura (Notas > Novo protocolo). Abrir não grava; os cards de trabalho só aparecem após Salvar. */
const NEW_FORM_ROUTE = '#/protocolo/cadastrar';
const ESCREVENTE_SELECT = '#inputEscrevente';
const MAX_MONTHS = 3;
const MAX_ESCREVENTES = 3;

async function listSelectOptions(client: AgentBrowserClient, selector: string): Promise<Array<{ index: number; value: string; text: string }>> {
  const raw = await client
    .evalJson<Array<{ index: number; value: string; text: string }>>(
      `JSON.stringify((() => { const s = document.querySelector(${JSON.stringify(selector)}); if (!s || s.tagName !== 'SELECT' || s.disabled) return []; return Array.from(s.options).map((o, index) => ({ index, value: o.value || '', text: (o.text || '').trim() })).filter(o => o.index > 0 && o.text && !/selecione/i.test(o.text)); })())`
    )
    .catch(() => null);
  return Array.isArray(raw) ? raw : [];
}

/**
 * Abre, só em leitura, um protocolo existente. Nunca lança; nunca grava (só o filtro da consulta, o Filtrar do
 * Pré-Filtro e a ação de linha Alterar/Consultar).
 */
export async function openPresupposedRecord(
  client: AgentBrowserClient,
  ctx: PresupposedRecordContext
): Promise<PresupposedRecordOutcome> {
  const base = { entity: ctx.entity, stepNumber: ctx.stepNumber } as const;
  try {
    const start = await readHash(client);
    if (isProtocolRecordHash(start)) return { ...base, opened: true, alreadyOpen: true, route: start, reason: 'a sessão já estava na tela de um protocolo' };

    const openNewForm = async (prior: string): Promise<PresupposedRecordOutcome | null> => {
      await client.jumpHash(NEW_FORM_ROUTE);
      await client.wait(2500);
      await client.waitForNetworkIdle({ timeoutMs: 8000 }).catch(() => null);
      const route = await readHash(client);
      if (!isProtocolRecordHash(route)) return null;
      return {
        ...base,
        opened: true,
        listRoute: NEW_FORM_ROUTE,
        action: 'Novo protocolo',
        route,
        reason: `${prior}formulário de Novo protocolo aberto (tela de abertura/cadastro citada pelo manual); nada foi gravado`
      };
    };
    if (ctx.mode === 'new') {
      const r = await openNewForm('');
      return r ?? { ...base, opened: false, reason: `${NEW_FORM_ROUTE}: o formulário de Novo protocolo não abriu` };
    }

    await client.jumpHash(LIST_ROUTE);
    await client.wait(2000);
    await client.waitForNetworkIdle({ timeoutMs: 8000 }).catch(() => null);
    const landed = await readHash(client);
    if (!landed.startsWith(LIST_ROUTE)) return { ...base, opened: false, reason: `${LIST_ROUTE}: a rota não abriu (${landed || 'sem hash'})` };

    const reasons: string[] = [];

    const openFromPopulatedGrid = async (
      filterDesc: string,
      prefilterReason: string
    ): Promise<{ outcome?: PresupposedRecordOutcome; fatalReason?: string; retryableReason?: string }> => {
      const token = Math.random().toString(36).slice(2, 10);
      const scan = await client.evalJson<RawRowsScan>(buildProtocolRowsScanScript(token)).catch(() => null);
      if (!scan || scan.rowCount === 0 || scan.rows.length === 0) {
        return { retryableReason: `${filterDesc}: grade sem linhas de protocolo` };
      }
      const chosen = chooseProtocolRowAction(scan.rows);
      if (!chosen) {
        const sample = scan.rows[0]?.actions.map(a => a.label || a.classes.slice(0, 40) || '?').join(', ') || 'nenhuma';
        return { fatalReason: `${filterDesc}: nenhuma linha tem ação Alterar/Consultar (ações da 1ª linha: ${sample})` };
      }
      await client.click(chosen.action.selector);
      await client.wait(2500);
      await client.waitForNetworkIdle({ timeoutMs: 10000 }).catch(() => null);
      const route = await readHash(client);
      if (isProtocolRecordHash(route)) {
        return {
          outcome: {
            ...base,
            opened: true,
            listRoute: LIST_ROUTE,
            action: chosen.action.label || chosen.action.kind,
            rowText: chosen.rowText,
            route,
            reason: `protocolo existente aberto em leitura a partir de Notas > Consultas > Protocolos (${filterDesc}; ${prefilterReason}; ação "${chosen.action.label || chosen.action.kind}"); nada foi gravado`
          }
        };
      }
      return { fatalReason: `${filterDesc}: a ação "${chosen.action.label || chosen.action.kind}" não abriu a tela do protocolo (${route || 'sem hash'})` };
    };

    // O filtro de Notas > Consultas > Protocolos exige **Escrevente** E ao menos um filtro de data: o título do
    // Filtrar visível diz "Selecione um escrevente e preencha ao menos um dos filtros obrigatórios". Combinação
    // validada ao vivo (2026-11-27): Escrevente ativo + Mês de recepção (mês atual, regredindo) habilita o Filtrar.
    // Escreventes ativos primeiro; cada combinação é uma consulta somente leitura.
    const options = await listSelectOptions(client, ESCREVENTE_SELECT);
    const escreventes = [...options.filter(o => !/inativ/i.test(o.text)), ...options.filter(o => /inativ/i.test(o.text))].slice(0, MAX_ESCREVENTES);
    outer: for (const esc of escreventes.length > 0 ? escreventes : [null]) {
      if (esc) await selectMonthOption(client, ESCREVENTE_SELECT, esc);
      const who = esc ? `escrevente "${esc.text}"` : 'sem escrevente';
      const monthAttempts: Array<MonthSelectOption | null> = [];
      {
        // Relocalizado DEPOIS do Escrevente: a troca re-renderiza o select de mês e apaga o carimbo anterior.
        const ms = await findMonthSelect(client);
        monthAttempts.push(...(ms ? orderMonthsFromCurrent(ms.options).slice(0, MAX_MONTHS) : []));
      }
      if (monthAttempts.length === 0) monthAttempts.push(null);
      for (const m of monthAttempts) {
        const monthSelect = m ? await findMonthSelect(client) : null;
        if (m && monthSelect) await selectMonthOption(client, monthSelect.selector, m);
        const filterDesc = m && monthSelect ? `${who} + ${monthSelect.label} = "${m.text}"` : who;
        const prefilter = await autoFilterEmptyGrid(client, { strategies: m ? ['as_is'] : ['as_is', 'wide_period'] });
        if (!prefilter.populated && prefilter.rowsBefore <= 0) {
          reasons.push(`${filterDesc}: ${prefilter.reason}`);
          continue;
        }
        const res = await openFromPopulatedGrid(filterDesc, prefilter.reason);
        if (res.outcome) return res.outcome;
        if (res.fatalReason) {
          reasons.push(res.fatalReason);
          break outer;
        }
        if (res.retryableReason) reasons.push(res.retryableReason);
      }
    }

    if (ctx.mode === 'existing_or_new') {
      const r = await openNewForm(`nenhum protocolo existente aberto (${reasons.join('; ') || 'listagem indisponível'}); `);
      if (r) return r;
    }
    // Sem protocolo aberto, a sessão volta à tela de partida: a consulta vazia não pode virar evidência do passo
    await client.jumpHash(start || '#/inicio').catch(() => undefined);
    await client.wait(1500);
    return { ...base, opened: false, reason: reasons.join('; ') || 'nenhuma listagem de protocolos disponível' };
  } catch (err: any) {
    return { ...base, opened: false, reason: `falha ao abrir o protocolo: ${err?.message || err}` };
  }
}
