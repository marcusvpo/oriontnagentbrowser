# Resultado da Reauditoria Cirúrgica Pós-ADR-043 (Rodada Global de Sanitização)

> **Execução:** 2026-11-30 · Lote 1 (Orion TN, 44 rotinas) 2h 23min 41s → Lote 2 (Orion Caixa, 4 rotinas) 14min 51s, em sequência · **Ambiente:** Produtos (OpenVPN Siplan, host `10.0.3.x`) · **Conta:** perfil pleno  
> **Base:** `ff5d7f3` (HEAD = `main` = `origin/main`, árvore limpa) · `typecheck` 0 erros · `npm --prefix auditoria test` **414/414**  
> **Flags:** `--concurrency 4 --dry-run-mutations --headless` (`--visual-mode live` padrão de `--routines`), write-through Supabase ligado  
> **Escopo da sessão:** nenhuma alteração de texto de manual nem de código do motor. Defeitos novos foram registrados (seção 4), não corrigidos.

---

## 1. Resumo

| Indicador | Antes (27/11 e anteriores) | Depois (30/11) |
|---|---|---|
| Rotinas no escopo | 48 | 48 (47 regeneradas + R-1.5 com falha técnica) |
| Validadas com ajustes | 3 | **4** (D-1.19 e C-LIVRO-02 entram, sendo C-LIVRO-02 uma **falsa validação**; V-6.2.1 sai) |
| `[ATT]` | 17 | **22** |
| `[XRX]` | 27 | **19** |
| `[DDD]` | 0 | **2** (R-37.1, M-58.0) |
| `[CCC][XRX]` | 1 | 1 |
| `falha_tecnica` | — | **1** (R-1.5, nas 2 tentativas; defeito novo 4.2) |
| Verificação geométrica (8 invariantes) | — | **0 discrepâncias** (1155/1155 prints, 444 rotinas) |
| Guia de triagem | — | regenerado (`docs/RELATORIO_TRIAGEM_FASES_2_E_3.md`, código 0) |

> [!NOTE]
> **Decisão do PO (30/11):** a falsa validação de C-LIVRO-02 foi revertida. O relatório `[XRX]` de 24/11 voltou ao disco e ao Supabase, e a telemetria da execução descartada foi arquivada em `auditoria/cache/kb-telemetry-descartada/`. As colunas "Depois" acima registram o que a execução produziu. O estado gravado, após a reversão, é: **3** validadas com ajustes, **20** `[XRX]`. O guia de triagem foi regenerado e voltou a **17** validadas na Fase 3.

A ADR-043 funcionou nos itens 2, 3, 4, 6, 7 e 10 e, com ressalvas, no 9. O **item 1 falhou na maioria dos casos**: em 9 das 17 rotinas `after_navigation`, a cura `Notas > Protocolo` aciona **Novo protocolo**, e o atalho "registro já aberto" aceita o formulário de criação `#/protocolo/cadastrar` como protocolo existente (4.1). O **item 5 falhou para R-1.5**: a raiz-folha **Históricos** não tem cascata e o abridor de menu não trata cadeias de 1 nível (4.2). O **Filtrar** continua desabilitado nas três rotas suspeitas, e o diagnóstico aponta para outra causa (seção 3).

---

## 2. Placar antes × depois por rotina

"Passo do bloqueio" é o passo do `[!CAUTION]` do relatório atual. `historico_reauditoria` mostra o número de entradas antes → depois, e `bloqueio_superado` vem da entrada mais recente.

| Rotina | Antes | Depois | Movimento | Passo do bloqueio | `historico_reauditoria` (entradas) | `bloqueio_superado` |
|---|---|---|---|---|---|---|
| C-GERAL-01 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 0 → 1 | não |
| C-GERAL-02 | dep. cruzada [XRX] | atualização editorial [ATT] | ↔ reclassificada | 2 | 0 → 1 | não |
| C-GERAL-03 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 0 → 1 | não |
| C-GERAL-06 | dep. cruzada [CCC][XRX] | dep. cruzada [CCC][XRX] | = | — | 0 → 1 | não |
| C-GERAL-07 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 0 → 1 | não |
| R-37.1 | dep. cruzada [XRX] | dep. dados [DDD] | ↔ reclassificada | 3 | 0 → 1 | não |
| C-FIN-09 | dep. cruzada [XRX] | atualização editorial [ATT] | ↔ reclassificada | 3 | 0 → 1 | não |
| C-CENTRAL-05 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 3 | 2 → 3 | sim |
| C-CENTRAL-09 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 2 → 3 | não |
| C-CENTRAL-11 | dep. cruzada [XRX] | atualização editorial [ATT] | ↔ reclassificada | 2 | 2 → 3 | não |
| C-CERT-02 | validado c/ ajustes | validado c/ ajustes | = | — | 2 → 3 | — |
| C-ATOS-02 | dep. cruzada [XRX] | atualização editorial [ATT] | ↔ reclassificada | 2 | 1 → 2 | não |
| D-3.24 | atualização editorial [ATT] | atualização editorial [ATT] | = | 1 | 1 → 2 | não |
| R-9.0 | dep. cruzada [XRX] | atualização editorial [ATT] | ↔ reclassificada | 2 | 0 → 1 | não |
| R-13.0 | dep. cruzada [XRX] | atualização editorial [ATT] | ↔ reclassificada | 2 | 0 → 1 | não |
| R-14.0 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 0 → 1 | não |
| V-6.2.1 | validado c/ ajustes | atualização editorial [ATT] | ▼ regrediu | 2 | 0 → 1 | — |
| C-CENTRAL-01 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 3 → 4 | não |
| C-CENTRAL-06 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | — | 2 → 3 | não |
| C-CENTRAL-14 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 2 → 3 | não |
| C-ATOS-03 | atualização editorial [ATT] | atualização editorial [ATT] | = | 1 | 1 → 2 | não |
| C-ATOS-05 | atualização editorial [ATT] | dep. cruzada [XRX] | ↔ reclassificada | 3 | 1 → 2 | não |
| C-SELO-09 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 5 | 3 → 4 | não |
| C-SELO-10 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 3 → 4 | não |
| M-19.0 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 0 → 1 | não |
| M-20.0 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 0 → 1 | não |
| M-58.0 | atualização editorial [ATT] | dep. dados [DDD] | ↔ reclassificada | 2 | 0 → 1 | não |
| R-1.5 | atualização editorial [ATT] | **não regenerada (falha técnica)** | — | — | 0 → 0 | — |
| C-ATOS-01 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 1 → 2 | não |
| C-FIRMA-04 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 3 | 3 → 4 | não |
| M-9.2 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 3 → 4 | não |
| M-9.3 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 3 → 4 | não |
| V-CCA.2.1 | validado c/ ajustes | validado c/ ajustes | = | — | 2 → 3 | não |
| V-CCA.2.2 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 3 → 4 | não |
| V-CCA.2.3 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 4 | 3 → 4 | sim |
| V-CCA.3.1 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 4 | 3 → 4 | sim |
| V-CCA.3.2 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 3 → 4 | não |
| C-LIVRO-01 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 4 | 3 → 4 | não |
| C-LIVRO-02 | dep. cruzada [XRX] | validado c/ ajustes (**falsa**, 4.3) | ▲ destravada | — | 3 → 4 | não |
| R-30.0 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 3 → 4 | não |
| R-12.0 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 5 | 0 → 1 | não |
| C-CENTRAL-10 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 3 → 4 | não |
| V-2.4.2 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 2 | 0 → 1 | não |
| V-2.4.4 | dep. cruzada [XRX] | dep. cruzada [XRX] | = | 3 | 0 → 1 | não |
| D-1.15 | atualização editorial [ATT] | atualização editorial [ATT] | = | 4 | 0 → 1 | sim |
| D-1.19 | atualização editorial [ATT] | **validado c/ ajustes** | ▲ destravada | — | 0 → 1 | sim |
| D-1.23 | dep. cruzada [XRX] | atualização editorial [ATT] | ↔ reclassificada | 2 | 0 → 1 | não |
| D-1.24 | atualização editorial [ATT] | atualização editorial [ATT] | = | 2 | 0 → 1 | sim |

`bloqueio_superado: sim` com a mesma tag (C-CENTRAL-05, V-CCA.2.3, V-CCA.3.1, D-1.15, D-1.24) quer dizer que o bloqueio anterior foi vencido e a rotina parou num passo posterior.

---

## 3. Os 10 itens de conferência

| # | Item | Resultado |
|---|---|---|
| 1 | Protocolo após navegação (17 rotinas) | **FALHOU (parcial)**: 6 OK, 1 `[XRX]` correto, 9 falsos "já aberto", 1 descartado pela Camada 4 |
| 2 | "A aba X" fora da Home | **OK** |
| 3 | R-37.1 P3 **Visualizar** ≠ rodapé | **OK** |
| 4 | M-19.0/M-20.0 sem bloqueio "Pessoa jurídica" | **OK** |
| 5 | M-58.0 → Importações de arquivos; R-1.5 → Históricos | **M-58.0 OK · R-1.5 FALHOU** (falha técnica, 4.2) |
| 6 | C-ATOS-01/05 mantêm a cura para Natureza | **OK** |
| 7 | Nenhum `contexto_catalogo_nivel1` com `#/inicio` nos regenerados | **OK** |
| 8 | Filtrar em `#/ficha`, `#/livro`, `#/comunicacaoCoaf` | **Continua desabilitado**: causa não é sessão vencida nem carimbo (3.8) |
| 9 | Caixa: D-1.19, D-1.15, D-1.23, D-1.24 | **OK na navegação · cauda com ressalva** (D-1.23/D-1.24) |
| 10 | Rotas da auditoria anterior descartadas | **OK** (3 descartes; V-2.4.2/V-2.4.4 não precisavam) |

### 3.1. Protocolo após navegação
O passo 1 demarcou o caminho de menu em todas as 17 rotinas. Desfecho do `openPresupposedRecord`, lido em `contexto_pressuposto`:

- **Aberto de verdade, `#/protocolo/alterar/2085`** (via **Notas > Consultas > Protocolos**, Escrevente + **Mês de recepção** = Outubro, Filtrar → 2 linhas, ação **Alterar**, nada gravado): **R-37.1, C-CENTRAL-09, C-CENTRAL-11, R-13.0, R-14.0, V-6.2.1**. O passo 2 em diante foi medido na tela do protocolo. Os `[ATT]` resultantes (C-CENTRAL-09 "Município", C-CENTRAL-11 "Dados do Ato / Retificação", R-13.0 "Cifrão ($)", V-6.2.1 "Formulário de Segurança / Traslado") agora são defasagens lidas na tela real. A regressão de V-6.2.1 vem disso: antes a rotina era validada sem um protocolo aberto.
- **Não aberto → `[XRX]` citando D-3.19:** **C-CENTRAL-05**. Neste worker, nenhuma opção de **Escrevente** foi lida ("sem escrevente"), e o Filtrar ficou desabilitado com *"Você não tem permissão para ver protocolos de todos escreventes e seu usuário não é um usuário escrevente"* em Novembro, Outubro e Setembro. O `[XRX]` lista D-3.19, D-3.23 e D-3.22. Nos outros workers o mesmo select trouxe "Erik Marques": a leitura das opções é intermitente (backlog 5.4).
- **FALSO "já aberto" em `#/protocolo/cadastrar`:** **C-GERAL-01, C-GERAL-02, C-GERAL-03, C-GERAL-06, C-GERAL-07, C-FIN-09, C-CERT-02, C-ATOS-02, R-9.0**. Log: `[Registro Pressuposto] ✓ Passo 1 (...): a sessão já estava na tela de um protocolo -> #/protocolo/cadastrar`. A rota esperada era `#/protocolo/alterar/<id>`. Os passos seguintes foram medidos num formulário de **novo** protocolo vazio. Os `[ATT]` dessas rotinas (C-GERAL-02 e C-GERAL-03 "Partes", C-GERAL-07 "Bens / Imóveis", C-ATOS-02 "Atos do Protocolo", R-9.0 "X (Excluir)"...) **não são evidência válida**. Causa na seção 4.1.
- **Descartado antes de abrir:** **D-3.24**. A Camada 3 levou "Notas > Consultas > Consulta Avançada de Protocolos" → **Notas > Consultas > Protocolos** (`#/protocolo`). Em seguida a Camada 4 procurou "Duplicar Protocolo", "Imóveis" e "Minuta" **na listagem**, onde esses alvos não existem porque só aparecem com o protocolo aberto. A cura foi descartada e a rotina terminou `[ATT]` no passo 1. A Camada 4 não considera o `after_navigation` (backlog 5.3).

### 3.2. "A aba X" fora da Home
Log `"a aba X" fora da tela inicial é aba da tela aberta, não tela do menu` em **C-CENTRAL-01** (Informações Adicionais), **C-CENTRAL-06** (Imóveis), **C-SELO-09** (Consulta) e **C-ATOS-05** (Participações Permitidas / Papéis de Partes). Em **C-CENTRAL-14** apareceu `há um registro pressuposto aberto: o rótulo é card/aba do registro` (Integração Externa / ONR - SAEC). **Nenhuma** navegação de menu da Camada 2 ocorreu no lote. **R-37.1 P2** mediu **Documentos / Anexos** em `#/protocolo/alterar/2085`. Antes, a cura levava a **Configurações > Cadastros auxiliares > Tipo de documento**. C-ATOS-03 parou no passo 1 (caminho `Notas > Pesquisa de Atos / Procurações` inexistente) e não chegou à Camada 2. C-CENTRAL-05 parou na listagem (3.1).

### 3.3. R-37.1 P3
**Visualizar** ficou `blocked`/`clean` em `#/protocolo/alterar/2085` e não foi medido como *"Saiba as novidades dessa versão!"*. A rotina passou a `[DDD]`: a grade de documentos (Arquivo, Tipo, Envia signo?, Envia RI?, Tamanho) tem 0 linhas, não há botão Adicionar e nenhuma rotina do KB cria esses registros.

### 3.4. M-19.0 / M-20.0
O passo 1 pousou em **Administração > Cadastro de Pessoas Jurídicas** (`#/pessoaJuridica` e `#/pessoaJuridica/cadastrar` + **Adicionar** em `passo-01-b`), com confiança 84% e sem cobrar a aba "Pessoa jurídica". O `[ATT]` restante fica no passo 2: **Status** (M-19.0; a tela tem **Ativo**/**Inativo**) e **Dados da Empresa** (M-20.0; a tela não tem essa aba). São defasagens editoriais reais.

### 3.5. M-58.0 e R-1.5
- **M-58.0:** **Administração > Importações de arquivos** (`#/importacaoRecolhimetoExterno`), conf. 90%, **sem cauda**. Rota anterior `Configurações > Parametrizações` descartada (item 10). Passou a `[DDD]` no passo 2: grade vazia (Descrição, Data, Especialidade, Status), com o botão **Novo arquivo** presente e o auto-seed desligado.
- **R-1.5:** a equivalência `Administração > Logs e Histórico` → **Históricos** foi aplicada (conf. 90%). Nas duas tentativas, a rotina terminou em `falha_tecnica` no passo 2 com *"o item 'Históricos' existe na árvore, mas a cascata de submenus não pôde ser aberta e mantida após 3 tentativas"*. A Camada 4 ("Dashboard") nem chegou a rodar. O `-revisado.md` de 27/11 ficou intacto. Causa na seção 4.2.

### 3.6. C-ATOS-01/05
Os dois mantêm **Configurações > Cadastros auxiliares > Natureza** (`#/natureza`, conf. 90%); a Camada 4 deu `no_targets` ou coerente. C-ATOS-05 abriu `#/natureza/alterar/53` e terminou `[XRX]` no passo 3 (grade **Perfil de partes** vazia; provedores M-44.0 e V-3.4.1). C-ATOS-01 terminou `[ATT]` no passo 2: o registro **Divórcio Direto S/ Imóvel** não existe na grade. Trata-se de valor de dado, não de controle (backlog 5.6).

### 3.7. Catálogo de Telas na Home
Nenhum dos 47 relatórios regenerados tem `contexto_catalogo_nivel1` com `rota: '#/inicio'`. Os que têm o bloco apontam a tela real: `#/protocolo/cadastrar` (os 7 falsos "já aberto"), `#/natureza` e `#/pessoaJuridica`. O R-1.5 (relatório antigo) e **94 outros relatórios fora deste lote** ainda carregam `#/inicio`, num total de 95 no repositório (backlog 5.7).

### 3.8. Diagnóstico do Filtrar por rota

| Rota | Rotinas | Filtrar (texto literal do `title`/tooltip) | Campos lidos / tentativa | Habilitou? |
|---|---|---|---|---|
| `#/ficha` | C-FIRMA-04, M-9.2, M-9.3, V-CCA.2.1, V-CCA.2.2, V-CCA.2.3, V-CCA.3.1, V-CCA.3.2 | *"Período de pesquisa inválido"* (Imprimir: *"Realize uma busca com resultados para imprimir"*) | Pré-filtro `wide_period` digitou **Período de digitação** = 01/01/2000 e **Período de digitação a (até)** = 30/11/2026 (V-CCA.2.2, V-CCA.2.3, V-CCA.3.2) | **Não** |
| `#/comunicacaoCoaf` | R-12.0, C-CENTRAL-01, C-CENTRAL-10 | *"Período de pesquisa inválido"* (Comunicar: *"Não há protocolos para comunicar"*) | `wide_period`: **Período do ato** = 01/01/2000 e **Período do ato a (até)** = 30/11/2026 (R-12.0, C-CENTRAL-01) | **Não** |
| `#/livro` | C-LIVRO-01, C-LIVRO-02, R-30.0 | *"Preencha ao menos um dos campos obrigatórios para efetuar a busca"* | O pré-filtro **não rodou**: nenhum passo escolhe item da listagem, e os campos obrigatórios não foram lidos | **Não** (não testado) |
| `#/orcamento` (extra) | V-2.4.2, V-2.4.4 | *"Período de pesquisa inválido"* | O pré-filtro não rodou | **Não** (não testado) |
| `#/protocolo` (referência) | rotinas da 3.1 | sem Escrevente: *"Você não tem permissão para ver protocolos de todos escreventes e seu usuário não é um usuário escrevente"*; *"Selecione um escrevente e preencha ao menos um dos filtros obrigatórios"* | Escrevente + **Mês de recepção** | **Sim** (2 linhas), com Escrevente |

**Leitura:** as duas suspeitas do §5.1-1a da Fase 5 não se sustentam. (a) **Sessão vencida no cliente:** no mesmo lote e com as mesmas sessões, `#/protocolo` filtrou e abriu registro, e o resumo registra só 2 logins e 42 resets leves. (b) **Seletor do carimbo:** o `wide_period` localizou e preencheu os dois campos de período pelo rótulo, ou seja, o carimbo achou os nós. Mesmo com o par De/Até preenchido, o tooltip segue *"Período de pesquisa inválido"*. Restam duas hipóteses, ainda **não testadas**: **(i)** a tela limita a amplitude do período e rejeita 26 anos; **(ii)** a máscara não propagou o valor ao modelo Angular, mesmo com a digitação real da ADR-029. Para separar as duas, basta um teste somente leitura com um intervalo curto (ex.: os últimos 30 dias). Esse teste fica no backlog 5.5; o motor não foi alterado.

### 3.9. Orion Caixa
- **D-1.19:** `Administração > Controle de Caixa > Abertura de Caixa` → **Administração > Controle de caixa > Abertura** (conf. 88%). Campos curados por sinônimo real: **Valor Inicial** → **Valor em dinheiro** e **Valor em Cheques** → **Valor em cheque**. **Abrir Caixa** foi demarcado e não acionado (dry-run). Resultado: **`validado_com_ajustes`** (antes `[ATT]`).
- **D-1.15:** `Relatórios > Relatório de Caixa` → **Relatórios > Caixa** (conf. 88%). **Período de Consulta** → **Período**. Bloqueio `[ATT]` no passo 4: **Usuário** e **Especialidade** não existem na tela (defasagem real).
- **D-1.23 / D-1.24:** `Administração > Menu de Pagamentos > Certidões e Serviços|Notas` → **Administração > Pagamentos** (`#/pagamentoGeral/cadastrar`, conf. 88%). Ressalva: o log `[Cauda de Menu]` diz *"a tela não tem a aba/seção 'X' ... (nenhuma aba ou seção lida)"*, mas a multi-demarcação gravou em `passo-01-b` o **mesmo** nó para as duas caudas: `<a>` **"Notas - Certidões e serviços"** (949,99, 476×26, papel `form_input`, provavelmente o seletor de especialidade). O texto de cada cauda está contido nesse rótulo, mas o nó não é aba. As duas rotinas terminaram `[ATT]` no passo 2 (**Localizar Certidão** / **Localizar Protocolo** inexistentes), com texto original. Backlog 5.8.

### 3.10. Rotas da auditoria anterior descartadas
```
[M-58.0] [Reauditoria] ↺ Rota da auditoria anterior "Configurações > Parametrizações" ignorada: o resolvedor canônico atual leva "Administração > Parâmetros > Importação de arquivos" a "Administração > Importações de arquivos", que existe na árvore lida agora.
[M-58.0] [Reauditoria] ↺ Rota da auditoria anterior "Configurações > Parametrizações" ignorada: o resolvedor canônico atual leva "Notas > Cadastros auxiliares > Importação de arquivos" a "Administração > Importações de arquivos", que existe na árvore lida agora.
[D-1.23] [Reauditoria] ↺ Rota da auditoria anterior "Administração > Consultas > Certidões e serviços" ignorada: o resolvedor canônico atual leva "Administração > Menu de Pagamentos > Certidões e Serviços" a "Administração > Pagamentos", que existe na árvore lida agora.
```
**V-2.4.2 / V-2.4.4:** não houve descarte porque não era preciso. A rota gravada em 27/11 já era `Notas > Consultas > Orçamentos`, igual à canônica atual, e foi reconfirmada ao vivo (95%). As duas seguem `[XRX]` por grade vazia em `#/orcamento` (Filtrar: *"Período de pesquisa inválido"*). D-1.15, D-1.19 e D-1.24 não tinham rota anterior de menu.

---

## 4. Defeitos novos (registrados, não corrigidos)

### 4.1. "Registro já aberto" aceita o formulário de criação (item 1)
Dois fatos se somam:
1. **A cura `Notas > Protocolo` → "Notas > Protocolos" (90%) aciona `<a> "Novo protocolo"`** (x=503, y=67, 183×21), que leva a `#/protocolo/cadastrar`. O catálogo 06.05.02 não tem `Notas > Protocolos`, só **Notas > Novo protocolo** e **Notas > Consultas > Protocolos**. A listagem real é clicada como `<a> "Protocolos"` em outra posição (x=686, y=212). A cura já existia em 27/11, mas antes era inofensiva.
2. **`isProtocolRecordHash` aceita `#/protocolo/cadastrar`** ([presupposed-record.ts:105-106](../src/presupposed-record.ts)), e `openPresupposedRecord` devolve `alreadyOpen` logo na entrada ([presupposed-record.ts:291](../src/presupposed-record.ts)). O teste `fase5-presupposed-record.test.ts:87` aceita `#/protocolo/cadastrar/123`, mas não fixa o caso sem id. Para `mode: 'existing'`, o formulário de criação sem id não deveria contar como protocolo aberto.

Impacto: 9 rotinas foram medidas num formulário vazio (3.1). O desfecho delas não deve ser tratado como evidência editorial até uma nova reauditoria.

### 4.2. Raiz-folha sem cascata vira falha técnica (item 5, R-1.5)
`openCascadeWithPointer` ([menu-path.ts:879-896](../src/menu-path.ts)) supõe pelo menos 2 níveis. Com um único seletor, `rects[1]` não existe, a raiz é clicada até 3 vezes por tentativa e, depois de 3 tentativas, `navigateMenuPath` devolve `menuPathOpenFailed` ([menu-path.ts:1188-1195](../src/menu-path.ts)). A ADR-043 §2.7 passou a aceitar raiz-folha em `chooseMenuItem`, mas o abridor de cascata não acompanhou. Todo destino de profundidade 1 (hoje **Históricos**) cai em `falha_tecnica`.

### 4.3. Camada 3 reescreve rótulo de botão com `>` como caminho de menu (C-LIVRO-02)
O passo 3, *"Selecione o livro e clique no botão **Ações > Reabrir Livro Notarial / Cancelar Encerramento**"*, foi lido como caminho de menu. A Camada 3 (`closed_semantic`, 84%) levou-o a **Administração > Controle de Livros**, e a Trava de Evidência **substituiu o negrito**. O relatório agora diz *"clique no botão **Administração > Controle de Livros**"*. Como os passos 4 a 7 eram sem alvo, a rotina saiu `validado_com_ajustes` com a grade de `#/livro` vazia (nenhum livro `ENCERRADO`). É uma **falsa validação** e uma alteração indevida de texto (ADR-017). Por decisão do PO, a versão regenerada foi **descartada**: o `-revisado.md` `[XRX]` de 24/11 (com `passo-01.webp`) voltou ao disco e foi ressincronizado no Supabase (`dependencia_cruzada_rotina`, `['XRX']`, 1 print), e a pasta sem tag criada na execução foi removida. As `.webp` da execução descartada continuam no Storage sem referência. O guia `docs/RELATORIO_TRIAGEM_FASES_2_E_3.md` foi regenerado e voltou às 17 validadas da Fase 3.

---

## 5. Backlog residual

1. **(4.1)** Exigir id em `isProtocolRecordHash` para `mode: 'existing'` (ou rota de edição/consulta) e revisar a cura `Notas > Protocolo` → **Notas > Novo protocolo**. Reauditar depois: C-GERAL-01/02/03/06/07, C-FIN-09, C-CERT-02, C-ATOS-02, R-9.0.
2. **(4.2)** Ramo de profundidade 1 em `openCascadeWithPointer` (clique direto na raiz-folha, sem cascata). Reauditar R-1.5.
3. **(3.1, D-3.24)** A Camada 4 deve ignorar os alvos dos passos que dependem do registro aberto em `after_navigation`.
4. **(3.1, C-CENTRAL-05)** A leitura das opções de **Escrevente** às vezes volta vazia (corrida de carga do select). Esperar as opções antes de cair em "sem escrevente".
5. **(3.8)** Filtrar com *"Período de pesquisa inválido"* em `#/ficha`, `#/comunicacaoCoaf` e `#/orcamento`: fazer um teste somente leitura com intervalo curto para separar limite de amplitude de máscara/modelo. Em `#/livro`, ler os campos obrigatórios (o pré-filtro não rodou).
6. **(3.6)** C-ATOS-01 passo 2: o registro **Divórcio Direto S/ Imóvel** ausente na grade é valor de dado e deveria seguir a regra de grade/registro (`[XRX]`/`[DDD]`), não `[ATT]`.
7. **(3.7)** Reauditar os 95 relatórios antigos com `contexto_catalogo_nivel1` em `#/inicio`, ou limpar o bloco offline.
8. **(3.9)** Cauda de menu no Orion Caixa: um nó `form_input` que contém o texto da cauda não deveria ser demarcado como cauda depois do aviso de "aba não encontrada", e duas caudas distintas não deveriam cair no mesmo nó.
9. **(4.3)** Excluir da Camada 3 os negritos precedidos de *"botão"* ou cujo primeiro segmento não é raiz de menu (**Ações**). Reauditar C-LIVRO-02.
10. **V-6.2.1:** revisão humana da regressão. A rotina agora é lida dentro de um protocolo real, e **Formulário de Segurança / Traslado** não existe ali.

### 5.1. Neutralidade
Nenhum texto regenerado traz o menu do usuário com o nome real: a raiz segue **`Olá, [usuário]`**. O login da conta continua nos campos que o motor já gerava (`sessao_usuario` e *"A conta … é um perfil administrativo pleno"*), item que a ADR-043 §1 deixou fora por decisão do PO. Este relatório não cita o login.
