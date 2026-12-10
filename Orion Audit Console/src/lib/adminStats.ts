// ADR-045 — Cálculos do Painel do Gestor (puros, testáveis).
import type { SdLogItem, SdRoutineItem } from "@/types/sd";
import { nameKey } from "@/types/sd";

const DAY = 86_400_000;

/** "2026-12-10" no fuso local. */
export function dayKey(iso: string | number | Date): string {
  const d = new Date(iso);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${dd}`;
}

/** Série diária dos últimos `days` dias (inclui hoje), do mais antigo ao mais novo. */
export function dailySeries(log: SdLogItem[], days: number, now = Date.now()) {
  const out: Array<{ dia: string; concluidas: number; salvamentos: number }> = [];
  const idx = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) {
    const k = dayKey(now - i * DAY);
    idx.set(k, out.length);
    out.push({ dia: k, concluidas: 0, salvamentos: 0 });
  }
  for (const l of log) {
    const i = idx.get(dayKey(l.em));
    if (i === undefined) continue;
    if (l.acao === "concluiu") out[i].concluidas++;
    else if (l.acao === "salvou") out[i].salvamentos++;
  }
  return out;
}

/** Ritmo (rotinas concluídas por dia, média dos últimos 7 dias) e previsão de término. */
export function pace(log: SdLogItem[], restantes: number, now = Date.now()) {
  const since = now - 7 * DAY;
  // conta rotinas distintas concluídas na janela (reabrir + concluir de novo não conta duas vezes)
  const ids = new Set(log.filter((l) => l.acao === "concluiu" && new Date(l.em).getTime() >= since).map((l) => l.routineId));
  const porDia = ids.size / 7;
  const diasRestantes = porDia > 0 ? Math.ceil(restantes / porDia) : null;
  return { porDia, ultimos7: ids.size, diasRestantes, previsao: diasRestantes === null ? null : new Date(now + diasRestantes * DAY) };
}

/** Rotinas "em andamento" sem salvamento há mais de `dias` dias. */
export function stalled(rotinas: SdRoutineItem[], dias = 3, now = Date.now()) {
  return rotinas
    .filter((r) => r.sdStatus === "em_andamento" && r.atualizadoEm && now - new Date(r.atualizadoEm).getTime() > dias * DAY)
    .sort((a, b) => (a.atualizadoEm ?? "").localeCompare(b.atualizadoEm ?? ""));
}

export interface ModuleRow { modulo: string; total: number; atualizadas: number; andamento: number; pct: number }
export function byModule(rotinas: SdRoutineItem[]): ModuleRow[] {
  const m = new Map<string, ModuleRow>();
  for (const r of rotinas) {
    const e = m.get(r.modulo) ?? { modulo: r.modulo, total: 0, atualizadas: 0, andamento: 0, pct: 0 };
    e.total++;
    if (r.sdStatus === "atualizada") e.atualizadas++;
    if (r.sdStatus === "em_andamento") e.andamento++;
    m.set(r.modulo, e);
  }
  return [...m.values()].map((e) => ({ ...e, pct: e.total ? e.atualizadas / e.total : 0 }));
}

export interface PersonRow {
  nome: string;
  atualizadas: number;
  emAndamento: number;
  salvamentos: number;
  rotinasTocadas: number;
  ultimos7: number;
  primeira?: string;
  ultima?: string;
}
/** Visão por colaborador para o gestor (une grafias equivalentes). */
export function byPerson(rotinas: SdRoutineItem[], log: SdLogItem[], now = Date.now()): PersonRow[] {
  const rows = new Map<string, PersonRow & { tocadas: Set<string> }>();
  const get = (nome: string) => {
    const k = nameKey(nome);
    let r = rows.get(k);
    if (!r) {
      r = { nome, atualizadas: 0, emAndamento: 0, salvamentos: 0, rotinasTocadas: 0, ultimos7: 0, tocadas: new Set() };
      rows.set(k, r);
    }
    return r;
  };
  for (const r of rotinas) {
    if (r.sdStatus === "atualizada" && r.concluidoPor) get(r.concluidoPor).atualizadas++;
    if (r.sdStatus === "em_andamento" && r.atualizadoPor) get(r.atualizadoPor).emAndamento++;
  }
  const since = now - 7 * DAY;
  for (const l of log) {
    const p = get(l.autor);
    p.tocadas.add(l.routineId);
    if (l.acao === "salvou") p.salvamentos++;
    if (l.acao === "concluiu" && new Date(l.em).getTime() >= since) p.ultimos7++;
    if (!p.primeira || l.em < p.primeira) p.primeira = l.em;
    if (!p.ultima || l.em > p.ultima) p.ultima = l.em;
  }
  return [...rows.values()]
    .map(({ tocadas, ...r }) => ({ ...r, rotinasTocadas: tocadas.size }))
    .sort((a, b) => b.atualizadas - a.atualizadas || b.rotinasTocadas - a.rotinasTocadas || a.nome.localeCompare(b.nome, "pt-BR"));
}

/** CSV compatível com Excel em pt-BR (separador `;`, BOM UTF-8). */
export function toCsv(header: string[], rows: Array<Array<string | number | undefined | null>>): string {
  const esc = (v: string | number | undefined | null) => {
    const s = v === undefined || v === null ? "" : String(v);
    return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + [header, ...rows].map((r) => r.map(esc).join(";")).join("\r\n");
}

export function downloadText(filename: string, content: string, mime = "text/csv;charset=utf-8") {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
