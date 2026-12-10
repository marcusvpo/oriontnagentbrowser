import type { RoutineAuditState, ReviewTagCode } from "@/types/api";
import type { SdStatus } from "@/types/sd";

export const SD_STATUS: Record<SdStatus, { label: string; short: string; tone: "todo" | "doing" | "done"; help: string }> = {
  a_atualizar: {
    label: "A atualizar",
    short: "A atualizar",
    tone: "todo",
    help: "Ninguém começou ainda. Abra, compare com o manual e atualize o texto.",
  },
  em_andamento: {
    label: "Em andamento",
    short: "Em andamento",
    tone: "doing",
    help: "Alguém já salvou edições, mas ainda não marcou como atualizada.",
  },
  atualizada: {
    label: "Atualizada",
    short: "Atualizada",
    tone: "done",
    help: "Um colaborador revisou o texto e marcou a rotina como 100% atualizada.",
  },
};

export const SD_STATUS_ORDER: SdStatus[] = ["a_atualizar", "em_andamento", "atualizada"];

/** O que a verificação automática encontrou, em linguagem simples (sem siglas técnicas). */
export const VERDICT: Record<RoutineAuditState, { label: string; tone: "warn" | "info" | "ok" | "muted"; help: string }> = {
  atualizacao_editorial: {
    label: "Manual desatualizado",
    tone: "warn",
    help: "A verificação automática não encontrou no sistema alguma tela, menu, botão ou campo citado no manual. O texto provavelmente precisa ser corrigido.",
  },
  dependencia_cruzada_rotina: {
    label: "Depende de outra rotina",
    tone: "info",
    help: "Para conferir esta rotina é preciso ter feito outra antes (por exemplo, criar um protocolo). Confira o texto com atenção.",
  },
  dependencia_dados_banco: {
    label: "Não foi possível testar",
    tone: "info",
    help: "Faltaram dados de exemplo ou equipamento (scanner, impressora, biometria) no ambiente de teste. Confira o texto pelo seu conhecimento.",
  },
  comunicacao_externa: {
    label: "Tem etapa fora do Orion",
    tone: "info",
    help: "Parte do passo a passo acontece em um portal externo (e-Notariado, CENSEC, Receita...). Essas etapas não têm print.",
  },
  validado_com_ajustes: {
    label: "Pequenos ajustes sugeridos",
    tone: "ok",
    help: "A verificação automática encontrou nomes de menus ou botões diferentes e já sugeriu o texto corrigido.",
  },
  validado_inalterado: {
    label: "Sem diferenças encontradas",
    tone: "ok",
    help: "A verificação automática percorreu todos os passos e não encontrou diferenças. Basta uma conferência rápida.",
  },
  nao_auditada: {
    label: "Não verificada",
    tone: "muted",
    help: "Esta rotina ainda não passou pela verificação automática.",
  },
};

export const EXTRA_TAG_LABEL: Partial<Record<ReviewTagCode, string>> = {
  CCC: "Tem etapa fora do Orion",
};

export const MODULO_NOME: Record<string, string> = {
  acesso: "Acesso",
  caixa: "Orion Caixa",
  centrais: "Centrais",
  certidoes: "Certidões",
  comunicacao: "Comunicação",
  config: "Configurações",
  firmas: "Firmas",
  geral: "Geral",
  livros: "Livros",
  notas: "Notas",
  selos: "Selos",
};

export const moduloNome = (m: string) => MODULO_NOME[m] ?? m;

const rtf = typeof Intl !== "undefined" ? new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" }) : null;

/** "há 5 minutos", "ontem"... */
export function timeAgo(iso?: string, now = Date.now()): string {
  if (!iso) return "";
  const diff = (new Date(iso).getTime() - now) / 1000;
  const abs = Math.abs(diff);
  if (!rtf) return "";
  if (abs < 45) return "agora mesmo";
  if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour");
  if (abs < 86400 * 30) return rtf.format(Math.round(diff / 86400), "day");
  return rtf.format(Math.round(diff / (86400 * 30)), "month");
}

/** "10/12/2026 às 14:20" */
export function fullDate(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  const date = d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  const time = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  return `${date} às ${time}`;
}

/** Busca sem acento e sem caixa. */
export const fold = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
