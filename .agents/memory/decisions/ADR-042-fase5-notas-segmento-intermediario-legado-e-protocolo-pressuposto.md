# ADR-042: Fase 5 (`notas`): Segmento Intermediário Legado de Menu, Protocolo Pressuposto Aberto e Catálogo de Telas Só no Orion TN

> **Data:** 2026-11-27  
> **Status:** Aceita e Implementada  
> **Decisores:** Product Owner & Equipe de Auditoria Orion TN  
> **Relacionada a:** ADR-016, ADR-017, ADR-020, ADR-021, ADR-028, ADR-029, ADR-037, ADR-038, ADR-041

---

## 1. Contexto

A Fase 5 audita as 166 rotinas de `kb/rotinas/notas/` numa passada direta, sem calibragem por fase. A regra da sessão só admitia mexer no motor diante de erro grosseiro e bem solucionável. O 1º lote (23 rotinas: 21 `[ATT]`, quase todas no passo 1) revelou dois desses erros e confirmou um terceiro, herdado da Fase 4:

1. **Segmento intermediário legado:** `Notas > Orçamento > Orçamento Rápido` e `Notas > Protocolo > Novo Protocolo`. As folhas **Orçamento rápido** e **Novo protocolo** existem, com o mesmo texto, diretamente sob **Notas**. A chave de folha (ADR-029) casava o agrupamento inexistente com outra tela ("Orçamento" ≡ **Orçamentos**, "Protocolo" ≡ **Protocolos**) e tratava a folha final como aba dessa tela: `[ATT]` falso no passo 1.
2. **Protocolo pressuposto aberto:** 26 rotinas de notas começam DENTRO de um protocolo ("Na tela do Protocolo aberto, acesse o card **Qualificação das Partes**", "No protocolo ativo, selecione..."). O executor procurava o card na Home e emitia `[ATT]` com o Raio-X lido em `#/inicio`. Era uma afirmação editorial falsa sobre uma tela que nunca foi aberta.
3. **Ruído do Catálogo de Telas fora do Orion TN:** o Raio-X `[ATT]` do Orion Caixa em `#/inicio` anexava `contexto_catalogo_nivel1` da tela `016` do Orion TN (`Notas > Orçamento rápido`), porque as duas telas compartilham o hash.

## 2. Decisão

### 2.1. Segmento intermediário legado (`menu-canonical.ts`, `resolveCanonicalMenuPath`, regra 2a)
Na descida a partir do maior prefixo real, **antes** da chave de folha: se o manual ainda tem 2+ segmentos a consumir e a **folha final** documentada casa por **texto idêntico** (sem acento/caixa, alternativas `X / Y`) com um filho direto **único** e **sem filhos** do prefixo real, o destino é esse filho, com `tail: []` e base `generic_leaf_key`. A evidência registrada é: *"Segmento intermediário legado: "Orçamento" não existe sob "Notas" e a folha documentada "Orçamento Rápido" existe com o mesmo texto diretamente sob ele"*. Continuam valendo:
- só com a cadeia existente na árvore **lida ao vivo** (o `chooseMenuItem` confere), percorrida com ponteiro real (ADR-017);
- divergência `menu_path_resolution` e rotina `validado_com_ajustes`, nunca `ok` silencioso;
- sem folha final idêntica, o comportamento anterior (chave de folha + cauda como aba) fica intacto.

### 2.2. Protocolo pressuposto aberto (`presupposed-record.ts`, `executor.ts`, `report.ts`)
- **Detector puro** (`detectPresupposedRecord`): o 1º passo executado no Orion TN começa com *na tela do protocolo*, *no protocolo*, *com o protocolo*, *dentro do protocolo* ou *a partir do protocolo*, e não tem caminho com `>`.
- **Modo** (`mode`): `new` (*abra/crie um novo protocolo*, *estando na tela de Novo Protocolo*) abre direto o formulário **Notas > Novo protocolo** (`#/protocolo/cadastrar`, nada é gravado); `existing_or_new` (*na tela de abertura/cadastro do protocolo*, *no cadastro do protocolo*) tenta um existente e, sem ele, usa o formulário; `existing` (demais locuções) só aceita protocolo existente.
- **Abertura em leitura** (`openPresupposedRecord`), antes do 1º passo: `#/protocolo` (**Notas > Consultas > Protocolos**), escolha de **Escrevente** (até 2, ativos primeiro, `selectedIndex` + `change`), Pré-Filtro de Grade (ADR-029, período amplo) e ação de linha **Alterar**/**Consultar** da 1ª linha (ADR-020; **Excluir** nunca). Nada é gravado. `#/protocolo/aberto` é uma agenda FullCalendar, sem linhas, e não é usada.
- **Sem protocolo aberto:** a sessão volta à tela de partida (a consulta vazia nunca vira evidência do passo). O classificador recebe `presupposedUnavailable` e aplica a regra **6a**: `[XRX]` com as rotinas que criam o protocolo (`findObjectProviders`; D-3.19 primeiro). O `[ATT]` falso deixa de ser emitido. A regra só vale quando o executor **tentou e não conseguiu** abrir. A locução genérica *no protocolo* na Descrição não basta.
- **Frontmatter:** `auditoria_ui.contexto_pressuposto` (`entidade`, `passo`, `aberto`, `listagem`, `acao_linha`, `rota`, `motivo`), JSONB, sem migration. O texto do manual não muda (Evidência Estrita).
- **Filtro obrigatório real (resolvido em 2026-11-27, 2ª rodada):** o **Filtrar** visível exige **Escrevente** + **Mês de recepção** (título: *"Selecione um escrevente e preencha ao menos um dos filtros obrigatórios"*). Só o mês não basta. `openPresupposedRecord` percorre Escrevente (ativos primeiro, até 3) × Mês (mês atual regredindo, até 3), relocalizando o select de mês **depois** de cada escrevente, porque a troca re-renderiza o componente. A 1ª rodada falhava por três defeitos, todos corrigidos:
  1. **Sessão vencida no cliente (`auth.ts`, `isSessionActiveInPage`).** O app guarda o prazo em `localStorage` (`max_session_time_<sigla do path>`, `enter_time` + 999 min). A tela parada continua com o menu **Olá, [usuário]**, mas a 1ª interação que chama `checkValidSession` (`session-util.js`), como trocar o Escrevente, apaga o token e redireciona para `#/login-a`. A sessão salva tinha cerca de 22 h. Agora a sessão vencida, ou a menos de 10 min de vencer (`SESSION_EXPIRY_MARGIN_MS`), não é reaproveitada e o `ensureAuthenticated` refaz o login. Sem a chave, nada muda.
  2. **Seletor do mês (`grid-prefilter.ts`, `findMonthSelect`).** O `agent-browser select` respondia "Done" com o seletor de atributo do carimbo (`[data-orion-prefilter-month="1"]`), mas não alterava o select do Angular. Agora usa `#id` quando o id é único.
  3. **Carimbo perdido.** O carimbo do select de mês era gravado antes da troca de escrevente.
- O formulário de **Novo protocolo** continua sem os cards (só aparecem após gravar), por isso `existing_or_new` tenta antes o protocolo existente.

### 2.3. Catálogo de Telas só no Orion TN (`att-screen-advisor.ts`, `buildAttDiagnosis`)
`buildAttDiagnosis({ product })` (padrão Orion TN, retrocompatível; `captureAttScreenDiagnosis` passa `config.portalProduct`): fora do Orion TN não há `contexto_catalogo_nivel1` nem pistas `source: 'screen-catalog'`. As pistas do `orion-route-graph.json` não mudam.

### 2.4. Pré-triagem `[DDD]` da Fase 5 (`phase5-hardware-pretriage.ts`)
Mesmo padrão da Fase 4, com 2 rotinas: **D-3.8** (scanner de alta produção) e **V-7.4.3** (impressora física, serviço local e diálogo do Windows nos passos 3 a 8). As rotinas que só citam scanner/impressora como alternativa ou no último passo vão ao vivo. Protegidas por `listHardwareRoutineIds`.

### 2.5. Protocolo aberto: navegação, classificação e auto-cura por `@ref` (2ª rodada)
- **Passo pressuposto com o registro aberto (`executor.ts`):** sem Camadas 2/3 de navegação (*"Na tela do **Protocolo**"*, *"Na aba **Editor** do protocolo"* descrevem a tela aberta, não **Notas > Consultas > Protocolos/Editor**). O nome da entidade sai dos alvos (`stripPresupposedEntityTargets`), com o texto intacto.
- **Regra 6 do classificador (`ClassifyInput.presupposedOpened`):** com a entidade aberta ao vivo, alvo ausente num passo seguinte é defasagem (`[ATT]`), não *"o protocolo precisa existir antes"* (`[XRX]`).
- **Auto-cura por `@ref` (`smart-locator.ts`, `resolveHealedGeometry`):** `scrollintoview` antes do `get box`. É recusada a caixa fora do viewport 1440×900 e também, com modal ativo, o nó cujo centro (`elementFromPoint`) não cai no conteúdo do modal com o texto curado.

## 3. Consequências
- **2ª rodada (2026-11-27):** 50 rotinas abriram um protocolo existente em leitura, e nenhuma ficou com `aberto: false`. Placar de notas: 12 com ajustes, 6 inalteradas, 101 `[ATT]`, 4 `[DDD]`, 43 `[XRX]`; `falha_tecnica` 0; 0 discrepâncias em 1059 prints (`--all`); 392/392 testes.
- Testes offline: `fase5-presupposed-record.test.ts` (detector, hash do protocolo, regra 6a e preservação da classificação anterior), regra 2a em `adr029-menu-canonical-clusters-prefilter.test.ts` e o caso Orion Caixa em `screen-catalog-integration.test.ts`.
- Ao vivo: D-3.12 passou a abrir **Notas > Orçamento rápido** (bloqueio legítimo no passo 2, com evidência do modal); D-3.19 passou a abrir **Notas > Novo protocolo** e validar os passos 1 a 3; D-3.20 passou de `[ATT]` lido em `#/inicio` a `[XRX]` com pré-requisito D-3.19.
- Nenhuma mudança de texto do manual, de geometria ou de Trava de Mutação.

---

## 4. Adendo Fase 6 (`comunicacao` + `geral`, 2026-11-27): regra 2a não vale quando o agrupamento existe como submenu

**Achado (erro grosseiro e bem solucionável):** V-2.4.2 e V-2.4.4 documentam `Notas > Consulta > Orçamentos`. A regra 2a registrou *"Consulta" não existe sob "Notas"* e levou para a folha homônima **Notas > Orçamentos** (formulário com grade de itens e **Concluir**). Mas o submenu **Notas > Consultas** existe (singular × plural) e contém **Orçamentos**. A chave de folha não percebia o caso porque "Consulta" é palavra genérica (`leafKey` devolve chave vazia).

**Correção (`menu-canonical.ts`, `resolveCanonicalMenuPath`):** antes da regra 2a, se o segmento intermediário documentado casa pelo radical completo (`leafKey(..., { dropGeneric: false })`) com **um único** filho do prefixo real que **tem filhos**, a descida segue por esse submenu (evidência *"Consulta" ≡ submenu "Consultas"*). O caso da Fase 5 (agrupamento casando com uma **tela**, como "Orçamento" ≡ **Orçamentos**) continua pela regra 2a. Teste: `Fase 6: agrupamento documentado que existe como submenu...` em `adr029-menu-canonical-clusters-prefilter.test.ts` (393/393).

**Memória de rota (ADR-025):** a reauditoria reaproveitou a cura errada como *"Rota comprovada numa auditoria anterior"* (95%). Os relatórios e a telemetria antigos das duas rotinas foram retirados do disco antes da reexecução, que pousou em **Notas > Consultas > Orçamentos** (3 níveis, filtros do passo 2 medidos, `[XRX]` legítimo por grade vazia com provedor V-2.2.1). Fica no backlog: invalidar a memória quando o resolvedor canônico atual discorda dela.

**Pré-triagem `[DDD]` da Fase 6 (`phase6-hardware-pretriage.ts`):** só **C-GERAL-09** (Print Screen da estação, diálogo de erro real e atendimento externo do 0800/N2, sem caminho de menu). R-37.0/R-37.1 (Cartflow) e M-32.3 (SEFAZ) foram ao vivo por terem passos na tela do Orion TN.
