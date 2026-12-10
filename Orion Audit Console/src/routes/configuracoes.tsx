import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SdShell } from "@/components/sd/SdShell";
import { Avatar, Card } from "@/components/sd/bits";
import { IdentityDialog } from "@/components/sd/IdentityGate";
import { useCollaboratorName, useTechMode } from "@/lib/identity";

export const Route = createFileRoute("/configuracoes")({
  head: () => ({ meta: [{ title: "Configurações · Orion Rotinas" }] }),
  component: Configuracoes,
});

function Configuracoes() {
  const [name] = useCollaboratorName();
  const [tech, setTech] = useTechMode();
  const [changing, setChanging] = useState(false);

  return (
    <SdShell>
      <div className="sd-stack-lg" style={{ maxWidth: 720 }}>
        <h1 className="sd-h1">Configurações</h1>

        <Card pad>
          <div className="sd-row-between">
            <div className="sd-row">
              <Avatar name={name || "?"} size="lg" />
              <div>
                <div className="sd-h3">{name || "Sem nome"}</div>
                <span className="sd-muted">Este nome assina as rotinas que você edita neste navegador.</span>
              </div>
            </div>
            <button type="button" className="sd-btn" onClick={() => setChanging(true)}>
              Trocar nome
            </button>
          </div>
        </Card>

        <Card pad>
          <div className="sd-stack-sm">
            <div className="sd-h3">Como funciona</div>
            <ol className="sd-sub" style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6 }}>
              <li>Abra uma rotina em <strong>Rotinas</strong>. Ela mostra o manual original e as prints da tela atual do sistema.</li>
              <li>Edite à vontade o <strong>Texto atualizado</strong>: corrija, adicione, remova ou reordene passos.</li>
              <li>Clique em <strong>Salvar rascunho</strong> para continuar depois, ou em <strong>Marcar como atualizada</strong> quando terminar.</li>
            </ol>
            <p className="sd-muted">Seu nome e a data ficam registrados em cada rotina. Nada precisa de aprovação.</p>
          </div>
        </Card>

        <Card pad>
          <div className="sd-row-between" style={{ alignItems: "flex-start" }}>
            <div className="sd-stack-sm" style={{ flex: 1 }}>
              <div className="sd-h3">Modo técnico</div>
              <p className="sd-muted">
                Para o responsável pelo projeto: mostra as telas do motor de auditoria (telemetria, revisões, exportação).
                A equipe do Service Desk não precisa ativar.
              </p>
              {tech && (
                <Link to="/tecnico" className="sd-btn sd-btn--sm" style={{ alignSelf: "flex-start" }}>
                  Abrir painel técnico
                </Link>
              )}
            </div>
            <label className="sd-check">
              <input type="checkbox" checked={tech} onChange={(e) => setTech(e.target.checked)} />
              {tech ? "Ativado" : "Desativado"}
            </label>
          </div>
        </Card>
      </div>
      {changing && <IdentityDialog onClose={() => setChanging(false)} />}
    </SdShell>
  );
}
