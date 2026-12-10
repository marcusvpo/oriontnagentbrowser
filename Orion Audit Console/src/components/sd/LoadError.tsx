import { RefreshCw, WifiOff } from "lucide-react";
import { ApiError } from "@/services/api";

/** Erro de carregamento em linguagem simples, com botão para tentar de novo. */
export function LoadError({ error, onRetry, what = "as rotinas" }: { error: unknown; onRetry: () => void; what?: string }) {
  const offline = error instanceof ApiError && (error.code === "network" || error.code === "timeout");
  return (
    <div className="sd-banner sd-banner--warn" role="alert">
      <WifiOff size={22} className="sd-banner-icon" />
      <div style={{ flex: 1 }}>
        <div className="sd-strong">Não foi possível carregar {what}.</div>
        <span>
          {offline
            ? "O servidor não respondeu. Se você está rodando localmente, confira se a API (porta 3333) já terminou de iniciar."
            : (error as Error)?.message || "Erro inesperado."}
        </span>
      </div>
      <button type="button" className="sd-btn sd-btn--sm" onClick={onRetry}>
        <RefreshCw size={14} /> Tentar de novo
      </button>
    </div>
  );
}
