// ADR-044 — Núcleo puro (sem I/O) da Atualização de Rotinas pelo Service Desk.
// Compartilhado pela API serverless (Vercel), pelo servidor local e pelos testes do Console.

export type SdStatus = 'a_atualizar' | 'em_andamento' | 'atualizada';
export type SdAction = 'salvar' | 'concluir' | 'reabrir';
export type SdLogAction = 'salvou' | 'concluiu' | 'reabriu';

/** Passo do texto atualizado. `origem` = nº do passo no manual original (null = passo novo). */
export interface SdStep {
  id: string;
  texto: string;
  origem: number | null;
}

export interface SdUpdate {
  routineId: string;
  status: Exclude<SdStatus, 'a_atualizar'>;
  descricao: string;
  passos: SdStep[];
  observacoes: string[];
  colaboradores: string[];
  iniciadoPor: string;
  iniciadoEm: string;
  atualizadoPor: string;
  atualizadoEm: string;
  concluidoPor?: string;
  concluidoEm?: string;
  versao: number;
}

export interface SdLogItem {
  id: number;
  routineId: string;
  acao: SdLogAction;
  autor: string;
  em: string;
  versao?: number;
  resumo?: string;
  rotinaTitulo?: string;
  rotinaModulo?: string;
}

export interface SdCollaborator {
  nome: string;
  atualizadas: number;
  emAndamento: number;
  rotinasTocadas: number;
  ultimaAtividade?: string;
}

export const SD_LIMITS = {
  nome: 80,
  passos: 200,
  textoPasso: 8000,
  descricao: 20000,
  observacoes: 100,
  textoObservacao: 4000,
} as const;

/** Nome do colaborador sem espaços duplicados nas pontas/meio. */
export function normalizeName(raw: unknown): string {
  return String(raw ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, SD_LIMITS.nome);
}

/** Chave de comparação de nomes ("joão  silva" ≡ "Joao Silva"). */
export function nameKey(raw: string): string {
  return normalizeName(raw)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

export interface SdSavePayload {
  autor: string;
  acao: SdAction;
  baseVersao: number;
  descricao: string;
  passos: SdStep[];
  observacoes: string[];
}

export type ValidationResult =
  | { ok: true; value: SdSavePayload }
  | { ok: false; message: string };

/** Valida e normaliza o corpo do PUT. Nunca confia no cliente. */
export function validateSavePayload(body: Record<string, unknown>): ValidationResult {
  const autor = normalizeName(body.autor);
  if (!autor) return { ok: false, message: 'Informe o seu nome antes de salvar.' };

  const acao = String(body.acao ?? 'salvar') as SdAction;
  if (!['salvar', 'concluir', 'reabrir'].includes(acao)) {
    return { ok: false, message: 'Ação inválida.' };
  }

  const baseVersao = Number(body.baseVersao ?? 0);
  if (!Number.isInteger(baseVersao) || baseVersao < 0) {
    return { ok: false, message: 'Versão de base inválida.' };
  }

  const descricao = String(body.descricao ?? '');
  if (descricao.length > SD_LIMITS.descricao) {
    return { ok: false, message: 'A descrição está longa demais.' };
  }

  const rawSteps = Array.isArray(body.passos) ? body.passos : [];
  if (rawSteps.length > SD_LIMITS.passos) {
    return { ok: false, message: `Limite de ${SD_LIMITS.passos} passos por rotina.` };
  }
  const seen = new Set<string>();
  const passos: SdStep[] = [];
  for (const [i, raw] of rawSteps.entries()) {
    const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
    const texto = String(o.texto ?? '');
    if (texto.length > SD_LIMITS.textoPasso) {
      return { ok: false, message: `O passo ${i + 1} está longo demais.` };
    }
    let id = String(o.id ?? '').slice(0, 40) || `p${i + 1}`;
    while (seen.has(id)) id = `${id}-${i}`;
    seen.add(id);
    const origemNum = Number(o.origem);
    const origem = o.origem === null || o.origem === undefined || !Number.isInteger(origemNum) || origemNum < 1
      ? null
      : origemNum;
    passos.push({ id, texto, origem });
  }

  const rawObs = Array.isArray(body.observacoes) ? body.observacoes : [];
  if (rawObs.length > SD_LIMITS.observacoes) {
    return { ok: false, message: 'Observações demais.' };
  }
  const observacoes = rawObs
    .map((x) => String(x ?? ''))
    .filter((x) => x.trim().length > 0);
  if (observacoes.some((x) => x.length > SD_LIMITS.textoObservacao)) {
    return { ok: false, message: 'Uma das observações está longa demais.' };
  }

  if (/\bvideo_id\b/.test([descricao, ...passos.map((p) => p.texto)].join('\n'))) {
    return { ok: false, message: 'Campo proibido: video_id. Use bunny_video_id.' };
  }

  return { ok: true, value: { autor, acao, baseVersao, descricao, passos, observacoes } };
}

/** Status resultante: salvar mantém "atualizada" (correção pós-conclusão) e leva o resto a "em andamento". */
export function nextStatus(
  current: SdStatus,
  acao: SdAction,
): Exclude<SdStatus, 'a_atualizar'> {
  if (acao === 'concluir') return 'atualizada';
  if (acao === 'reabrir') return 'em_andamento';
  return current === 'atualizada' ? 'atualizada' : 'em_andamento';
}

export const LOG_ACTION: Record<SdAction, SdLogAction> = {
  salvar: 'salvou',
  concluir: 'concluiu',
  reabrir: 'reabriu',
};

/** Resumo humano do que mudou entre duas versões (para o histórico). */
export function summarizeChange(
  before: Pick<SdUpdate, 'descricao' | 'passos' | 'observacoes'> | null,
  after: Pick<SdUpdate, 'descricao' | 'passos' | 'observacoes'>,
): string {
  if (!before) {
    return `Iniciou a atualização (${after.passos.length} passo${after.passos.length === 1 ? '' : 's'}).`;
  }
  const parts: string[] = [];
  const prevById = new Map(before.passos.map((p) => [p.id, p]));
  const nextIds = new Set(after.passos.map((p) => p.id));
  const added = after.passos.filter((p) => !prevById.has(p.id)).length;
  const removed = before.passos.filter((p) => !nextIds.has(p.id)).length;
  const edited = after.passos.filter((p) => {
    const prev = prevById.get(p.id);
    return prev !== undefined && prev.texto !== p.texto;
  }).length;
  const kept = after.passos.filter((p) => prevById.has(p.id)).map((p) => p.id);
  const prevOrder = before.passos.filter((p) => nextIds.has(p.id)).map((p) => p.id);
  const reordered = kept.join('|') !== prevOrder.join('|');
  const plural = (n: number, s: string) => `${n} passo${n === 1 ? '' : 's'} ${s}${n === 1 ? '' : 's'}`;
  if (edited) parts.push(plural(edited, 'editado'));
  if (added) parts.push(plural(added, 'adicionado'));
  if (removed) parts.push(plural(removed, 'removido'));
  if (reordered) parts.push('ordem dos passos alterada');
  if (before.descricao !== after.descricao) parts.push('descrição editada');
  if (before.observacoes.join('\n') !== after.observacoes.join('\n')) parts.push('observações editadas');
  return parts.length ? `${parts.join(', ')}.` : 'Sem mudanças no texto.';
}

/** Ranking dos colaboradores a partir das atualizações e do histórico. */
export function aggregateCollaborators(
  updates: ReadonlyArray<Pick<SdUpdate, 'routineId' | 'status' | 'atualizadoPor' | 'concluidoPor'>>,
  log: ReadonlyArray<Pick<SdLogItem, 'routineId' | 'autor' | 'em'>>,
): SdCollaborator[] {
  const byKey = new Map<string, SdCollaborator & { tocadas: Set<string> }>();
  const get = (nome: string) => {
    const k = nameKey(nome);
    let c = byKey.get(k);
    if (!c) {
      c = { nome: normalizeName(nome), atualizadas: 0, emAndamento: 0, rotinasTocadas: 0, tocadas: new Set() };
      byKey.set(k, c);
    }
    return c;
  };
  for (const u of updates) {
    if (u.status === 'atualizada' && u.concluidoPor) get(u.concluidoPor).atualizadas++;
    if (u.status === 'em_andamento' && u.atualizadoPor) get(u.atualizadoPor).emAndamento++;
  }
  for (const l of log) {
    if (!l.autor) continue;
    const c = get(l.autor);
    c.tocadas.add(l.routineId);
    if (!c.ultimaAtividade || l.em > c.ultimaAtividade) c.ultimaAtividade = l.em;
  }
  return [...byKey.values()]
    .map(({ tocadas, ...c }) => ({ ...c, rotinasTocadas: tocadas.size }))
    .sort((a, b) => b.atualizadas - a.atualizadas || b.rotinasTocadas - a.rotinasTocadas || a.nome.localeCompare(b.nome));
}
