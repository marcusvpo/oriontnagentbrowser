import { beforeEach, describe, expect, it } from "vitest";
import {
  aggregateCollaborators,
  nameKey,
  nextStatus,
  summarizeChange,
  validateSavePayload,
} from "@/types/sd";
import { initialDraft } from "@/lib/sdDraft";
import { mockApi, __resetSdMock } from "@/mocks/mockApi";
import { ApiError } from "@/services/api";
import { VERDICT } from "@/lib/sdLabels";
import type { RoutineDetail } from "@/types/api";

describe("ADR-044 · núcleo do SD", () => {
  it("normaliza o nome e compara sem acento/caixa", () => {
    const v = validateSavePayload({ autor: "  João   Silva ", acao: "salvar", baseVersao: 0, passos: [] });
    expect(v.ok && v.value.autor).toBe("João Silva");
    expect(nameKey("joao silva")).toBe(nameKey("João  Silva"));
  });

  it("recusa salvar sem nome, com ação inválida ou com video_id", () => {
    expect(validateSavePayload({ autor: " ", acao: "salvar" }).ok).toBe(false);
    expect(validateSavePayload({ autor: "Ana", acao: "aprovar" }).ok).toBe(false);
    expect(
      validateSavePayload({ autor: "Ana", acao: "salvar", passos: [{ id: "p1", texto: "video_id: 1", origem: 1 }] }).ok,
    ).toBe(false);
  });

  it("mantém passos novos sem origem e descarta observações vazias", () => {
    const v = validateSavePayload({
      autor: "Ana",
      acao: "salvar",
      baseVersao: 0,
      passos: [{ id: "n1", texto: "novo", origem: null }, { id: "n1", texto: "dup", origem: 2 }],
      observacoes: ["", "  ", "ok"],
    });
    expect(v.ok).toBe(true);
    if (!v.ok) return;
    expect(v.value.passos[0].origem).toBeNull();
    expect(v.value.passos[1].id).not.toBe("n1");
    expect(v.value.observacoes).toEqual(["ok"]);
  });

  it("fluxo de status: salvar → em andamento; concluir → atualizada; salvar após concluir mantém; reabrir volta", () => {
    expect(nextStatus("a_atualizar", "salvar")).toBe("em_andamento");
    expect(nextStatus("em_andamento", "concluir")).toBe("atualizada");
    expect(nextStatus("atualizada", "salvar")).toBe("atualizada");
    expect(nextStatus("atualizada", "reabrir")).toBe("em_andamento");
  });

  it("resume o que mudou entre versões", () => {
    const before = { descricao: "a", observacoes: [], passos: [{ id: "p1", texto: "x", origem: 1 }, { id: "p2", texto: "y", origem: 2 }] };
    const after = { descricao: "b", observacoes: [], passos: [{ id: "p2", texto: "y2", origem: 2 }, { id: "n1", texto: "z", origem: null }] };
    const s = summarizeChange(before, after);
    expect(s).toContain("1 passo editado");
    expect(s).toContain("1 passo adicionado");
    expect(s).toContain("1 passo removido");
    expect(s).toContain("descrição editada");
  });

  it("ranking de colaboradores une grafias e conta atualizadas", () => {
    const r = aggregateCollaborators(
      [
        { routineId: "A", status: "atualizada", atualizadoPor: "Ana", concluidoPor: "Ana" },
        { routineId: "B", status: "em_andamento", atualizadoPor: "ana", concluidoPor: undefined },
        { routineId: "C", status: "atualizada", atualizadoPor: "Bia", concluidoPor: "Bia" },
      ],
      [
        { routineId: "A", autor: "Ana", em: "2026-12-01T10:00:00Z" },
        { routineId: "B", autor: "ana", em: "2026-12-02T10:00:00Z" },
        { routineId: "C", autor: "Bia", em: "2026-12-01T09:00:00Z" },
      ],
    );
    expect(r[0]).toMatchObject({ nome: "Ana", atualizadas: 1, emAndamento: 1, rotinasTocadas: 2 });
    expect(r[1]).toMatchObject({ nome: "Bia", atualizadas: 1 });
  });

  it("todo status da auditoria tem rótulo em linguagem simples (sem siglas)", () => {
    for (const v of Object.values(VERDICT)) expect(v.label).not.toMatch(/\[|ATT|DDD|XRX|CCC/);
  });
});

describe("ADR-044 · texto de partida", () => {
  const detail = {
    original: { descricao: "Desc revisada", observacoes: ["obs"] },
    steps: [
      { stepNumber: 1, originalText: "Acesse **A**", validatedText: "Acesse **B**" },
      { stepNumber: 2, originalText: "Clique", validatedText: "" },
    ],
  } as unknown as RoutineDetail;

  it("1ª vez parte do texto sugerido pela verificação, com origem por passo", () => {
    const d = initialDraft(detail, null);
    expect(d.passos.map((p) => [p.texto, p.origem])).toEqual([["Acesse **B**", 1], ["Clique", 2]]);
    expect(d.observacoes).toEqual(["obs"]);
  });

  it("depois do 1º salvamento parte do que o SD salvou", () => {
    const d = initialDraft(detail, {
      descricao: "minha", passos: [{ id: "n1", texto: "só um", origem: null }], observacoes: [],
    } as never);
    expect(d.descricao).toBe("minha");
    expect(d.passos).toHaveLength(1);
  });
});

describe("ADR-044 · API (modo mock) com bloqueio de sobrescrita", () => {
  beforeEach(() => __resetSdMock());

  it("salva, bloqueia versão velha, conclui e registra autor e data", async () => {
    const { rotinas } = await mockApi.sdListRotinas();
    const id = rotinas[0].id;
    expect(rotinas[0].sdStatus).toBe("a_atualizar");

    const base = { descricao: "d", passos: [{ id: "p1", texto: "x", origem: 1 }], observacoes: [] };
    const a = await mockApi.sdSalvarRotina(id, { autor: "Ana", acao: "salvar", baseVersao: 0, ...base });
    expect(a.atualizacao).toMatchObject({ status: "em_andamento", versao: 1, atualizadoPor: "Ana" });

    await expect(
      mockApi.sdSalvarRotina(id, { autor: "Bia", acao: "salvar", baseVersao: 0, ...base }),
    ).rejects.toMatchObject({ status: 409 } satisfies Partial<ApiError>);

    const c = await mockApi.sdSalvarRotina(id, { autor: "Bia", acao: "concluir", baseVersao: 1, ...base });
    expect(c.atualizacao).toMatchObject({ status: "atualizada", concluidoPor: "Bia", colaboradores: ["Ana", "Bia"] });
    expect(c.historico.map((h) => h.acao)).toEqual(["concluiu", "salvou"]);

    const list = await mockApi.sdListRotinas();
    const row = list.rotinas.find((r) => r.id === id)!;
    expect(row).toMatchObject({ sdStatus: "atualizada", concluidoPor: "Bia" });
    expect(list.colaboradores.map((x) => x.nome).sort()).toEqual(["Ana", "Bia"]);
  });
});
