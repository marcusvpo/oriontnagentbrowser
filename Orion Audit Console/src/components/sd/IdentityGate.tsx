import { useEffect, useId, useRef, useState } from "react";
import { UserRound } from "lucide-react";
import { useCollaboratorName } from "@/lib/identity";
import { useSdRotinas } from "@/hooks/useSd";
import { nameKey } from "@/types/sd";

/**
 * Pede o nome do colaborador uma única vez (fica salvo no navegador).
 * Esse nome assina cada edição e cada "Marcar como atualizada".
 */
export function IdentityDialog({ onClose, mandatory }: { onClose?: () => void; mandatory?: boolean }) {
  const [name, setName] = useCollaboratorName();
  const [value, setValue] = useState(name);
  const { data } = useSdRotinas();
  const known = data?.colaboradores.map((c) => c.nome) ?? [];
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => inputRef.current?.focus(), []);

  const clean = value.replace(/\s+/g, " ").trim();
  const match = known.find((k) => nameKey(k) === nameKey(clean));
  const valid = clean.length >= 2;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    setName(match ?? clean);
    onClose?.();
  };

  return (
    <div className="sd-overlay" role="dialog" aria-modal="true" aria-labelledby={`${listId}-t`}>
      <form className="sd-dialog sd-stack" onSubmit={submit}>
        <span className="sd-avatar sd-avatar--lg" style={{ background: "var(--sd-brand)" }} aria-hidden>
          <UserRound size={20} />
        </span>
        <div className="sd-stack-sm">
          <h2 id={`${listId}-t`} className="sd-h2">
            {mandatory ? "Antes de começar, qual é o seu nome?" : "Trocar o nome"}
          </h2>
          <p className="sd-sub">
            Seu nome fica registrado em cada rotina que você editar ou marcar como atualizada, com a data e a hora.
            Você só precisa informar uma vez neste navegador.
          </p>
        </div>
        <div>
          <label className="sd-label" htmlFor={`${listId}-i`}>
            Nome e sobrenome
          </label>
          <input
            ref={inputRef}
            id={`${listId}-i`}
            className="sd-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Ex.: Ana Souza"
            list={`${listId}-l`}
            autoComplete="name"
            maxLength={80}
          />
          <datalist id={`${listId}-l`}>
            {known.map((k) => (
              <option key={k} value={k} />
            ))}
          </datalist>
          {match && match !== clean && (
            <p className="sd-muted" style={{ marginTop: 6 }}>
              Já existe um colaborador chamado <strong>{match}</strong>. Vamos usar essa grafia.
            </p>
          )}
        </div>
        <div className="sd-row" style={{ justifyContent: "flex-end" }}>
          {!mandatory && (
            <button type="button" className="sd-btn sd-btn--ghost" onClick={onClose}>
              Cancelar
            </button>
          )}
          <button type="submit" className="sd-btn sd-btn--primary" disabled={!valid}>
            {mandatory ? "Começar" : "Salvar nome"}
          </button>
        </div>
      </form>
    </div>
  );
}
