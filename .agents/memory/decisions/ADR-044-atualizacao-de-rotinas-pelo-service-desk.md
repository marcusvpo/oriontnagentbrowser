# ADR-044: Atualização de Rotinas pelo Service Desk — Modo Simples, Identidade por Nome, Texto Atualizado Livre e Fim das Travas de Governança no Fluxo do SD

* **Status:** Aceita e Implementada
* **Data:** 2026-12-10
* **Decisores:** Marcus (Product Owner) & Claude Code
* **Relacionada a:** ADR-023, ADR-024, ADR-036

---

## 1. Contexto

Com as 471 rotinas auditadas, o Orion Audit Console passa a ser usado pelo **Service Desk (SD)** para atualizar o texto das rotinas defasadas. O SD não conhece o motor, as tags `[ATT]`/`[CCC]`/`[DDD]`/`[XRX]`, as fases nem a estrutura de pastas. O fluxo anterior (aprovar para a KB, registrar revisão, exportar lote para o agente, aviso de rotina ingerida) era técnico demais e criava travas desnecessárias.

Requisitos do PO:
- Registro claro e muito visível de **quem** atualizou **qual** rotina e **quando**, sem sistema de login (só o nome, digitado uma vez).
- Refit visual completo, minimalista, organizado por módulo e por status.
- Liberdade total para editar o **Texto atualizado** ao lado do **Manual original**, sem revisão/aprovação.

## 2. Decisões

### 2.1. Dados — migration `007_sd_routine_updates.sql` (aplicada em 2026-12-10)
- `routine_sd_updates` (1 linha por rotina; **ausência = "A atualizar"**): `status` (`em_andamento` | `atualizada`), `descricao`, `passos` (JSONB `[{id, texto, origem}]`, `origem` = nº do passo no manual original ou `null` para passo novo), `observacoes`, `colaboradores`, `iniciado_por/em`, `atualizado_por/em`, `concluido_por/em`, `versao`.
- `routine_sd_log`: histórico (`salvou` | `concluiu` | `reabriu`, autor, data, versão, resumo legível do que mudou).
- **Sem FK para `routines` e fora de `routine_steps`:** o `sync-supabase.ts` regrava `validated_text` a cada reauditoria; o trabalho humano vive em tabelas que o motor nunca toca.
- RLS só de leitura pública; escrita apenas pela API com a chave secreta. Ambas na publication `supabase_realtime`.

### 2.2. API — `/api/sd/*` (fonte única `api/_lib/sdApi.ts` + núcleo puro `api/_lib/sdCore.ts`)
- `GET /api/sd/rotinas`: lista enxuta das 471 rotinas com `sdStatus`, autor/data, ranking de colaboradores e atividade recente.
- `GET /api/sd/rotinas/:id`: texto atualizado salvo (ou `null`) + histórico.
- `PUT /api/sd/rotinas/:id` `{ autor, acao: salvar|concluir|reabrir, baseVersao, descricao, passos, observacoes }`.
  - **Bloqueio de sobrescrita (concorrência otimista):** `baseVersao` ≠ versão atual → `409 conflict` com `atualizadoPor/atualizadoEm/versao`; o update é condicional (`.eq('versao', base)`) e o insert trata `23505`.
  - Status: salvar → `em_andamento` (mantém `atualizada` se já estava); concluir → `atualizada` + `concluido_por/em`; reabrir → `em_andamento`.
  - Validação no servidor (`validateSavePayload`): nome obrigatório (normalizado), limites de tamanho, `video_id` proibido.
- O servidor local (`auditoria/src/server.ts`) delega `/api/sd/*` ao **mesmo** módulo via `import()` dinâmico — sem duplicar lógica. O Console reexporta os tipos de `sdCore.ts` em `src/types/sd.ts` (`vite.config.ts` libera `server.fs.allow: [".."]`).

### 2.3. Console — Modo simples (SD) × Modo técnico
- **Rotas do SD (visual claro, `src/sd.css` escopado em `.sd-app`, componentes em `src/components/sd/`):** `/` Início (progresso, 3 status, "continue de onde parou", progresso por módulo, atividade), `/rotinas` (agrupada por **módulo**, abas de status, busca, filtro "o que a verificação encontrou" em 3 grupos simples, "só as que eu participei"), `/rotinas/$id` (editor), `/equipe` (ranking e quem atualizou o quê), `/configuracoes` (nome, como funciona, Modo técnico).
- **Identidade:** nome pedido uma única vez (`IdentityDialog`), guardado em `localStorage` na mesma chave do antigo revisor (`orion.revisor`); grafias equivalentes a um colaborador existente (`nameKey`, sem acento/caixa) usam o nome já registrado.
- **Editor:** passo a passo com Manual original + print (lightbox com sub-capturas) à esquerda e Texto atualizado à direita; editar, **adicionar, remover, reordenar e restaurar** passos; descrição e observações editáveis; negrito por botão/Ctrl+B com prévia; banner de status em destaque ("Atualizada por X em dd/mm/aaaa às hh:mm"); barra fixa Salvar rascunho / Marcar como atualizada (com confirmação) / Reabrir; diálogo de conflito (ver a versão do outro, salvar por cima, continuar editando); cópia de segurança local do rascunho não salvo; Realtime adota a versão nova se não houver edição local.
- **Texto de partida:** o texto sugerido pela verificação automática (`validated_text`, com as curas do motor); depois do 1º salvamento, o texto do SD.
- **Linguagem simples:** nenhuma sigla técnica no modo simples (`lib/sdLabels.ts`): *Manual desatualizado*, *Depende de outra rotina*, *Não foi possível testar*, *Tem etapa fora do Orion*, *Pequenos ajustes sugeridos*, *Sem diferenças encontradas*.
- **Modo técnico:** as telas anteriores (Painel, Explorador, Estúdio, Revisões/Exportação, Configurações) foram movidas **sem alteração funcional** para `/tecnico/*`. O atalho aparece só com o Modo técnico ligado em Configurações (`orion.modoTecnico` no navegador). As travas de aprovação/revisão/ingestão ficam restritas a esse modo e não participam do fluxo do SD.
- **Fora de escopo (decisão do PO):** upload de prints pelo SD e retorno automático do texto atualizado para `kb/` (será planejado depois).

## 3. Verificação (2026-12-10)
- Migration 007 aplicada isoladamente (sem reaplicar 001–006); Realtime confirmado nas 2 tabelas.
- Smoke test da API serverless contra o Supabase real (listar 471, salvar, 409 de sobrescrita, concluir, histórico, ranking) com limpeza dos dados de teste.
- Console: `tsc` 0 erros, `vitest` 56/56 (10 novos em `src/lib/sd.test.ts`), `vite build` ok; motor: `tsc` 0 erros, 414/414 testes.
- Inspeção visual (modo mock) em 1440×900 e 390×844: pedido de nome, Início, Rotinas por módulo, editor, confirmação e banner "Atualizada por…", telas técnicas em `/tecnico/*`.
