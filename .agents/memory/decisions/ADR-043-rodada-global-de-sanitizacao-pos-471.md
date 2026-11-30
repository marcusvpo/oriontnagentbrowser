# ADR-043: Rodada Global de Sanitização Pós-471 — Protocolo Pressuposto Após Navegação, "A Aba X" Fora da Home, Cauda Redundante, Memória de Rota Invalidada, Rodapé, Catálogo na Home, Equivalências de Menu e Camada 4 × Valor de Dado

> **Data:** 2026-11-30  
> **Status:** Aceita e Implementada (offline; reauditoria ao vivo pendente)  
> **Decisores:** Product Owner & Equipe de Auditoria Orion TN  
> **Relacionada a:** ADR-016, ADR-017, ADR-024, ADR-025, ADR-029, ADR-030, ADR-037, ADR-038, ADR-041, ADR-042

---

## 1. Contexto

Com as 471 rotinas auditadas ao vivo (`falha_tecnica = 0`), a Seção 5 de `auditoria/mapeamento-telas/resultado-final-471-comunicacao-geral.md` listou os ajustes de motor de maior impacto (os itens de `<login>` e `Olá <nome>` ficam fora, por decisão do PO). Todos são **falsos `[ATT]`** produzidos pelo motor, não defasagens do manual. Esta ADR corrige os que têm causa determinística e prova offline.

## 2. Decisão

### 2.1. Protocolo pressuposto depois de caminho de menu (`presupposed-record.ts`, `executor.ts`)
`detectPresupposedRecord` ganha `timing`:
- `before_step` (padrão, ADR-042): locuções que começam dentro do protocolo, sem `>`; o registro é aberto antes do passo.
- `after_navigation` (novo): o passo leva até uma listagem de protocolos (`>` ou *"acesse a aba/menu **Protocolos**"*) e manda abrir um registro dela: *"acesse **Notas** > submenu **Protocolo** e localize o ato rejeitado"*, *"abra o protocolo afetado no menu **Notas** > **Protocolo**"*, *"No módulo **Notas**, acesse a aba **Protocolos** e abra o protocolo..."*. Substantivos do registro: ato, protocolo, escritura, lavratura, registro. Caminho de criação (*Novo protocolo*) nunca conta.

No `after_navigation` o caminho de menu do passo é percorrido e demarcado como sempre (ADR-016/017); o executor chama o **mesmo** `openPresupposedRecord` da ADR-042 antes do passo **seguinte** e atribui o desfecho a esse passo (`stepNumber`): regra 6a (`[XRX]` com as rotinas criadoras) quando nada abre, e Camadas 2/3 desligadas + nome da entidade fora dos alvos quando abre. A varredura do KB aponta 17 rotinas `after_navigation` (C-GERAL-01/02/03/06/07, R-37.1, C-FIN-09, C-CENTRAL-05/09/11, C-CERT-02, C-ATOS-02, D-3.24, R-9.0, R-13.0, R-14.0, V-6.2.1).

### 2.2. Camada 2 e "a aba X" (`menu-implicit-nav.ts`, `menu-path.ts`)
`detectImplicitScreenNavigation` devolve o `qualifier` entre o gatilho e o negrito (`aba`, `menu`, `tela`...). `planImplicitScreenNavigation` não navega quando:
- `qualifier === 'aba'` e a sessão não está na tela inicial (R-37.1 P2: *"Acesse a aba **Documentos / Anexos**"* virava **Configurações > Cadastros auxiliares > Tipo de documento**);
- `MenuNavigationContext.entityOpen` (registro pressuposto aberto até este passo): o rótulo é card/aba do registro.

### 2.3. Cauda redundante com a folha alcançada (`menu-canonical.ts`, `menu-path.ts`)
`dropRedundantTail(tail, chain)` descarta os segmentos iniciais da cauda com a mesma chave de folha da tela alcançada. Aplicado na equivalência canônica e no ramo do grafo de rotas do `chooseMenuItem`. M-19.0/M-20.0 (`Firmas > Cadastro > Pessoa jurídica` → **Administração > Cadastro de Pessoas Jurídicas**) deixam de cobrar a aba inexistente "Pessoa jurídica" no passo 1.

### 2.4. Memória de rota da ADR-025 invalidável (`menu-path.ts`, `chooseMenuItem`)
A rota de uma auditoria anterior (`priorChains`) é ignorada quando `resolveCanonicalMenuPath` atual leva o caminho documentado a **outra** cadeia que existe na árvore lida agora (log `[Reauditoria] ↺`). A cura errada `Notas > Orçamentos` (V-2.4.2/V-2.4.4) não se perpetua mais a 95%. A diretriz humana (Camada 0.1) continua antes e soberana.

### 2.5. Link do rodapé não é alvo (`dom-geometry.ts`, `navigation-guard.ts`, `types.ts`)
Nó de rodapé (`footer`, `.footer`, `.rodape`, `[role="contentinfo"]` ou faixa de até 16 px na borda inferior, fora de modal) só é candidato quando o **texto visível** é exatamente o alvo: filtro na Camada 1 (`findCandidates`) e veto central `footerCandidateReason` em `forbiddenCandidateReason`/`forbiddenMeasuredReason` (todas as camadas, inclusive pós-medição) via `DOMElementContext.isFooter`. R-37.1 P3: **Visualizar** ≠ *"Saiba as novidades dessa versão!"* (137×11).

### 2.6. Catálogo de Telas não contextualiza a Home (`att-screen-advisor.ts`)
`buildAttDiagnosis` omite `contexto_catalogo_nivel1` quando a rota do inventário é a tela inicial (`isHomeRoute`: `#/inicio`, `#/home`, vazio). 11 Raio-X da etapa final anexavam a tela `016` (**Notas > Orçamento rápido**) lida na Home, pelo hash compartilhado.

### 2.7. Equivalências de menu (`menu-canonical.ts`)
- Tabela explícita: `Administração > Parâmetros > Importação de arquivos` e `Notas > Cadastros auxiliares > Importação de arquivos` → **Administração > Importações de arquivos** (M-58.0), antes da genérica `Parâmetros → Parametrizações`; `Administração > Logs e Histórico*` → raiz-folha **Históricos** (R-1.5). Destino de profundidade 1 só vale como raiz sem submenu, declarado na prova (`chooseMenuItem` passa a aceitar raiz-folha como alvo de equivalência).
- Agrupamento genérico `"Menu de X"` ≡ `X` (`stripGenericGrouping`): só quando a forma sem o agrupamento resolve na árvore viva (Orion Caixa: `Administração > Menu de Pagamentos > Notas` → **Administração > Pagamentos**, cauda **Notas**).
- Abreviação da folha pelo radical do menu pai (regra 2, depois da chave de folha): `Controle de Caixa > Abertura de Caixa` ≡ **Abertura**; `Relatórios > Relatório de Caixa` ≡ **Caixa**. Exige irmão único; `Suprimento e Sangria` (duas telas) segue sem destino.
- Fora desta ADR (sem destino provado): `Firmas > Comunicações > Gerar lote SEFAZ` (M-32.1/M-32.3) e `Firmas > Atendimento > Termo de comparecimento` (M-29.0).

### 2.8. Camada 4 × valor de dado (`menu-landing-coherence.ts`)
`collectNextStepTargets` ignora negritos que são **valor de dado** (`dataValueBolds`): precedidos de marcador de exemplo (*ex.:*, *por exemplo*, *como*) ou de verbo de escolha + artigo + substantivo de entidade que não é controle (*"selecione a natureza específica **Divórcio Direto S/ Imóvel**"*). E encerra a conferência em passo que declara a tela inicial (R-1.5 passo 3, **Dashboard**). C-ATOS-01/05 deixam de descartar a cura correta para **Configurações > Cadastros auxiliares > Natureza**.

## 3. Invariantes preservados
- Evidência Estrita (ADR-017): nenhum texto do manual muda; toda cura é divergência `menu_path_resolution` com cadeia viva percorrida com ponteiro real.
- Trava de Mutação: a abertura do registro continua só em leitura (Alterar/Consultar; Excluir nunca).
- Zero coordenadas estáticas: o rodapé é reconhecido por seletor e por medida relativa ao viewport ao vivo, nunca por caixa fixa.

## 4. Validação
- `npm --prefix auditoria run typecheck`: 0 erros.
- `npm --prefix auditoria test`: **414/414** (21 novos em `adr043-sanitizacao-global.test.ts`; contrato da ADR-042 atualizado em `fase5-presupposed-record.test.ts`; invariante da tabela explícita em `adr029-…test.ts` aceita raiz-folha declarada e ganhou mensagem: o `assert.ok` sem mensagem travava o runner por ~5 min ao falhar).
- Reauditoria ao vivo (OpenVPN) das rotinas afetadas: pendente.
