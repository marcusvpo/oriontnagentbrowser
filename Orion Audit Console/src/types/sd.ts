// ADR-044 — Contratos da Atualização de Rotinas pelo Service Desk.
// Fonte única: `api/_lib/sdCore.ts` (compartilhado com a API serverless e o servidor local).
export * from "../../../api/_lib/sdCore";
import type { SdCollaborator, SdLogItem, SdStatus, SdUpdate } from "../../../api/_lib/sdCore";
import type { Modulo, PhaseNumber, ReviewTagCode, RoutineAuditState } from "./api";

export interface SdRoutineItem {
  id: string;
  titulo: string;
  modulo: Modulo;
  secao: string;
  fase: PhaseNumber | null;
  statusAuditoria: RoutineAuditState;
  reviewTags: ReviewTagCode[];
  totalPassos: number;
  sdStatus: SdStatus;
  iniciadoPor?: string;
  iniciadoEm?: string;
  /** 0 = ninguém salvou ainda */
  versao?: number;
  atualizadoPor?: string;
  atualizadoEm?: string;
  concluidoPor?: string;
  concluidoEm?: string;
  colaboradores: string[];
}

export interface SdListResponse {
  rotinas: SdRoutineItem[];
  colaboradores: SdCollaborator[];
  atividade: SdLogItem[];
}

export interface SdDetailResponse {
  atualizacao: SdUpdate | null;
  historico: SdLogItem[];
}

export interface SdAdminResponse {
  rotinas: SdRoutineItem[];
  colaboradores: SdCollaborator[];
  historico: SdLogItem[];
  geradoEm: string;
}
