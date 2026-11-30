---
id: R-37.0
titulo: 'Integração Cartflow: Solicitação e Coleta Remota de Documentos por Natureza Notarial'
modulo: comunicacao
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-2'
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
        alvo_documentado: 'Nova Coleta Cartflow'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 1
        alvo_documentado: 'Cartflow > Pedidos'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T20:39:22.801Z'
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
      - alvo: 'Protocolos'
        menu: 'Configurações > Parametrizações'
        rota: '#/configuracoes'
        encontrado_em: 'tab'
        rotulo_real: 'Protocolo'
      - alvo: 'Protocolos'
        menu: 'Notas > Novo protocolo'
        rota: '#/protocolo/cadastrar'
        encontrado_em: 'section'
        rotulo_real: 'Protocolo'
      - alvo: 'Pedidos'
        menu: 'Firmas > Abertura de pedido'
        rota: '#/aberturaPedidos'
        encontrado_em: 'field'
        rotulo_real: 'Tipo de pedido'
      - alvo: 'Pedidos'
        menu: 'Firmas > Reconhecimento de firmas'
        rota: '#/pedidoFirmas/cadastrar'
        encontrado_em: 'field'
        rotulo_real: 'Tipo de pedido'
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
> **Motivo Técnico:** No passo 1, o manual cita "Nova Coleta Cartflow", "Cartflow > Pedidos", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. O passo cita um caminho de menu: a rota não é adivinhada por exploração (ADR-016). O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Caminho de menu:** o passo cita um caminho de navegação; a evidência lida da árvore de menus consta no motivo do bloqueio e a rota não foi adivinhada.
> * **Pistas em outras rotas (`orion-route-graph.json`):** "Protocolos" aparece em **Configurações > Parametrizações** (#/configuracoes, aba **Protocolo**); "Protocolos" aparece em **Notas > Novo protocolo** (#/protocolo/cadastrar, seção **Protocolo**); "Pedidos" aparece em **Firmas > Abertura de pedido** (#/aberturaPedidos, campo **Tipo de pedido**); "Pedidos" aparece em **Firmas > Reconhecimento de firmas** (#/pedidoFirmas/cadastrar, campo **Tipo de pedido**).
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
O Cartflow opera de forma nativa e bidirecional com o Orion TN 6.0 para automatizar a captação e coleta digital de documentos da serventia. O escrevente seleciona a natureza do ato (compra e venda, inventário, doação, procuração) e o sistema gera automaticamente o checklist de documentos exigidos, disparando um link de autoatendimento seguro para o cliente ou recepcionando pedidos enviados por parceiros (corretores e advogados) via portal.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No módulo **Notas**, acesse a aba **Protocolos** e clique em **Nova Coleta Cartflow** (ou acesse o módulo **Cartflow > Pedidos**).
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Nova Coleta Cartflow"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Cartflow > Pedidos"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Nova Coleta Cartflow", "Cartflow > Pedidos"
2. Selecione a **Natureza do Ato** pretendido (exemplo: **Escritura Pública de Venda e Compra** ou **Inventário e Partilha**).
3. O sistema carregará instantaneamente a lista padronizada de documentos obrigatórios e facultativos (documentos de identificação, certidões de estado civil, certidões fiscais, certidão de ônus e guia de imposto).
4. Informe os dados de contato do cliente (nome, telefone celular e e-mail) ou selecione um **Parceiro Comercial** já credenciado (imobiliária ou escritório de advocacia).
5. Clique no botão **Gerar Link de Coleta** e selecione o canal de envio preferencial: **Disparar via WhatsApp** ou **Enviar por E-mail**.
6. O cliente acessará a página web segura e intuitiva do Cartflow pelo smartphone ou computador, realizando o upload guiado de cada documento do checklist.

* **Observação: O fluxo é bidirecional: além da provocação do cartório, parceiros credenciados (como imobiliárias) podem acessar o site da serventia e iniciar um pedido direto anexando a documentação, que entra automaticamente no Orion TN para ser convertida em protocolo.**
* **Importante: Cada natureza possui seu checklist parametrizado conforme as normas da Corregedoria Estadual, garantindo que nenhum documento essencial seja esquecido antes de iniciar a lavratura.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
