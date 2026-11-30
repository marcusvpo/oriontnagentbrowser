---
id: V-3.2.6
titulo: 'Lançamento de Outros Serviços e Valores Extranotariais'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['V-1.1.2', 'V-3.2.7', 'D-3.51']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Certidões diversas']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: V-1.1.2 — Inclusão de Valores Extranotariais e Outros Serviços no Orçamento Rápido; V-3.2.7 — Cadastro Rápido de Novos Itens e Serviços Extranotariais; D-3.51 — Fazer Lançamento de Depósito Prévio.

#### Descrição:
Demonstra o lançamento de serviços extranotariais e despesas acessórias (como certidões diversas, diligências externas, autenticações e reconhecimentos) na aba de custas do protocolo, controlando valores unitários, quantidades e itens com travas de tabela fixa, além de detalhar os totalizadores gerais do ato.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina V-1.1.2 (Inclusão de Valores Extranotariais e Outros Serviços no Orçamento Rápido) para criar o registro necessário.
2. Executar antes a rotina V-3.2.7 (Cadastro Rápido de Novos Itens e Serviços Extranotariais) para criar o registro necessário.
3. Executar antes a rotina D-3.51 (Fazer Lançamento de Depósito Prévio) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-3.2.6.

* **Rotinas pré-requisito (executar antes):** **V-1.1.2**, **V-3.2.7**, **D-3.51**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No card de **Custas** do protocolo, localize a seção de **Outros Serviços / Valores Extranotariais**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
2. No campo de descrição, clique e selecione o serviço desejado a partir da lista de itens cadastrados (ex.: **Certidões diversas**).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Certidões diversas] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. No campo **Valor Unitário**, digite o valor correspondente a cada unidade do serviço (caso não seja um item de valor fixo/tabelado).
4. No campo **Quantidade**, informe a quantidade de serviços prestados. O sistema multiplicará automaticamente o **Valor Unitário** pela **Quantidade** para compor o total da linha.
5. Para adicionar outros serviços adicionais:
   * Clique no botão **+** (Adicionar Linha).
   * Selecione o próximo item (ex.: **Diligência** ou **Autenticação**).
   * Se selecionar um item tabelado/fixo (como **Autenticação**), observe que o campo de valor unitário permanecerá bloqueado com o valor oficial parametrizado, permitindo alterar apenas o campo **Quantidade**.
6. Para remover uma linha lançada, clique no botão **X** no final da respectiva linha.
7. Analise no rodapé da tela os totalizadores consolidados:
   * **Total do Ato Notarial:** Emolumentos exclusivos do ato notarial.
   * **Total do Registro de Imóveis:** Despesas destinadas ao Registro de Imóveis.
   * **Total do ITBI:** Imposto municipal de transmissão calculado.
   * **Total de Outros Serviços:** Somatório de todas as linhas de despesas extranotariais.
   * **Despesa Total / Total Geral:** Somatório de todos os blocos acima.

* **Total do Ato Notarial: Emolumentos exclusivos do ato notarial.**
* **Total do Registro de Imóveis: Despesas destinadas ao Registro de Imóveis.**
* **Total do ITBI: Imposto municipal de transmissão calculado.**
* **Total de Outros Serviços: Somatório de todas as linhas de despesas extranotariais.**
* **Despesa Total / Total Geral: Somatório de todos os blocos acima.**
* **Observação: O bloqueio do valor unitário em itens tabelados garante total conformidade com a tabela de custas vigente e impede lançamentos indevidos por erro de digitação.**
* **Dica / Caso Real do 0800: Na busca de atos no índice notarial, utilize o curinga `%` entre os nomes para localizar registros mesmo com variações ortográficas históricas de prenomes e sobrenomes.**
