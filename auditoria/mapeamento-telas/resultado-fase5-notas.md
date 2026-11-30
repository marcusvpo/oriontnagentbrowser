# Resultado da Fase 5: módulo `notas` (166 rotinas)

> **Execução:** 2026-11-26 23:02 → 2026-11-27 04:40 (passada direta) + 2026-11-27 11:00 → 15:30 (2ª rodada: protocolo pressuposto aberto) · **Ambiente:** Produtos (OpenVPN Siplan, host `10.0.3.x`) · **Conta:** perfil pleno  
> **Flags de todos os lotes:** `--concurrency 3 --dry-run-mutations --headless --visual-mode defer`, write-through Supabase ligado (209 + 64 sincronizações, 0 erros)  
> **Estratégia:** passada direta, sem calibragem por fase. O motor só mudou diante de erro grosseiro e bem solucionável (seção 4, ADR-042).

---

## 1. Resumo

| Indicador | Valor |
|---|---|
| Rotinas da Fase 5 | **166** (166 pastas em `auditoria/rotinas/notas/`, 0 faltantes, 0 duplicadas) |
| `falha_tecnica` | **0** (3 transitórias na 2ª rodada, resolvidas no retry) |
| Validadas (`com_ajustes` + `inalterado`) | **18** (12 + 6), antes 13 |
| `[ATT]` | **101**, antes 59 (40 agora medidos na tela real de um protocolo aberto) |
| `[DDD]` | **4** (2 pré-triadas sem navegador + 2 de grade vazia) |
| `[XRX]` | **43**, antes 90 (0 por protocolo pressuposto indisponível) |
| `[CCC]` / multi-tags | **0** / **0** |
| Prints `passo-NN*.png` (não versionadas) | **378** |
| Verificação geométrica (8 invariantes) | **0 discrepâncias** em todos os lotes e no `--all` |

A maior parte das rotinas de notas começa **dentro** de um protocolo já gravado. Na passada direta nenhum protocolo pôde ser aberto e 48 rotinas saíram `[XRX]`. Na 2ª rodada o motor abre um protocolo existente em leitura (**Escrevente** + **Mês de recepção** em **Notas > Consultas > Protocolos**, seção 4.3). Com isso, 50 rotinas foram auditadas na tela real do protocolo: 6 validadas, 40 `[ATT]` com o alvo medido ausente na tela real (defasagem editorial comprovada, não mais pressuposta) e 4 `[XRX]` por grade vazia ou outro objeto. Nenhuma rotina ficou com `contexto_pressuposto.aberto: false`.

---

## 2. Placar da Fase 5

### 2.1. Por produto do Portal

| Produto | Rotinas | Com ajustes | Inalterado | `[ATT]` | `[DDD]` | `[XRX]` | Prints |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Orion TN** | 161 | 12 | 6 | 98 | 2 | 43 | 374 |
| **Orion Caixa** (D-1.24, R-28.0, D-3.52) | 3 | 0 | 0 | 3 | 0 | 0 | 4 |
| **Pré-triagem `[DDD]`** (D-3.8, V-7.4.3) | 2 | 0 | 0 | 0 | 2 | 0 | 0 |
| **Total** | **166** | **12** | **6** | **101** | **4** | **43** | **378** |

### 2.2. Por lote (resultado de cada execução)

| Lote | Rotinas | Resultado | Duração |
|---|---:|---|---:|
| Pré-triagem | 2 | 2 `[DDD]` (scanner de alta produção; impressora/serviço local/diálogo do Windows) | sem navegador |
| 1 (C-ATOS, C-MINUTA, D-3.1–D-3.25) | 23 | 21 `[ATT]`, 2 `[XRX]`, resultado que motivou as correções da seção 4 | 27 min |
| 1 (reexecução após a correção) | 20 | 14 `[ATT]`, 6 `[XRX]` (+ D-3.12, D-3.19, D-3.20 no teste ao vivo) | 25 min |
| 2 (D-3.26–D-3.71) | 23 | 16 `[XRX]`, 7 `[ATT]` | 34 min |
| 3 (D-3.74–R-1.2) | 23 | 4 com ajustes, 8 `[ATT]`, 11 `[XRX]` | 48 min |
| 4 (R-1.3–V-3.2.3) | 23 | 2 com ajustes, 1 inalterado, 9 `[ATT]`, 11 `[XRX]` | 34 min |
| 5 (V-3.2.4–V-4.3.5) | 23 | 1 inalterado, 8 `[ATT]`, 12 `[XRX]`, 2 `[DDD]` | 22 min |
| 6 (V-4.3.6–V-7.0.1) | 23 | 3 com ajustes, 2 inalterados, 9 `[ATT]`, 9 `[XRX]` | 39 min |
| 7 (V-7.0.2–V-7.8.3) | 23 | 17 `[ATT]`, 6 `[XRX]` | 32 min |
| Orion Caixa | 3 | 3 `[ATT]` | 4 min |
| Retry (protocolo pressuposto) | 20 | 18 `[ATT]` → `[XRX]`; 2 `[ATT]` mantidos (V-6.2.4, V-7.6.1) | 37 min |
| **2ª rodada:** canário D-3.20 | 1 | `[XRX]` → `[ATT]` legítimo no passo 3 (protocolo aberto em `#/protocolo/alterar/<n>`, passos 1–2 validados) | 4 min |
| **2ª rodada:** reauditoria 1 | 25 | 1 com ajustes, 19 `[ATT]`, 4 `[XRX]`, 1 falha (D-3.30) | 44 min |
| **2ª rodada:** reauditoria 2 (+ D-3.30) | 27 | 3 com ajustes, 2 inalteradas, 19 `[ATT]`, 1 `[XRX]`, 2 falhas (V-7.0.2, D-3.30) | 2h15 |
| **2ª rodada:** retry | 3 | D-3.33 (moldura fora da tela corrigida), D-3.30 (`+` atrás do modal), V-7.0.2: 1 com ajustes, 2 `[ATT]`, 0 falhas | 22 min |
| **2ª rodada:** correções 4.4/4.5 | 11 | 7 + 4 rotinas: 8 `[ATT]` e 3 `[XRX]` legítimos (o passo 1 fica no protocolo aberto) | 30 min |

Os lotes rodaram em sequência (sessões `worker-N` compartilhadas). A 2ª rodada fez 1 login real porque a sessão salva estava vencida no cliente (seção 4.3).

### 2.3. Rotinas validadas e revisão não editorial

- **Com ajustes (12):** D-3.33, M-37.0, M-38.0, M-39.0, M-51.0, V-1.1.2, V-1.1.3, V-3.4.2, V-3.4.4, V-4.4.2, V-6.1.5, V-6.2.1.
- **Inalteradas (6):** R-34.0, V-3.4.3, V-5.1.5, V-6.1.3, V-6.2.2, V-7.0.5.
- Novas validadas na 2ª rodada, todas sobre o protocolo aberto: D-3.33, V-3.4.2, V-3.4.4, V-5.1.5, V-7.0.5.
- **`[DDD]` (4):** D-3.8 e V-7.4.3 (pré-triadas, protegidas pelo `hardware-registry`); V-4.2.4 e V-4.2.5 (grade vazia sem rotina provedora).
- **`[XRX]` (43):** grade vazia ou objeto (orçamento, ato, protocolo fora do passo pressuposto) criado em outra rotina; nenhuma pela regra 6a. Os pré-requisitos estão no `-revisado.md` de cada uma.
- **`[ATT]` (101):** 61 vêm da passada direta (caminho de menu sem equivalente, curas descartadas pela coerência pós-pouso, alvo inexistente). Os outros 40 foram medidos na tela real do protocolo aberto: são cards ou botões citados que a tela do Orion TN 6.0 não tem, como **Custas e Emolumentos**, **Gerar Recibo**, **Documentos Apresentados**, **Bloquear Protocolo** e **Histórico de Versões**. Nenhum texto do manual foi reescrito (Evidência Estrita).

---

## 3. Placar acumulado: Fases 1 a 5 (439 rotinas)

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
| **notas** | **166** | 0 | **12** | **6** | **101** | **4** | **43** | 0 | **378** |
| **Total** | **439** | **2** | **45** | **11** | **263** (+2 `[ATT][CCC]`) | **29** | **85** (+1 `[CCC][XRX]`) | 4 | **1068** |

Por tag individual (contagem das pastas, multi-tags incluídas): `[ATT]` 265 · `[CCC]` 4 · `[DDD]` 29 · `[XRX]` 86.

`verify-all-phase2-boxes.ts --all` mede **1059** prints (0 discrepâncias, 1059/1059 pares PNG+WebP), contra **1068** `.png` em disco. A diferença (9) são as prints legadas da PoC da Fase 1 (D-1.1 e C-ACESSO-01), sem telemetria `kb-telemetry/`.

---

## 4. Mudanças no motor (ADR-042)

| # | Achado | Correção | Efeito medido |
|---|---|---|---|
| 4.0 | Raio-X do Orion Caixa anexava `contexto_catalogo_nivel1` da tela 016 do Orion TN (achado da Fase 4) | `buildAttDiagnosis({ product })`: catálogo de telas só no Orion TN | 0 relatórios do Orion Caixa da Fase 5 com o contexto do Orion TN |
| 4.1 | `Notas > Orçamento > Orçamento Rápido` virava "aba de **Orçamentos**" (`[ATT]` falso no passo 1) | Regra 2a: folha final idêntica sob o prefixo real vence a chave de folha do agrupamento legado | D-3.12 abre **Notas > Orçamento rápido** (bloqueio legítimo no passo 2); D-3.19 abre **Notas > Novo protocolo** e valida os passos 1–3 |
| 4.2 | 26+ rotinas "Na tela do Protocolo aberto…" geravam `[ATT]` com Raio-X lido em `#/inicio` (afirmação falsa) | `presupposed-record.ts`: abre um protocolo existente só em leitura; sem ele, regra 6a → `[XRX]` com D-3.19; modo `new` abre o formulário de **Novo protocolo** | 48 `[ATT]` falsos viraram `[XRX]`; D-6.0 e V-3.1.2 medidos no formulário real |
| 4.3 | **2ª rodada.** O protocolo nunca abria, por três causas: (a) a sessão salva estava **vencida no cliente** (`max_session_time_webFirmas` = login + 999 min): a 1ª troca de Escrevente chamava `checkValidSession` do `session-util.js`, que apagava o token e ia para `#/login-a`; (b) o **Filtrar** exige **Escrevente + Mês** juntos; (c) o `agent-browser select` respondia "Done" com o seletor de atributo do carimbo sem alterar o select do Angular | (a) `isSessionActiveInPage` lê `max_session_time_<sigla>` e não reaproveita sessão vencida ou a menos de 10 min de vencer (refaz o login); (b) Escrevente × Mês, com o select de mês relocalizado depois de cada escrevente; (c) `findMonthSelect` usa `#id` | 50 rotinas abriram um protocolo existente em leitura (**Alterar**, linha *Em andamento*); nenhuma com `aberto: false` |
| 4.4 | Com o protocolo aberto, a Camada 2 tratava **Protocolo**/**Editor** do próprio passo pressuposto como tela citada e navegava para a listagem (`[ATT]` falso de "caminho de menu" em 7 rotinas) | No passo pressuposto com o registro aberto, as Camadas 2/3 ficam desligadas e o nome da entidade sai dos alvos (`stripPresupposedEntityTargets`, texto intacto) | C-MINUTA-02, V-3.2.1, V-4.1.1, V-4.4.1, V-5.1.1, V-7.5.1 e V-7.5.4 ficam no protocolo e bloqueiam em alvos reais |
| 4.5 | A regra 6 do classificador ("o manual trabalha sobre um protocolo que precisa existir antes") disparava com o protocolo aberto ao vivo | `ClassifyInput.presupposedOpened`: a regra 6 não vale para a entidade já aberta | D-6.0, V-4.1.1, V-5.1.1 e V-7.0.1: `[XRX]` → `[ATT]` medido |
| 4.6 | A auto-cura por `@ref` mediu um botão abaixo da dobra (moldura em y=1236 numa print de 900 px, D-3.33) e aceitou um `+` da página atrás do modal **Lista de Andamentos** (D-3.30) | `resolveHealedGeometry`: `scrollintoview` antes do `get box`, recusa de caixa fora do viewport e checagem `elementFromPoint` dentro do conteúdo do modal ativo | D-3.33 validada com ajustes; D-3.30 sem falha técnica; 0 discrepâncias |

Testes: `npm --prefix auditoria test` **392/392**, `typecheck` limpo. Nenhuma alteração de texto do manual, de geometria nem da Trava de Mutação.

---

## 5. Backlog para a Rodada Global de Sanitização Pós-Fase 5

### 5.1. Padrões recorrentes de `notas`
1. ~~**Abrir um protocolo existente**~~ **RESOLVIDO na 2ª rodada (seção 4.3):** Escrevente + Mês, sessão vencida no cliente e seletor `#id`; as 50 rotinas foram reauditadas. Desdobramentos: (a) o **Filtrar** desabilitado registrado em fases anteriores em `#/ficha`, `#/livro` e `#/comunicacaoCoaf` pode ter as mesmas causas (sessão vencida no cliente ou seletor do carimbo) e merece reauditoria; (b) V-4.4.1 bloqueia no negrito **Tab** (tecla, não controle): ruído de parser.
2. **Coerência pós-pouso × valor de dado (Camada 4):** C-ATOS-01/05 pousaram corretamente em **Configurações > Cadastros auxiliares > Natureza**, mas a cura foi descartada porque o passo seguinte cita em negrito um registro ("Divórcio Direto S/ Imóvel", "Inventário e Partilha"), não um controle. Excluir valores de dado (exemplos, registros de grade) dos alvos de coerência.
3. **Agrupamento genérico "Menu de":** `Administração > Menu de Pagamentos > Notas` e `Menu de Pagamentos > Notas` (D-1.24, D-3.52) não casam com **Administração > Pagamentos** do Orion Caixa.
4. **Equivalência explícita "Parâmetros*":** `Configurações > Parametrizações > Natureza de Ato` (D-3.47) foi para **Parametrizações**; o destino provável é **Cadastros auxiliares > Natureza**.
5. **Nome da tela como alvo no modo `new`:** "Estando na tela de **Novo Protocolo**" (V-6.2.4) e V-7.6.1 bloqueiam no próprio rótulo da tela, já aberta. Tratar como o produto ativo da ADR-041.
6. **Ícones sem texto do cabeçalho:** "**Sininho / Notificações**" (D-3.71) não é medido.
7. **Ranking de provedores por tokens:** na regra de grade vazia, `findProviders` chegou a listar D-3.8 (digitalização) como criadora de protocolo. Dar prioridade a `findObjectProviders` quando a entidade é um objeto conhecido.

### 5.2. Neutralidade e texto da evidência
8. **Nome real no menu do usuário:** 6 relatórios (4 caixa, 1 livros, 1 notas/D-3.52) trazem o item "Olá <nome> , seja bem-vindo!" na lista de menus lida. `neutralizeUserMenuText` precisa cobrir esse rótulo (ADR-037: sempre **Olá, [usuário]**).
9. **Login da conta no motivo do bloqueio:** o `rbac.ts` escreve *A conta "<login>" é um perfil administrativo pleno* em 192 relatórios de todas as fases (78 em notas). Neutralizar como **Olá, [usuário]**: é a conta de homologação, sem senha, mas identifica uma pessoa.
9b. **"Árvore de navegação real do Orion TN" em outros produtos:** a evidência de menu do Orion Caixa/Estoque cita o Orion TN. Usar `config.portalProduct`.

### 5.3. Herdados da Fase 4
10. **Orion Caixa: abreviações de folha:** `Abertura de Caixa` → **Abertura**, `Suprimento e Sangria` → **Suprimento**/**Sangria**, `Relatório de Caixa` → **Caixa** (árvore real de 47 itens em `/webCaixa`).
11. **Limiar de 87% da Camada 3 para `Relatórios`** (C-FIN-07).
12. **9 prints legadas da PoC da Fase 1** (D-1.1, C-ACESSO-01) fora da telemetria: diferença natural entre `verify --all` (1059) e o disco (1068).
