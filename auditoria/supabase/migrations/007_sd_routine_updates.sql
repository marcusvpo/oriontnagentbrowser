-- =============================================================================
-- ADR-044 — Atualização de Rotinas pelo Service Desk (007)
--
-- Idempotente. Cria o espaço de trabalho dos colaboradores do SD, separado das
-- colunas que o motor regrava (`routines`/`routine_steps` são reescritas pelo
-- `sync-supabase.ts` a cada reauditoria). Nada aqui tem FK para `routines`:
-- uma ressincronização do motor nunca apaga o trabalho humano.
--
--   routine_sd_updates  1 linha por rotina em edição/atualizada (ausente = "A atualizar")
--   routine_sd_log      histórico de quem salvou / concluiu / reabriu e quando
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.routine_sd_updates (
  routine_id TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'em_andamento'
    CHECK (status IN ('em_andamento', 'atualizada')),
  descricao TEXT NOT NULL DEFAULT '',
  -- [{ "id": "p1", "texto": "...", "origem": 1 | null }] — `origem` = nº do passo no manual original
  passos JSONB NOT NULL DEFAULT '[]'::jsonb,
  observacoes TEXT[] NOT NULL DEFAULT '{}',
  colaboradores TEXT[] NOT NULL DEFAULT '{}',
  iniciado_por TEXT NOT NULL,
  iniciado_em TIMESTAMPTZ NOT NULL DEFAULT now(),
  atualizado_por TEXT NOT NULL,
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT now(),
  concluido_por TEXT,
  concluido_em TIMESTAMPTZ,
  versao INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS idx_routine_sd_updates_status
  ON public.routine_sd_updates (status, atualizado_em DESC);

CREATE TABLE IF NOT EXISTS public.routine_sd_log (
  id BIGSERIAL PRIMARY KEY,
  routine_id TEXT NOT NULL,
  acao TEXT NOT NULL CHECK (acao IN ('salvou', 'concluiu', 'reabriu')),
  autor TEXT NOT NULL,
  em TIMESTAMPTZ NOT NULL DEFAULT now(),
  versao INTEGER,
  resumo TEXT
);

CREATE INDEX IF NOT EXISTS idx_routine_sd_log_routine
  ON public.routine_sd_log (routine_id, em DESC);
CREATE INDEX IF NOT EXISTS idx_routine_sd_log_em
  ON public.routine_sd_log (em DESC);

-- Leitura pública (o Console lê via API serverless; Realtime usa a chave publicável).
-- Escrita só pela API com a chave secreta (RLS sem política de escrita).
ALTER TABLE public.routine_sd_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.routine_sd_log ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'routine_sd_updates'
      AND policyname = 'Allow public read routine_sd_updates'
  ) THEN
    CREATE POLICY "Allow public read routine_sd_updates"
      ON public.routine_sd_updates FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'routine_sd_log'
      AND policyname = 'Allow public read routine_sd_log'
  ) THEN
    CREATE POLICY "Allow public read routine_sd_log"
      ON public.routine_sd_log FOR SELECT USING (true);
  END IF;
END
$$;

-- Realtime: o Console de cada colaborador vê na hora quem salvou/concluiu.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'routine_sd_updates'
    ) THEN
      ALTER PUBLICATION supabase_realtime ADD TABLE public.routine_sd_updates;
    END IF;
    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'routine_sd_log'
    ) THEN
      ALTER PUBLICATION supabase_realtime ADD TABLE public.routine_sd_log;
    END IF;
  END IF;
END
$$;
