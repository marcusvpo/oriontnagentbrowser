---
id: M-21.0
titulo: 'Consultar e Gerenciar Livros Existentes'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Tipo de Livro', 'Situação']
      alvos_revelados: ['Tipo de Livro']
      resultado: alvo_revelado
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: revelou_o_alvo
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Firmas > Livros ou Notas > Livros'
        elemento_real: 'Administração > Controle de Livros'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzgyx8b107486-74] | x=664, y=171, 192x20'
      - passo: 2
        alvo_documentado: 'Número do Livro'
        elemento_real: 'Número'
        camada: a11y_fuzzy_match
        confianca: 0.73
        texto_alterado: false
        evidencia: 'dom-measured | text:número | x=20, y=94, 165x40'
      - passo: 2
        alvo_documentado: 'Situação'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Tipo de Livro'
        elemento_real: 'Tipo livro'
        camada: dom_synonym_heuristic
        confianca: 0.9
        texto_alterado: false
        gatilho_revelador: 'button | Adicionar | x=1247, y=238, 162x24'
        evidencia: 'dom-measured | text:tipo livro | x=20, y=94, 165x40'
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T21:08:20.757Z'
    rota: '#/livro/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Controle de livro']
    abas: []
    campos:
      - rotulo: 'Tipo livro'
        tipo: 'select'
      - rotulo: 'Sigla'
        tipo: 'text'
      - rotulo: 'Utiliza frente e verso'
        tipo: 'checkbox'
      - rotulo: 'Total de folhas'
        tipo: 'text'
      - rotulo: 'Número do livro'
        tipo: 'text'
      - rotulo: 'Página inicial'
        tipo: 'text'
      - rotulo: 'Lado inicial'
        tipo: 'select'
      - rotulo: 'Posição inicial'
        tipo: 'text'
      - rotulo: 'N° termo'
        tipo: 'text'
      - rotulo: 'Data de abertura'
        tipo: 'text'
      - rotulo: 'Responsável'
        tipo: 'select'
      - rotulo: 'Responsável pelo cadastro'
        tipo: 'text'
    botoes: ['Concluir', 'Voltar', 'Imprimir']
    alvos_do_passo: ['Tipo de Livro', 'Número do Livro', 'Situação', 'Aberto', 'Encerrado']
    correspondencias_sugeridas:
      - alvo: 'Tipo de Livro'
        elemento_real: 'Tipo livro'
        tipo: 'campo'
        similaridade: 0.92
      - alvo: 'Tipo de Livro'
        elemento_real: 'Controle de livro'
        tipo: 'seção'
        similaridade: 0.57
      - alvo: 'Tipo de Livro'
        elemento_real: 'Número do livro'
        tipo: 'campo'
        similaridade: 0.54
      - alvo: 'Número do Livro'
        elemento_real: 'Número do livro'
        tipo: 'campo'
        similaridade: 1
      - alvo: 'Número do Livro'
        elemento_real: 'Tipo livro'
        tipo: 'campo'
        similaridade: 0.52
      - alvo: 'Número do Livro'
        elemento_real: 'Controle de livro'
        tipo: 'seção'
        similaridade: 0.47
    alvos_sem_correspondencia: ['Situação', 'Aberto', 'Encerrado']
    pistas_mapa_rotas:
      - alvo: 'Situação'
        menu: 'Notas > Novo protocolo'
        rota: '#/protocolo/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Situação'
      - alvo: 'Situação'
        menu: 'Notas > Nova certidão e serviço'
        rota: '#/certidoesServicos/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Situação'
    sugestao_reescrita: 'Sugestão de reescrita: no passo 2, substituir Tipo de Livro por Tipo livro (campo). Número do livro existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. Situação, Aberto, Encerrado não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Situação", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. Antes do bloqueio, a Exploração Investigativa acionou 1 de 1 gatilho(s) revelador(es) seguro(s) da tela (botão "Adicionar"); nenhum revelou o elemento, e o estado da tela foi restaurado. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Cadastros auxiliares > Situação do protocolo (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/livro/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Controle de livro**.
> * **Campos:** **Tipo livro**, **Sigla**, **Utiliza frente e verso**, **Total de folhas**, **Número do livro**, **Página inicial**, **Lado inicial**, **Posição inicial**, **N° termo**, **Data de abertura**, **Responsável**, **Responsável pelo cadastro**.
> * **Botões:** **Concluir** (desabilitado), **Voltar**, **Imprimir**.
> * **Correspondência sugerida para "Tipo de Livro":** **Tipo livro** (campo, 92% — termo(s) em comum: tipo, livro); **Controle de livro** (seção, 57% — termo(s) em comum: livro); **Número do livro** (campo, 54% — termo(s) em comum: livro).
> * **Correspondência sugerida para "Número do Livro":** **Número do livro** (campo, 100% — termo(s) em comum: numero, livro); **Tipo livro** (campo, 52% — termo(s) em comum: livro); **Controle de livro** (seção, 47% — termo(s) em comum: livro).
> * **Sem correspondência funcional na tela:** **Situação**, **Aberto**, **Encerrado**.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Situação" aparece em **Notas > Novo protocolo** (#/protocolo/cadastrar, campo **Situação**); "Situação" aparece em **Notas > Nova certidão e serviço** (#/certidoesServicos/cadastrar, campo **Situação**).
> * Sugestão de reescrita: no passo 2, substituir **Tipo de Livro** por **Tipo livro** (campo). **Número do livro** existe na tela com o mesmo nome; o passo deve indicar a seção/aba correta onde aparece. **Situação**, **Aberto**, **Encerrado** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Gerencia a escrituração dos livros notariais (Livros de Termo de Comparecimento, Livros de Notas e Procurações), acompanhando o saldo de folhas disponíveis, abertura, controle de páginas e encerramento.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Firmas > Livros** (ou **Notas > Livros**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Controle de Livros**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Firmas > Livros ou Notas > Livros"**, porém na versão atual do Orion TN a tela fica em **"Administração > Controle de Livros"** (confiança: 90% — Equivalência canônica "Firmas > Livros" -> "Administração > Controle de Livros": Firmas não tem "Livros"; a única tela de gestão de livros é "Administração > Controle de Livros" (M-22.0, C-FIRMA-02)). O texto do manual não foi alterado.
   > [!NOTE] **Coerência pós-pouso (ADR-037):** a tela alcançada contém "Tipo de Livro" (= "Tipo livro", leaf_key), "Situação".
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Tipo, Sigla, Nº Livro, Página atual, Lado atual, Posiçao atual).
2. Na listagem de livros, filtre pelo **Tipo de Livro** (ex: 'Termo de Comparecimento'), **Número do Livro** ou **Situação** (**Aberto** ou **Encerrado**).
   [aqui vai a print "passo-02.png"]
   [aqui vai a print "passo-02-b.png"]
   [aqui vai a print "passo-02-c.png"]
   > [!NOTE] **Demarcações na print:** (1) **Número** · (2) **Aberto / Encerrado** · (3) **Adicionar** · (4) **Tipo livro**
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Número do Livro"**, porém na tela atual do Orion TN o elemento se chama **"Número"** (confiança: 73% — Similaridade semântica na árvore de acessibilidade (73%)). O texto do manual não foi alterado.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Situação"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, dom_synonym_heuristic):** O manual cita **"Tipo de Livro"**, porém na tela atual do Orion TN o elemento se chama **"Tipo livro"** (confiança: 90% — Sinônimo de rota medido ao vivo após acionar o gatilho "Adicionar": "Tipo de Livro" -> "Tipo livro"). O texto do manual não foi alterado.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Situação"
3. Clique em **Filtrar** para visualizar os livros cadastrados na serventia.
4. Na linha do livro desejado, utilize as ações:
   * **Visualizar**: exibe a folha inicial, folha final, folha atual de escrituração e lista de termos/atos lavrados.
   * **Editar**: permite atualizar observações, termo de abertura e termo de encerramento.
   * **Encerrar**: finaliza o livro quando atingir a última folha, bloqueando novos lançamentos.
5. Para registrar um novo livro na serventia, clique no botão **Adicionar**.

* **Importante: Quando um livro é encerrado, o sistema exige que haja outro livro do mesmo tipo cadastrado com status 'Aberto' para dar continuidade aos atendimentos do balcão.**
* **Dica / Caso Real do 0800: Para falhas em leitores biométricos (Futronic/SecuGen), reinicie o processo do **IntegradorSPCM** na bandeja do Windows e certifique-se de conectar o cabo em portas USB 3.0 diretas.**
