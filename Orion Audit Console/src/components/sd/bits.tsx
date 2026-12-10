import { Fragment, type ReactNode } from "react";
import { Check, CircleDashed, PencilLine } from "lucide-react";
import { SD_STATUS, VERDICT } from "@/lib/sdLabels";
import type { RoutineAuditState, ReviewTagCode } from "@/types/api";
import type { SdStatus } from "@/types/sd";

const STATUS_ICON = { todo: CircleDashed, doing: PencilLine, done: Check } as const;

export function StatusPill({ status, size }: { status: SdStatus; size?: "lg" }) {
  const meta = SD_STATUS[status];
  const Icon = STATUS_ICON[meta.tone];
  return (
    <span className={`sd-pill sd-pill--${meta.tone}${size ? ` sd-pill--${size}` : ""}`} title={meta.help}>
      <Icon size={size ? 16 : 14} strokeWidth={2} aria-hidden />
      {meta.label}
    </span>
  );
}

/** "O que a verificação automática encontrou", em linguagem simples. */
export function VerdictChip({ status, tags }: { status: RoutineAuditState; tags?: ReviewTagCode[] }) {
  const v = VERDICT[status] ?? VERDICT.nao_auditada;
  const external = status !== "comunicacao_externa" && tags?.includes("CCC");
  return (
    <>
      <span className={`sd-chip sd-chip--${v.tone}`} title={v.help}>
        {v.label}
      </span>
      {external && (
        <span className="sd-chip sd-chip--info" title={VERDICT.comunicacao_externa.help}>
          {VERDICT.comunicacao_externa.label}
        </span>
      )}
    </>
  );
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? "") : "";
  return (first + last).toUpperCase();
}

const AVATAR_COLORS = ["#1d1d1f", "#ad0505", "#2f5d9e", "#17794a", "#7a4bb3", "#a35c00", "#0f766e", "#9d174d"];
export function Avatar({ name, size }: { name: string; size?: "sm" | "lg" }) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (
    <span
      className={`sd-avatar${size ? ` sd-avatar--${size}` : ""}`}
      style={{ background: AVATAR_COLORS[h % AVATAR_COLORS.length] }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

export function ProgressBar({ done, doing, total, small }: { done: number; doing: number; total: number; small?: boolean }) {
  const pct = (n: number) => (total > 0 ? `${(n / total) * 100}%` : "0%");
  return (
    <div
      className={`sd-progress${small ? " sd-progress--sm" : ""}`}
      role="img"
      aria-label={`${done} de ${total} atualizadas, ${doing} em andamento`}
    >
      <span className="p-done" style={{ width: pct(done) }} />
      <span className="p-doing" style={{ width: pct(doing) }} />
    </div>
  );
}

/** Mostra **negrito** como destaque de elemento da tela (menu, botão, campo). */
export function UiText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
        p.startsWith("**") && p.endsWith("**") && p.length > 4 ? (
          <span key={i} className="sd-ui">
            {p.slice(2, -2)}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

export function Skel({ h = 18, w = "100%" }: { h?: number; w?: number | string }) {
  return <div className="sd-skel" style={{ height: h, width: w }} />;
}

export function Card({ children, pad, className }: { children: ReactNode; pad?: boolean; className?: string }) {
  return <div className={`sd-card${pad ? " sd-card-pad" : ""}${className ? ` ${className}` : ""}`}>{children}</div>;
}
