---
id: R-1.5
titulo: 'Segurança, Controle e Auditoria de Selos no ORION TN'
modulo: geral
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: read_only
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Administração > Auditoria de Selos'
        elemento_real: 'Administração > Comunicações > Auditoria de Selos'
        camada: menu_path_resolution
        confianca: 0.95
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwzhejzq531jhf-56] | x=474, y=109, 190x20'
      - passo: 2
        alvo_documentado: 'Administração > Logs e Histórico'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T21:19:28.443Z'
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
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Administração > Logs e Histórico" -> "Administração > Comunicações > Auditoria de Selos" (#/auditoriaSelos)) não contém "Dashboard", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Auditoria de Selos", "Status", "Data do ato", "Data da auditoria", "Selo digital", "Filtrar", "Limpar", "Exportar excel", "Selo Digital", "Data do Ato", "Auditado em", "Auditar", "Saiba as novidades dessa versão!". Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
O Orion TN conta com uma estrutura integrada de conformidade e auditoria, permitindo comparar os selos do sistema com o banco de dados do Tribunal de Justiça, rastrear todas as ações dos escreventes por meio de logs e monitorar prazos através de dashboards estratégicos.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 2 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Para auditar selos, acesse o menu **Administração > Auditoria de Selos** e execute a conciliação entre os selos gerados no Orion TN e as informações registradas no portal do TJ.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Comunicações** · (3) **Auditoria de Selos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Administração > Auditoria de Selos"**, porém na versão atual do Orion TN a tela fica em **"Administração > Comunicações > Auditoria de Selos"** (confiança: 95% — Item "Auditoria de Selos" localizado na árvore de navegação em outra rota (1 de 1 segmentos ancestrais coincidem)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Selo Digital, Data do Ato, Auditado em, Status).
2. Para rastrear ações de colaboradores, vá em **Administração > Logs e Histórico**, selecione o período, o usuário e a rotina para emitir o relatório de trilha de auditoria.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Comunicações** · (3) **Auditoria de Selos**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Administração > Logs e Histórico"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Cura de navegação descartada pela coerência pós-pouso: A tela alcançada por semântica fechada sobre o catálogo (Camada 3) ("Administração > Logs e Histórico" -> "Administração > Comunicações > Auditoria de Selos" (#/auditoriaSelos)) não contém "Dashboard", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Auditoria de Selos", "Status", "Data do ato", "Data da auditoria", "Selo digital", "Filtrar", "Limpar", "Exportar excel", "Selo Digital", "Data do Ato", "Auditado em", "Auditar", "Saiba as novidades dessa versão!".
3. Para monitoramento de prazos, consulte o painel **Dashboard** na tela inicial, verificando protocolos categorizados por cores de alerta e criticidade.
4. Para fins contábeis e fiscais, acesse **Relatórios > Recolhimento** e emita relatórios regulamentares como **PEX**, **PEC Selos** e conciliações de emolumentos.
5. Em caso de dúvidas operacionais em qualquer tela do sistema, clique no ícone **Ajuda (?)** no canto superior direito para consultar o manual correspondente.

* **Importante: A conciliação periódica de selos previne inconsistências perante as Corregedorias Gerais de Justiça.**
* **Dica / Caso Real do 0800: Ao realizar a carga de selos ou papéis no **Orion Estoque**, confira sempre os dígitos verificadores e a série física antes de confirmar para evitar desalinhamento na sequência mecânica de lavratura.**
