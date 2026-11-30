---
id: M-59.0
titulo: 'Gerenciar Cadastro de Espécies'
modulo: notas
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
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Cadastros auxiliares > Espécies'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T04:46:42.014Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: []
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: []
    pistas_mapa_rotas:
      - alvo: 'Espécies'
        menu: 'Configurações > Cadastros auxiliares > Espécie'
        rota: '#/especie'
        encontrado_em: 'section'
        rotulo_real: 'Espécie'
      - alvo: 'Espécies'
        menu: 'Notas > Novo protocolo'
        rota: '#/protocolo/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Espécie'
      - alvo: 'Espécies'
        menu: 'Configurações > Cadastros auxiliares > Espécie'
        rota: '#/especie'
        encontrado_em: 'section'
        rotulo_real: 'Espécie'
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Notas > Cadastros auxiliares > Espécies" -> "Configurações > Cadastros auxiliares > Espécie" (#/especie)) não contém "Pesquisar por descrição", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Espécie", "Descrição", "Inativos", "Limpar", "Filtrar", "Status", "Adicionar", "Voltar", "Saiba as novidades dessa versão!", "OrionTN - Calendário". Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Espécies" aparece em **Configurações > Cadastros auxiliares > Espécie** (#/especie, seção **Espécie**); "Espécies" aparece em **Notas > Novo protocolo** (#/protocolo/cadastrar, campo **Espécie**); "Espécies" aparece em **Configurações > Cadastros auxiliares > Espécie** (#/especie, seção **Espécie**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Controla o nível macro de classificação dos atos notariais no Orion TN (ex: 'Escritura Pública', 'Procuração Pública', 'Ata Notarial', 'Testamento Público'), servindo de tronco hierárquico para as naturezas jurídicas.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Cadastros auxiliares > Espécies** (ou **Administração > Cadastros auxiliares > Espécies**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Cadastros auxiliares** · (3) **Espécie**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Notas > Cadastros auxiliares > Espécies"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Cura de navegação descartada pela coerência pós-pouso: A tela alcançada por equivalência canônica explícita (Camada 1) ("Notas > Cadastros auxiliares > Espécies" -> "Configurações > Cadastros auxiliares > Espécie" (#/especie)) não contém "Pesquisar por descrição", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Espécie", "Descrição", "Inativos", "Limpar", "Filtrar", "Status", "Adicionar", "Voltar", "Saiba as novidades dessa versão!", "OrionTN - Calendário".
2. Na tela de listagem, consulte as espécies notariais cadastradas na serventia.
3. Para localizar um item, digite o nome no campo **Pesquisar por descrição** e clique em **Filtrar**.
4. Na linha do registro, selecione a ação desejada:
   * **Visualizar**: confere descrição, código de controle e naturezas vinculadas.
   * **Editar**: altera o texto e nomenclaturas padronizadas da espécie.
   * **Excluir / Inativar**: desabilita o uso da espécie caso não possua atos ativos vinculados.
5. Para registrar uma nova categoria macro de ato, clique no botão **Adicionar**.

* **Observação: No padrão notarial do Orion TN, a **Espécie** é o gênero (ex: Escritura) e a **Natureza** é a espécie do negócio jurídico (ex: Compra e Venda, Doação).**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
