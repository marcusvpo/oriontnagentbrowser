# Resultado Final: módulos `comunicacao` e `geral` (32 rotinas) e fechamento do acervo (471/471)

> **Execução:** 2026-11-27 (passada direta) · **Ambiente:** Produtos (OpenVPN Siplan, host `10.0.3.x`) · **Conta:** perfil pleno  
> **Flags de todos os lotes:** `--concurrency 3 --dry-run-mutations --headless --visual-mode defer`, write-through Supabase ligado (36 sincronizações, 0 erros)  
> **Estratégia:** passada direta, sem calibragem por fase. O motor só mudou diante de 1 erro grosseiro e bem solucionável (seção 4; adendo da ADR-042). Nenhum texto do manual foi reescrito (Evidência Estrita).

---

## 1. Resumo

| Indicador | Valor |
|---|---|
| Rotinas desta etapa | **32** (3 `comunicacao` + 29 `geral`) |
| Acervo auditado | **471/471** pastas em `auditoria/rotinas/` (0 faltantes, 0 duplicadas) |
| `falha_tecnica` | **0** em todos os lotes (nenhum retry técnico necessário) |
| Validadas (`inalterado`) | **2** (R-6.0, V-2.2.1) |
| `[ATT]` / `[XRX]` / `[DDD]` / `[CCC][XRX]` | **22** / **6** / **1** / **1** |
| Prints `passo-NN*.png` desta etapa (não versionadas) | **74** |
| Verificação geométrica `--all` (8 invariantes) | **0 discrepâncias** em 1133 prints; **1133/1133** pares PNG+WebP |
| Testes / typecheck | **393/393** · `tsc --noEmit` limpo |

---

## 2. Placar desta etapa

### 2.1. Por lote

| Lote | Produto | Rotinas | Resultado | Duração |
|---|---|---:|---|---:|
| Pré-triagem `[DDD]` (`phase6-hardware-pretriage.ts`) | — | 1 | C-GERAL-09 `[DDD]` (Print Screen da estação, diálogo de erro real, 0800/N2 externo; sem caminho de menu) | sem navegador |
| A — `comunicacao` | Orion TN | 3 | 2 `[ATT]`, 1 `[XRX]` | 5 min |
| B1 — `geral` (C-GERAL-01…08, M-14.0…M-23.0) | Orion TN | 14 | 10 `[ATT]`, 3 `[XRX]`, 1 `[CCC][XRX]` | 26 min |
| B2 — `geral` (M-27.0…V-2.4.4) | Orion TN | 13 | 2 inalteradas, 9 `[ATT]`, 2 `[XRX]` | 18 min |
| C — Produto do Portal | **Orion Estoque** | 1 | R-24.0 `[ATT]` (tela real **Administração > Consumo manual** aberta; bloqueio legítimo no passo 3) | 6 min |
| Correção 4.1 (V-2.4.2, V-2.4.4) | Orion TN | 2 | `[XRX]` mantido, agora medido na tela certa (**Notas > Consultas > Orçamentos**) | 6 min |

**Triagem de produto:** só **R-24.0** é do Orion Estoque. M-14.3 e R-1.5 citam o Orion Estoque apenas na *Dica do 0800* e rodaram no Orion TN. Nenhuma das 32 é do Orion Caixa.  
**Pré-triagem `[DDD]`:** só **C-GERAL-09**. **R-37.0/R-37.1** (Cartflow) e **M-32.3** (assinatura SEFAZ) têm passos na tela do Orion TN e foram auditadas ao vivo. As três saíram `[ATT]`/`[XRX]` no ponto real, sem chegar ao serviço externo.

### 2.2. Por módulo

| Módulo | Rotinas | Inalterado | `[ATT]` | `[DDD]` | `[XRX]` | `[CCC][XRX]` | Prints |
|---|---:|---:|---:|---:|---:|---:|---:|
| comunicacao | 3 | 0 | 2 | 0 | 1 | 0 | 8 |
| geral | 29 | 2 | 20 | 1 | 5 | 1 | 66 |
| **Total** | **32** | **2** | **22** | **1** | **6** | **1** | **74** |

### 2.3. Detalhe por rotina

| Rotina | Tag | Ponto de parada |
|---|---|---|
| R-37.0 | `[ATT]` | P1: **Nova Coleta Cartflow** e o menu **Cartflow > Pedidos** não existem |
| R-37.1 | `[XRX]` | P4: **Aprovar Documento**; exige protocolo originado do Cartflow (D-3.19) |
| R-38.0 | `[ATT]` | P1: **Administração > Mural de Comunicados** não existe |
| C-GERAL-01 / 03 / 07 | `[ATT]` | P2: abas do protocolo (**Geral / Identificação**, **Partes**, **Bens / Imóveis**) medidas na listagem, sem protocolo aberto (backlog 1) |
| C-GERAL-02 / 08 | `[XRX]` | P2: protocolo precisa existir (D-3.19) |
| C-GERAL-04 | `[ATT]` | P3: **Situação / Status** do cartão de assinatura |
| C-GERAL-05 | `[ATT]` | P1: menu **Tabelas > Custas e Emolumentos** não existe |
| C-GERAL-06 | `[CCC][XRX]` | DOI (comunicação externa) + escritura pré-existente (R-8.0, C-ATOS-04) |
| C-GERAL-09 | `[DDD]` | pré-triagem sem navegador |
| M-14.0 | `[XRX]` | P2: grade vazia no Balcão (R-10.0, M-13.0, M-14.2) |
| M-14.3 | `[ATT]` | P1: **Balcão de firmas / Últimos serviços realizados** |
| M-19.0 / M-20.0 | `[ATT]` | P1: tela **Administração > Cadastro de Pessoas Jurídicas** aberta, cauda "Pessoa jurídica" tratada como aba (backlog 4) |
| M-21.0 | `[ATT]` | P2: **Situação** em **Administração > Controle de Livros** |
| M-23.0 | `[ATT]` | P3: **Pesquisar por descrição** |
| M-27.0 | `[ATT]` | P5: **Motivo do Impedimento**, **Número do Ofício / Processo Judicial** |
| M-29.0 | `[ATT]` | P1: **Firmas > Atendimento > Termo de comparecimento** não existe |
| M-29.2 | `[ATT]` | P1: **Gerar Termos em Lote** |
| M-32.1 / M-32.3 | `[ATT]` | P1: **Firmas > Comunicações > Gerar lote SEFAZ** não existe |
| M-58.0 | `[ATT]` | P1: cura para **Configurações > Parametrizações** sem a aba "Importação de arquivos" (backlog 3) |
| R-1.0 | `[ATT]` | P1: negrito "**Notas:**" lido como alvo (ruído de parser) |
| R-1.5 | `[ATT]` | P2: **Administração > Logs e Histórico**; a cura semântica para Auditoria de Selos foi recusada pela Coerência Pós-Pouso |
| R-1.7 | `[ATT]` | P1: ícone **Perfil / Suporte** sem texto |
| R-6.0, V-2.2.1 | inalterado | — |
| R-24.0 (Orion Estoque) | `[ATT]` | P3: **Sequência Inicial**, **Sequência Final**, **Status do Produto** ausentes no **Consumo manual** |
| V-2.4.2 / V-2.4.4 | `[XRX]` | P2/P3: consulta de orçamentos sem linhas; provedor V-2.2.1 |

---

## 3. Placar global acumulado: 471 rotinas

| Módulo | Rotinas | Sucesso | Com ajustes | Inalterado | `[ATT]` | `[DDD]` | `[XRX]` | `[CCC]` / multi | Prints |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| acesso | 10 | 1 | 0 | 0 | 8 | 1 | 0 | 0 | 23 |
| config | 40 | 0 | 12 | 0 | 18 | 10 | 0 | 0 | 118 |
| firmas | 36 | 0 | 6 | 2 | 16 | 3 | 9 | 0 | 117 |
| selos | 24 | 0 | 2 | 2 | 9 | 2 | 9 | 0 | 65 |
| livros | 20 | 0 | 0 | 0 | 14 | 0 | 6 | 0 | 35 |
| certidoes | 15 | 0 | 3 | 0 | 11 | 0 | 1 | 0 | 38 |
| centrais | 23 | 0 | 2 | 0 | 10 | 2 | 5 | `[CCC]` 1, `[ATT][CCC]` 2, `[CCC][XRX]` 1 | 63 |
| caixa | 105 | 1 | 8 | 1 | 76 | 7 | 12 | 0 | 231 |
| notas | 166 | 0 | 12 | 6 | 101 | 4 | 43 | 0 | 378 |
| **comunicacao** | **3** | 0 | 0 | 0 | **2** | 0 | **1** | 0 | **8** |
| **geral** | **29** | 0 | 0 | **2** | **20** | **1** | **5** | `[CCC][XRX]` **1** | **66** |
| **Total** | **471** | **2** | **45** | **13** | **285** (+2 `[ATT][CCC]`) | **30** | **91** (+2 `[CCC][XRX]`) | 5 | **1142** |

- **Validadas no total:** 60 (2 sucesso + 45 com ajustes + 13 inalteradas), 12,7% do acervo.
- **Por tag individual** (multi-tags incluídas, igual ao `verify --all`): `[ATT]` 287 · `[CCC]` 5 · `[DDD]` 30 · `[XRX]` 93 · pastas multi-tag 4 · `[!!!]` 0.
- `verify-all-phase2-boxes.ts --all` mede **1133** prints (0 discrepâncias, 1133/1133 pares PNG+WebP), contra **1142** `.png` em disco. A diferença (9) são as prints legadas da PoC da Fase 1 (D-1.1, C-ACESSO-01), sem telemetria.

---

## 4. Mudança no motor (adendo da ADR-042)

| # | Achado | Correção | Efeito medido |
|---|---|---|---|
| 4.1 | `Notas > Consulta > Orçamentos` (V-2.4.2, V-2.4.4): a regra 2a da Fase 5 afirmou *"Consulta" não existe sob "Notas"* e abriu a folha homônima **Notas > Orçamentos** (formulário com grade de itens). Mas o submenu **Consultas** existe. "Consulta" é palavra genérica e a chave de folha ficava vazia. | `resolveCanonicalMenuPath`: antes da regra 2a, um agrupamento que casa pelo radical completo com **um único submenu** real faz a descida seguir por ele. O caso da Fase 5 (agrupamento ≡ tela) não muda. | As 2 rotinas pousam em **Notas > Consultas > Orçamentos** (3 níveis) e os filtros do passo 2 (**Mês de Referência**, **Escrevente**, **Status**) são medidos. `[XRX]` legítimo (grade vazia, provedor V-2.2.1). D-3.12 e D-3.19 seguem pela regra 2a. |
| 4.2 | A memória de rota da ADR-025 reaproveitou a cura errada (*"Rota comprovada numa auditoria anterior"*, 95%) | Operacional: o relatório e a telemetria antigos das 2 rotinas foram movidos para backup antes da reexecução. Sem mudança de código (backlog 5). | 0 duplicatas; Supabase reescrito pelo write-through |

Teste novo em `adr029-menu-canonical-clusters-prefilter.test.ts`. Nenhuma mudança de texto do manual, de geometria ou da Trava de Mutação.

---

## 5. Ajustes prioritários para a Rodada Global de Sanitização

Ordem por impacto estimado (rotinas destraváveis). Os itens de `<login>` e `Olá <nome>` ficam fora deste backlog, por decisão do PO.

1. **Protocolo pressuposto com caminho de menu** (C-GERAL-01, 02, 03, 06, 07 e R-37.1): *"acesse **Notas** > **Protocolo** e abra o ato/protocolo..."* não dispara `detectPresupposedRecord`, que exige a ausência de `>`. Os passos seguintes são medidos na listagem e não num protocolo aberto (`[ATT]` em abas como **Partes** e **Bens / Imóveis**). Estender o detector a *"> Protocolo(s) e abra/localize o ..."*, usando o mesmo `openPresupposedRecord` da ADR-042.
2. **Camada 2 com "a aba X" depois do passo 1** (R-37.1 P2): *"Acesse a aba **Documentos / Anexos**"* virou navegação para **Configurações > Cadastros auxiliares > Tipo de documento**. O gatilho `aba` de `menu-implicit-nav.ts` deveria valer só na tela inicial, ou nunca com entidade pressuposta.
3. **Equivalências de folha com destino real conhecido:**
   - `Administração > Parâmetros > Importação de arquivos` (M-58.0) → **Administração > Importações de arquivos**, que existe. A equivalência genérica `Parâmetros → Parametrizações` vence hoje e deixa a cauda como aba.
   - `Firmas > Comunicações > Gerar lote SEFAZ` (M-32.1, M-32.3) → investigar sob **Administração > Comunicações**.
   - `Firmas > Atendimento > Termo de comparecimento` (M-29.0).
   - `Administração > Logs e Histórico` (R-1.5) → menu raiz **Históricos**.
4. **Cauda redundante com a folha alcançada** (M-19.0, M-20.0): `Firmas > Cadastro > Pessoa jurídica` → **Administração > Cadastro de Pessoas Jurídicas**, e a cauda "Pessoa jurídica" (mesma chave de folha da tela) é tratada como aba ausente, um `[ATT]` falso no P1. Descartar a cauda quando o `leafKey` dela é igual ao da folha alcançada.
5. **Memória de rota da ADR-025 sem invalidação:** uma cura comprovadamente errada se perpetua a 95%. Ignorar a cadeia anterior quando o resolvedor canônico atual chega a outra cadeia viva.
6. **Clique em link do rodapé como alvo** (R-37.1 P3): **Visualizar** foi aceito como *"Saiba as novidades dessa versão!"* (rodapé, 137×11). Exigir similaridade mínima de rótulo, ou excluir a zona do rodapé, na ação de clique.
7. **Contexto do Catálogo de Telas em `#/inicio` no próprio Orion TN:** 11 relatórios `[ATT]` desta etapa anexam a tela `016` (**Notas > Orçamento rápido**) ao Raio-X lido na Home, pelo mesmo hash compartilhado que a ADR-042 §2.3 resolveu fora do Orion TN. Não anexar `contexto_catalogo_nivel1` quando a rota é a Home.
8. **Ruído de parser e ícones sem texto:** negrito com dois-pontos ("**Notas:**", R-1.0), ícone **Perfil / Suporte** (R-1.7) e **Sininho** (herdado da Fase 5).
9. **Herdados das Fases 4–5, ainda abertos:** coerência pós-pouso × valor de dado (C-ATOS-01/05), agrupamento genérico "Menu de" no Orion Caixa, abreviações de folha do Orion Caixa, limiar de 87% da Camada 3 para `Relatórios`, *"árvore de navegação real do Orion TN"* citada na evidência de outros produtos, e a reauditoria do **Filtrar** desabilitado em `#/ficha`, `#/livro` e `#/comunicacaoCoaf`.
