import { describe, expect, it } from "vitest";
import { byModule, byPerson, dailySeries, pace, stalled, toCsv } from "@/lib/adminStats";
import type { SdLogItem, SdRoutineItem } from "@/types/sd";

const DAY = 86_400_000;
const NOW = new Date(2026, 11, 10, 15, 0, 0).getTime();
const iso = (daysAgo: number) => new Date(NOW - daysAgo * DAY).toISOString();
let seq = 0;
const log = (acao: SdLogItem["acao"], autor: string, routineId: string, daysAgo: number): SdLogItem => ({ id: ++seq, acao, autor, routineId, em: iso(daysAgo) });
const rot = (id: string, p: Partial<SdRoutineItem>): SdRoutineItem => ({
  id, titulo: id, modulo: "notas", secao: "", fase: null, statusAuditoria: "atualizacao_editorial", reviewTags: [], totalPassos: 3, sdStatus: "a_atualizar", colaboradores: [], ...p,
} as SdRoutineItem);

describe("ADR-045 · painel do gestor", () => {
  it("dailySeries cobre N dias até hoje e conta por ação", () => {
    const s = dailySeries([log("concluiu", "Ana", "A", 0), log("salvou", "Ana", "A", 0), log("salvou", "Bia", "B", 2), log("salvou", "Bia", "B", 40)], 30, NOW);
    expect(s).toHaveLength(30);
    expect(s[29]).toMatchObject({ concluidas: 1, salvamentos: 1 });
    expect(s[27].salvamentos).toBe(1);
    expect(s.reduce((a, d) => a + d.salvamentos, 0)).toBe(2);
  });

  it("pace conta rotinas distintas dos últimos 7 dias e prevê o término", () => {
    const p = pace([log("concluiu", "Ana", "A", 1), log("concluiu", "Ana", "A", 2), log("concluiu", "Bia", "B", 3), log("concluiu", "Bia", "C", 9)], 14, NOW);
    expect(p.ultimos7).toBe(2);
    expect(p.diasRestantes).toBe(49);
    expect(pace([], 10, NOW).previsao).toBeNull();
  });

  it("stalled só lista em andamento parado há mais de N dias, mais antigo primeiro", () => {
    const r = stalled([
      rot("A", { sdStatus: "em_andamento", atualizadoEm: iso(5) }),
      rot("B", { sdStatus: "em_andamento", atualizadoEm: iso(1) }),
      rot("C", { sdStatus: "atualizada", atualizadoEm: iso(9) }),
      rot("D", { sdStatus: "em_andamento", atualizadoEm: iso(8) }),
    ], 3, NOW);
    expect(r.map((x) => x.id)).toEqual(["D", "A"]);
  });

  it("byModule agrega por módulo", () => {
    const m = byModule([rot("A", { sdStatus: "atualizada" }), rot("B", { sdStatus: "em_andamento" }), rot("C", { modulo: "caixa" })]);
    expect(m.find((x) => x.modulo === "notas")).toMatchObject({ total: 2, atualizadas: 1, andamento: 1, pct: 0.5 });
  });

  it("byPerson une grafias equivalentes e ordena por atualizadas", () => {
    const rows = byPerson(
      [rot("A", { sdStatus: "atualizada", concluidoPor: "Ana Souza" }), rot("B", { sdStatus: "em_andamento", atualizadoPor: "Bia" })],
      [log("salvou", "ana souza", "A", 1), log("concluiu", "Ana Souza", "A", 1), log("salvou", "Bia", "B", 10)],
      NOW,
    );
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ atualizadas: 1, salvamentos: 1, rotinasTocadas: 1, ultimos7: 1 });
    expect(rows[1]).toMatchObject({ nome: "Bia", emAndamento: 1, ultimos7: 0 });
  });

  it("toCsv usa ; com BOM e escapa aspas/quebras", () => {
    const csv = toCsv(["a", "b"], [['x;y', 'diz "oi"'], [1, undefined]]);
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    expect(csv.slice(1).split("\r\n")).toEqual(["a;b", '"x;y";"diz ""oi"""', "1;"]);
  });
});

describe("ADR-045 · endereço da API local", () => {
  it("troca localhost por 127.0.0.1 (evita ::1 recusado) e preserva o resto", async () => {
    const { normalizeApiBase } = await import("@/services/api");
    expect(normalizeApiBase("http://localhost:3333")).toBe("http://127.0.0.1:3333");
    expect(normalizeApiBase("http://localhost")).toBe("http://127.0.0.1");
    expect(normalizeApiBase("https://localhost/api")).toBe("https://127.0.0.1/api");
    expect(normalizeApiBase("")).toBe("");
    expect(normalizeApiBase("https://orionaudit.vercel.app")).toBe("https://orionaudit.vercel.app");
    expect(normalizeApiBase("http://localhostx.com")).toBe("http://localhostx.com");
  });
});
