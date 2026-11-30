---
id: M-19.0
titulo: 'Consultar e Gerenciar Pessoas Jurídicas Existentes'
modulo: geral
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Firmas > Cadastro > Pessoa jurídica ou Notas > Cadastro > Pessoa jurídica'
        elemento_real: 'Administração > Cadastro de Pessoas Jurídicas'
        camada: menu_path_resolution
        confianca: 0.84
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzgyx70c08pqe-81] | x=664, y=233, 192x21'
      - passo: 1
        alvo_documentado: 'Pessoa jurídica'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T21:05:33.907Z'
    rota: '#/pessoaJuridica'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Pessoas Jurídicas']
    abas: []
    campos:
      - rotulo: 'Nome fantasia'
        tipo: 'text'
      - rotulo: 'Razão social'
        tipo: 'text'
      - rotulo: 'CNPJ'
        tipo: 'text'
      - rotulo: 'Inativos'
        tipo: 'checkbox'
      - rotulo: 'totalPorPagina'
        tipo: 'select'
    botoes: ['Filtrar', 'Limpar', 'Adicionar', 'Voltar']
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    pistas_mapa_rotas:
      - alvo: 'Pessoa jurídica'
        menu: 'Firmas > Reconhecimento de firmas'
        rota: '#/pedidoFirmas/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Pessoa jurídica'
      - alvo: 'Pessoa jurídica'
        menu: 'Firmas > Cadastros > Cartão de assinatura'
        rota: '#/ficha'
        encontrado_em: 'field'
        rotulo_real: 'Pessoa jurídica'
    contexto_catalogo_nivel1:
      id_tela: '066'
      menu: 'Administração > Cadastro de Pessoas Jurídicas'
      rota: '#/pessoaJuridica'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Pessoas Jurídicas']
      tabelas: ['Nome fantasia', 'Razão social', 'CNPJ', 'Responsável', 'Situação']
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Administração > Cadastro de Pessoas Jurídicas** foi aberto (rota #/pessoaJuridica), mas a tela não tem a aba/seção "Pessoa jurídica" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma aba ou seção lida). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/pessoaJuridica**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Pessoas Jurídicas**.
> * **Campos:** **Nome fantasia**, **Razão social**, **CNPJ**, **Inativos**, **totalPorPagina**.
> * **Botões:** **Filtrar** (desabilitado), **Limpar** (desabilitado), **Adicionar**, **Voltar**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Pessoa jurídica" aparece em **Firmas > Reconhecimento de firmas** (#/pedidoFirmas/cadastrar, campo **Pessoa jurídica**); "Pessoa jurídica" aparece em **Firmas > Cadastros > Cartão de assinatura** (#/ficha, campo **Pessoa jurídica**).
> * **Contexto do Catálogo Nível 2 (`066`, consultivo):** tela **Administração > Cadastro de Pessoas Jurídicas** | tabelas: **Nome fantasia**, **Razão social**, **CNPJ**, **Responsável**, **Situação**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Centraliza a pesquisa e a manutenção do cadastro de Pessoas Jurídicas (empresas, condomínios, órgãos públicos), controlando suas informações societárias, contatos, status ativo/inativo e prepostos autorizados.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Firmas > Cadastro > Pessoa jurídica** (ou **Notas > Cadastro > Pessoa jurídica**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Cadastro de Pessoas Jurídicas**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Firmas > Cadastro > Pessoa jurídica ou Notas > Cadastro > Pessoa jurídica"**, porém na versão atual do Orion TN a tela fica em **"Administração > Cadastro de Pessoas Jurídicas"** (confiança: 84% — Grafo vivo de rotas (orion-route-graph.json): "Pessoa jurídica" é seção "Pessoas Jurídicas" da tela "Administração > Cadastro de Pessoas Jurídicas"). O texto do manual não foi alterado.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Pessoa jurídica"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Pessoa jurídica"
2. Na área de pesquisa, informe a **Razão Social**, **Nome Fantasia**, **CNPJ** ou filtre por **Status** (**Ativo** ou **Inativo**).
3. Clique em **Filtrar** para listar as pessoas jurídicas registradas.
4. Na linha da empresa desejada, escolha a ação necessária:
   * **Visualizar**: exibe quadro societário, representantes cadastrados, endereço e contrato social anexado.
   * **Editar**: permite atualizar Razão Social, endereço, e-mail de faturamento e procuradores.
   * **Inativar**: desativa a entidade impedindo novas vinculações no cartório.
5. Para registrar uma nova entidade empresarial, clique no botão **Adicionar**.

* **Observação: A inativação da PJ não afeta os cartões de assinatura das pessoas físicas, mas impede a emissão de novos reconhecimentos na qualidade de representante daquela sociedade.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
