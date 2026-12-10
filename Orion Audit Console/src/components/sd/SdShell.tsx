import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useCollaboratorName, useTechMode } from "@/lib/identity";
import { SdToastViewport } from "@/lib/toast";
import { Avatar } from "./bits";
import { IdentityDialog } from "./IdentityGate";

const NAV = [
  { to: "/", label: "Início", exact: true },
  { to: "/rotinas", label: "Rotinas", exact: false },
  { to: "/equipe", label: "Equipe", exact: false },
  { to: "/configuracoes", label: "Configurações", exact: false },
] as const;

/** Moldura das telas do modo simples (Service Desk). */
export function SdShell({ children, wide }: { children: ReactNode; wide?: boolean }) {
  const [name] = useCollaboratorName();
  const [tech] = useTechMode();
  const [changing, setChanging] = useState(false);
  // O nome vem do navegador: só decide depois de montar (evita piscar o pedido de nome).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="sd-app">
      <header className="sd-top">
        <div className="sd-top-inner">
          <Link to="/" className="sd-brand">
            <span className="sd-brand-mark">O</span>
            <span>
              Orion · Rotinas
              <small>Atualização do manual</small>
            </span>
          </Link>
          <nav className="sd-nav" aria-label="Navegação">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.exact, includeSearch: false }}>
                {n.label}
              </Link>
            ))}
          </nav>
          {tech && (
            <Link to="/tecnico" className="sd-tech-link" title="Telas técnicas do motor de auditoria">
              Modo técnico
            </Link>
          )}
          {mounted && name && (
            <button
              type="button"
              className="sd-me sd-btn sd-btn--ghost"
              onClick={() => setChanging(true)}
              title="Trocar o nome"
            >
              <Avatar name={name} size="sm" />
              <span className="sd-me-name">{name}</span>
            </button>
          )}
        </div>
      </header>
      <main className={wide ? "sd-main sd-main--wide" : "sd-main"}>{children}</main>
      {mounted && !name && <IdentityDialog mandatory />}
      {changing && <IdentityDialog onClose={() => setChanging(false)} />}
      <SdToastViewport />
    </div>
  );
}
