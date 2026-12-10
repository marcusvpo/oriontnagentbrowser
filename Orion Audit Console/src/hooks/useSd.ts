import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/services/api";
import type { SdAdminResponse, SdDetailResponse, SdSavePayload } from "@/types/sd";

/**
 * Sem conexão (servidor local ainda subindo, rede oscilando): tenta por ~30 s com espera crescente.
 * Erro de verdade da API (4xx/5xx): só 1 nova tentativa.
 */
const retry = (n: number, e: Error) => {
  const code = (e as { code?: string; status?: number })?.code;
  const status = (e as { status?: number })?.status ?? 0;
  if (status === 404) return false;
  if (code === "network" || code === "timeout" || status === 0) return n < 8;
  return n < 1;
};
const retryDelay = (n: number) => Math.min(1000 * 2 ** n, 5000);

export const sdListKey = ["sd", "rotinas"] as const;
export const sdRotinaKey = (id: string) => ["sd", "rotina", id] as const;

/** Lista enxuta das rotinas + status do SD, ranking de colaboradores e atividade recente. */
export function useSdRotinas() {
  return useQuery({ queryKey: sdListKey, queryFn: () => api.sdListRotinas(), staleTime: 15_000, retry, retryDelay });
}

/** Texto atualizado (se existir) e histórico de uma rotina. */
export function useSdRotina(id: string) {
  return useQuery({ queryKey: sdRotinaKey(id), queryFn: () => api.sdGetRotina(id), retry, retryDelay });
}

export const sdAdminKey = ["sd", "admin"] as const;

/** Painel do gestor: rotinas + colaboradores + histórico completo. */
export function useSdAdmin() {
  return useQuery({ queryKey: sdAdminKey, queryFn: () => api.sdAdmin(), staleTime: 15_000, retry, retryDelay });
}

export function useSalvarSd(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: SdSavePayload) => api.sdSalvarRotina(id, p),
    onSuccess: (res: SdDetailResponse) => qc.setQueryData(sdRotinaKey(id), res),
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: sdListKey });
    },
  });
}
