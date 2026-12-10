import type { RoutineDetail } from "@/types/api";
import type { SdStep, SdUpdate } from "@/types/sd";

export interface Draft {
  descricao: string;
  passos: SdStep[];
  observacoes: string[];
}

/** Texto de partida: o que já foi salvo pelo SD ou, na 1ª vez, o texto sugerido pela verificação automática. */
export function initialDraft(detail: Pick<RoutineDetail, "original" | "steps">, saved: SdUpdate | null): Draft {
  if (saved) return { descricao: saved.descricao, passos: saved.passos, observacoes: saved.observacoes };
  return {
    descricao: detail.original.descricao ?? "",
    passos: detail.steps.map((s) => ({
      id: `p${s.stepNumber}`,
      texto: s.validatedText || s.originalText,
      origem: s.stepNumber,
    })),
    observacoes: detail.original.observacoes ?? [],
  };
}
