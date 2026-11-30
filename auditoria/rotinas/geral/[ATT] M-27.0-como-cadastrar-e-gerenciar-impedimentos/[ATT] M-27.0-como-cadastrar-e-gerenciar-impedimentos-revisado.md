---
id: M-27.0
titulo: 'Como Cadastrar e Gerenciar Impedimentos'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 6
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 5
      alvos_ausentes: ['Motivo do Impedimento', 'Número do Ofício / Processo Judicial']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar participante'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Firmas > Cadastro > Impedimentos ou Notas > Cadastro > Impedimentos'
        elemento_real: 'Administração > Cadastro de Impedimentos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzh7bph2qmh5i-72] | x=696, y=129, 192x21'
      - passo: 2
        alvo_documentado: 'CPF/CNPJ'
        elemento_real: 'CNPJ'
        camada: a11y_fuzzy_match
        confianca: 0.8
        texto_alterado: false
        evidencia: 'dom-measured | text:cnpj | x=373, y=94, 165x40'
  diagnostico_tela_att:
    passo: 5
    capturado_em: '2026-11-27T21:13:56.414Z'
    rota: '#/impedimento/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Cadastro de impedimentos', 'Arquivos anexos']
    abas: []
    campos:
      - rotulo: 'Nome'
        tipo: 'text'
        secao: 'Arquivos anexos'
      - rotulo: 'Documento'
        tipo: 'select'
        secao: 'Arquivos anexos'
      - rotulo: 'Número'
        tipo: 'text'
        secao: 'Arquivos anexos'
      - rotulo: 'Motivo'
        tipo: 'text'
        secao: 'Arquivos anexos'
      - rotulo: 'selecionarAnexoimpedimento'
        tipo: 'file'
        secao: 'Arquivos anexos'
    botoes: ['Remover participante', 'Adicionar participante', 'Desfazer', 'Refazer', 'Copiar', 'Negrito', 'Itálico', 'Sublinhado', 'Tachado', 'Alinhar Esquerda', 'Centralizar', 'Alinhar Direita', 'Formatação', 'Fonte', 'Tamanho', 'Cor do Texto', 'Cor do Plano de Fundo', 'Selecionar', 'Capturar', 'Digitalizar ', 'Concluir', 'Voltar']
    alvos_do_passo: ['Motivo do Impedimento', 'Número do Ofício / Processo Judicial']
    correspondencias_sugeridas:
      - alvo: 'Motivo do Impedimento'
        elemento_real: 'Cadastro de impedimentos'
        tipo: 'seção'
        similaridade: 0.51
      - alvo: 'Motivo do Impedimento'
        elemento_real: 'Motivo'
        tipo: 'campo'
        secao: 'Arquivos anexos'
        similaridade: 0.48
    alvos_sem_correspondencia: ['Número do Ofício / Processo Judicial']
    sugestao_reescrita: 'Sugestão de reescrita: no passo 5, substituir Motivo do Impedimento por Cadastro de impedimentos (seção). Número do Ofício / Processo Judicial não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-05.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 5, o manual cita "Motivo do Impedimento", "Número do Ofício / Processo Judicial", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. Antes do bloqueio, a Exploração Investigativa acionou 1 de 1 gatilho(s) revelador(es) seguro(s) da tela (botão "Adicionar participante"); nenhum revelou o elemento, e o estado da tela foi restaurado. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 5: rota **#/impedimento/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Cadastro de impedimentos**, **Arquivos anexos**.
> * **Campos:** **Nome** (Arquivos anexos), **Documento** (Arquivos anexos), **Número** (Arquivos anexos), **Motivo** (Arquivos anexos), **selecionarAnexoimpedimento** (Arquivos anexos).
> * **Botões:** **Remover participante**, **Adicionar participante**, **Desfazer**, **Refazer**, **Copiar**, **Negrito**, **Itálico**, **Sublinhado**, **Tachado**, **Alinhar Esquerda**, **Centralizar**, **Alinhar Direita**, **Formatação**, **Fonte**, **Tamanho** (+7).
> * **Correspondência sugerida para "Motivo do Impedimento":** **Cadastro de impedimentos** (seção, 51% — termo(s) em comum: impedimento); **Motivo** (campo, 48% — termo(s) em comum: motivo; na seção "Arquivos anexos").
> * **Sem correspondência funcional na tela:** **Número do Ofício / Processo Judicial**.
> * Sugestão de reescrita: no passo 5, substituir **Motivo do Impedimento** por **Cadastro de impedimentos** (seção). **Número do Ofício / Processo Judicial** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-05.png (tela exata no momento do bloqueio).

#### Descrição:
Permite cadastrar, consultar e gerenciar restrições formais e impedimentos notariais para determinadas pessoas físicas ou jurídicas (ordens judiciais, fraudadores identificados, bloqueios preventivos), alertando instantaneamente o escrevente no balcão.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 5 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Firmas > Cadastro > Impedimentos** (ou **Notas > Cadastro > Impedimentos**).
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Cadastro de Impedimentos** · (3) **Impedimentos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Firmas > Cadastro > Impedimentos ou Notas > Cadastro > Impedimentos"**, porém na versão atual do Orion TN a tela fica em **"Administração > Cadastro de Impedimentos"** (confiança: 88% — Grafo vivo de rotas (orion-route-graph.json): "Impedimentos" é seção "Impedimentos" da tela "Administração > Cadastro de Impedimentos"). O texto do manual não foi alterado.
2. Na tela de listagem, consulte as restrições ativas utilizando os filtros por **Nome**, **CPF/CNPJ** ou **Motivo**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Nome** · (2) **CNPJ** · (3) **Motivo**
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"CPF/CNPJ"**, porém na tela atual do Orion TN o elemento se chama **"CNPJ"** (confiança: 80% — Similaridade semântica na árvore de acessibilidade (80%)). O texto do manual não foi alterado.
3. Para registrar uma nova restrição, clique no botão **Adicionar**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Arquivo, Tipo, Tamanho).
4. No formulário, busque a parte por CPF ou Nome completo.
   [aqui vai a print "passo-04.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Arquivo, Tipo, Tamanho).
5. Preencha o **Motivo do Impedimento**, o **Número do Ofício / Processo Judicial** e anexe a ordem judicial ou provimento da Corregedoria.
   [aqui vai a print "passo-05.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Arquivo, Tipo, Tamanho).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Motivo do Impedimento, Número do Ofício / Processo Judicial] não localizado no DOM nem na Árvore de Acessibilidade, nem após 1 gatilho(s) revelador(es) seguro(s)
6. Defina o nível do alerta: **Aviso Informativo** ou **Bloqueio Impeditivo Total**.
7. Clique no botão **Salvar** para ativar a restrição imediatamente em todas as estações.

* **Importante: Quando uma pessoa com bloqueio total for selecionada no balcão ou protocolo, o sistema trava o atendimento e exibe a mensagem de restrição cadastrada.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
