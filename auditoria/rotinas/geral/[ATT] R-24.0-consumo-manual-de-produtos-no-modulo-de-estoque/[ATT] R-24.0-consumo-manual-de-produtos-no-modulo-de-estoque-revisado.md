---
id: R-24.0
titulo: 'Consumo Manual de Produtos no Módulo de Estoque'
modulo: geral
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Sequência Inicial', 'Sequência Final', 'Status do Produto']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Estoque > Administração > Consumo Manual'
        elemento_real: 'Administração > Consumo manual'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzhwqp8dxoqm1-3] | x=1034, y=88, 126x20'
      - passo: 3
        alvo_documentado: 'Sequência Inicial'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 3
        alvo_documentado: 'Sequência Final'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 3
        alvo_documentado: 'Status do Produto'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T21:34:39.863Z'
    rota: '#/consumoProdutoManual'
    titulo_painel: 'Estoque - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Consumo manual', 'Produtos disponíveis para consumo', 'Selecione o produto que será consumido']
    abas: []
    campos:
      - rotulo: 'Produto'
        tipo: 'select'
        secao: 'Produtos disponíveis para consumo'
      - rotulo: 'Portador'
        tipo: 'select'
        secao: 'Produtos disponíveis para consumo'
      - rotulo: 'Quantidade'
        tipo: 'number'
        secao: 'Produtos disponíveis para consumo'
      - rotulo: 'Data'
        tipo: 'text'
        secao: 'Produtos disponíveis para consumo'
      - rotulo: 'Série'
        tipo: 'select'
        secao: 'Produtos disponíveis para consumo'
      - rotulo: 'Seq. inicial'
        tipo: 'number'
        secao: 'Produtos disponíveis para consumo'
      - rotulo: 'Seq. final'
        tipo: 'number'
        secao: 'Produtos disponíveis para consumo'
      - rotulo: 'Item'
        tipo: 'select'
        secao: 'Produtos disponíveis para consumo'
      - rotulo: 'Status'
        tipo: 'select'
        secao: 'Produtos disponíveis para consumo'
    botoes: ['Excluir', 'Adicionar', 'Concluir']
    alvos_do_passo: ['Produto', 'Portador', 'Quantidade', 'Data', 'Série', 'Sequência Inicial', 'Sequência Final', 'Status do Produto']
    correspondencias_sugeridas:
      - alvo: 'Produto'
        elemento_real: 'Produto'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 1
      - alvo: 'Produto'
        elemento_real: 'Produtos disponíveis para consumo'
        tipo: 'seção'
        similaridade: 0.78
      - alvo: 'Produto'
        elemento_real: 'Selecione o produto que será consumido'
        tipo: 'seção'
        similaridade: 0.78
      - alvo: 'Portador'
        elemento_real: 'Portador'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 1
      - alvo: 'Quantidade'
        elemento_real: 'Quantidade'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 1
      - alvo: 'Data'
        elemento_real: 'Data'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 1
      - alvo: 'Série'
        elemento_real: 'Série'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 1
      - alvo: 'Sequência Inicial'
        elemento_real: 'Seq. inicial'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 0.73
      - alvo: 'Sequência Final'
        elemento_real: 'Seq. final'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 0.67
      - alvo: 'Status do Produto'
        elemento_real: 'Produto'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 0.57
      - alvo: 'Status do Produto'
        elemento_real: 'Status'
        tipo: 'campo'
        secao: 'Produtos disponíveis para consumo'
        similaridade: 0.5
    alvos_sem_correspondencia: []
    sugestao_reescrita: 'Sugestão de reescrita: no passo 3, substituir Sequência Inicial por Seq. inicial (campo da seção Produtos disponíveis para consumo); substituir Sequência Final por Seq. final (campo da seção Produtos disponíveis para consumo); substituir Status do Produto por Produto (campo da seção Produtos disponíveis para consumo). Produto, Portador, Quantidade, Data, Série existem na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparecem.'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Sequência Inicial", "Sequência Final", "Status do Produto", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. Antes do bloqueio, a Exploração Investigativa acionou 1 de 1 gatilho(s) revelador(es) seguro(s) da tela (botão "Adicionar"); nenhum revelou o elemento, e o estado da tela foi restaurado. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Négocios > Cadastros > Produto (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/consumoProdutoManual**, título **Estoque - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Consumo manual**, **Produtos disponíveis para consumo**, **Selecione o produto que será consumido**.
> * **Campos:** **Produto** (Produtos disponíveis para consumo), **Portador** (Produtos disponíveis para consumo), **Quantidade** (Produtos disponíveis para consumo), **Data** (Produtos disponíveis para consumo), **Série** (Produtos disponíveis para consumo), **Seq. inicial** (Produtos disponíveis para consumo), **Seq. final** (Produtos disponíveis para consumo), **Item** (Produtos disponíveis para consumo), **Status** (Produtos disponíveis para consumo).
> * **Botões:** **Excluir**, **Adicionar**, **Concluir** (desabilitado).
> * **Correspondência sugerida para "Produto":** **Produto** (campo, 100% — termo(s) em comum: produto; na seção "Produtos disponíveis para consumo"); **Produtos disponíveis para consumo** (seção, 78% — termo(s) em comum: produto); **Selecione o produto que será consumido** (seção, 78% — termo(s) em comum: produto).
> * **Correspondência sugerida para "Portador":** **Portador** (campo, 100% — termo(s) em comum: portador; na seção "Produtos disponíveis para consumo").
> * **Correspondência sugerida para "Quantidade":** **Quantidade** (campo, 100% — termo(s) em comum: quantidade; na seção "Produtos disponíveis para consumo").
> * **Correspondência sugerida para "Data":** **Data** (campo, 100% — termo(s) em comum: data; na seção "Produtos disponíveis para consumo").
> * **Correspondência sugerida para "Série":** **Série** (campo, 100% — termo(s) em comum: serie; na seção "Produtos disponíveis para consumo").
> * **Correspondência sugerida para "Sequência Inicial":** **Seq. inicial** (campo, 73% — termo(s) em comum: inicial; na seção "Produtos disponíveis para consumo").
> * **Correspondência sugerida para "Sequência Final":** **Seq. final** (campo, 67% — termo(s) em comum: final; na seção "Produtos disponíveis para consumo").
> * **Correspondência sugerida para "Status do Produto":** **Produto** (campo, 57% — termo(s) em comum: produto; na seção "Produtos disponíveis para consumo"); **Status** (campo, 50% — termo(s) em comum: statu; na seção "Produtos disponíveis para consumo").
> * Sugestão de reescrita: no passo 3, substituir **Sequência Inicial** por **Seq. inicial** (campo da seção **Produtos disponíveis para consumo**); substituir **Sequência Final** por **Seq. final** (campo da seção **Produtos disponíveis para consumo**); substituir **Status do Produto** por **Produto** (campo da seção **Produtos disponíveis para consumo**). **Produto**, **Portador**, **Quantidade**, **Data**, **Série** existem na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparecem. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
Permite formalizar a baixa de estoque de insumos e papéis de segurança que tenham sofrido perda, erro de impressão física, danificação ou consumo administrativo interno sem vínculo direto com selos de atos.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Estoque > Administração > Consumo Manual**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Consumo manual**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Estoque > Administração > Consumo Manual"**, porém na versão atual do Orion TN a tela fica em **"Administração > Consumo manual"** (confiança: 88% — Item "Consumo manual" localizado na árvore de navegação em outra rota (1 de 2 segmentos ancestrais coincidem)). O texto do manual não foi alterado.
2. Na tela de consumo, visualize os produtos vinculados e localize o painel de lançamento inferior.
   [aqui vai a print "passo-02.png"]
3. Preencha os campos obrigatórios: **Produto**, **Portador** (responsável pela posse), **Quantidade**, **Data**, **Série**, **Sequência Inicial**, **Sequência Final** e **Status do Produto** (ex: Danificado, Extraviado, Inutilizado).
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Demarcações na print:** (1) **Produto** · (2) **Portador** · (3) **Quantidade** · (4) **Data** · (5) **Série**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Sequência Inicial"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Sequência Final"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Status do Produto"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Sequência Inicial", "Sequência Final", "Status do Produto"
4. Se precisar registrar o consumo de múltiplos itens em uma mesma operação, utilize os botões **"+"** e **"-"** para adicionar novas linhas.
5. Após preencher todos os dados e justificativas, clique no botão **Concluir** para debitar o saldo do estoque.

* **Importante: A baixa manual de papéis de segurança oficiais exige rigoroso controle de numeração para prestação de contas à Corregedoria.**
* **Dica / Caso Real do 0800: Ao realizar a carga de selos ou papéis no **Orion Estoque**, confira sempre os dígitos verificadores e a série física antes de confirmar para evitar desalinhamento na sequência mecânica de lavratura.**
