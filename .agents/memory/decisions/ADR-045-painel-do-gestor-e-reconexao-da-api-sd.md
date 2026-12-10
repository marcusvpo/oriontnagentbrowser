# ADR-045: Painel do Gestor (`/admin`) e Reconexão Resiliente da API do Service Desk

* **Status:** Aceita e Implementada
* **Data:** 2026-12-10
* **Decisores:** Marcus (Product Owner) & Claude Code
* **Relacionada a:** ADR-044

---

## 1. Contexto

Depois da ADR-044, o PO testou o modo simples com `npm run dev` e encontrou duas lacunas:

1. **Sem visão de gestor.** O PO acompanha o trabalho do Service Desk, mas não é um colaborador: abrir o Console pedia o nome dele e o tratava como SD. Faltava um panorama de todas as edições, do histórico e dos logs.
2. **"Não foi possível carregar as rotinas."** Com `npm run dev`, o front (8080) sobe antes da API local (3333). As consultas do SD falhavam com `ERR_CONNECTION_REFUSED`, esgotavam a nova tentativa padrão e a tela ficava no erro até recarregar a página.

## 2. Decisões

### 2.1. Painel do Gestor em link não divulgado
- Rotas `/admin` (abas por `?aba=`: `geral`, `historico`, `rotinas`, `equipe`) e `/admin/rotina/$id`, com moldura própria (`components/sd/AdminShell.tsx`, cabeçalho escuro) e meta `robots: noindex, nofollow`.
- **Não pede nome** (não usa `IdentityGate`) e **não aparece** na navegação do SD; o acesso é pelo link direto. Não é controle de acesso: os dados já são de leitura pública (RLS da ADR-044).
- **Visão geral:** KPIs (atualizadas, em andamento + paradas há mais de 3 dias, a atualizar, ritmo = rotinas distintas concluídas nos últimos 7 dias ÷ 7 com previsão de término, colaboradores ativos), barras dos últimos 30 dias (concluídas × salvamentos), "Precisam de atenção" (em andamento sem salvar há > 3 dias), últimas concluídas, progresso por módulo e cruzamento com o resultado da verificação automática.
- **Histórico:** log completo com filtros na URL (colaborador, ação, módulo, período, busca), "Mostrar mais" e exportação `.csv`.
- **Rotinas:** tabela com status, última edição e quem atualizou, filtros e `.csv`.
- **Equipe:** produção por colaborador (atualizadas, em andamento, rotinas em que participou, salvamentos, últimos 7 dias, primeira e última atividade), `.csv`; o nome leva ao histórico filtrado.
- **Detalhe da rotina (somente leitura):** manual original × texto atualizado com diferença palavra a palavra (`lib/diff.ts`), passos novos/removidos/alterados, filtro "Só o que mudou", quem iniciou/editou/concluiu, histórico da rotina, download `.md` e atalho **Abrir no editor**.
- CSV em `lib/adminStats.ts` (`toCsv`): separador `;` e BOM UTF-8, para abrir direto no Excel pt-BR. Cálculos puros e testados (`lib/adminStats.test.ts`).

### 2.2. Endpoint `GET /api/sd/admin`
- `api/_lib/sdApi.ts` extrai `buildOverview(supabase, logLimit)`, compartilhado por `/api/sd/rotinas` (atividade = 40 últimas) e `/api/sd/admin` (histórico até 20.000 linhas + `geradoEm`). Itens da lista ganham `iniciadoPor`, `iniciadoEm` e `versao`; o log ganha `rotinaTitulo` e `rotinaModulo`.
- Sem migration: lê só `routine_sd_updates`, `routine_sd_log` e `routines`.

### 2.3. Reconexão resiliente
- `hooks/useSd.ts`: erro de rede/timeout (`ApiError.code` `network`/`timeout` ou status 0) tenta de novo até 8 vezes, com espera `min(1000·2ⁿ, 5000)` ms (≈ 30 s); 404 não tenta de novo; demais erros, 1 nova tentativa.
- `components/sd/LoadError.tsx`: aviso em linguagem simples com o botão **Tentar de novo** em todas as telas do SD e do painel.
- **Causa raiz do ERR_CONNECTION_REFUSED (corrigida):** a API escutava só em `0.0.0.0` (IPv4) e o Vite em `::`; o navegador resolve `localhost` para `::1` e não achava a API (o curl caía para IPv4 e respondia 200). Agora `server.ts` escuta em `::` dual-stack (`ipv6Only: false`, recua para `0.0.0.0`; `API_HOST` continua mandando), a porta ocupada vira mensagem clara, o Console troca `localhost` por `127.0.0.1` (`normalizeApiBase`) e o `npm run dev` avisa quando a API para ao iniciar.

## 3. Consequências
- O gestor acompanha o trabalho sem se misturar ao registro dos colaboradores.
- O link `/admin` é discreto, não secreto: quem o conhecer vê o mesmo que já é público na API.
- O guia do Service Desk (documento compartilhado) foi reescrito para o modo simples, com prints das telas e sem siglas técnicas.
