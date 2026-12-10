// ADR-044 — Endpoints `/api/sd/*` da Atualização de Rotinas pelo Service Desk.
// Usado pela função serverless (Vercel) e pelo servidor local (`auditoria/src/server.ts`).
import type { IncomingMessage } from 'node:http';
import type { SupabaseClient } from '@supabase/supabase-js';
import {
  LOG_ACTION,
  aggregateCollaborators,
  nextStatus,
  summarizeChange,
  validateSavePayload,
  type SdLogItem,
  type SdStatus,
  type SdStep,
  type SdUpdate,
} from './sdCore.js';
import { normalizeTags, reviewTagsForStatus, tagsFromPrefix } from './exportFormat.js';

type Row = Record<string, unknown>;

export interface SdApiContext {
  req: IncomingMessage & { body?: unknown };
  method: string;
  pathname: string;
  supabase: () => SupabaseClient;
  readBody: () => Promise<Row>;
  sendJson: (status: number, data: unknown) => void;
}

const str = (v: unknown, fb = '') => (v === null || v === undefined ? fb : String(v));
const optStr = (v: unknown) => (v === null || v === undefined || v === '' ? undefined : String(v));
const strArr = (v: unknown) => (Array.isArray(v) ? v.map((x) => String(x)) : []);

function mapUpdate(r: Row): SdUpdate {
  const passos = Array.isArray(r.passos) ? (r.passos as Row[]) : [];
  return {
    routineId: str(r.routine_id),
    status: str(r.status, 'em_andamento') === 'atualizada' ? 'atualizada' : 'em_andamento',
    descricao: str(r.descricao),
    passos: passos.map((p, i) => ({
      id: str(p.id, `p${i + 1}`),
      texto: str(p.texto),
      origem: typeof p.origem === 'number' ? p.origem : null,
    })),
    observacoes: strArr(r.observacoes),
    colaboradores: strArr(r.colaboradores),
    iniciadoPor: str(r.iniciado_por),
    iniciadoEm: str(r.iniciado_em),
    atualizadoPor: str(r.atualizado_por),
    atualizadoEm: str(r.atualizado_em),
    concluidoPor: optStr(r.concluido_por),
    concluidoEm: optStr(r.concluido_em),
    versao: Number(r.versao ?? 1),
  };
}

function mapLog(r: Row): SdLogItem {
  return {
    id: Number(r.id),
    routineId: str(r.routine_id),
    acao: str(r.acao) as SdLogItem['acao'],
    autor: str(r.autor),
    em: str(r.em),
    versao: r.versao === null || r.versao === undefined ? undefined : Number(r.versao),
    resumo: optStr(r.resumo),
  };
}

function routineTags(row: Row): string[] {
  const status = str(row.status_auditoria);
  const audUi = (row.auditoria_ui && typeof row.auditoria_ui === 'object' ? row.auditoria_ui : {}) as Row;
  return normalizeTags([
    ...strArr(row.tags_revisao),
    ...strArr(audUi.review_tags),
    ...tagsFromPrefix(optStr(row.pasta_auditoria)),
    ...reviewTagsForStatus(status),
  ]);
}

async function buildOverview(supabase: SupabaseClient, logLimit: number) {
  const [routinesRes, updatesRes, logRes] = await Promise.all([
    supabase
      .from('routines')
      .select('id,titulo,modulo,secao,fase,status_auditoria,tags_revisao,pasta_auditoria,auditoria_ui,total_passos')
      .order('id', { ascending: true }),
    supabase
      .from('routine_sd_updates')
      .select('routine_id,status,atualizado_por,atualizado_em,concluido_por,concluido_em,iniciado_por,iniciado_em,versao,colaboradores'),
    supabase.from('routine_sd_log').select('*').order('em', { ascending: false }).limit(logLimit),
  ]);
  if (routinesRes.error) throw routinesRes.error;
  if (updatesRes.error) throw updatesRes.error;
  if (logRes.error) throw logRes.error;

  const updates = new Map<string, Row>();
  for (const u of (updatesRes.data ?? []) as Row[]) updates.set(str(u.routine_id), u);
  const meta = new Map<string, { titulo: string; modulo: string }>();

  const rotinas = ((routinesRes.data ?? []) as Row[]).map((r) => {
    const id = str(r.id);
    meta.set(id, { titulo: str(r.titulo), modulo: str(r.modulo) });
    const u = updates.get(id);
    const sdStatus: SdStatus = u ? (str(u.status) === 'atualizada' ? 'atualizada' : 'em_andamento') : 'a_atualizar';
    return {
      id,
      titulo: str(r.titulo),
      modulo: str(r.modulo),
      secao: str(r.secao),
      fase: r.fase === null || r.fase === undefined ? null : Number(r.fase),
      statusAuditoria: str(r.status_auditoria, 'nao_auditada'),
      reviewTags: routineTags(r),
      totalPassos: Number(r.total_passos ?? 0),
      sdStatus,
      iniciadoPor: optStr(u?.iniciado_por),
      iniciadoEm: optStr(u?.iniciado_em),
      atualizadoPor: optStr(u?.atualizado_por),
      atualizadoEm: optStr(u?.atualizado_em),
      concluidoPor: sdStatus === 'atualizada' ? optStr(u?.concluido_por) : undefined,
      concluidoEm: sdStatus === 'atualizada' ? optStr(u?.concluido_em) : undefined,
      versao: u ? Number(u.versao ?? 1) : 0,
      colaboradores: strArr(u?.colaboradores),
    };
  });

  const log = ((logRes.data ?? []) as Row[]).map((l) => {
    const item = mapLog(l);
    const m = meta.get(item.routineId);
    return { ...item, rotinaTitulo: m?.titulo, rotinaModulo: m?.modulo };
  });
  const colaboradores = aggregateCollaborators(
    [...updates.values()].map((u) => ({
      routineId: str(u.routine_id),
      status: str(u.status) === 'atualizada' ? 'atualizada' : 'em_andamento',
      atualizadoPor: str(u.atualizado_por),
      concluidoPor: optStr(u.concluido_por),
    })),
    log,
  );
  return { rotinas, colaboradores, log };
}

/** Retorna `true` quando a rota foi tratada. */
export async function handleSdApiRequest(ctx: SdApiContext): Promise<boolean> {
  const { method, pathname, sendJson } = ctx;
  if (!pathname.startsWith('/api/sd/')) return false;

  // GET /api/sd/rotinas — lista enxuta das 471 rotinas + status do SD + colaboradores + atividade recente
  if (method === 'GET' && pathname === '/api/sd/rotinas') {
    const o = await buildOverview(ctx.supabase(), 2000);
    sendJson(200, { rotinas: o.rotinas, colaboradores: o.colaboradores, atividade: o.log.slice(0, 40) });
    return true;
  }

  // GET /api/sd/admin — painel do gestor: mesmo resumo + histórico completo
  if (method === 'GET' && pathname === '/api/sd/admin') {
    const o = await buildOverview(ctx.supabase(), 20000);
    sendJson(200, { rotinas: o.rotinas, colaboradores: o.colaboradores, historico: o.log, geradoEm: new Date().toISOString() });
    return true;
  }

  const one = pathname.match(/^\/api\/sd\/rotinas\/([^/]+)$/);
  if (one && method === 'GET') {
    const id = decodeURIComponent(one[1]);
    const supabase = ctx.supabase();
    const [u, l] = await Promise.all([
      supabase.from('routine_sd_updates').select('*').eq('routine_id', id).maybeSingle(),
      supabase.from('routine_sd_log').select('*').eq('routine_id', id).order('em', { ascending: false }).limit(100),
    ]);
    if (u.error) throw u.error;
    if (l.error) throw l.error;
    sendJson(200, {
      atualizacao: u.data ? mapUpdate(u.data as Row) : null,
      historico: ((l.data ?? []) as Row[]).map(mapLog),
    });
    return true;
  }

  if (one && (method === 'PUT' || method === 'POST')) {
    const id = decodeURIComponent(one[1]);
    const parsed = validateSavePayload(await ctx.readBody());
    if (!parsed.ok) {
      sendJson(422, { error: { code: 'validation', message: parsed.message } });
      return true;
    }
    const p = parsed.value;
    const supabase = ctx.supabase();

    const { data: routine, error: rErr } = await supabase.from('routines').select('id').eq('id', id).maybeSingle();
    if (rErr) throw rErr;
    if (!routine) {
      sendJson(404, { error: { code: 'not_found', message: `Rotina ${id} não encontrada.` } });
      return true;
    }

    const { data: curData, error: cErr } = await supabase
      .from('routine_sd_updates')
      .select('*')
      .eq('routine_id', id)
      .maybeSingle();
    if (cErr) throw cErr;
    const current = curData ? mapUpdate(curData as Row) : null;

    const conflict = (c: SdUpdate | null) =>
      sendJson(409, {
        error: {
          code: 'conflict',
          message: c
            ? `${c.atualizadoPor} salvou uma versão mais nova desta rotina enquanto você editava.`
            : 'A rotina mudou enquanto você editava.',
          details: c ? { atualizadoPor: c.atualizadoPor, atualizadoEm: c.atualizadoEm, versao: c.versao } : undefined,
        },
      });

    if ((current?.versao ?? 0) !== p.baseVersao) {
      conflict(current);
      return true;
    }

    const now = new Date().toISOString();
    const status = nextStatus(current?.status ?? 'a_atualizar', p.acao);
    const colaboradores = Array.from(new Set([...(current?.colaboradores ?? []), p.autor]));
    const versao = (current?.versao ?? 0) + 1;
    const row: Row = {
      routine_id: id,
      status,
      descricao: p.descricao,
      passos: p.passos as SdStep[],
      observacoes: p.observacoes,
      colaboradores,
      atualizado_por: p.autor,
      atualizado_em: now,
      versao,
    };
    if (p.acao === 'concluir') {
      row.concluido_por = p.autor;
      row.concluido_em = now;
    } else if (p.acao === 'reabrir') {
      row.concluido_por = null;
      row.concluido_em = null;
    }

    let saved: Row | null = null;
    if (!current) {
      const ins = await supabase
        .from('routine_sd_updates')
        .insert({ ...row, iniciado_por: p.autor, iniciado_em: now })
        .select('*')
        .maybeSingle();
      if (ins.error) {
        if ((ins.error as { code?: string }).code === '23505') {
          const { data } = await supabase.from('routine_sd_updates').select('*').eq('routine_id', id).maybeSingle();
          conflict(data ? mapUpdate(data as Row) : null);
          return true;
        }
        throw ins.error;
      }
      saved = ins.data as Row;
    } else {
      const upd = await supabase
        .from('routine_sd_updates')
        .update(row)
        .eq('routine_id', id)
        .eq('versao', p.baseVersao)
        .select('*');
      if (upd.error) throw upd.error;
      if (!upd.data || upd.data.length === 0) {
        const { data } = await supabase.from('routine_sd_updates').select('*').eq('routine_id', id).maybeSingle();
        conflict(data ? mapUpdate(data as Row) : null);
        return true;
      }
      saved = upd.data[0] as Row;
    }

    const savedUpdate = mapUpdate(saved as Row);
    const change = summarizeChange(current, savedUpdate);
    const resumo =
      p.acao === 'concluir'
        ? `Marcou como atualizada. ${current ? change : ''}`.trim()
        : p.acao === 'reabrir'
          ? 'Reabriu a rotina para novas edições.'
          : change;
    const { error: logErr } = await supabase.from('routine_sd_log').insert({
      routine_id: id,
      acao: LOG_ACTION[p.acao],
      autor: p.autor,
      em: now,
      versao,
      resumo,
    });
    if (logErr) throw logErr;

    const { data: hist } = await supabase
      .from('routine_sd_log')
      .select('*')
      .eq('routine_id', id)
      .order('em', { ascending: false })
      .limit(100);
    sendJson(200, { atualizacao: savedUpdate, historico: ((hist ?? []) as Row[]).map(mapLog) });
    return true;
  }

  sendJson(404, { error: { code: 'not_found', message: `Endpoint ${pathname} não encontrado.` } });
  return true;
}
