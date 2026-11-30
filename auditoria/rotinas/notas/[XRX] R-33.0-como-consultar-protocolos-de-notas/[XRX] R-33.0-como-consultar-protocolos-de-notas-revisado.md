---
id: R-33.0
titulo: 'Como Consultar Protocolos de Notas'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'D-3.8', 'V-3.1.1']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Consultar']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 2
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: sem_efeito
        - tipo: button
          rotulo: 'Mais filtros'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 3
        alvo_documentado: 'Consultar'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 10 coluna(s) visível(is) (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente) e 0 linhas de dados; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios), "Imprimir" (Realize uma busca com resultados antes de prosseguir com a impressão); pré-filtro automático tentado antes de declarar a grade vazia: o botão "Filtrar" está desabilitado ("Selecione um escrevente e preencha ao menos um dos filtros obrigatórios") mesmo com o filtro amplo; a grade permaneceu sem linhas). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas; V-3.1.1 — Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo.

#### Descrição:
A consulta de protocolos do módulo de Notas permite localizar rapidamente escrituras, procurações e testamentos através de filtros combinados, visualizando detalhes da parte, livro, folha e status do ato.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
3. Executar antes a rotina V-3.1.1 (Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina R-33.0.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.8**, **V-3.1.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o caminho: **Notas > Consultas > Protocolos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. Na tela de consulta, configure os filtros desejados para localizar o ato:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] As opções **Período:**, **Identificação:**, **Responsável:**, **Classificação:** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   * **Período:** Data do recibo ou data de recepção.
   * **Identificação:** Livro, Folha ou Número do protocolo.
   * **Responsável:** Escrevente.
   * **Classificação:** Natureza do ato ou Status (Em Andamento, Lavrado, etc.).
3. Clique no botão **Filtrar** (ou **Consultar**) para exibir os resultados encontrados na tela.
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Consultar"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Consultar"
4. Na listagem de protocolos encontrados, visualize o número, interessado, natureza, livro/folha e status.
5. Para abrir, visualizar ou editar o ato, clique sobre a linha do protocolo.
6. Se desejar imprimir uma listagem ou relatório dos protocolos consultados, clique no botão **Imprimir** e selecione o modelo.

* **Período: Data do recibo ou data de recepção.**
* **Identificação: Livro, Folha ou Número do protocolo.**
* **Responsável: Escrevente.**
* **Classificação: Natureza do ato ou Status (Em Andamento, Lavrado, etc.).**
* **Observação: Se o sistema informar ausência de modelo de impressão, solicite à administração da serventia a vinculação do relatório padrão.**
* **Dica / Caso Real do 0800: Ajuste o espaçamento entrelinhas para 1.15 e margens para 2.0 cm na configuração de página do traslado para eliminar páginas residuais e otimizar o consumo de folhas oficiais.**
