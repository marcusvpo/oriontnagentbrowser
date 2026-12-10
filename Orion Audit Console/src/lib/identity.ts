import { useSyncExternalStore } from "react";

// Mantém a mesma chave usada antes pelo campo "revisor": quem já tinha nome salvo não precisa digitar de novo.
const NAME_KEY = "orion.revisor";
const TECH_KEY = "orion.modoTecnico";
const listeners = new Set<() => void>();

function read(key: string): string {
  try {
    return typeof window === "undefined" ? "" : (window.localStorage.getItem(key) ?? "");
  } catch {
    return "";
  }
}
function write(key: string, value: string) {
  try {
    if (value) window.localStorage.setItem(key, value);
    else window.localStorage.removeItem(key);
  } catch {
    /* navegação privada: o valor vale só nesta aba */
  }
  memory.set(key, value);
  for (const fn of listeners) fn();
}
const memory = new Map<string, string>();
const get = (key: string) => (memory.has(key) ? memory.get(key)! : read(key));

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === NAME_KEY || e.key === TECH_KEY) {
      memory.delete(e.key);
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Nome do colaborador, digitado uma única vez e guardado no navegador. */
export function useCollaboratorName(): [string, (name: string) => void] {
  const name = useSyncExternalStore(subscribe, () => get(NAME_KEY), () => "");
  return [name, (n: string) => write(NAME_KEY, n.replace(/\s+/g, " ").trim())];
}

/** Modo técnico: mostra as telas do motor (só para o responsável pelo projeto). */
export function useTechMode(): [boolean, (on: boolean) => void] {
  const v = useSyncExternalStore(subscribe, () => get(TECH_KEY), () => "");
  return [v === "1", (on: boolean) => write(TECH_KEY, on ? "1" : "")];
}
