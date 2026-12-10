import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SdToastViewport } from "@/lib/toast";

export type AdminTab = "geral" | "historico" | "rotinas" | "equipe";
const TABS: Array<{ v: AdminTab; label: string }> = [
  { v: "geral", label: "Visão geral" },
  { v: "historico", label: "Histórico" },
  { v: "rotinas", label: "Rotinas" },
  { v: "equipe", label: "Equipe" },
];

/**
 * Moldura do Painel do Gestor (link não divulgado, `/admin`).
 * Não pede nome: o gestor só acompanha. Para editar, usa o modo simples como qualquer colaborador.
 */
export function AdminShell({ children, tab }: { children: ReactNode; tab?: AdminTab }) {
  return (
    <div className="sd-app">
      <header className="sd-top sd-top--admin">
        <div className="sd-top-inner">
          <Link to="/admin" search={{}} className="sd-brand">
            <span className="sd-brand-mark">O</span>
            <span>
              Painel do gestor
              <small>Atualização de rotinas</small>
            </span>
          </Link>
          <nav className="sd-nav" aria-label="Seções do painel">
            {TABS.map((t) => (
              <Link
                key={t.v}
                to="/admin"
                search={t.v === "geral" ? {} : { aba: t.v }}
                aria-current={tab === t.v ? "page" : undefined}
                activeOptions={{ exact: true, includeSearch: true }}
              >
                {t.label}
              </Link>
            ))}
          </nav>
          <Link to="/" className="sd-tech-link" title="Abre a plataforma como os colaboradores veem">
            Ver como colaborador
          </Link>
          <Link to="/tecnico" className="sd-tech-link" title="Telas do motor de auditoria">
            Modo técnico
          </Link>
        </div>
      </header>
      <main className="sd-main">{children}</main>
      <SdToastViewport />
    </div>
  );
}
