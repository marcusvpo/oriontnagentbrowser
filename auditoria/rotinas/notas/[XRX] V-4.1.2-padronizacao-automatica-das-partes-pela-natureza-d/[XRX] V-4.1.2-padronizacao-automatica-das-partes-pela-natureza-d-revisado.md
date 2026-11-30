---
id: V-4.1.2
titulo: 'Padronização Automática das Partes pela Natureza do Ato Notarial'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['M-44.0', 'V-3.4.1']
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Natureza do Ato']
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
> **Motivo Técnico:** No passo 1, a tela está sem dados (grade com 0 coluna(s) visível(is) () e 0 linhas de dados; mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: M-44.0 — Cadastrar Novo Perfil de Partes; V-3.4.1 — Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas.

#### Descrição:
Esclarece a relação entre a natureza jurídica do ato selecionada no protocolo e a nomenclatura/papel dos participantes exibidos nos cards. Essa vinculação automática assegura que as transmissões e comunicações estruturadas para as centrais notariais (como CENSEC, ONR, etc.) sejam geradas em estrita conformidade legal.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina M-44.0 (Cadastrar Novo Perfil de Partes) para criar o registro necessário.
2. Executar antes a rotina V-3.4.1 (Adição e Exclusão de Múltiplas Naturezas de Cálculo nas Custas) para criar o registro necessário.
3. Reexecutar a auditoria da rotina V-4.1.2.

* **Rotinas pré-requisito (executar antes):** **M-44.0**, **V-3.4.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Ao criar ou abrir um protocolo, verifique o campo **Natureza do Ato** na tela principal (ex.: Escritura de Doação, Compra e Venda, Divórcio, etc.).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Nenhum resultado encontrado para a pesquisa informada."; grade vazia ().
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Natureza do Ato] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Ao acessar a guia **Partes**, o sistema gera automaticamente os cards sugeridos com as nomenclaturas jurídicas adequadas:
   * **Compra e Venda:** Sugere inicialmente os cards como **Outorgante Vendedor** e **Outorgado Comprador**.
   * **Doação:** Sugere automaticamente os cards como **Doador** e **Donatário**.
   * **Divórcio / Separação:** Sugere **Cônjuge** e **Advogado**.
3. Expanda os cards clicando na seta lateral para proceder com o preenchimento da qualificação dentro da nomenclatura definida.

* **Compra e Venda: Sugere inicialmente os cards como **Outorgante Vendedor** e **Outorgado Comprador**.**
* **Doação: Sugere automaticamente os cards como **Doador** e **Donatário**.**
* **Divórcio / Separação: Sugere **Cônjuge** e **Advogado**.**
* **Observação: Essa correlação prévia impede inconsistências nos relatórios estatísticos e nas exportações de dados em formato XML/JSON para os órgãos fiscalizadores.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
