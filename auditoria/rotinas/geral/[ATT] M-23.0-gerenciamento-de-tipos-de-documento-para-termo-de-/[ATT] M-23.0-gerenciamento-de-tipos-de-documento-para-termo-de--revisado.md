---
id: M-23.0
titulo: 'Gerenciamento de Tipos de Documento para Termo de Comparecimento'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Pesquisar por descrição']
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
        alvo_documentado: 'Firmas > Termo de comparecimento > Tipos de documentos'
        elemento_real: 'Configurações > Cadastros auxiliares > Tipo de documento'
        camada: menu_path_resolution
        confianca: 0.71
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzh1emn8gbrtc-123] | x=659, y=441, 191x21'
      - passo: 3
        alvo_documentado: 'Pesquisar por descrição'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T21:09:08.470Z'
    rota: '#/tipoDocumento'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Tipos de documentos']
    abas: []
    campos:
      - rotulo: 'Pesquisar por tipo de documento'
        tipo: 'text'
      - rotulo: 'totalPorPagina'
        tipo: 'select'
    botoes: ['Filtrar', 'Limpar', 'Excluir', 'Um documento padrão não pode ser excluído', 'Adicionar', 'Voltar']
    alvos_do_passo: ['Pesquisar por descrição', 'Filtrar']
    correspondencias_sugeridas:
      - alvo: 'Pesquisar por descrição'
        elemento_real: 'Pesquisar por tipo de documento'
        tipo: 'campo'
        similaridade: 0.61
      - alvo: 'Filtrar'
        elemento_real: 'Filtrar'
        tipo: 'botão'
        similaridade: 0.85
    alvos_sem_correspondencia: []
    contexto_catalogo_nivel1:
      id_tela: '103'
      menu: 'Configurações > Cadastros auxiliares > Tipo de documento'
      rota: '#/tipoDocumento'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Tipos de documentos']
      tabelas: ['Sigla do tipo documento', 'Descrição', 'Tipo de pessoa']
      pistas_consultivas:
        - alvo: 'Pesquisar por descrição'
          tipo: 'field'
          rotulo: 'Pesquisar por tipo de documento'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.58
        - alvo: 'Pesquisar por descrição'
          tipo: 'table'
          rotulo: 'Descrição'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.53
        - alvo: 'Filtrar'
          tipo: 'button'
          rotulo: 'Filtrar'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 1
    sugestao_reescrita: 'Sugestão de reescrita: no passo 3, substituir Pesquisar por descrição por Pesquisar por tipo de documento (campo). Filtrar existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece.'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Pesquisar por descrição", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. Antes do bloqueio, a Exploração Investigativa acionou 1 de 1 gatilho(s) revelador(es) seguro(s) da tela (botão "Adicionar"); nenhum revelou o elemento, e o estado da tela foi restaurado. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/tipoDocumento**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Tipos de documentos**.
> * **Campos:** **Pesquisar por tipo de documento**, **totalPorPagina**.
> * **Botões:** **Filtrar** (desabilitado), **Limpar**, **Excluir**, **Um documento padrão não pode ser excluído** (desabilitado), **Adicionar**, **Voltar**.
> * **Correspondência sugerida para "Pesquisar por descrição":** **Pesquisar por tipo de documento** (campo, 61% — termo(s) em comum: pesquisar).
> * **Correspondência sugerida para "Filtrar":** **Filtrar** (botão, 85% — termo(s) em comum: filtrar).
> * **Contexto do Catálogo Nível 2 (`103`, consultivo):** tela **Configurações > Cadastros auxiliares > Tipo de documento** | tabelas: **Sigla do tipo documento**, **Descrição**, **Tipo de pessoa** | pistas para alvos ausentes no recorte atual: "Pesquisar por descrição" ~ campo **Pesquisar por tipo de documento** em superfície principal (58%); "Pesquisar por descrição" ~ tabela **Descrição** em superfície principal (53%); "Filtrar" ~ botão **Filtrar** em superfície principal (100%).
> * Sugestão de reescrita: no passo 3, substituir **Pesquisar por descrição** por **Pesquisar por tipo de documento** (campo). **Filtrar** existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
Ambiente de consulta e gestão dos modelos e tipos de documentos utilizados para gerar Termos de Comparecimento (CRV/ATPV-e veicular, Procurações, Declarações), permitindo editar regras e layouts.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Firmas > Termo de comparecimento > Tipos de documentos**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Cadastros auxiliares** · (3) **Tipo de documento**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Firmas > Termo de comparecimento > Tipos de documentos"**, porém na versão atual do Orion TN a tela fica em **"Configurações > Cadastros auxiliares > Tipo de documento"** (confiança: 71% — Item "Tipo de documento" localizado na árvore de navegação em outra rota (0 de 2 segmentos ancestrais coincidem)). O texto do manual não foi alterado.
2. Na listagem principal, visualize todos os tipos de documentos cadastrados na serventia.
   [aqui vai a print "passo-02.png"]
3. Para localizar um modelo específico, digite o nome no campo **Pesquisar por descrição** (ex: 'CRV', 'Veículo', 'Geral') e clique em **Filtrar**.
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Pesquisar por descrição"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Pesquisar por descrição"
4. Na linha do registro desejado, utilize as ações:
   * **Visualizar**: confere as variáveis, campos customizados e modelo de impressão vinculado.
   * **Editar**: altera textos fixos, obrigatoriedade de campos e parâmetros fiscais.
   * **Inativar**: desabilita o modelo para que não seja mais escolhido no balcão.
5. Para criar um modelo inédito, clique no botão **Adicionar**.

* **Observação: Modelos parametrizados para comunicação com a SEFAZ possuem sinalização visual indicando o vínculo com a rotina de lotes CRV.**
* **Dica / Caso Real do 0800: Para falhas em leitores biométricos (Futronic/SecuGen), reinicie o processo do **IntegradorSPCM** na bandeja do Windows e certifique-se de conectar o cabo em portas USB 3.0 diretas.**
