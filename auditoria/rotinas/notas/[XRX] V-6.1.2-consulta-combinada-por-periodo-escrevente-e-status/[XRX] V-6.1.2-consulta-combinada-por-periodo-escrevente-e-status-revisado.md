---
id: V-6.1.2
titulo: 'Consulta Combinada por Período, Escrevente e Status no Índice de Escrituras'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'D-3.8', 'V-3.1.1']
  prints_geradas: 5
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 5
      alvos_ausentes: ['Enter']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 5
        alvo_documentado: 'Enter'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 5, a tela está sem dados (grade com 12 coluna(s) visível(is) (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro) e 0 linhas de dados; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios)). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas; V-3.1.1 — Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo.

#### Descrição:
A consulta no **Índice de Escrituras e Procurações** permite cruzamento analítico de múltiplos parâmetros operacionais. O escrevente ou gestor do cartório pode delimitar intervalos de datas de lavratura (data de emissão do recibo), filtrar a produção individual por escrevente e segregar atos por estágio de tramitação, obtendo ao final da listagem a contagem exata dos atos praticados através de um totalizador automático.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
3. Executar antes a rotina V-3.1.1 (Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina V-6.1.2.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.8**, **V-3.1.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acessar o menu superior **Notas > Consultas > Índice de escrituras e procurações**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Índice de escrituras e procurações**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
2. Configurar o período de lavratura do ato notarial:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] As opções **Data do recibo**, **Data Inicial**, **Data Final**, **Regra de Validação:** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
   * No campo de intervalo da **Data do recibo**, preencher a **Data Inicial** e a **Data Final**.
   * **Regra de Validação:** É mandatório preencher ambas as datas de forma consistente. Se a data final for deixada em branco, o sistema não liberará a aplicação do filtro nem retornará registros ao teclar Enter.
3. No campo de seleção de **Escrevente**, selecionar o nome do colaborador/escrevente cuja produção deseja consultar.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
4. No campo de critério **Status**, selecionar a situação desejada:
   [aqui vai a print "passo-04.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
   * Selecionar a opção **Lavrado** para restringir a listagem aos atos concluídos e assinados, excluindo automaticamente minutas em elaboração ou protocolos abertos.
5. Clicar no botão **Filtrar** (ou pressionar a tecla **Enter**).
   [aqui vai a print "passo-05.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Enter"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Status, Recibo, Data de recepção, Data recibo, Livro).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Enter"
6. Percorrer a grade de resultados apresentada na tela.
7. Rolar até a parte inferior da grade para conferir o **Totalizador**, que exibirá o quantitativo exato de atos lavrados no período selecionado para o escrevente filtrado.

* **Regra de Validação: É mandatório preencher ambas as datas de forma consistente. Se a data final for deixada em branco, o sistema não liberará a aplicação do filtro nem retornará registros ao teclar Enter.**
* **Observação: A consistência temporal (data inicial e final) é uma regra de integridade do sistema que previne sobrecargas no banco de dados.**
* **Observação: O totalizador no rodapé serve como instrumento ágil para prestação de contas, estatísticas correcionais e controle interno de produtividade.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
