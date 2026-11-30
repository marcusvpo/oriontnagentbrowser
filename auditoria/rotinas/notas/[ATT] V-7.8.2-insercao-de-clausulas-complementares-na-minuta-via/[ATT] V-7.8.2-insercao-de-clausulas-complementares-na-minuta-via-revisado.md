---
id: V-7.8.2
titulo: 'Inserção de Cláusulas Complementares na Minuta via Barra Lateral'
modulo: notas
secao: V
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
        alvo_documentado: 'Editor'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T06:55:26.210Z'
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
      - alvo: 'Editor'
        menu: 'Configurações > Parametrizações'
        rota: '#/configuracoes'
        encontrado_em: 'tab'
        rotulo_real: 'Editor'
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
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por tela citada sem caminho (Camada 2) ("Editor" -> "Notas > Consultas > Editor" (#/protocolo/consultaTexto)) não contém "Lupa", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Protocolo", "Data de recepção", "Mês de recepção", "Escrevente", "Especialidade do modelo", "Status de impressão", "Filtrar", "Limpar", "Especialidade", "Voltar", "Saiba as novidades dessa versão!", "totalPorPagina". Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Editor" aparece em **Configurações > Parametrizações** (#/configuracoes, aba **Editor**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Durante a elaboração de um ato notarial no editor integrado, pode haver necessidade de incluir cláusulas específicas e não contempladas na matriz original do modelo (ex.: cláusulas de incomunicabilidade, impenhorabilidade, pacto comissório, condições resolutivas ou declarações específicas). Esta rotina orienta a inserção precisa dessas cláusulas via painel lateral.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Com o documento da minuta aberto em edição na tela do **Editor**, posicione o cursor do teclado exatamente no ponto do texto onde a nova cláusula deve ser inserida (ex.: entre a cláusula de preço e a cláusula de posse).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Editor**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Editor"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Cura de navegação descartada pela coerência pós-pouso: A tela alcançada por tela citada sem caminho (Camada 2) ("Editor" -> "Notas > Consultas > Editor" (#/protocolo/consultaTexto)) não contém "Lupa", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Protocolo", "Data de recepção", "Mês de recepção", "Escrevente", "Especialidade do modelo", "Status de impressão", "Filtrar", "Limpar", "Especialidade", "Voltar", "Saiba as novidades dessa versão!", "totalPorPagina".
2. Acesse a barra lateral direita do editor e clique na aba identificada com o ícone de **Lupa** para listar as cláusulas cadastradas na serventia.
3. Localize a cláusula desejada navegando pela lista ou utilizando o campo de busca.
4. Para conferir o texto da cláusula antes de aplicá-la:
   * Clique no ícone do **Olho** ao lado do nome da cláusula para abrir a janela de pré-visualização em modo somente leitura.
   * Feche a janela após a leitura.
5. Com o cursor posicionado no local correto do texto da minuta, clique diretamente sobre o nome da cláusula na listagem da barra lateral.
6. O sistema inserirá automaticamente o texto completo da cláusula no ponto exato onde o cursor estava posicionado.
7. Efetue eventuais ajustes de pontuação, numeração de cláusulas ou dados variáveis no texto recém-inserido.
8. Ao concluir as edições, clique no botão **Concluir** para salvar as alterações na versão da minuta.

* **Observação: As cláusulas disponibilizadas na barra lateral são configuradas previamente pela equipe técnica ou pelo administrador do sistema da serventia.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
