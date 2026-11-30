---
id: C-GERAL-04
titulo: 'Cancelamento Administrativo de Cartão de Autógrafo Duplicado e Reposicionamento Sequencial'
modulo: geral
secao: C
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 4
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Alterar']
      alvos_revelados: ['Alterar']
      resultado: alvo_revelado
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: revelou_o_alvo
    - passo: 3
      alvos_ausentes: ['Situação / Status', 'Cancelado / Inativo por Erro Operacional']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Balcão de Firmas > Fichas / Cartões de Assinatura'
        elemento_real: 'Firmas > Cadastros > Cartão de assinatura'
        camada: menu_path_resolution
        confianca: 0.9
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzgjfcner6w2i-12] | x=633, y=109, 330x20'
      - passo: 2
        alvo_documentado: 'Alterar'
        elemento_real: 'Alterar'
        camada: investigative_reveal
        confianca: 1
        texto_alterado: false
        gatilho_revelador: 'button | Adicionar | x=1251, y=376, 163x24'
        evidencia: 'dom-measured | text:alterar | x=1359, y=257, 21x16'
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T20:55:23.452Z'
    rota: '#/ficha/cadastrar'
    titulo_painel: 'Fabricantes Biometria'
    em_modal: true
    secoes: ['Fabricantes Biometria']
    abas: []
    campos:
      - rotulo: 'fabricanteBiometria'
        tipo: 'select'
        secao: 'Fabricantes Biometria'
    botoes: ['Concluir', 'Fechar']
    alvos_do_passo: ['Situação / Status', 'Cancelado / Inativo por Erro Operacional']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Situação / Status', 'Cancelado / Inativo por Erro Operacional']
    sugestao_reescrita: 'Sugestão de reescrita: Situação / Status, Cancelado / Inativo por Erro Operacional não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Situação / Status", "Cancelado / Inativo por Erro Operacional", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Cadastros auxiliares > Situação do protocolo (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/ficha/cadastrar**, título **Fabricantes Biometria** (modal aberto). Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Fabricantes Biometria**.
> * **Campos:** **fabricanteBiometria** (Fabricantes Biometria).
> * **Botões:** **Concluir** (desabilitado), **Fechar**.
> * **Sem correspondência funcional na tela:** **Situação / Status**, **Cancelado / Inativo por Erro Operacional**.
> * Sugestão de reescrita: **Situação / Status**, **Cancelado / Inativo por Erro Operacional** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
Em virtude de normativas da Corregedoria Geral da Justiça, fichas de assinatura e cartões de autógrafo possuem numeração sequencial perpétua e não podem ser deletados fisicamente do banco de dados. Caso uma abertura duplicada ocorra por desatenção, o procedimento correto consiste em inativar a ficha excedente com justificativa formal e retroagir o contador de numeração se a ficha física ainda não tiver sido utilizada.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Balcão de Firmas** > submenu **Fichas / Cartões de Assinatura**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Firmas** · (2) **Cadastros** · (3) **Cartão de assinatura**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Balcão de Firmas > Fichas / Cartões de Assinatura"**, porém na versão atual do Orion TN a tela fica em **"Firmas > Cadastros > Cartão de assinatura"** (confiança: 90% — Equivalência canônica "Balcão de Firmas > Fichas / Cartões de Assinatura" -> "Firmas > Cadastros > Cartão de assinatura": o "Balcão de Firmas" é "Firmas" no Orion TN 6.0 e o único cadastro de fichas é "Cartão de assinatura"). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Nº Cartão, Nome, Nome Social, CPF ou CIN, NFS, Data digitação).
2. Localize a ficha gerada indevidamente em duplicidade (ex: Cartão nº `25.401`) e clique no botão **Alterar**.
   [aqui vai a print "passo-02.png"]
   [aqui vai a print "passo-02-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Adicionar** · (2) **Alterar**
   > [!NOTE] **Sub-passo descoberto (Exploração Investigativa):** **"Alterar"** não estava visível na tela inicial do passo; passou a ser exibido após acionar o(a) botão **"Adicionar"**, medido ao vivo na tela. O gatilho está demarcado em "passo-02.png" e o elemento revelado, na sub-captura seguinte. O texto do manual não foi alterado.
3. Na tela de cadastro, altere o campo **Situação / Status** de *Ativo* para **Cancelado / Inativo por Erro Operacional**.
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Situação / Status, Cancelado / Inativo por Erro Operacional] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
4. No campo **Observações / Justificativa Interna**, registre o motivo circunstanciado: *"Ficha cancelada administrativamente por duplicidade de abertura referente ao CPF [número], cujo autógrafo válido consta no Cartão nº [número-correto]"*.
5. Clique no botão **Salvar**.
6. Para restaurar a sequência mecânica: Acesse o menu **Configurações** > **Parâmetros do Módulo Firmas** > aba **Numeração e Sequenciamento**.
7. No campo **Último Cartão Utilizado**, retroaja o contador para o número imediatamente anterior (ex: altere de `25.401` para `25.400`) apenas se a ficha subsequente ainda não tiver sido selada.
8. Clique em **Salvar Parâmetros** para que o próximo cidadão atendido assuma o número sem abrir lacunas no arquivo físico.

* **Dica: Mantenha o campo de busca por CPF sempre ativo como primeira ação no balcão antes de iniciar qualquer abertura de firma, prevenindo a duplicação na origem.**
