# Especificação Técnica: Auditoria Visual de Rotinas via Agent-Browser & Sharp

**Status:** ATIVO / HOMOLOGADO  
**Versão Vigente:** BASE V3.2.0 + PIPELINE V2.5 (DOM Real Live + Streaming STDIN + Zona Semântica e União Geométrica + Taxonomia `[ATT]`/`[CCC]`/`[DDD]`/`[XRX]` + Write-Through & Supabase Realtime + Zoom 80% + Grafo Semântico UI, Estado Universal, RAG Soberano, Evolução Determinística ADR-030, Camada Visual 2C SoM/Grounding via `agy` ADR-031, Ecossistema Operacional MCP + Daemon Realtime + Exportadores ADR-032 e Orquestrador Satélite Antigravity Python SDK v0.1.23 ADR-033)  
**Normas Vinculantes:** ADR-007 a ADR-035  
**Tecnologia:** `vercel-labs/agent-browser` (Rust CLI/CDP Daemon via STDIN) + Node.js (TypeScript/ESM) + `Sharp` (libvips) + Google Antigravity Python SDK (`google-antigravity>=0.1.23`, satélite pós-lote)

---

## 1. Princípios e Regras Inegociáveis

1. **Princípio do DOM Imutável:** O agente nunca injeta CSS, scripts ou elementos visuais no DOM do sistema de homologação. Todas as marcações de moldura e badges são compostas exclusivamente em pós-processamento de imagem pelo motor Sharp.
2. **Preservação do Chunking RAG (ADR-005):** A pasta `kb/` recebe estritamente retificações textuais limpas (preservando o limite estático de 1.800 tokens por chunk do OpenAI Vector Store). As prints e rotinas com imagens embutidas residem no workspace isolado `auditoria/rotinas/`.
3. **Resiliência e Tolerância a Falhas:** Em caso de quebra de fluxo ou botão ausente que não atinja similaridade de 85%, o orquestrador captura o print do erro, grava a tag `status: atualizacao_editorial # ou dependencia_dados_banco / dependencia_cruzada_rotina (ADR-021)` e avança para a próxima rotina.
4. **Zero Coordenadas Estáticas (ADR-012 / ADR-014):** É terminantemente proibido o uso de literais manuais de caixas `{ x, y, width, height }`, tabelas como `NAVBAR` ou imagens de fundo `baseImage`. Toda geometria provém de `getBoundingClientRect()` ao vivo no navegador Chromium.
5. **Sincronização Dinâmica de Abas SPA:** Em passos que alternam abas (ex.: menu lateral de `Configurações` ou abas de `Protocolo`), o executor dispara o clique real na aba e aguarda a visibilidade do contêiner específico antes da medição e captura do passo seguinte.
6. **Streaming STDIN no Windows (ADR-014):** A invocação de scripts JavaScript no `agent-browser` ocorre exclusivamente via pipe em `stdin` (`agent-browser eval --stdin`), eliminando em definitivo o erro de limite de linha de comando (`cmd.exe`).
7. **Filtro de Zona Semântica (ADR-015):** Passos de parametrização/formulário são medidos exclusivamente no contêiner principal de conteúdo; toda zona de navegação (`aside`, `nav`, `.sidebar`, `.nav-stacked`, `[role="tablist"]`...) e todo invólucro que contenha a navegação lateral ficam fora da busca.
8. **União Geométrica de Múltiplos Alvos (ADR-015):** Um passo que referencia vários parâmetros do mesmo bloco é demarcado pela união exata (`minX`, `minY`, `maxX`, `maxY`) dos `DOMRect`s dos nós resolvidos ao vivo — nunca por um contêiner genérico.
9. **Rota de Menu Real (ADR-016):** Caminhos `A > B > C` são percorridos na árvore de navegação real; rota divergente é curada e registrada, rota ambígua bloqueia.
10. **Sem Alvo, Sem Moldura (ADR-016):** Passo sem alvo em negrito recebe screenshot limpo após a verificação de tela carregada; nada é demarcado sem um nó medido ao vivo.
11. **Uma Print, Várias Caixas (ADR-017):** Caminho de menu e passo com vários alvos visíveis na mesma tela geram uma única print com caixas numeradas em sequência.
12. **Privilégio Antes de Tudo (ADR-017):** Rotina que exige perfil não comprovado pela sessão é bloqueada antes do passo 1.
13. **Evidência Estrita (ADR-017):** O texto do manual só muda com elemento real medido e demarcado; sem evidência, texto original e tag de revisão (`[ATT]`/`[DDD]`/`[XRX]`, ADR-021).

---

## 2. Padrões Gráficos de Pós-Processamento (Sharp)

```typescript
export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AnnotationOptions {
  inputPath: string;       // Screenshot bruto limpo capturado ao vivo
  outputPath: string;      // Destino do print anotado
  box: BoundingBox;        // Coordenadas reais extraídas dinamicamente do DOM
  stepNumber: number;      // Número ordinal do passo
  actionType?: 'click' | 'fill' | 'search' | 'select' | 'check' | 'verify';
  themeColor?: string;     // Default: #ad0505 (Carmesim Siplan)

  // 1. Inset de Lupa / Zoom Callout (para ícones minúsculos <= 44px)
  enableZoomCallout?: boolean;
  zoomFactor?: number;     // Default: 2.5x (interpolação Lanczos3)

  // 2. Badges com Micro-Ícones de Ação (Mouse, Teclado, Lupa, Dropdown, Check)
  showActionIcon?: boolean;

  // 3. Solver Multi-Quadrante Anti-Oclusão (ADR-012)
  domContext?: DOMElementContext;

  // 4. Otimização em Múltiplos Formatos
  exportWebp?: boolean;    // Gera simultaneamente .png e .webp (economia de ~60%)
}
```

* **Moldura:** Retângulo vetorial com cantos arredondados (`rx: 6px, ry: 6px`), borda de `3px` em **Carmesim Siplan (`#ad0505`)**, preenchimento translúcido com opacidade de 10% e padding de respiro de `4px`.
* **Badge Numérico:** Pílula ou círculo em Carmesim Siplan (`#ad0505`), stroke branco de `2px`, micro-ícone SVG correspondente à ação e número do passo centralizado.
* **Solver Anti-Oclusão:** O posicionamento do badge e do rótulo avalia os 4 quadrantes cardinais evitando cobrir o texto interno do botão/campo ou elementos vizinhos.

---

## 3. Estrutura de Diretórios e Nomenclatura

```text
auditoria/
├── auth/
│   ├── session-homolog.json
│   └── session-worker-*.json
├── cache/
│   ├── live-phase2/
│   │   └── [id]-passo-[nn]-raw.png
│   └── phase2-live-telemetry.json
├── rotinas/
│   └── [modulo]/
│       └── [id]-[slug]/
│           ├── [id]-[slug]-revisado.md
│           ├── passo-01.png
│           ├── passo-01.webp
│           └── ...
└── src/
    ├── browser.ts            # Cliente agent-browser com streaming STDIN
    ├── dom-geometry.ts       # Introspecção do DOM real, zona semântica, união de grupo e solver anti-oclusão
    ├── smart-locator.ts      # Política de zona (inferStepZone) e auto-cura A11y validada por zona
    ├── menu-path.ts         # Camada 0: caminho de menu A > B > C na árvore real + Auto-Cura de Rota (ADR-016) + cascata com ponteiro real (ADR-017)
    ├── rbac.ts              # RBAC Gate: perfil exigido x identidade da sessão; alvos bloqueados para o perfil (ADR-017)
    ├── evidence.ts          # Trava de Evidência e prova de presença (ADR-017)
    ├── report.ts            # Gerador único do -revisado.md (ADR-017)
    ├── annotator.ts          # Composição gráfica vetorial via Sharp
    ├── worker-pool.ts        # Worker Pool paralelo com controle de concorrência
    ├── run-phase2-master.ts  # Orquestrador mestre declarativo da Fase 2
    ├── invariants.ts         # Os 8 invariantes em módulo único (validador e Console) (ADR-019)
    ├── mutation-guard.ts     # Trava Segura de Mutação: o que é comando de gravação (ADR-019)
    ├── reveal-explorer.ts    # Exploração Investigativa pré-bloqueio (ADR-019)
    ├── icon-action-resolver.ts # Ações icônicas de grade: olho/lápis/X na 1ª linha (ADR-020)
    ├── help-tooltips.ts      # Ajuda contextual "i": hover não destrutivo (ADR-020)
    ├── screen-snapshot.ts    # Snapshot da tela + Confronto Semântico com evidência dupla (ADR-020)
    ├── governance-disk.ts    # Dupla via de edição/governança em disco (*-revisado.md, ADR-023)
    ├── sync-supabase.ts      # Write-Through por rotina (syncSingleRoutineToSupabase) + sync em lote (ADR-023)
    ├── server.ts             # API REST do Console com dupla via + fila real de reexecução (ADR-023)
    ├── route-crawler.ts      # Crawler somente-leitura (`--crawl-map`) gravando orion-route-graph.json (ADR-030)
    └── verify-all-phase2-boxes.ts # Validação matemática dos 8 invariantes
```

---

## 4. Metadados de Auditoria no Frontmatter YAML

Quando uma rotina é auditada, o bloco `auditoria_ui` é injetado no YAML da versão enriquecida:

```yaml
auditoria_ui:
  data_execucao: '2026-11-12'
  status: validado_inalterado # validado_inalterado | validado_com_ajustes | atualizacao_editorial | dependencia_dados_banco | dependencia_cruzada_rotina (ADR-021)
  carga: read_only # read_only | mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: '4 TN SCS - CARTÓRIO SILVIA DALBIEN'
  prints_geradas: 4
```

---

## 5. Filtro de Zona Semântica e União Geométrica de Múltiplos Alvos (ADR-015)

### 5.1. Política de zona por passo (`inferStepZone` em `smart-locator.ts`)

A política é decidida **antes** de tocar o DOM, a partir do texto do passo e do `actionType`, nesta ordem:

| Sinal no passo | Política | Efeito |
| :--- | :--- | :--- |
| Menciona menu, submenu, aba, barra superior/de navegação, painel/menu lateral | `any` | Busca irrestrita (o alvo legítimo é navegação). |
| Verbo de parametrização: defina, preencha, configure, informe, digite, ajuste, parametrize, marque, desmarque, insira, vincule, associe | `content` | Estrita: só o contêiner de conteúdo. Sem alvo ali, o passo não recai sobre a navegação. |
| `actionType` `fill` ou `search` | `content` | Idem. |
| Verbo ambíguo: selecione, escolha, localize, consulte, filtre, pesquise — ou `actionType` `select`/`check` | `content-preferred` | Tenta o conteúdo; só então libera a busca irrestrita (sem união de grupo). |
| Demais (cliques genéricos: Salvar, Concluir, Adicionar) | `any` | Comportamento anterior. |

O manifesto (`StepConfig.zone`) e o passo parseado (`RoutineStep.zone`) podem fixar a política explicitamente.

### 5.2. Resolução da zona no navegador (`buildDOMIntrospectionScript` em `dom-geometry.ts`)

* **Zonas de navegação (`NAV_ZONE_SELECTOR`):** `aside`, `nav`, `.sidebar`, `.navbar`, `.nav-stacked`, `.nav-pills`, `.nav-tabs`, `.menu-lateral`, `.bg-menu-lateral`, `[role="tablist"]`, `[role="navigation"]`, `[role="menubar"]`. O menu lateral de **Configurações** do Orion TN 6.0 é `ul#navConfiguracoes.nav.nav-pills.nav-stacked[role="tablist"]` — não usa `<aside>`/`<nav>`.
* **Contêiner de conteúdo**, resolvido ao vivo nesta ordem:
  1. Modal aberto (`.modal.in`, `.modal.show`, `.modal-dialog`, `[role="dialog"]`).
  2. Coluna irmã da navegação lateral: sobe da sidebar até o ancestral com um irmão visível, lado a lado e **mais largo** (critério de largura, não de área — abas com poucos campos são mais baixas que a sidebar). Em **Configurações**: sidebar em `div.col-md-4`, conteúdo em `div.col-md-20`.
  3. `main`, `[role="main"]`, `#content`, `#main`, `.main-content`, `.content-wrapper`.
  4. `document.body`.
* **Um candidato é rejeitado** em zona `content` se: (a) está dentro de uma zona de navegação; (b) está fora do contêiner de conteúdo; (c) **contém** a navegação lateral (invólucros como a coluna `.col-md-24` que embrulha o menu).
* A telemetria registra `zone`, `zonePolicy`, `contentRoot { selector, strategy, box }` e `lateralNavBoxes`, todos medidos no mesmo frame do alvo.

### 5.3. União Geométrica (`groupTargets`)

1. Cada alvo (seletor CSS ou texto do rótulo) é resolvido dentro da zona. Alvos ambíguos (ex.: **Mostrar configurações do scanner**, que existe nas seções DUT e ITCMD) são desambiguados pelo candidato mais próximo do centroide dos alvos inequívocos — isto é, o do mesmo bloco.
2. Cada nó é expandido ao seu **bloco de campo**: rótulo + controle associado (`label.control`, atributo `for`, ou os irmãos do rótulo dentro da célula do campo); um controle é unido ao seu rótulo.
3. As 4 arestas de cada `DOMRect` são arredondadas para inteiros e a caixa final é `(minX, minY, maxX, maxY)`. Se a união estiver fora do viewport, o membro mais central é rolado para o centro e **tudo é medido de novo** no mesmo frame.
4. A telemetria registra `groupMembers[]` (com a caixa de cada membro), `groupUnionBox` e `unresolvedGroupTargets`. Se nenhum membro for localizado, a medição recai na lista `targets`.

Exemplo de manifesto (`run-phase2-master.ts`):

```typescript
{
  targets: CONFIG_TAB_CONTENT_TARGETS, // fallback, medido só dentro do contêiner de conteúdo
  groupTargets: ['Cor para digitalização do DUT', "Dpi's para digitalização do DUT", 'Mostrar configurações do scanner'],
  zone: 'content',
  actionType: 'select',
  label: 'Defina a resolução (DPI), formato e parâmetros do scanner'
}
```

### 5.4. Ação pós-captura no mesmo nó medido (`executor.ts`)

1. A medição carimba o nó validado na zona com um atributo único (`data-orion-audit-click-<token>` / `data-orion-audit-fill-<token>`) e devolve os seletores em `DOMResolvedGeometry.actionTarget`.
2. `executeStepAction()` confere o carimbo com `AgentBrowserClient.probeActionNode()` (um único nó, visível, fora de zona de navegação quando a medição foi `content`) e só então chama `agent-browser click|fill <seletor do carimbo>`.
3. Sem carimbo válido em zona `content`, a ação é omitida. A busca por nome na Árvore de Acessibilidade só vale para alvos medidos sem filtro de zona.
4. Alvo único: clique no nó medido, preenchimento no controle do bloco de campo. Grupo: clique no primeiro membro clicável, preenchimento no primeiro campo. Passo `verify`: nenhuma ação.
5. O relatório registra `executedAction` por passo. O modo `cli.ts --routine` autentica e trava o viewport antes de executar.

### 5.5. Invariantes do validador (`verify-all-phase2-boxes.ts`)

| # | Invariante |
| :-- | :--- |
| 1 | Confinamento da caixa, do badge e do rótulo no buffer da imagem. |
| 2 | Zero Auto-Oclusão (badge + rótulo × núcleo do elemento = 0 px²). |
| 3 | Zero colisão entre badge e rótulo. |
| 4 | Variância estrutural na região demarcada (componente real de UI). |
| 5 | Paridade dos artefatos (`.png`, `.webp`, marcador no `-revisado.md`). |
| 6 | **Zona Semântica:** passo de política `content` foi de fato resolvido em zona `content`, e toda caixa de zona `content` tem interseção = 0 px² com cada navegação lateral registrada. |
| 7 | **União Geométrica:** a caixa de um grupo é exatamente a união dos seus membros, recortada ao viewport. |


---

## 6. Executor do KB: Rota de Menu, Passos Sem Alvo e Carga (ADR-016)

### 6.1. Camadas do SmartLocator

| Camada | Módulo | O que resolve |
| :-- | :--- | :--- |
| 0 | `menu-path.ts` | Caminho de menu `A > B > C` na árvore de navegação real, com Auto-Cura de Rota. |
| 1 | `dom-geometry.ts` | Medição direta no DOM, sob a política de zona do passo. |
| 2A | `smart-locator.ts` | Árvore de Acessibilidade + sinônimos + Sørensen–Dice, validada por zona. |
| 2B | `smart-locator.ts` | Chamada única ao LLM sobre a árvore compacta (se houver chave). |

### 6.2. Rota de menu

1. `extractMenuPaths()` aceita `**A > B > C**` e `**A** > submenu **B**`; alternativas (*"ou ..."*) são testadas na ordem.
2. `buildMenuTreeScript()` (via `eval --stdin`) devolve o caminho real de cada item de `.navbar ul.nav` e carimba cada `<a>` com `data-orion-audit-menu-<token>-<n>`. Itens `disabled`/`ngx-orion-hide` são ignorados.
3. `chooseMenuItem()`: caminho idêntico → exato; senão a folha (igual ou Dice ≥ 0,80) com mais ancestrais em comum. Empate entre folhas de rotas diferentes → sem escolha (bloqueio).
4. Navegação: `click` no topo, `hover` nos submenus (clique como alternativa), conferindo a visibilidade do próximo segmento. A folha é medida sem rolagem e clicada pelo mesmo nó medido.
5. Rota curada: `SmartLocatorDivergence.resolutionLayer = menu_path_resolution`, status `validado_com_ajustes`, texto do passo com o caminho real e nota *"Divergência de caminho de menu"* no `-revisado.md`.

### 6.3. Tipos de passo no executor

| Tipo de passo | Como é reconhecido | Tratamento |
| :--- | :--- | :--- |
| Descritivo | Nenhum negrito no passo | `probeScreenLoaded()` + screenshot limpo (`captureMode: clean`); bloqueia só se a tela não carregou. |
| Lista de opções | Linha principal sem negrito, opções nos sub-itens (`mainTargetCount === 0`) | Zona `content`, sem Auto-Cura. Na tela: demarca, não aciona. Fora da tela: screenshot limpo + nota. |
| Caminho de menu | Alvo com `>` ou negritos encadeados por `>` | Camada 0 (seção 6.2). |
| Demais | — | Camadas 1 e 2, ação no mesmo nó medido (seção 5.4). Controle desabilitado não é acionado. |

### 6.4. Classificação de carga (`classifyRoutineWorkload`)

`mutation` se: algum passo é `fill`; **ou** algum passo tem alvo/ação de **Salvar**, **Gravar**, **Confirmar**, **Concluir**, **Excluir** ou **Inativar**; **ou** título e passo trazem palavra-chave de cadastro/alteração. Caso contrário, `read_only`. Passos de lista de opções são ignorados na checagem de comandos, porque o executor nunca os aciona.

### 6.5. Divergência de rótulos em passos de múltiplos alvos

Alvo ausente num grupo em zona de conteúdo passa por `reconcileUnresolvedGroupTargets()`: tentativa de cura na Árvore de Acessibilidade (sem reutilizar outro alvo do passo, validada no DOM em zona `content`); se curado, o rótulo real entra na união e no texto do passo; se não, a divergência é `target_not_found`. Em ambos os casos: passo `modified`, rotina `validado_com_ajustes`, nota *"Divergência de rótulo"* e entrada em `auto_cura.divergencias_detectadas` no `-revisado.md`.
---

## 7. Cascata, Multi-Demarcação, RBAC Gate e Evidência Estrita (ADR-017)

### 7.1. Cascata com ponteiro real (`menu-path.ts`)

Os submenus abrem por `.dropdown-submenu:hover > .dropdown-menu`. `openCascadeWithPointer()`:

1. clica o menu de topo (se a lista ainda não estiver aberta);
2. para cada nível: `mouseMove` ao centro do item → trecho horizontal na faixa do item até entrar na lista filha → trecho vertical até a linha do próximo item → centro do próximo item;
3. estaciona o ponteiro na folha e confere, via `readCascade()`, que todos os níveis estão visíveis;
4. alternativas por nível: `hover` por seletor e `focus`; até 3 tentativas.

A medição usa `getDOMGeometry([folha], { zone: 'any', scrollIntoView: false, groupTargets: seletores, actionMember: 'last' })`. A cadeia é conferida de novo após o screenshot.

### 7.2. Multi-demarcação

| Peça | Papel |
| :--- | :--- |
| `DOMResolvedGeometry.callouts` | Alvos numerados medidos no mesmo frame (`index`, `label`, `cssBox`). |
| `buildCalloutsFromGroup()` | Converte os membros de um grupo em demarcações; funde caixas idênticas; exige 2+ campos distintos. |
| `computeMultiAnnotationLayout()` | Solver guloso: 4 quadrantes × 3 alinhamentos × com/sem rótulo; restrições duras de 0 px². |
| `annotateScreenshot({ callouts, softObstacles })` | Desenha N molduras e badges numerados (28×28, sem ícone de ação). |

Badge de alvo único continua exibindo o número do passo. Print `passo-NN-b.png`: alvos que só aparecem após a ação do passo, com a numeração continuando.

### 7.3. RBAC Gate (`rbac.ts`)

| Função | Papel |
| :--- | :--- |
| `extractPrivilegeRequirement(parsed)` | Requisito de perfil a partir do frontmatter ou do texto dos passos. |
| `readSessionIdentity(client)` | Login, nome, cargo e perfis lidos de `localStorage.user_<produto>`. |
| `evaluatePrivilege(req, identity)` | Estados `satisfied` / `restricted` / `inconclusive` / `not_required` (ADR-019). Perfil pleno (`Gerência webFirmas`, `TABELIAO` e `ORION_SESSION_GRANTED_ROLES`) atende a qualquer requisito; só `restricted` bloqueia antes do passo 1. |
| `stripPrerequisiteRoles(passo, req)` | Os papéis em negrito do passo de pré-requisito (**Administrador**, **Tabelião Titular**) deixam de ser alvos de tela. |
| `probePermissionBlockedTargets(client, alvos)` | Alvo de texto **exatamente igual** sob `PERMISSION_MARK_SELECTOR` (`.functionality.disabled`, `.functionality.ngx-orion-hide`, `title` "bloqueada para o seu perfil"). `.ngx-orion-hide` sozinha não é evidência. |
| `buildMissingTargetBlock(...)` | Classifica o bloqueio de alvo ausente: `manual_outdated` (sessão plena), `dry_run_dependent` (comando de gravação omitido antes do passo) ou `missing_target`. |

> **Conta de Homologação Plena (`4tabeliao.scs`):** Validado com Produtos que `4tabeliao.scs` (cargo `TABELIAO`, perfil **`Perfil de acesso - Gerência webFirmas`**) possui **100% das permissões `[x]`** em toda a árvore do Orion TN 6.0 (cf. `auditoria/reports/permiss_es_oriontn_4tabeliao_scs.md` e `glossario_siplan.md`). Portanto, **nunca** classificar a ausência de botões administrativos (como *Redefinir Senha Manualmente* ou *Resetar 2FA* em `C-ACESSO-03`) como *"Insuficiência de Privilégio na Conta de Homologação"*: quando não existem no DOM sob esse perfil pleno, trata-se de **defasagem real do manual** (no Orion TN 6.0, senha e 2FA ficam no menu superior direito `"Olá, [username]"`). O bloqueio por privilégio exige evidência real de bloqueio no DOM (`PERMISSION_MARK_SELECTOR`) ou sessão comprovadamente restrita; identidade ilegível é `inconclusive` e não bloqueia.

Frontmatter de uma rotina bloqueada:

```yaml
auditoria_ui:
  status: requer_revisao_humana
  tipo_bloqueio: 'Insuficiência de Privilégio na Conta de Homologação'
  rbac:
    perfil_exigido: ['Administrador', 'Tabelião Titular']
    origem_requisito: 'passo 1'
    atendido: false
    sessao_usuario: '...'
    sessao_cargo: '...'
    sessao_perfis: ['...']
```

### 7.4. Regra da Evidência Estrita (`evidence.ts`, `report.ts`)

1. O texto do passo é reconstruído a partir do original por `lockStepText()`; só entram `textChange` com `evidence` válida.
2. Evidência válida: nó medido (ou item da árvore de navegação), área > 0, confiança ≥ 0,68, texto real que comprove o novo nome.
3. Alvo casado por texto com mais de 45% do viewport é contêiner genérico: não demarca nem comprova.
4. Alvo sem evidência → passo `blocked`, rotina `[ATT]`/`[DDD]`/`[XRX]`, `tipo_bloqueio: 'Alvo do Manual sem Evidência na Tela'`.
5. Relatório `[ATT]`/`[DDD]`/`[XRX]`: aviso, **Motivo Técnico**, **Roteiro Técnico para Execução Manual** e *"Passo a passo (texto original preservado)"*.
6. Cada divergência do frontmatter traz `texto_alterado` e `evidencia` (fonte, seletor e caixa).
7. Manifesto da Fase 2: texto do KB, capturas em *"Evidências visuais da auditoria"*, `alvos_sem_evidencia` quando houver.

### 7.5. Telemetria e invariante 8

O executor do KB grava `auditoria/cache/kb-telemetry/<id>.json` (uma entrada por print, com `frame`, `callouts`, `captureMode` e `blockKind`). O validador lê as duas fontes; a telemetria do KB supera a do manifesto para a mesma rotina. Invariante 8: numeração sequencial, molduras no canvas, 0 px² de anotação sobre qualquer núcleo, 0 px² entre anotações.

---

## 8. Exploração Investigativa Antes do Bloqueio

A **Regra da Evidência Estrita** (nunca inventar ações ou elementos inexistentes) permanece obrigatória, mas o bloqueio **`[ATT]`/`[DDD]`/`[XRX]` deve ser o último recurso, nunca a primeira reação**:

1. **Gatilhos Reveladores Seguros (Angular SPA):** Antes de concluir que um campo, botão ou seção não existe na tela atual, o agente auditor deve investigar dinamicamente os gatilhos seguros que revelam conteúdo condicional no DOM:
   - Abas internas (`nav-tabs` / `nav-pills`);
   - Accordions ou painéis recolhidos;
   - Botões não destrutivos de modo/expansão (ex.: **Alterar**, **Editar**, **Adicionar**, **Avançado**);
   - Checkboxes ou seletores condicionais que habilitam/renderizam sub-formulários.
2. **Descoberta bem-sucedida:** Se a micro-ação revelar o elemento procurado, capturar a evidência complementar (`passo-NN-b`), classificar a rotina como `validado_com_ajustes` e documentar o sub-passo real descoberto no `-revisado.md`.
3. **Bloqueio definitivo (`[ATT]`/`[DDD]`/`[XRX]`):** Só marcar a tag de revisão (`[ATT]`/`[DDD]`/`[XRX]`) após esgotar as possibilidades seguras da tela e confirmar que o recurso realmente não existe ou foi movido para outro fluxo (caracterizando defasagem do manual).

### 8.1. Implementação (`reveal-explorer.ts`, ADR-019)

1. **Quando roda:** alvo em negrito ausente após DOM direto, rótulos visíveis (`collectVisibleLabelNodes`), sinônimos e ordem das zonas; ou alvo parcial de um grupo que continua ausente após a ação do passo. Não roda em caminho de menu (ADR-016) nem em lista de opções.
2. **Gatilhos (`buildRevealTriggerScript`):** etapa dirigida (o alvo existe oculto no DOM; sobe até o contêiner oculto e acha a aba/cabeçalho que o controla) e etapa enumerada (abas `nav-tabs`/`nav-pills` inativas, `aria-expanded="false"`, botões *Alterar/Editar/Adicionar/Novo/Avançado/Filtros*, checkbox/radio com afinidade ≥ 0,45). Teto de 6 gatilhos (`ORION_REVEAL_MAX_TRIGGERS`). Com `OPENAI_API_KEY` e mais gatilhos que o teto, uma chamada reordena (nunca cria candidato).
3. **Segurança:** nunca aciona controle de gravação/exclusão (`mutation-guard.ts`), nem item da barra superior, nem controle bloqueado; checkbox/radio só em formulário com botão de gravação visível e fora de grade.
4. **Restauração:** cada tentativa sem efeito é desfeita (aba anterior, recolher, desmarcar, fechar modal) e o estado é conferido por impressão digital (rota, modais, aba ativa, expandidos, marcados).
5. **Sucesso:** `passo-NN.png` (ou `passo-NN-b.png`) com o gatilho demarcado e sub-captura com o alvo; divergência `investigative_reveal` com evidência do gatilho e do alvo; texto por molde fixo `**Alvo** (exibido ao abrir a aba **X**)`; rotina `validado_com_ajustes`.
6. **Esgotada:** texto original, `[ATT]`/`[DDD]`/`[XRX]` com a lista dos gatilhos testados em `exploracao_investigativa` no frontmatter.

---

## 9. Trava Segura de Mutação e Sub-capturas (ADR-019)

1. **`--dry-run-mutations`** (ou `ORION_DRY_RUN_MUTATIONS=true`): o comando é localizado, medido, demarcado e fotografado; o clique é omitido. A decisão (`detectCommitCommand`) olha o texto real do nó, o rótulo alternativo (`title`/`aria-label`/`value`), o alvo do manual que a Auto-Cura resolveu e, para botão de ícone, o alvo citado no passo. Registro: `dry_run_mutations` e `comandos_de_gravacao_nao_acionados` no frontmatter, nota no passo, `executedAction.via = 'dry-run'`.
2. **Alvo ausente depois de comando omitido:** `[ATT]`/`[DDD]`/`[XRX]` com `Validação Dependente de Gravação Real`; não se aprova o que não foi visto.
3. **Sub-capturas:** `passo-NN-b.png`/`.webp`, `-c`... (pós-ação, gatilho, alvo revelado), numeração das demarcações continuando a da print anterior. Telemetria do executor do KB: `frame`, `captureKind`, `layout` desenhado, `revealTrigger`.
4. **Invariantes:** `invariants.ts` implementa os 8 (o 8, Multi-Demarcação, agora também no Console). `verify-all-phase2-boxes.ts` audita manifesto e executor do KB, sub-capturas incluídas, e faz a conferência inversa (disco x telemetria x marcadores x pasta gêmea) e a de segurança (nenhum clique em gravação com dry-run).
5. **Console:** as sub-capturas vão em `media.subCapturas[]` (sem coluna nova) pelo `sync-supabase.ts`; `GET /api/rotinas/:id` devolve `steps[].subCapturas[]` com mídia, geometria, demarcações e invariantes de cada uma.
6. **Pool:** cada rotina do lote começa na tela inicial recarregada (`resetToHome`), semáforo de mutação = 1, pastas gêmeas da mesma rotina são removidas, falha técnica não derruba o lote.

## 10. Ações Icônicas de Grade, Ajuda Contextual e Confronto Semântico (ADR-020)

### 10.1. `icon-action-resolver.ts` (Camada 1.5)

| Etapa | Regra |
| :--- | :--- |
| Varredura | 1ª linha de dados da grade (modal aberto tem prioridade; fora de zona de navegação). Unidade de ação = `a`/`button`/`[role=button]` ancestral do ícone (`em`/`i`/`span.glyphicon*`/`halflings*`/`fa-*`). |
| Nome real | `title` → `data-original-title` → `aria-label` → `alt` → texto → classe do ícone (`eye`→Consultar, `pencil`/`edit`→Alterar, `remove`/`trash`/`times`→Excluir). |
| Casamento | nome real igual → sinônimo (`Visualizar/Consultar/Exibir`, `Editar/Alterar/Modificar`, `Remover/Excluir/Apagar`) → só classe do ícone (confiança 0,80). |
| Medição | carimbos `[data-orion-audit-icon-<token>-<n>]` (sem valor: o seletor com aspas perde as aspas no `agent-browser` do Windows) viram `groupTargets` do `getDOMGeometry`, zona `content`; `buildCalloutsFromGroup` numera `(1)(2)(3)`. |
| Ação | `actionTarget` só com UM alvo e negrito na linha principal. Lista de opções: nunca clica (ADR-016). Comando de gravação (**Excluir**): dry-run. |
| Saída | `SmartLocatorResult.gridActions` (`resolved`/`empty-grid`/`no-actions`), divergência `dom_synonym_heuristic` sem `textChange`, rotina `validado_com_ajustes` (`AuditStepResult.adjusted`). |

### 10.2. `help-tooltips.ts`

Ícones `circle-info`, `info-sign`, `fa-info`, `data-toggle=popover|tooltip` (≤ 40 px, teto 8/tela; exclui `asterisk` e `.infotitulo`). `hover` → `.popover-title` + `.popover-content` (ou `.tooltip-inner`) → `mouseMove(2,2)`. Coleta no passo descritivo e após a ação de cada passo; telemetria `helpTooltips[]`; relatório `> [!TIP] **Ajuda da tela — "<título>":** "<texto literal>"`.

### 10.3. `screen-snapshot.ts` (Confronto Semântico)

`readScreenSnapshot()` guarda título, cabeçalhos, colunas, 3 valores da 1ª coluna, rótulos e unidades. `compareManualWithScreens()` (determinístico) emite `unit`, `examples` e `concept` somente com trecho do manual **e** trecho do DOM. Relatório: nota sob a **Descrição** e no passo correspondente; frontmatter `auditoria_ui.divergencias_editoriais[]`. Rotina `[ATT]`/`[DDD]`/`[XRX]` não recebe notas. Telemetria: `screenSnapshots` e `editorialDivergences` na 1ª entrada de `cache/kb-telemetry/<id>.json`.

### 10.4. Cascata resiliente

`menu-path.ts` `captureCascade()`: reabre, mede, fotografa e confere a cascata até 3 vezes antes de desistir.

---

## 11. Taxonomia de Revisão `[ATT]`/`[DDD]`/`[XRX]`, Estado Vazio, Auto-Seed Mock e Alvos Implícitos (ADR-021)

O `[!!!]` genérico foi **aposentado**. Cada rotina que exige revisão humana recebe exatamente uma tag, que identifica quem age:

| Tag | `auditoria_ui.status` | Causa | Quem age |
|---|---|---|---|
| `[ATT]` | `atualizacao_editorial` | Manual cita tela, caminho, botão ou campo inexistente na versão atual; rotas e `reveal-explorer.ts` esgotados. Inclui bloqueio por privilégio (`rbac`). | Equipe editorial |
| `[DDD]` | `dependencia_dados_banco` | Faltam registros no banco de homologação (grade vazia, toast "Não existem ... cadastrados", controles inativos por falta de dado) **sem** `Adicionar` utilizável **e** sem rotina provedora. Também: hardware/Docker/ambiente (`tipo_bloqueio: 'Dependência de Ambiente/Hardware'`), tela inoperante e efeito de gravação omitido pela Trava de Mutação. | Equipe de Produtos |
| `[XRX]` | `dependencia_cruzada_rotina` | Depende da execução prévia de outra rotina que cria o registro/estado (grade vazia com provedor no KB, ou objeto criado fora da tela: protocolo, orçamento, ato...). `rotinas_pre_requisito` e a seção *Rotinas pré-requisito* listam o que rodar antes. | Auditoria (ordem de execução) |

**Falha técnica** (exceção após 2 tentativas) **não recebe tag**: o executor remove a pasta vazia e lança erro; a rotina segue `nao_auditada` e a falha fica em `cache/kb-batch-summary.json` (`falha_tecnica: true`, status `falha_tecnica`).

### 11.1. Módulos

| Módulo | Função |
|---|---|
| `review-taxonomy.ts` | Fonte única: `REVIEW_TAGS`, `REVIEW_PREFIX_RE`, `statusFromPrefix`, `reviewPrefix`, `reviewHeadline`. |
| `review-classifier.ts` | `classifyBlock()`: árvore de decisão única (ver regra 16 do `CLAUDE.md`). |
| `kb-dependency-graph.ts` | Grafo heurístico do KB: provedores (título de criação) × consumidores (tokens da entidade). `npx tsx src/kb-dependency-graph.ts <IDs>` regenera `cache/kb-dependency-graph.json` e imprime os provedores. |
| `empty-state.ts` | `readEmptyState()`, `installToastObserver()`, `countGridRows()`: grade vazia, toast transitório (`MutationObserver`) e controles inativos, tudo via STDIN. |
| `auto-seed.ts` | `autoSeedMockRecord()` (ciclo Adicionar → preencher → Salvar → voltar) e `routineNeedsExistingRows()`. |
| `implicit-targets.ts` | `detectImplicitTargets()`: passo sem negrito → rótulos reais dos campos na zona `content`. |

### 11.2. Auto-Seed

- **Gatilho:** `emptyGrid` **e** botão Adicionar/Novo/Cadastrar ativo na zona de conteúdo (carimbado `data-orion-add-stamp`) **e** a rotina tem algum passo que consulta/altera/filtra linhas. Grade com registros: nada é gravado.
- **Campos:** `mock-generator.ts` (`generateMockFieldValue`) escolhe o valor pelo tipo do input e pelo rótulo: CPF/CNPJ válidos, CEP, e-mail, telefone, datas (`dd/MM/yyyy` ou ISO), percentual, valor, número, UF/Cidade, `select`/`ng-select` (1ª opção válida, com releitura para selects dependentes) e texto livre com a marca `AUDIT-MOCK`.
- **Gravação:** só os dois nós carimbados são acionados (abrir cadastro e Salvar/Gravar/Concluir/Confirmar/Cadastrar), **ignorando** `--dry-run-mutations`; confirmação "Sim/OK" de diálogo é aceita. Validação recusada → uma segunda passada preenche os campos inválidos; persistindo, aborta e a rotina cai em `[DDD]` com o motivo.
- **Segurança:** um ciclo por rota e por rotina; serializado entre workers (`serialized()`); nunca Excluir/Inativar; `--no-auto-seed` desliga. A rotina semeada fica `validado_com_ajustes` e registra `registros_mock_criados` (rota, botões, campos, linhas após).

### 11.3. Alvos Implícitos

Passo com `targets.length === 0`, verbo de ação e substantivo de controle: `inferImplicitTerms()` extrai os grupos (município/cidade → `Cidade`; estado/uf → `UF`; data; descrição), `collectFormLabels()` lê `label/legend/placeholder/.ng-placeholder` da zona `content` (nunca cabeçalhos de grade) e `matchImplicitLabels()` casa por igualdade, palavra inteira ou Dice ≥ 0,85, na ordem do DOM. O executor trata o passo como `verify` (nenhuma ação) com `zone: 'content'`, sem Auto-Cura e **sem** reescrever o texto; alvo não confirmado na medição vira print limpa, nunca bloqueio.

### 11.4. Validação (8 invariantes + varredura da taxonomia)

`invariants.ts` e `verify-all-phase2-boxes.ts` conferem, além dos 8 invariantes: nenhuma pasta com prefixo `[!!!]`; prefixo da pasta ≡ `auditoria_ui.status` ≡ `tipo_bloqueio` presente; contagem por tag. Frontend: `lib/status.ts` (`AUDIT_STATUS`, `REVIEW_STATES`, `reviewPrefix`) alimenta badges, filtros, KPIs e o gráfico por fase.

### 11.5. Banco (Supabase), Write-Through e Realtime (ADR-021 / ADR-023)

* **Migrations aplicadas:** `003_review_taxonomy.sql` (CHECK `routines_status_auditoria_check` para `[ATT]`/`[DDD]`/`[XRX]` + migração de linhas legadas) e `004_supabase_realtime.sql` (publication `supabase_realtime` para `routines`, `routine_steps`, `governance_events`, `runner_jobs` e `routine_reviews`).
* **Write-Through por rotina:** `syncSingleRoutineToSupabase(routineId)` em `sync-supabase.ts` é chamada automaticamente dentro de `try/catch` ao final de `executor.ts` (`executeRoutineAudit`), `hardware-pretriage.ts` (`writePreTriagedDddReport`) e das mutações do `server.ts` (`aprovar`, `revisao`, `texto`, `revisoes` e conclusão de `reexecutar`), em dupla via com `governance-disk.ts` (`*-revisado.md`). O comando `npm --prefix auditoria run supabase:sync` fica reservado para carga inicial/recuperação em massa, e `--no-sync` no `cli.ts` desliga o sync apenas em testes offline.
* **Frontend Realtime:** `Orion Audit Console/src/hooks/useSupabaseRealtime.ts` assina `postgres_changes` e invalida com debounce o TanStack Query para atualização ao vivo do Dashboard, Explorador, Estúdio e Fila.

## 12. Fase 3 (118 rotinas) e Recuperação de Worker

* `cli.ts --phase 3` lê `manifests/phase3-manifest.ts` (118 rotinas: firmas 36, selos 24, livros 20, certidões 15, centrais 23). As 7 pré-triadas `[DDD]` de hardware/serviço local (`C-FIRMA-01`, `M-9.1`, `V-CCA.1.3`, `C-SELO-08`, `D-3.6`, `C-CENTRAL-07`, `R-32.1`) são geradas por `hardware-pretriage.ts` sem abrir navegador (`prints_geradas: 0`, texto 100% original, sem telemetria). As demais usam o `BrowserWorkerPool` com a carga do manifesto (`workloadOverrides`). Resumo: `cache/kb-batch-summary-fase3.json`; `--pretriage-only` gera só as 7.
* `verify-all-phase2-boxes.ts --phase 3` (ou `--all`, padrão) restringe aos IDs do manifesto, confere uma pasta por rotina, ausência de pasta gêmea e que as pré-triadas têm `[DDD]`, `prints_geradas: 0` e nenhuma print em disco; elas ficam fora da conferência inversa disco → telemetria.
* `resetToHome` (`executor.ts`): sai da página anterior via `about:blank` (descarta modal, formulário sujo e `beforeunload`); se o `open` falhar, reinicia o daemon do worker (estado volta do `--state`) e repete. Motivo: após uma rotina falhar com modal aberto, o renderer deixava de responder e todo `open`/`eval` seguinte estourava 30 s, derrubando as rotinas restantes do worker.
* **Escopo de Modal Ativo (`modal-scope.ts`, resolvido)**: o Orion TN 6.0 tem o modal Bootstrap (`.modal.in`) e o modal leve próprio (`#modalFichaRegistra`: `orion-lightweight-modal orion-lightweight-in in`, sem a classe `.modal`, e que ignora `Esc`). `ACTIVE_MODAL_SELECTOR` é a fonte única para medição (`dom-geometry.ts`), Exploração Investigativa, auto-seed (raiz = modal visível mais externo) e `resetToHome`. Com modal visível no topo, a resolução de alvos fica no modal e `isBehindModal` (`document.elementFromPoint` no centro do nó) rejeita nó de fora cujo centro é interceptado pelo modal/backdrop; sem modal o filtro é inerte. `closeActiveModals` fecha o formulário por X/Cancelar/Fechar quando o ciclo do auto-seed é abortado, sem gravar. Corrigiu o `V-CCA.3.3` (moldura sobre região vazia) e os cliques cobertos de `R-1.1`, `D-3.11` e `R-10.0`.
* **Clique em passo de vários alvos (`executeStepAction`)**: o nó medido só é clicado se o seu texto é exatamente um dos alvos citados; casamento parcial (ex.: alvo "Protocolo" -> botão **Agenda de protocolos**, que abre o modal da agenda) é omitido com motivo registrado. Alvo documentado terminado em `:` (título de bloco) nunca é clicado nem tem o substituto curado clicado. Corrigiu o `V-6.2.3`.
* **Trava de Viewport por passo (`browser.ts` `ensureViewport`)**: antes de medir cada passo e no reset, confere `innerWidth x innerHeight @ DPR` (DPR com tolerância 0,01: o Chromium reporta `1.0000000149`) e reaplica 1440x900. Um passo que abre nova aba/janela deixava o worker em 1803x915 para as rotinas seguintes (58 prints em 27 rotinas na 1ª execução da Fase 3). O invariante 1 agora confere as dimensões reais do PNG entregue.
* Estado final da Fase 3 (118 rotinas, validador `--phase 3`): 0 discrepâncias, 0 `nao_auditada`, 0 pastas `[!!!]` e gêmeas, 231/231 pares PNG+WebP.

## 13. Passos Externos `[CCC]`, Multi-Tags, Sessão Ativa e Guarda de Navegação (ADR-024)

### 13.1. Escopo de passo (`step-scope.ts`)

* `executeRoutineAudit` lê a rotina inteira **antes de abrir o navegador** (`stampStepScopes`) e grava `scope: 'external_portal' | 'orion_tn'` (e `externalPortal`) em cada `RoutineStep`. Máquina de estados: começa `orion_tn`; um passo com **verbo de acesso + portal externo** (SISCOAF, e-Notariado, SIGNO/CENSEC, CRC, CNB, Receita Federal, Serasa/SPC, DOI, SINTER, SIRP, ONR/SAEC, e-CPF, URL) ou com **ferramenta externa** (programa validador da Receita, Notepad++/Bloco de Notas) vira `external_portal`; continua externo até o passo que **retorna explicitamente** ao sistema (*"No **Orion TN**, acesse..."*, *"Retorne ao Orion TN"*). Citar a central como módulo (*"Comunicações > CENSEC CTP"*) **não** é portal externo.
* Passo `external_portal`: **nenhuma ação, medição ou screenshot**. O executor registra o resultado (`stepScope`) e segue. A execução ao vivo começa no primeiro passo `orion_tn` (ex.: passo 4 da `C-CENTRAL-02`). Rotina 100% externa não abre o navegador. O RBAC Gate só considera os passos do Orion TN (*"o Tabelião Titular acessa o portal"* é privilégio do portal), e o bloqueio por RBAC fotografa o 1º passo `orion_tn`, nunca um passo externo.
* `-revisado.md`: texto original intacto + `> [!IMPORTANT] **Etapa Externa (Fora do Orion TN):** ...` por passo, resumo no topo, e no frontmatter `auditoria_ui.etapas_externas` (`passo`/`portal`) e `tipo_bloqueio: 'Dependência de Comunicação/Portal Externo'`. `report.ts` localiza o resultado do passo por `stepNumber` (não por posição).
* Validação: `auditExternalSteps` (`invariants.ts`) **aceita** passo externo sem `passo-NN.png` (não é erro de paridade) e **recusa** marcador/arquivo de print em passo externo (evidência falsa), callout ausente e `etapas_externas` sem `[CCC]` em `review_tags`. `verify-all-phase2-boxes.ts` e `GET /api/rotinas/:id` (`passosExternos`) usam a mesma função.

### 13.2. `[CCC]` e múltiplas tags (`review-taxonomy.ts`)

* `[CCC]` = `comunicacao_externa`. **Não bloqueia**: sozinha, a rotina tem as etapas do Orion TN validadas com prints e texto revisável pela Evidência Estrita. Com bloqueio no Orion TN vira `[ATT][CCC]` (texto original preservado, como em todo bloqueio).
* Ordem canônica **`ATT, CCC, DDD, XRX`**, sem espaço entre colchetes: `[ATT][CCC] C-CENTRAL-02-...`. O `status` do relatório é o **principal** (`ATT`/`DDD`/`XRX` têm precedência sobre `CCC`) e `auditoria_ui.review_tags` guarda a lista completa. Funções: `reviewTagsPrefix`, `tagsFromPrefix`, `primaryStatusOf`, `isBlockingReviewStatus`. `removeTwinRoutineFolders`, a limpeza de variantes antigas de pasta (`executor.ts`, `run-phase2-master.ts`) e o validador varrem a pasta do módulo por `stripReviewPrefix`, e não por lista fixa de prefixos.
* Supabase: `005_multi_tags_and_ccc.sql` (a 004 já é o Realtime) — novo valor no CHECK de `status_auditoria`, `routines.tags_revisao TEXT[]` (CHECK `<@ {ATT,CCC,DDD,XRX}`, índice GIN), `routine_steps.step_scope` (`orion_tn`/`external_portal`) e `portal_externo`. `sync-supabase.ts` grava as três. `003` também lista `comunicacao_externa` para que reaplicar a migração não quebre.
* Console: `lib/status.ts` (`REVIEW_TAG_ORDER`, `tagsOf`, `sortTags`, `reviewPrefix(status, tags)`), `AuditStatusBadge` (badge do status principal + chip por tag adicional), filtro `tag` (API `tagRevisao`) que enxerga as tags adicionais, KPI/legenda `[CCC]`, `StepComparisonCard` com o callout do passo externo.

### 13.3. Sessão ativa e reset leve (`auth.ts`, `executor.ts`)

* `isSessionActiveInPage(client)`: só lê a página atual (URL em `/webPortal` ou `/webFirmas`, menu **"Olá, ..."** visível e **sem** `#username`/`#password`/`input[type=password]`). `ensureAuthenticated` e `loginOrion` a consultam **antes** de abrir qualquer URL ou refazer o WildFly SSO (`loginOrion(client, { force: true })` ignora). Contadores `authStats()` (logins reais, sessões reaproveitadas, resets leves/completos) saem no resumo do lote.
* `resetToHome`: com a sessão ativa, `tryLightReset` apenas fecha os modais (`closeActiveModals`, inclui `.orion-lightweight-modal`) e volta ao início por hash (`#/inicio`, derivado de `ORION_APP_HOME_URL`), sem `about:blank`, sem recarregar `/webFirmas` e sem login. Se o worker estiver no portal (`/webPortal`), entra no módulo com a mesma sessão. Qualquer sinal de estado sujo (modal que não fecha, rota diferente do início, tela com erro) devolve `false` e o reset completo antigo assume.

### 13.4. Guarda contra falsa cura de menu (`navigation-guard.ts`, `menu-path.ts`, `smart-locator.ts`)

* Incidente `D-3.14`: *"Acesse o menu **Notas > Certidões > Novo Pedido de Certidão**"* foi curado (96%) para a busca global (*"Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B"*). Causa: o sinônimo `+` de "Novo" casava por substring com `CTRL + B`.
* Regras: (1) passo de **navegação estrita** (caminho `A > B` ou *"Acesse o menu/submenu"*) nunca casa com `<input>`, `<textarea>`, `role=textbox|searchbox|combobox|spinbutton` — filtrado nos candidatos da árvore de acessibilidade, no fallback LLM, **depois da medição** (`forbiddenMeasuredReason`) e no clique legado por `ref`; (2) a busca global (`CTRL + B`) só é alvo se o próprio passo a cita; (3) sinônimo de símbolo (`+`) só casa por igualdade exata (`synonymMatchesNode`); sinônimo de palavra, por palavra inteira.
* `resolveAndNavigateMenuPath` agora **sempre** devolve resultado quando o passo cita caminho: `menuPathMissing` (caminho inexistente) com `buildMenuPathMissingEvidence` — maior prefixo real, filhos reais do último nível, folha homônima em outra rota e total de itens lidos — ou `menuPathOpenFailed` (a árvore está lá, mas a cascata não abriu: **falha técnica retentável**, sem tag). Com `menuPathMissing`, a Camada 2 (similaridade/sinônimo/LLM) fica **proibida**; só a medição exata do DOM (Camada 1) ainda vale. O bloqueio sai `[ATT]` (`manual_outdated`) com a evidência no `Motivo Técnico` e no `errorMessage`.
* Testes offline: `src/__tests__/adr024-external-steps-multitag-guard.test.ts` (21 testes: escopo, taxonomia, guarda, evidência de menu, relatório e validador).

## 14. Ambiente de Produtos, Preflight de VPN, Multi-Aba e Reauditoria Contextual (ADR-025)

### 14.1. Configuração e preflight (`config.ts`, `preflight.ts`, `cli.ts`)

| Variável (`auditoria/.env`, ignorado pelo Git) | Papel |
| :-- | :-- |
| `ORION_BASE_URL` (alias legado `ORION_HOMOLOG_URL`) | URL de entrada: login do portal ou `webPortal/#/produtos`. |
| `ORION_USER` / `ORION_PASS` | Credenciais. **Nunca** em código, ADR, documentação, log versionado ou commit. |
| `ORION_ENV_LABEL` / `ORION_ENV_VERSION` | Rótulo/versão do ambiente gravados em `auditoria_ui.ambiente`/`versao_homologacao` e no histórico. |
| `ORION_AUTO_SEED` | `false` desliga o auto-seed (ambiente compartilhado); `--auto-seed`/`--no-auto-seed` sobrepõem. |
| `ORION_APP_HOME_URL` | Opcional: a URL do módulo é descoberta ao vivo e persistida em `auth/app-home.json`. |

`preflightOrionReachability()` (`fetch` com `AbortSignal.timeout(3000)`, `redirect: 'manual'`) roda no `cli.ts` antes de `--login`, `--routine`, `--routines`, `--phase` e `--reaudit-pending`. Qualquer resposta HTTP prova alcance; erro de rede ou timeout lança `PreflightError` (*"Conecte a OpenVPN da Siplan"*), com o host mascarado (`maskHost`: `10.0.3.x`).

### 14.2. Entrada pelo portal (`auth.ts`)

`loginOrion`: abre a URL de entrada → preenche o login → no `webPortal` clica no card **Orion TN** dentro de `withNewTabDetection` → se o módulo abriu em nova guia, fecha a do portal, move o foco, registra a nova como principal (`setPrimaryTab`) e reaplica o viewport → persiste `origin + pathname + /#/inicio` (`persistDiscoveredAppHome`). `isSessionActiveInPage` aceita o path do módulo descoberto além de `/webPortal|/webFirmas`; a consulta de sessão ativa continua sendo o 1º passo (ADR-024).

### 14.3. Multi-aba (`browser.ts`)

| Método | Papel |
| :-- | :-- |
| `listTabs()` / `parseTabList()` | `tab list --json`; parser tolerante (`[...]`, `{tabs}`, `{data:{tabs}}`; ids numéricos viram `tN`). |
| `switchTab(id)` / `closeTab(id?)` | `tab <tN>` / `tab close [tN]`. O CLI rejeita inteiros puros (`tab 2`). |
| `markPrimaryTab()` / `setPrimaryTab()` | Guia principal da auditoria (preservada por `closeSecondaryTabs`). |
| `withNewTabDetection(action, settleMs)` | Diff de ids antes/depois (o `agent-browser` não tem "wait for popup"); com guia nova: `switchTab`, espera `readyState`, `ensureViewport(1440, 900)`, devolve `{ tabId, url, title }`. |
| `closeSecondaryTabs()` | Fecha todas menos a principal e devolve o foco. Chamada no início do `resetToHome`. |

* **Clique do passo** (`executeStepAction`): só usa `withNewTabDetection` quando `probeActionNode` marca `opensNewTab` (`target="_blank"`, `window.open` em `onclick`/`ng-click`, ou link dirigido por JS sem `href` com texto *"Clique aqui..."/"Acessar..."*: o handler do Angular não aparece como atributo), evitando listar guias a cada clique. `ExecutedStepAction.openedTab` e `KbStepTelemetry.tab` `{ id, url, title, openedAtStep }` registram a guia.
* **Gatilho de sub-portal** (`reveal-explorer.ts` `openSubportalLink`): levanta links `_blank`/`window.open` **e links dirigidos por JS com texto de chamada para navegação** (fora da barra de menu, não bloqueados pelo perfil, nunca `disabled`/`disabled-no-events`, sem texto de gravação), filtra por `subportalAffinityTerms(rótulo, passo + alvos ausentes + título/descrição da rotina)` (termos distintivos, com lista de palavras genéricas excluída; nenhum portal fixo no código), fotografa o link (guia de origem), aciona dentro de `withNewTabDetection` e **mantém a nova guia em foco**. Sem guia nova, se a própria guia navegou, volta (`history.back()`). O executor repete `locateAndCaptureWithSelfHealing` do **mesmo passo** na nova guia; o link entra em `passo-NN-b` (`captureKind: 'trigger'`, `revealTrigger.kind: 'subportal_link'`, sem o campo `tab`, pois é da guia de origem) e na trilha `exploracao_investigativa` (`resultado: subportal_aberto`). Se o alvo ainda não existe na guia aberta, o bloqueio segue as regras de sempre, com a nota da guia.
* `RevealTriggerKind` ganhou `subportal_link`; `ExploredTrigger.outcome`, `subportal_opened`.

### 14.4. Reauditoria contextual (`prior-audit.ts`, `executor.ts`, `smart-locator.ts`, `menu-path.ts`, `report.ts`)

| Peça | Papel |
| :-- | :-- |
| `loadPriorAuditContext(id)` | Lê o `-revisado.md` mais recente (`findRevisedMarkdownById`) e `cache/kb-telemetry/<id>.json` **antes** da limpeza da pasta (`executor.ts`). |
| `PriorAuditContext` | `status`, `tags`, `ambiente`, `block { stepNumber (telemetria), kind, tipo, motivo (corpo) }`, `targetHints[]` (cura com confiança ≥ 0,68 e elemento real localizado), `menuChains[]` (rota real de `menu_path_resolution`), `editorial[]`, `history[]`. |
| `SmartLocateOptions.priorHints` | **Camada 0.5**: depois da medição do alvo documentado e do gate de healing, só em passo de alvo único; mede a dica ao vivo com as mesmas guardas (contêiner genérico, navegação estrita, zona). Acerto → divergência documentado→real + `SmartLocatorResult.priorHint`; erro → Camada 2 sem penalidade. |
| `chooseMenuItem(paths, items, priorChains)` | Depois do casamento exato e antes da similaridade: aceita a rota comprovada se ela **existe na árvore lida agora**, o item não está bloqueado e a folha segue ≥ 0,80 do manual (`viaPriorAudit`, `exact: false`). |
| `buildReauditHistoryEntry` / `mergeHistory` | `bloqueio_superado`: `true` se deixou de bloquear ou passou do passo anterior; `false` se bloqueia no mesmo passo ou antes; `null` sem bloqueio anterior. Últimas 10 entradas. |
| `report.ts` | `auditoria_ui.historico_reauditoria` (YAML) e `#### Evolução da Reauditoria` (Antes → Depois). Telemetria: `reaudit` na 1ª entrada; resumo do lote: `status_anterior`, `bloqueio_superado`, `curas_reaproveitadas`. |

**Princípios:** a dica acelera e estabiliza, **nunca comprova** (evidência = nó medido nesta execução); o texto do manual só muda pela Trava de Evidência; nota editorial anterior só permanece se o confronto semântico a reproduz agora; `historico_reauditoria` vai em `auditoria_ui` (JSONB) **sem migration**.

### 14.5. Lote de reauditoria e proteção de hardware (`hardware-registry.ts`, `cli.ts`)

`listHardwareRoutineIds()` = rotinas com `hardwarePreTriage.isHardwareDependent` no manifesto da Fase 3 (7) ∪ relatórios em disco com `tipo_bloqueio: 'Dependência de Ambiente/Hardware'` e `prints_geradas: 0` (as da Fase 2). `selectPendingRoutineIds()` = última auditoria em disco `[ATT]`/`[DDD]`/`[XRX]`/`[CCC]` menos as de hardware. `cli.ts --reaudit-pending [--list-only]` roda o lote (resumo em `cache/kb-batch-summary-reauditoria.json`); `--routines` ainda força qualquer rotina.

### 14.6. Testes offline

`src/__tests__/adr025-prior-audit-multitab.test.ts` (37 testes, incluindo a validade sintática do script injetado): parser do contexto anterior com fixtures no formato real, `historico_reauditoria` (YAML + seção), `parseTabList`, afinidade do sub-portal, `chooseMenuItem` com rota comprovada (empate real, rota inexistente, guarda da ADR-024, item bloqueado), Camada 0.5 com cliente falso, preflight (host mascarado) e seleção sem hardware.

---

## 15. Revisões Humanas, Zoom 80%, Fim do Falso RBAC e Fluxo Interativo de Firmas (ADR-026)

### 15.1. Seed de revisões humanas e preservação de governança (`seed-human-reviews.ts`, `sync-supabase.ts`, `cli.ts`)
* `cli.ts --seed-reviews` executa `seedHumanReviews()` (sem preflight de VPN), persistindo de forma idempotente as revisões de `"Marcus (Revisor)"` em `routine_reviews`, `routine_review_versions`, `governance_events`, `routines` (`status_governanca = 'revisao_solicitada'`) e em disco (`persistRoutineGovernanceToDisk`).
* `syncSingleRoutineToSupabase(..., { preserveExistingGovernance: true })` (padrão no `executor.ts`) consulta revisões abertas (`aberta`/`em_andamento`) antes do upsert de `routines`, preservando `revisao_solicitada` após reauditorias.

### 15.2. Zoom 80% com paridade 1:1 DOM-PNG (`config.ts`, `browser.ts`, `dom-geometry.ts`)
* `config.browserZoom` padrão `0.8` (`ORION_BROWSER_ZOOM`), injetado em `html { zoom: 0.8 !important; }` durante navegação, resets, troca de abas e extração DOM, mantendo viewport físico `1440x900 @ DPR 1.0`.
* Como `getBoundingClientRect()` e `elementFromPoint()` no Blink já operam no espaço escalado `0..1440 x 0..900`, todas as coordenadas casam 1:1 com o buffer PNG, exibindo seções inferiores completas (`Nomes para reconhecimento`, `Imprimir`, `Tomador`/`Pagamento`/`Termo`/`Cancelar`/`Concluir`) com 0 discrepâncias nos 8 invariantes.

### 15.3. Fim do falso bloqueio RBAC e `.ngx-orion-hide` (`rbac.ts`, `menu-path.ts`)
* `FULL_ACCESS_USERS` e `DEFAULT_FULL_ACCESS_MARKERS` incluem `marcus`, `4tabeliao.scs`, `TABELIAO` e `Perfil de acesso - Gerência webFirmas`; `probePermissionBlockedTargets` retorna `null` em sessão plena.
* `.functionality.ngx-orion-hide` saiu de `PERMISSION_MARK_SELECTOR` (menus ocultos são rotas obsoletas, nunca falta de privilégio); `buildMenuTreeScript()` ignora `<li>` com `.ngx-orion-hide` ou `display: none`; `chooseMenuItem` aceita `{ ignoreDisabledBlocks }` e `MENU_LEAF_SYNONYMS` (`'balcao de firmas' -> ['reconhecimento de firmas']`).

### 15.4. Blindagem semântica e limpeza `"X ou Y"` (`navigation-guard.ts`, `smart-locator.ts`, `dom-geometry.ts`, `menu-path.ts`)
* `forbiddenCandidateReason` bloqueia `"Novo cartão +"` quando o passo não cita cartão e `isNavbarOnlyTargetForbidden` veta itens `inNavbar` (`isTopNav`) em passos de formulário ou alvos compostos (`"Grupo Firmas"` != `"Firmas"`).
* `rankSemanticCandidatesInA11y` usa comparação por palavra/frase inteira (`"Autenticidade"` != `"Cidade"`), coleta checkboxes em `<span>`/`<orion-checkbox>` (`collectVisibleLabelNodes` + `fieldBlockElements`, resolvendo `"Grupo Firmas"` -> `"Escrevente de Firmas"` com idempotência de marcação) e `inferStepZone` usa `'content-preferred'` para `aba` + verbo estrito de formulário.
* `expandMenuOrAlternativeSpan` remove alternativas `"X ou Y"` inexistentes no texto revisado quando `X` é comprovado na árvore real (`R-1.1` passo 1), preservando a Trava de Evidência.

### 15.5. Fluxo interativo de Firmas e `M-40.0` sob dry-run (`firmas-interactive.ts`, `executor.ts`, `review-classifier.ts`, `prior-audit.ts`)
* `firmas-interactive.ts` conduz `#/pedidoFirmas/cadastrar` (`search_person` com `"teste" + Enter`, `+` em `Nomes encontrados` em `passo-NN-b`, `Nomes para reconhecimento` + `Finalizar` em `passo-NN-c`, `review_card`, `sga_order`, `add_service` em `Serviços realizados` / `Efetuar Serviço`, `act_and_print` e `finish_order` com `--dry-run-mutations`).
* Em grades populadas após `--dry-run-mutations`, a ausência de `Limpar` no formulário aberto é convertida em ajuste editorial/UI (`validado_com_ajustes`), e `prior-audit.ts`/`report.ts` normalizam entradas históricas sem `curas_reaproveitadas`.
* Testes offline em `src/__tests__/adr026-zoom-rbac-firmas-locator.test.ts` (`npm --prefix auditoria test`: 104/104 aprovados).

---

## 16. Grafo Semântico de Seções, Máquina de Estado Universal e RAG Soberano (ADR-027)

### 16.1. Grafo Semântico & Compatibilidade Intenção × Papel (`types.ts`, `dom-geometry.ts`, `smart-locator.ts`, `semantic-compatibility.ts`)
* `extractSemanticSignature` enriquece nós DOM/A11y com `sectionTitle`, `rowContext`, `associatedLabel` e `semanticRole` (`navigation_root`, `navigation_leaf`, `search_filter_input`, `search_trigger_button`, `grid_row_picker`, `section_confirm_button`, `service_execution_trigger`, `entity_creation_button`, `form_input`, `form_submit`, `form_cancel`).
* `evaluateSemanticCompatibility(step, target, node)` infere `StepIntent` via `inferStepIntent` e veta (`compatible: false`, `weight: 0`) incompatibilidades funcionais ou colisões lexicais intra-palavra (`hasIntraWordSubstringCollision`) antes do cálculo Sørensen–Dice em `rankSemanticCandidatesInA11y`, aplicando bônus de seção (`weight: 1.15`) quando `sectionTitle` coincide.

### 16.2. Máquina de Estado Universal com DOM Diffing (`stateful-step-engine.ts`, `executor.ts`)
* `captureDOMStateSnapshot()` / `diffDOMStateSnapshots()` comparam seções visíveis, grades com row picker, botões e inputs antes × depois da ação para detectar mudanças reativas.
* `detectStatefulStepPlan()`, `resolveStatefulStep()` e `runStatefulStepPostAction()` conduzem universalmente fluxos mestre-detalhe (`search_and_pick`), delegam `#/pedidoFirmas/cadastrar` ao `firmas-interactive.ts` e executam transições multi-hop sidebar → sub-portal em nova guia (`guided_sidebar_subportal`, ex.: `C-CENTRAL-02` passo 4 -> `Configurações > Parametrizações > Comunicações > Orion Coaf`), sempre sob `--dry-run-mutations`.

### 16.3. RAG Soberano de Revisões Humanas e Menu Visível (`human-review-rag.ts`, `menu-path.ts`, `seed-human-reviews.ts`, `server.ts`, `modal-scope.ts`)
* `loadHumanReviewsKnowledge()` e `compileHumanReviewsKnowledge()` transformam registros de `routine_reviews` (com cache síncrono em `auditoria/cache/human-reviews-cache.json`) em **Camada 0.1** (`resolveMenuPathViaHumanReview` em `chooseMenuItem` e `getHumanTargetSuggestionsForStep` em `smart-locator.ts`) e no `CrossRoutineKnowledgeGraph` global (`antiTargets`, equivalências de menu e aliases icônicos). `--seed-reviews` e `server.ts` chamam `refreshHumanReviewsCache()`.
* `buildMenuTreeScript()` seleciona o `<a>` visível quando existe placeholder `<a style="display: none;">` no `<li>` (`FIRMPEDCERTIN01` -> `#menuNovaCertidaoEServico`) mantendo o alias textual para o `selector` visível; `closeActiveModals()` fecha `#modalAvisoCertificado` antes da abertura da cascata.
* Testes offline em `src/__tests__/adr027-semantic-graph-stateful-rag.test.ts` (`npm --prefix auditoria test`: 114/114 aprovados em 28 suítes).

---

## 17. Consultor Propositivo de Tela em `[ATT]` e Desempate de Menu por Profundidade (ADR-028)

### 17.1. `att-screen-advisor.ts`
* **Gatilho:** `executor.ts`, depois de `classifyBlock()` devolver `atualizacao_editorial`, com navegador ativo, RBAC Gate satisfeito e passo bloqueado identificado. Todas as camadas de localização já se esgotaram; a tela do bloqueio continua aberta.
* **Inventário (`buildScreenInventoryScript`, via `eval --stdin`, somente leitura):** `route` (`location.hash`, nunca a origem), título, `sections` (`legend`, `.panel-heading`, `.card-header`, `.box-title`, `h1-h5`, `.modal-title`), `tabs` (`.nav-tabs`/`[role=tab]` de conteúdo), `fields` (rótulo por `label[for]`, `label` ancestral, `aria-label`, `.form-group`, checkbox em `<span>`, `placeholder`) e `buttons` (texto, `title` ou `aria-label`). Escopo: modal ativo (`ACTIVE_MODAL_SELECTOR`) ou página, sempre sem `NAV_ZONE_SELECTOR` (menos `.nav-tabs`).
* **Correspondência (`suggestScreenMatches`):** igualdade de token (sem acento, plural simples, sem stopword), Dice só com termo em comum ou ≥ 0,75 (guarda anti-substring: `Autenticidade` ≠ `Cidade`), pista do verbo do passo (campo/botão/aba/seção), bônus de seção citada no passo; mínimo 0,45; até 3 por alvo. Sem correspondente: `unmatched` e dica de revisão.
* **Saídas:** `renderAttDiagnosisTip` (`> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**`, logo abaixo do `[!CAUTION]`), `attDiagnosisYamlLines` (`auditoria_ui.diagnostico_tela_att`: `passo`, `rota`, `titulo_painel`, `secoes`, `abas`, `campos`, `botoes`, `alvos_do_passo`, `correspondencias_sugeridas`, `alvos_sem_correspondencia`, `sugestao_reescrita`, `print_contexto`). Só rotina com a tag `ATT`. Sem migration.
* **Print de contexto:** `passo-NN-contexto-att.png/.webp` apenas se o passo bloqueado não tem imagem. O padrão `passo-NN-contexto-att` não casa com `passo-\d+(-[a-z])?` (validador) e o relatório não usa marcador `[aqui vai a print]` para ele.
* **Evidência Estrita preservada:** nada é acionado, nenhum texto do manual é reescrito, nenhuma demarcação é desenhada.

### 17.2. Desempate de menu (`menu-path.ts`)
* `chooseMenuItem` agrupa as folhas de mesmo score; se todas partilham o módulo raiz e há uma única de menor profundidade, ela vence com `depthTieBreak` e o motivo "Auto-cura por menor profundidade de cadeia". Mesma profundidade, ou raízes diferentes: `null` (bloqueio por ambiguidade, ADR-016/ADR-024).
* Testes offline em `src/__tests__/adr028-att-advisor-menu-depth.test.ts`.

## 18. Mineração de Clusters, Equivalências de Menu, Pré-Filtro de Grade e Sinônimos por Rota (ADR-029)

### 18.1. Mineração (`mine-att-clusters.ts`)
* Offline e somente leitura: `*-revisado.md` (frontmatter + corpo) + `cache/kb-telemetry/*.json` + `cache/orion-menu-tree-real.json` (gerado por `capture-menu-tree.ts`, leitura ao vivo do menu sem cliques). Saída: `cache/att-xrx-cluster-analysis.json` e resumo no terminal.
* Clusters: **A** caminho de menu (A1 equivalente canônico inequívoco, A1 cauda como aba, A2 rota curada com clique omitido, A3 sem equivalente, A4 módulo externo), **B** grade vazia que exige busca (B1 `Filtrar` desabilitado, B2 sem busca acionada), **C** rótulo renomeado (C0 alvo espúrio de parser, C1 sinônimo de rota, C2 correspondência sem regra), **D** removido/pressuposto/outra rotina (D1 tela pressuposta, D2 produto externo, D3 recurso removido na tela alcançada, D4 depende de objeto de outra rotina).
* Confere a tabela de equivalências contra a árvore real e os sinônimos por rota contra o Raio-X.

### 18.2. Equivalência canônica de menu (`menu-canonical.ts` + `menu-path.ts` + `menu-tail.ts`)
* `resolveCanonicalMenuPath(documentado, itensReais)` (função pura): tabela explícita -> irmão de mesma chave de folha (`leafKey`: sem acento, plural -> singular, sem `de/do/da/e/ou`, sem `consulta/cadastro/gestão/tela/tipo(s)`) -> cauda como aba/seção. `chooseMenuItem` aplica depois de exato/revisão humana/rota anterior e antes do Dice; as raízes entram no resolvedor.
* A cadeia real precisa existir na árvore lida agora; 2+ irmãos com a mesma chave = ambiguidade (`null`). `MenuPathMatch.tail/consumed/canonicalBasis`; `SmartLocatorResult.menuTail`.
* Texto: só o prefixo documentado que aparece literal dentro do negrito vira o caminho real; a cauda fica como o manual escreveu. Executor: `resolveMenuTail` lê abas/seções da tela, mede o nó (`stampByTextAndMeasure`, `exactOnly`), grava `passo-NN-b` e clica na aba; ausente -> `describeMenuTailMissing` (lista real de abas) e `[ATT]`.
* Correção A2 (`executeStepAction`): `divergence.resolutionLayer === 'menu_path_resolution'` com `evidence.source === 'menu-tree'` não passa pelo guard de "casamento parcial". O botão `Adicionar` que surge após a navegação é clicado (`ADD_BUTTON_SOURCE`).

### 18.3. Pré-Filtro de Grade Vazia (`grid-prefilter.ts`)
* Gatilho: `stepNeedsGridRows(passo)` (alvo de linha/`+`, ou "selecione/abra/localize... na grade/listagem") + `countGridRows() === 0` + passo sem caminho de menu; um ciclo por rota e por rotina.
* Estratégias: `as_is` (botão de busca habilitado) -> `wide_period` (`pickPeriodPair`: 1º par De/Até; `01/01/2000`..hoje; digitação por `agent-browser type` + `Tab`) -> `text_probe` (`"teste"`). Botões aceitos: `filtrar|pesquisar|buscar|consultar|listar|procurar` fora de `table/tbody/tr/td` e fora da navegação.
* Sucesso: print crua + geometria do botão antes do clique -> sub-captura `passo-NN-b` (`captureKind: 'trigger'`) e nota `Pré-filtro automático da grade`. Fracasso: `Limpar` restaura e `emptyState.prefilter` entra no motivo de `[DDD]`/`[XRX]`.
* Observação de ambiente (Produtos): em `#/ficha`, `#/livro` e `#/comunicacaoCoaf` o `Filtrar` seguiu desabilitado mesmo com período/nome válidos (a regra de campos obrigatórios vem da parametrização da serventia); `#/seloDigital` busca e retorna 0 linhas.

### 18.4. Sinônimos contextuais por rota (`route-synonyms.ts`)
* `routeKey(hash)` remove o id numérico final; `routeSynonymsFor(hash, documentado)`. SmartLocator Camada 0.2 (alvo único) e `reconcileUnresolvedGroupTargets` (grupo). O real é medido ao vivo na zona do passo; vários reais não trocam o texto.

### 18.5. Console
* `StepMedia.contexto`, `AuditoriaUiFrontmatter.diagnostico_tela_att`, `AttScreenDiagnosisCard`, `ReauditTimeline`, `PhaseSplitCards` e filtro rápido de fase em `RoutineFilters`; helpers puros em `lib/attDiagnosis.ts`. `sync-supabase.ts` usa `passo-NN-contexto-att` como mídia do passo bloqueado sem print.
* Testes: `auditoria/src/__tests__/adr029-menu-canonical-clusters-prefilter.test.ts`, `Orion Audit Console/src/lib/attDiagnosis.test.ts`, `components/studio/adr029Studio.test.tsx`.

---

## 19. Evolução Determinística Deep DOM, Poda 2B, Bindings Angular, Monitor XHR/Fetch e Crawler de Rotas (ADR-030)

### 19.1. Travessia Deep DOM & Iframes Recursivos Pós-Scroll (`dom-geometry.ts`, `browser.ts`)
* `composedParent`, `composedClosest`, `composedContains` e `queryAllDeep(root, selector, depth <= 6)` atravessam Open Shadow DOM preservando `sectionTitle`, `rowContext`, modal ativo (`deepElementFromPoint`) e Filtro de Zona Semântica (`inZone`). Ancestral `.ng-hide` invalida `isVisible`.
* `searchFramesRecursively(rootDoc, frameChain, depth <= 6)` (inclusive iframes em Shadow DOM) grava `frameChain: HTMLIFrameElement[]`; `computeChainOffsetAndClip(frameChain, targetZoom)` soma `clientLeft` + `paddingLeft`, acumula o retângulo de recorte (`clip`) e compensa o fator `zoom: 0.8` via escala real do frame hospedeiro (`fr.width / offsetWidth` com fallback para zoom do documento hospedeiro). O cálculo é reexecutado **após** `scrollIntoView()` e `void el.offsetHeight`.
* Removida a trava `ownerDocument === document` ao carimbar `actionTarget`; `buildProbeActionNodeScript` usa `findDeepBySelector` e `click`/`fill` têm fallback deep-DOM para stamps em iframe. `withNewTabDetection` aguarda estabilidade de redirects pós-load em sub-portais `[CCC]` e reafirma `ensureViewport(1440, 900)`, `applyZoom()` e `ensureNetMonitor()`.

### 19.2. Poda Semântica da Camada 2B (`smart-locator.ts`)
* `collectVisibleLabelNodes` (`buildCollectVisibleLabelNodesScript`) atravessa Open Shadow DOM e iframes same-origin.
* `pruneAndPrioritizeNodesForLLM(step, nodes, 40)` filtra nós acionáveis com `@ref` válido (excluindo `role: 'label'`), limpa PUA/NBSP (`cleanA11yNodeName`), veta `forbiddenCandidateReason` e `evaluateSemanticCompatibility` (`weight === 0`), exclui navegação em `zone === 'content'`, deduplica ações repetidas de grade por `(role, normalizeText(name), normalizeText(sectionTitle))`, prioriza por afinidade semântica antes do corte de 40 nós e revalida o `@ref` devolvido pelo LLM antes de `resolveHealedGeometry`.

### 19.3. Bindings Angular (`types.ts`, `dom-geometry.ts`)
* `DOMAngularBindings` em `DOMSemanticSignature.angularBindings` e helpers puros `humanizeAngularIdentifier` / `extractAngularBindingsFromAttrs` extraem `ng-model`, `ng-click`, `ui-sref`, `ng-disabled` e `ng-if` para desempate de controles ativos e localização determinística de botões icônicos e inputs sem `<label>`.

### 19.4. Monitor XHR/Fetch (`browser.ts`, `stateful-step-engine.ts`)
* `buildNetMonitorInitScript()` instala idempotentemente `window.__orionNetMonitor` (`pendingCount`, `totalRequests`, `lastActivityAt`, `lastApiResponse` com `status`, `url` sanitizada via `sanitizeMonitoredUrl`, `isEmptyArray` e `validationMessage` HTTP 400/422) dentro de `applyZoom()`.
* `runStatefulStepPostAction` usa `readNetMonitor()` / `waitForNetworkIdle()` para aguardar `pendingCount === 0`, sair cedo em `isEmptyArray === true` e registrar `apiValidationMessage` quando a API devolver erro HTTP.

### 19.5. Crawler de Rotas (`route-crawler.ts`, `cli.ts`, `menu-path.ts`, `att-screen-advisor.ts`)
* `cli.ts --crawl-map [--headless] [--max-routes N]` executa `crawlOrionRouteGraph` em modo somente-leitura e grava `auditoria/cache/orion-route-graph.json`.
* Conectado como pista auxiliar (sem substituir evidência ao vivo) em `chooseMenuItem` (`tail_as_screen_section`), `buildMenuPathMissingEvidence` (`leafElsewhere`) e `att-screen-advisor.ts` (`crossRouteHints` / `pistas_mapa_rotas`).
* Testes offline em `auditoria/src/__tests__/adr030-deep-dom-angular-net-crawler.test.ts` (169/169 testes em 42 suítes).

---

## 20. Pipeline Visual Híbrido Set-of-Mark (SoM) em Memória + Visual Grounding DOM via `agy` na Camada 2C (ADR-031)

### 20.1. Renderizador Set-of-Mark Efêmero (`annotator.ts`)
* `renderSetOfMarkOverlay(screenshotBuffer: Buffer, candidates: Array<{ id: number; box: BoundingBox }>): Promise<Buffer>` compõe em **buffer de memória** (sem gravar em disco nem alterar `passo-NN.png`) até 45 candidatos interativos (`MAX_SOM_CANDIDATES = 45`) sobre a captura `1440×900`.
* `computeSetOfMarkTagPlacement(box, tagSize, imgWidth, imgHeight, occupiedTags)` desloca cada badge `[1]..[N]` para fora do ponto central `(cx, cy)` do próprio elemento e evita sobreposição com tags vizinhas.

### 20.2. Cliente Exclusivo Antigravity CLI (`agy-client.ts`)
* Provedor único das Camadas 2B e 2C: CLI local `agy` configurado em **`Gemini 4 Hydrogen Extra`** (`--print= --input-format stream-json --model gemini-4-hydrogen-xhigh --effort xhigh --output-format stream-json --disable-slash-commands`, prompt em NDJSON via STDIN; ver emenda 2026-11-18 da ADR-031), aposentando `OPENAI_API_KEY` e `claude -p`.
* Prompt enviado obrigatoriamente via **`STDIN`** (`child.stdin`), timeout configurável (`45s` padrão), serialização global via **`agyInferenceSemaphore = new AsyncSemaphore(1)`**, escrita efêmera de imagem em `auditoria/cache/som-worker-${workerId}-${Date.now()}.png` (`withEphemeralSomImage`) com remoção garantida no `finally`, e degradação graciosa (`null`) diante de erro, timeout ou cota.

### 20.3. Sub-camada 2C (`smart-locator.ts`) e Modos `--visual-mode live | defer` (`cli.ts`, `curate-pending-som.ts`)
* **`live` (padrão em `--routines` / `--routine`):**
  1. **2C-SoM (`resolveViaSetOfMark2C`):** coleta candidatos interativos visíveis na zona do passo (`collectInteractiveSomCandidates`, carimbando `data-orion-som-id="1..N"`), envia o overlay SoM ao `agy` (`{"tagId": number | null, "confidence": number, "reason": string}`), valida o candidato com `validateVisualCandidateSemantics` (`forbiddenCandidateReason`, Filtro de Zona Semântica e `evaluateSemanticCompatibility` da ADR-027) e mede `getBoundingClientRect()` real via `client.getDOMGeometry` (`resolutionLayer: 'visual_som_fallback'`).
  2. **2C-Grounding (`resolveViaVisualGrounding2C`):** fallback para Canvas/OOPIF; envia a screenshot limpa `1440×900`, converte `[0..1000]` em pixels via `normalizedPointToViewportPx`, ancora no DOM via `document.elementFromPoint(px, py)` (incluindo Open Shadow DOM e iframes via `buildAnchorVisualPointScript`), aplica `validateVisualCandidateSemantics` e mede `getBoundingClientRect()` real (`resolutionLayer: 'visual_grounding_fallback'`).
* **`defer` (padrão em `--phase` / `--reaudit-pending`):** não dispara subprocessos `agy` durante lotes; grava overlays em `auditoria/cache/pending-som/<routineId>-passo-<NN>-som.png` e registra metadados em `auditoria/cache/pending-som/pending-som-queue.json` (`enqueuePendingSomForCuration`).
* **Curadoria Pós-Lote (`curate-pending-som.ts`, `npm --prefix auditoria run visual:curate`):** processa `pending-som-queue.json` em bloco via `agy` (`Gemini 4 Hydrogen Extra`), valida com `validateVisualCandidateSemantics` e grava os mapeamentos aprovados em `human-reviews-cache.json` / `routine_reviews` (`upsertVisualCuratedTargetOverride`, Camada 0.1) e em `curated-route-synonyms.json` (`upsertCuratedRouteSynonym`, Camada 0.2).
* Testes offline em `auditoria/src/__tests__/visual-som-layer.test.ts` (181/181 testes aprovados em 45 suítes).

---

## 21. Servidor MCP Local (`orion-audit`), `chrome-devtools-mcp`, Worker Daemon Realtime e Exportadores Pós-Aprovação (ADR-032)

### 21.1. Servidor MCP Local (`auditoria/src/mcp-server.ts`) e `.mcp.json`
* **Restrição Obrigatória:** `@supabase/mcp-server-supabase` não é utilizado no `.mcp.json` para evitar conflito de credenciais com outras instâncias. Toda comunicação com o banco e Storage utiliza exclusivamente o **Pooler PostgreSQL IPv4** (`SUPABASE_DB_URL` / `DATABASE_URL` via `pg`) e a **API REST/Storage** (`SUPABASE_URL` + `SUPABASE_SECRET_KEY` / `SUPABASE_SERVICE_ROLE_KEY`) em `auditoria/.env`.
* `.mcp.json` configura `playwright`, `chrome-devtools` (`npx -y chrome-devtools-mcp@latest`) e `orion-audit` (`npx --prefix auditoria tsx auditoria/src/mcp-server.ts`).
* `mcp-server.ts` expõe 7 tools via `StdioServerTransport`:
  1. `inspect_routine({ routineId })`: status, YAML frontmatter, divergências, `diagnostico_tela_att`, passo bloqueado e caminhos `.webp`.
  2. `query_clusters({ tag?, modulo?, phase? })`: agregação por status (`[ATT]`, `[CCC]`, `[DDD]`, `[XRX]`, `validado_com_ajustes`, `validado_inalterado`) e clusters A/B/C/D.
  3. `search_orion_tree({ query })`: busca em `orion-route-graph.json`, `orion-menu-tree-real.json`, equivalências canônicas e `glossario_siplan.md`.
  4. `list_human_reviews()`: consulta `routine_reviews` e `routines` via Pooler PostgreSQL IPv4 (`pg`) com fallback offline para `human-reviews-cache.json`.
  5. `trigger_single_reaudit({ routineId, headless? })`: dispara `--routines <id> --dry-run-mutations` e retorna o snapshot atualizado.
  6. `list_pending_som()`: lista itens pendentes em `auditoria/cache/pending-som/pending-som-queue.json`.
  7. `apply_som_curation({ routineId, stepNumber, tagId, actualTarget, note })`: aplica curadoria na Camada 0.1 (`human-reviews-cache.json` + `routine_reviews` via `pg`) e Camada 0.2 (`curated-route-synonyms.json`), removendo o item da fila.

### 21.2. Worker Daemon Realtime (`auditoria/src/worker-daemon.ts` / `npm --prefix auditoria run worker:daemon`)
* `OrionRealtimeWorkerDaemon` assina `postgres_changes` em `routine_reviews`, `runner_jobs`, `audit_jobs` e `routines`.
* Aplica debounce por `routineId` e trava de concorrência `AsyncSemaphore(1)` (1 job por vez), atualiza `human-reviews-cache.json`, executa `--routines <id> --headless --dry-run-mutations` e sincroniza via `syncSingleRoutineToSupabase`.

### 21.3. Exportadores Pós-Aprovação (`auditoria/src/exporters.ts`, `cli.ts`)
* `--export-docs` (`--include-unapproved` opcional): gera Markdown limpo em `auditoria/exports/manual-publicado/<modulo>/<slug>.md` + `_indice.md` (sem frontmatter interno `auditoria_ui` ou callouts de debug, e com links relativos para `.webp`).
* `--export-playwright`: gera testes `@playwright/test` executáveis em `auditoria/exports/playwright-e2e/<modulo>/<ID>.spec.ts` com viewport `1440×900 @ DPR 1`, `zoom: 0.8` e guarda de mutação (`ORION_E2E_ALLOW_MUTATIONS`).
* Testes offline em `auditoria/src/__tests__/adr032-mcp-daemon-exporters.test.ts` (188/188 testes aprovados em 46 suítes).

---

## 22. Orquestrador Satélite Google Antigravity Python SDK v0.1.23 para Curadoria SoM e Verificação Semântica Multimodal Pós-Lote (ADR-033)

### 22.1. Arquitetura Satélite e Configuração (`scripts/antigravity-worker/config.py`)
* **Zero Acoplamento no Loop do Navegador:** O motor Playwright/`agent-browser`, `BrowserWorkerPool` e `Sharp` em `auditoria/src/` permanece 100% em TypeScript (Node.js v22). O pacote Python reside em `scripts/antigravity-worker/` (`requirements.txt`: `google-antigravity>=0.1.23`, `pydantic>=2.0`, `python-dotenv>=1.0`, `psycopg2-binary>=2.9`, `PyYAML>=6.0`).
* **Isolamento de Credenciais Supabase:** `config.py` lê exclusivamente de `auditoria/.env` (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`/`SUPABASE_SECRET_KEY`, `DATABASE_URL`/`SUPABASE_DB_URL` do IPv4 Pooler) e inferência via **CLI local `agy`** (`_run_agy_cli_inference`: `--print= --input-format stream-json --output-format stream-json --json-schema`, NDJSON em STDIN, evento `result`, `asyncio.Semaphore(1)`, sem chave de API; `LocalAgentConfig` só monta o schema Pydantic) com modelo primário `gemini-4-hydrogen-xhigh` (`Gemini 4 Hydrogen Extra`) com fallback automático para `gemini-4-hydrogen-high`.

### 22.2. Curador em Lote de Set-of-Mark (`scripts/antigravity-worker/curate_som_sdk.py` / `npm --prefix auditoria run curate:sdk`)
* Define o schema `SomTargetDecision` (`tag_id`, `confidence`, `justification`, `actual_target_name`).
* Lê `auditoria/cache/pending-som-queue.json` (e espelho em `auditoria/cache/pending-som/pending-som-queue.json`), envia a imagem demarcada com tags `[1]..[N]` ao Antigravity SDK e aplica a trava da ADR-027 (`confidence >= 0.70`, Zona Semântica, Guarda Anti-Busca e Matriz de Compatibilidade Semântica Intenção × Papel).
* Para cada decisão aprovada: atualiza `auditoria/cache/human-reviews-cache.json` (Camada 0.1 RAG), atualiza `auditoria/cache/curated-route-synonyms.json` (Camada 0.2) e remove o item curado de `pending-som-queue.json`. Suporta `--limit N`, `--dry-run`, `--verbose` e `--sync-supabase`.

### 22.3. Verificador Semântico Multimodal Pós-Lote (`scripts/antigravity-worker/semantic_visual_verifier.py` / `npm --prefix auditoria run verify:semantics`)
* Define o schema `SemanticAuditResult` (`routine_id`, `step_number`, `semantic_match`, `visual_confidence`, `discrepancy_reason`).
* Inspeciona os relatórios `*-revisado.md` com `status: validado_com_ajustes` e passos auto-curados (`auditoria_ui.auto_cura.divergencias_detectadas`), confrontando a imagem final demarcada (`passo-NN.webp` ou `.png`) com o texto do passo.
* Gera `auditoria/cache/semantic-audit-report.json` e, quando `visual_confidence < 0.85` ou `semantic_match == False`, sinaliza a rotina para revisão prioritária (`status_governanca = 'revisao_solicitada'`) no Orion Audit Console.
* Testes unitários offline em `scripts/antigravity-worker/test_sdk_worker.py` (7/7 aprovados; 13/13 após a ADR-035).

---

## 23. Calibragem Semântica Pós-Verificação Multimodal (ADR-035)

### 23.1. Cabeçalho de coluna × campo (`navigation-guard.ts`, `semantic-compatibility.ts`, `dom-geometry.ts`, `smart-locator.ts`)
* `SemanticRole` ganha `table_column_header` (`th`, `[role="columnheader"]`, nó em `thead`) e `page_heading` (`h1`-`h4`). `stepExpectsInteractiveControl(step)`: verdadeiro com verbo/pista de controle (*defina, preencha, informe, digite, selecione, escolha, filtre, pesquise, utilize, marque, campo*) ou ação `fill`/`search`/`select`/`check`; falso se o passo cita *coluna, cabeçalho, ordenar, classificar*.
* Veto `compatible: false` / `weight: 0` em **todas** as camadas: Camada 1 (script), 2A (`rankSemanticCandidatesInA11y`), 2B (`pruneAndPrioritizeNodesForLLM` + resposta do LLM), 2C (`validateVisualCandidateSemantics`) e pós-medição (`forbiddenMeasuredReason`, também por membro de grupo via `DOMElementContext.memberTags`).
* `buildDOMIntrospectionScript`: opções `fieldIntent`, `allowGlobalSearch`, `allowOptionTier`. Com `fieldIntent` a busca textual exclui `th`/`columnheader`, rebaixa `h1`-`h4` a último recurso (tier 2e) e, em alvo único, o `<label>` vira o bloco de campo (rótulo + controle). `guardNodeOf` converte qualquer nó no `GuardNode` único das guardas.

### 23.2. Busca global (`CTRL + B`) em todas as camadas
* `isGlobalSearchNode`: texto, placeholder, `id` (`search.?menu`...) ou marca do DOM; todo campo de **texto** (nunca `select`/`combobox`) em `header, nav, .navbar, #navbar` conta como ela. Vetada em qualquer intenção (regra 0 da matriz) e em `forbiddenCandidateReason`, salvo se o passo a cita (`stepNamesGlobalSearch`). O `innerText` de um `<input>` é vazio: a guarda usa o placeholder.

### 23.3. Contexto de guarda do passo
* `deriveStepGuard(step)` → `{ fieldIntent, allowGlobalSearch, allowOptionTier }`; `allowOptionTier` é falso em clique puro sem pista de escolha (a camada `option:` da ADR-018 não elege o `<select>` dono de uma opção "Sim"). `locateAndCaptureWithSelfHealing` fixa o contexto via `AgentBrowserClient.setStepGuard` e o restaura em `finally`; `getDOMGeometry` o herda, e `reveal-explorer.ts` e a medição pós-ação do `executor.ts` o reaplicam com `...deriveStepGuard(step)`.

### 23.4. Verificador semântico (`semantic_visual_verifier.py`)
* `find_sub_capture_images`: `passo-NN-b`, `-c`... (`passo-NN-contexto-att` não é sub-captura); `.png` preferido, `.webp` sem par vira PNG temporário removido no `finally`. O prompt lista as sub-capturas (`@caminho`) e as convenções do motor que **não** são falha (gatilho + revelado ADR-017/019, valor de lista suspensa ADR-018, lupa 2.5x, badge sobre campo vizinho).
* `--routines` mescla no `semantic-audit-report.json` (`last_run`); `lift_stale_semantic_flags` devolve a `pendente_aprovacao` só sinalizações com `revisor == "Verificador Semântico SDK (ADR-033)"`.

### 23.5. Guia de triagem (`scripts/generate-triage-report.mjs`)
* Somente leitura sobre `auditoria/rotinas/**/*-revisado.md` e `kb/rotinas`; gera `docs/RELATORIO_TRIAGEM_FASES_2_E_3.md` (quadro por fase/módulo, Antes × Depois via `git show <ref>` e, com `--semantic-before`, a coluna de divergências do verificador, mapa `[ATT]`, encadeamento `[XRX]`, `[DDD]` hardware × dados). `acesso`+`config` = Fase 2; demais = Fase 3. IPs mascarados.

### 23.5-b. Alvos espúrios de parser e preenchimento de grupo
* `extractBoldTargets` (`parser.ts`) descarta a **frase introdutória** em negrito (`isLeadInBoldPhrase`: termina em `:` e abre com *Para, Se, Caso, Quando, Ao, Enquanto...*; ex.: `**Para definir um preço padrão:**`). Ela é o enunciado do passo, não um controle; como alvo "não localizado" bloqueava a rotina com `[ATT]`. Rótulo de seção real (`**Serventia:**`) continua alvo. Passo só com lead-in vira passo sem alvo (print limpa).
* `firmasSpecialistHandlesStep` (`firmas-interactive.ts`, usado no `executor.ts`): em `#/pedidoFirmas/cadastrar` o Pré-Filtro de Grade (ADR-029) não roda antes do especialista de Firmas (ADR-026); populada a grade, o formulário mudava e o `D-3.11` perdia **Nome**/**CPF ou CIN** (7 prints → 8 com a guarda).
* Em grupo, o `fillSelector` (`dom-geometry.ts`) elege o primeiro **campo de entrada**; `input[type=checkbox|radio]` só se for o único controle.
* Ícone `+` (`+ (Adicionar Novo Pedido)`) que o Raio-X prova inexistente na tela (`R-10.0`, `#/pedidoFirmas/cadastrar`) termina `[ATT]` com evidência: o falso casamento com **Novo cartão +** deixou de acontecer.

### 23.6. Testes
* `auditoria/src/__tests__/adr035-semantic-calibration.test.ts` (36 casos, mini-DOM compartilhado em `__tests__/mock-dom.ts`) e `scripts/antigravity-worker/test_sdk_worker.py` (13 casos).

---

## 24. Catálogo Canônico de Menus 06.05.02, Navegação Implícita por Tela, Resolutor Semântico Fechado e Coerência Pós-Pouso (ADR-037)

> **Regra-mãe:** o catálogo é a lista **fechada** de destinos candidatos, nunca evidência. Toda cadeia só vale depois de existir na árvore de navegação **lida ao vivo** e ser percorrida com ponteiro real (ADR-017). O texto do manual só muda pela Trava de Evidência (divergência `menu_path_resolution`, `validado_com_ajustes`).

### 24.1. Catálogo versionado (`build-menu-catalog.ts`, `menu-catalog.ts`)
* Fonte: `auditoria/mapeamento-menus/arvore-menus-orion-tn.md` (seção 4 = caminhos; seção 5 = homônimos e famílias) conferida contra `auditoria/mapeamento-menus/manifest.json` (`directChildren` de cada submenu).
* Saída: `auditoria/data/orion-menu-tree-canonical.json` (versionado): `version`, `capturedAt`, `userMenuRoot: "Olá, [usuário]"`, `pathCount: 115`, `paths[]` (`chain`, `depth`, `isLeaf`, `parentModule`, `printProof`, `aliases`, `userMenu?`), `nodes[]` (134), `homonyms[]` (4: `Consultas`, `Cadastros`, `Comunicações`, `Mensalistas`), `nearHomonymFamilies[]` (14) e `crossCheck` (`mismatches`, `excluded`, `checkedSubmenus`).
* `npm --prefix auditoria run menu:catalog` falha com caminhos ≠ 115, cadeia duplicada, profundidade ≠ segmentos ou homônimos ≠ tabela 5.1. Exclui o link fantasma `"0"` e o painel `"9+"`. `-- --sync-cache` regrava `cache/orion-menu-tree-real.json` (`MenuTreeSnapshot`) com backup em `cache/orion-menu-tree-real.prev.json`.
* API pura: `loadMenuCatalog`, `catalogAsCanonicalItems`, `findExactPath`, `findByLeaf`, `isHomonym`, `leafExists`, `rootsForModulo` (`MODULE_ROOTS`, só desempate), `SCREEN_ALIASES` (11 apelidos com prova), `resolveSingleSegmentScreen`, `resolveClosedSemantic`, `closedSemanticAnchor`/`chainUnderAnchor`, `buildClosedSemanticPrompt`/`parseClosedSemanticAnswer`.
* `mine-att-clusters.ts --tree auto|live|canonical` (padrão `auto`: árvore ao vivo, salvo ausente ou mais antiga que o catálogo).

### 24.2. Menu do usuário (`menu-canonical.ts`, `menu-path.ts`)
* Raiz neutra **`Olá, [usuário]`** (`USER_MENU_ROOT`) em todo texto gerado; o nome real exibido pela aplicação nunca é gravado. `isUserMenuRootLabel` casa o marcador ou `Olá, <nome>` (vírgula logo após "Olá"), nunca a saudação `Olá <nome>, seja bem-vindo!`. Travessia pela cadeia viva; texto pela neutra (`neutralUserMenuChain`, `neutralizeUserMenuText`).
* Itens: **Alterar senha**, **Fale conosco**, **Autenticação em dois fatores**, **Cadastrar biometria**, **Sair**.

### 24.3. Navegação em 4 camadas (decisão em memória antes do clique)
* **Camada 1 (`EXPLICIT_MENU_EQUIVALENCES`):** curingas `*`/`palavra*` (palavra inteira), `keepRestAsPath` (re-resolve o resto do manual sob a cadeia real: filho direto, senão descendente único; o que sobrar só vira aba se `tailFromRest` e a folha não tiver filhos), `userMenu` (destino sob `Olá, [usuário]`, gerado por `userMenuEquivalences` para os prefixos `Configurações > Usuários`, `Configurações` e `Usuários`). `canonStem`: `-ens` → `-em`. A cadeia devolvida é a do item real único lido agora. Lista completa e rotinas motivadoras: ADR-037 §2.3.
* **Camada 2 (`menu-implicit-nav.ts` + `resolveSingleSegmentScreen` + `planImplicitScreenNavigation`):** passo ≤ 3 sem `>` com gatilho (*Acesse/Abra/Vá/Entre/Navegue*, *No menu/Na tela/No módulo/Na opção*) → `exact_leaf` (0,92), `screen_alias` (0,90), `leaf_key` (0,88). Homônimo: caminho final único com os demais como ancestrais → módulo da rotina → contexto (título + próximos passos); persistindo, `ambiguous` (não navega). Só tela final única viva; só ação `click`/`navigate` (passo de preenchimento, lista de opções e alvo implícito não navegam); tela já aberta não renavega; cascata que não abriu devolve o passo ao fluxo normal. Base `single_segment_screen`.
* **Camada 3 (`resolveClosedSemantic`, `planExplicitClosedSemantic`, `planFromAgyAnswer`):** pontuação por radicais inteiros `0,60 cobertura da folha + 0,20 Dice folha×título + 0,10 ancestrais + 0,10 módulo`; aceita com **≥ 0,70** e **margem ≥ 0,12**, senão `SEM_EQUIVALENTE_NA_ARVORE` (justificativa + candidatos). Caminho explícito: âncora = maior prefixo documentado existente no catálogo. Tela sem `>`: só na tela inicial. `agy` opcional só em `--visual-mode live` (`invokeAgyText`, `AsyncSemaphore(1)`, `null` em falha; `ORION_MENU_AGY=false` desliga): resposta = cadeia literal da lista, sob a âncora e viva (base `closed_semantic_agy`, 0,75). Caminho explícito sem equivalente: `[ATT]` imediato com `closedSemantic` na evidência.
* **Camada 4 (`menu-landing-coherence.ts`, `checkLandingCoherence` no `executor.ts`):** para `explicit_equivalence`, `single_segment_screen`, `closed_semantic`, `closed_semantic_agy` (`COHERENCE_CHECKED_BASES`, via `SmartLocatorResult.menuCure`). Lê só em leitura o inventário estrutural, os rótulos curtos da zona de conteúdo e o grafo de rotas do hash; confere os alvos dos 1–2 passos seguintes (`collectNextStepTargets`) por texto idêntico, chave de folha, sinônimo de rota ou frase inteira. `coherent` → nota no passo; `no_targets`/`inconclusive` → não bloqueia; `incoherent` → `resetToHome`, passo em `menuNavBlockedSteps` (`[ATT]` de rota), evidência `describeIncoherentLanding`, texto 100% original.

### 24.4. Auditor offline (`audit-menu-coherence.ts`) e reauditoria (`reaudit-menu-queue.ts`)
* `npm --prefix auditoria run menu:audit-coherence [-- --json-only | --routines A,B]`: somente leitura sobre `auditoria/rotinas/**` e `kb/**`. Classes `exact`, `exact_with_spelling_drift`, `canonical_equivalence`, `single_segment`, `closed_semantic`, `ambiguous`, `no_equivalent`. Filas **A** (destravável por caminho canônico, `confidence: alta|revisar`), **B** (bloqueio pós-navegação), **C** (sem equivalente ou `tela_pressuposta`); `[DDD]`/`[CCC]` só relatados; hardware nunca na Fila A. Saídas: `cache/menu-reaudit-queue.json` (+ `menu-reaudit-queue-partial.json` com `--routines`) e `reports/auditoria-caminhos-menus.md` (IPs mascarados).
* `npm --prefix auditoria run reaudit:menu-queue [-- --all | --list-only]`: Fila A de confiança alta (ou toda com `--all`) → `tsx src/cli.ts --routines <ids> --concurrency 4 --dry-run-mutations --headless` (cwd `auditoria/`).

### 24.5. Testes
* `auditoria/src/__tests__/adr037-canonical-menu-catalog.test.ts` (15), `adr037-menu-coherence-audit.test.ts` (23) e `adr037-menu-integration.test.ts` (32).

## 25. Fase 4 (`caixa`): Produto do Portal, Submenu Homônimo, Produto Ativo e Modal Herdado (ADR-041)

### 25.1. Seleção do produto (`config.ts`, `auth.ts`, `cli.ts`)
* `tsx src/cli.ts --product "Orion TN" | "Orion Caixa" | "Orion Estoque" ...` (aceita `orion-caixa`, `caixa`, sem acento/caixa; inválido = saída 1). Padrão **Orion TN**.
* `setActivePortalProduct(product)` define `config.portalProduct`, `config.sessionFile` e `config.appHomeFile`: TN = `session-homolog.json`/`app-home.json`; demais = `session-homolog-<slug>.json`/`app-home-<slug>.json`, todos em `auditoria/auth/` (ignorado pelo Git).
* Entrada: `loginOrion` → `/webPortal/#/produtos` → `openPortalProductCard` (texto exato do card, `withNewTabDetection`, fecha a guia do portal, `ensureViewport(1440, 900)`, persiste `moduleHomeFromLanding`). Orion Caixa e Orion Estoque abrem em nova guia (`/webCaixa/#/inicio`, `/webEstoque/#/inicio`).
* Lotes de produtos diferentes **em sequência** (sessões `worker-N` compartilhadas). Logs com `maskUrlHost`.

### 25.2. Submenu homônimo (`menu-path.ts`, `chooseMenuItem`)
* Item exato com filhos cujo único filho direto de mesmo nome normalizado é folha habilitada → retorna o filho (`exact: false`, 0,95, motivo "termina num submenu em cascata; a única tela homônima é o item filho").

### 25.3. Produto ativo (`step-scope.ts`)
* `stripProductNameTargets(step, config.portalProduct)`: com produto ativo ≠ Orion TN, o negrito igual ao produto ativo precedido de verbo de contexto sai dos alvos (`[Produto Ativo]` no log). Outro produto continua alvo; Orion TN segue a ADR-024.

### 25.4. Modal herdado (`modal-scope.ts`, `executor.ts`)
* `buildInheritedModalProbeScript(targets)` (leitura) → `shouldDismissInheritedModal` (fecha só se 0 alvos dentro do modal e todos fora dele) → `closeActiveModals` (X/Cancelar/Fechar). Log `[Modal Herdado]`.
* Regex dentro de template literal de script de navegador: escape duplo no fonte TypeScript (duas barras antes de `p{M}` e de `s`), para o navegador receber `\p{M}` e `\s`; o teste `modal-scope.test.ts` compila o script com `new Function`.

### 25.5. Testes
* `portal-product-selection.test.ts` (26), `triage-att-level25.test.ts` (bloco Fase 4) e `modal-scope.test.ts` (7).

---

## 26. Fase 5 (`notas`): Segmento Intermediário Legado, Protocolo Pressuposto e Catálogo Só no Orion TN (ADR-042)

### 26.1. Menu: regra 2a (`menu-canonical.ts`)
* Na descida a partir do maior prefixo real, antes da chave de folha: 2+ segmentos restantes e a folha final documentada idêntica (sem acento/caixa) a um filho direto único e sem filhos do prefixo → destino = esse filho, `tail: []`, base `generic_leaf_key`, evidência "Segmento intermediário legado". Ex.: `Notas > Orçamento > Orçamento Rápido` → **Notas > Orçamento rápido**; `Notas > Protocolo > Novo Protocolo` → **Notas > Novo protocolo**.

### 26.2. Protocolo pressuposto (`presupposed-record.ts`)
* `detectPresupposedRecord(primeiroPassoOrionTn)`: *na tela do protocolo / no protocolo / com o protocolo / dentro do protocolo / a partir do protocolo*, sem `>`.
* `openPresupposedRecord`: `#/protocolo` → `#inputEscrevente` (até 3, ativos primeiro) × Mês de recepção (`findMonthSelect` relocalizado após cada escrevente, `#id`, mês atual regredindo, até 3) → `autoFilterEmptyGrid` (`as_is`) → ação **Alterar**/**Consultar** (`chooseProtocolRowAction`: *Em andamento* > *Lavrado*, evita *Inutilizado*; **Excluir** nunca) → `isProtocolRecordHash` (`#/protocolo/<x>`, exceto `aberto` e `consultaTexto`). Falha → volta ao hash de partida.
* Executor: log `[Registro Pressuposto]`, `RevisedReportInput.presupposedRecord` → frontmatter `contexto_pressuposto`; `classifyBlock({ presupposedUnavailable })` → regra 6a `[XRX]` com `findObjectProviders(id, 'protocolo')`.
* `#/protocolo/aberto` é agenda FullCalendar (sem linhas). O **Filtrar** exige Escrevente + Mês juntos. A 1ª rodada falhou por sessão vencida no cliente (`session-util.js` `checkValidSession` → `#/login-a` ao trocar o Escrevente; agora `isSessionActiveInPage` lê `max_session_time_<sigla>` com margem `SESSION_EXPIRY_MARGIN_MS` = 10 min) e pelo `agent-browser select` com seletor de atributo, que responde "Done" sem alterar o select do Angular (agora `#id`).

* Registro aberto no passo pressuposto: `menuContext` indefinido (sem Camadas 2/3) e `stripPresupposedEntityTargets`; `classifyBlock({ presupposedOpened })` pula a regra 6 para a entidade aberta.
* `resolveHealedGeometry` (fallback `@ref`): `client.scrollIntoView(ref)` → `get box`; caixa fora de 1440×900 recusada; com modal ativo, o centro deve cair no conteúdo do modal com o texto curado.

### 26.3. Raio-X fora do Orion TN
* `buildAttDiagnosis({ product })`: catálogo de telas (`contexto_catalogo_nivel1`, pistas `screen-catalog`) só quando `product === 'Orion TN'`.

### 26.4. Pré-triagem e testes
* `phase5-hardware-pretriage.ts [--no-sync] [--list-only]`: D-3.8 e V-7.4.3.
* `fase5-presupposed-record.test.ts` (5), regra 2a em `adr029-menu-canonical-clusters-prefilter.test.ts`, caso Orion Caixa em `screen-catalog-integration.test.ts`.

## 27. Rodada Global de Sanitização Pós-471 (ADR-043)

### 27.1. Protocolo pressuposto após navegação (`presupposed-record.ts`, `executor.ts`)
* `detectPresupposedRecord` → `timing: 'before_step' | 'after_navigation'`. `after_navigation`: caminho (`>`) ou *"acesse a aba/menu **Protocolos**"* + *abra/localize/selecione o ato|protocolo|escritura|lavratura|registro* (ou *"abra o protocolo ... no menu ... > Protocolo"*); *Novo protocolo* nunca conta.
* O passo percorre o menu normalmente; `openPresupposedRecord({ ...ctx, stepNumber: passoSeguinte })` roda no início do passo seguinte (desfecho atribuído a ele: regra 6a, `stripPresupposedEntityTargets`, Camadas 2/3 desligadas).

### 27.2. Camada 2 (`menu-implicit-nav.ts`, `menu-path.ts`)
* `ImplicitScreenNavigation.qualifier` (`aba`, `menu`, `tela`...). `planImplicitScreenNavigation`: `skip` com `qualifier === 'aba'` fora da Home e com `MenuNavigationContext.entityOpen` (registro pressuposto aberto até o passo).

### 27.3. Menu (`menu-canonical.ts`, `chooseMenuItem`)
* `dropRedundantTail(tail, chain)`: cauda com a chave de folha da tela alcançada é descartada (equivalência canônica e ramo do grafo de rotas).
* `priorChains` (ADR-025) ignorada quando `resolveCanonicalMenuPath` atual dá outra cadeia viva.
* Tabela explícita: Importação de arquivos → **Administração > Importações de arquivos**; `Administração > Logs e Histórico*` → raiz-folha **Históricos** (destino de profundidade 1 só com "sem submenu" na prova; `canonicalTarget` aceita raiz-folha).
* `stripGenericGrouping`: `"Menu de X"` ≡ `X`, só se a forma sem agrupamento resolver na árvore viva.
* Regra 2, fallback: chave de folha sem os radicais do menu pai (`Abertura de Caixa` ≡ **Abertura**; `Relatório de Caixa` ≡ **Caixa**), irmão único.

### 27.4. Rodapé, Raio-X na Home e Camada 4
* `isFooterChromeEl` (DOM): `footer, .footer, .rodape, [role="contentinfo"]` ou altura ≤ 16 px com `bottom >= innerHeight - 20`, fora de modal → só candidato com texto visível idêntico; `DOMElementContext.isFooter` + `footerCandidateReason` no `forbiddenCandidateReason`.
* `isHomeRoute` (`att-screen-advisor.ts`): sem `contexto_catalogo_nivel1` em `#/inicio`/`#/home`.
* `dataValueBolds` (`menu-landing-coherence.ts`): negrito após *ex.:/por exemplo/como* ou *verbo de escolha + artigo + entidade* (não controle) fica fora dos alvos de coerência; passo com *"tela inicial"* encerra a conferência.

### 27.5. Testes
* `adr043-sanitizacao-global.test.ts` (21). Total da suíte: 414.
