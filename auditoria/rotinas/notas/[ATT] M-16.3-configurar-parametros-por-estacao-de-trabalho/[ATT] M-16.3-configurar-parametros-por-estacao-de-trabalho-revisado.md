---
id: M-16.3
titulo: 'Configurar Parâmetros por Estação de Trabalho'
modulo: notas
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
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
        alvo_documentado: 'Administração > Parâmetros > Parâmetros por estação'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T04:17:41.731Z'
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
      - alvo: 'Parâmetros por estação'
        menu: 'Configurações > Parametrizações'
        rota: '#/configuracoes'
        encontrado_em: 'tab'
        rotulo_real: 'Parâmetros por estação'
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
> **Motivo Técnico:** No passo 1, o manual cita um caminho de menu que não existe na versão atual. A tela alcançada por equivalência canônica explícita (Camada 1) ("Administração > Parâmetros > Parâmetros por estação" -> "Configurações > Parametrizações" (#/configuracoes)) não contém "Identificação da Estação", "Escrevente Padrão (Firmas)", "Escrevente Padrão (Notas)", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Configurações", "Estação", "Impressoras", "Cartão de assinatura", "Reconhecimento", "Autenticação", "Termo de comparecimento", "Abertura de pedido", "Comprovante de pagamento", "Reconhecimentos de firmas - Serviços", "Serviço padrão", "Outros serviços", "Escrevente", "Liberação de memória automática". Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Parâmetros por estação" aparece em **Configurações > Parametrizações** (#/configuracoes, aba **Parâmetros por estação**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Define configurações exclusivas e locais da máquina de trabalho atual, estabelecendo as impressoras físicas padrão para etiquetas térmicas, certidões e folhas de notas, além de pré-carregar o escrevente titular da estação.

#### Roteiro Técnico para Execução Manual:
1. Abrir a barra de menus do Orion TN no ambiente de homologação e localizar onde a tela do passo 1 fica na versão atual.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Administração > Parâmetros > Parâmetros por estação**.
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Configurações** · (2) **Parametrizações** · (3) **Parâmetros por estação**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Administração > Parâmetros > Parâmetros por estação"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Cura de navegação descartada pela coerência pós-pouso: A tela alcançada por equivalência canônica explícita (Camada 1) ("Administração > Parâmetros > Parâmetros por estação" -> "Configurações > Parametrizações" (#/configuracoes)) não contém "Identificação da Estação", "Escrevente Padrão (Firmas)", "Escrevente Padrão (Notas)", citado(s) nos passos seguintes: a equivalência foi descartada e a tela restaurada (Camada 4, coerência pós-pouso). Elementos lidos na tela alcançada: "OrionTN - Tabelionatos de Notas", "Configurações", "Estação", "Impressoras", "Cartão de assinatura", "Reconhecimento", "Autenticação", "Termo de comparecimento", "Abertura de pedido", "Comprovante de pagamento", "Reconhecimentos de firmas - Serviços", "Serviço padrão", "Outros serviços", "Escrevente", "Liberação de memória automática".
2. Na seção **Identificação da Estação**, verifique o nome do computador exibido pelo sistema.
3. No campo **Escrevente Padrão (Firmas)** e **Escrevente Padrão (Notas)**, selecione o funcionário que opera habitualmente aquele computador.
4. Na seção **Impressoras**, selecione os dispositivos locais instalados no Windows:
   * **Impressora de Etiquetas**: selecione a impressora térmica conectada via USB ou IP (ex: Zebra, Elgin, Argox).
   * **Impressora de Certidões e Relatórios**: selecione a impressora a laser de folhas soltas.
   * **Impressora de Livros de Notas**: selecione a impressora de formulário contínuo ou livro de folhas.
5. Clique no botão **Salvar** para fixar as preferências locais.

* **Observação: Essas parametrizações são armazenadas individualmente por máquina e não alteram a configuração das demais estações do cartório.**
* **Dica / Caso Real do 0800: Após alterar permissões de um perfil de acesso no módulo de Usuários, oriente os colaboradores a realizarem **Logoff** e efetuarem novo login para que as permissões de sessão sejam atualizadas.**
