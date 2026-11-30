---
id: V-7.1.1
titulo: 'Visão Geral e Cenários de Utilização do Editor de Texto no Protocolo de Notas'
modulo: notas
secao: V
auditoria_ui:
  data_execucao: '2026-11-27'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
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
      alvos_ausentes: ['Caneta']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Notas > Protocolo'
        elemento_real: 'Notas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwylp0vm2f25mu-18] | x=535, y=67, 183x21'
      - passo: 3
        alvo_documentado: 'Caneta'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T06:31:18.125Z'
    rota: '#/protocolo/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Protocolo']
    abas: []
    campos:
      - rotulo: 'ckbToggleDadosProtocolo'
        tipo: 'checkbox'
      - rotulo: 'Data recepção'
        tipo: 'text'
      - rotulo: 'Status'
        tipo: 'text'
      - rotulo: 'Situação'
        tipo: 'select'
      - rotulo: 'Recibo'
        tipo: 'text'
      - rotulo: 'Data recibo'
        tipo: 'text'
      - rotulo: 'Data 1ª lavratura'
        tipo: 'text'
      - rotulo: 'Escrevente'
        tipo: 'select'
      - rotulo: 'Espécie'
        tipo: 'select'
      - rotulo: 'Natureza'
        tipo: 'select'
      - rotulo: 'Data do contrato'
        tipo: 'text'
      - rotulo: 'Escrevente assinante (Substituto):'
        tipo: 'select'
      - rotulo: 'Auxiliar do escrevente:'
        tipo: 'select'
      - rotulo: 'Escrevente que colheu as assinaturas'
        tipo: 'select'
      - rotulo: 'Pessoa física'
        tipo: 'radio'
      - rotulo: 'Pessoa jurídica'
        tipo: 'radio'
      - rotulo: 'Mensalista'
        tipo: 'radio'
      - rotulo: 'CPF ou CIN'
        tipo: 'text'
      - rotulo: 'Nome'
        tipo: 'text'
      - rotulo: 'Tomador'
        tipo: 'checkbox'
      - rotulo: 'Informar intermediador'
        tipo: 'checkbox'
      - rotulo: 'Tipo de endereço'
        tipo: 'select'
      - rotulo: 'CEP'
        tipo: 'text'
      - rotulo: 'Logradouro'
        tipo: 'text'
      - rotulo: 'Número'
        tipo: 'text'
      - rotulo: 'Complemento'
        tipo: 'text'
      - rotulo: 'Bairro'
        tipo: 'text'
      - rotulo: 'País'
        tipo: 'select'
      - rotulo: 'UF'
        tipo: 'select'
      - rotulo: 'Cidade'
        tipo: 'text'
      - rotulo: 'Cód. IBGE'
        tipo: 'text'
      - rotulo: 'Tipo de telefone'
        tipo: 'select'
      - rotulo: 'Telefone'
        tipo: 'text'
      - rotulo: 'Tipo de e-mail'
        tipo: 'select'
      - rotulo: 'E-mail'
        tipo: 'text'
      - rotulo: 'Observação'
        tipo: 'textarea'
    botoes: []
    alvos_do_passo: ['Caneta', 'Editar']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Caneta', 'Editar']
    contexto_catalogo_nivel1:
      id_tela: '014'
      menu: 'Notas > Novo protocolo'
      rota: '#/protocolo/cadastrar'
      nivel: 2
      estado_nivel2: 'no_substates'
      abas: []
      secoes: ['Protocolo']
      tabelas: []
      alvos_ausentes_nivel2: ['Caneta', 'Editar']
    sugestao_reescrita: 'Sugestão de reescrita: Caneta, Editar não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Caneta", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/protocolo/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo**.
> * **Campos:** **ckbToggleDadosProtocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista**, **CPF ou CIN**, **Nome**, **Tomador**, **Informar intermediador**, **Tipo de endereço**, **CEP**, **Logradouro**, **Número** (+11).
> * **Sem correspondência funcional na tela:** **Caneta**, **Editar**.
> * **Contexto do Catálogo Nível 2 (`014`, consultivo):** tela **Notas > Novo protocolo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Caneta**, **Editar** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Caneta**, **Editar** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
O módulo de **Editor** do protocolo no **ORION TN** foi projetado para atender aos cartórios em dois cenários operacionais distintos: a utilização de minutas e qualificações elaboradas externamente (onde o editor atua na impressão do livro e do traslado) ou a utilização de modelos automatizados internos (onde as partes, bens e documentos são qualificados diretamente nos campos do protocolo e mesclados no texto). Esta rotina estabelece os conceitos fundamentais, fluxos e pré-requisitos para a correta utilização do editor.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Identifique o modelo operacional adotado pelo seu cartório:
   [aqui vai a print "passo-01.png"]
   > [!NOTE] As opções **Cenário 1 (Modelos Próprios / Confecção Externa):**, **ORION TN**, **Cenário 2 (Modelos Confeccionados no Sistema):** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   * **Cenário 1 (Modelos Próprios / Confecção Externa):** Toda a qualificação das partes e do negócio jurídico é realizada em editor externo pelo cartório. O editor do **ORION TN** é utilizado para receber o texto minutado, adicionar automaticamente os cabeçalhos oficiais, cotas de emolumentos, traços de assinaturas e executar a impressão oficial do livro e do traslado.
   * **Cenário 2 (Modelos Confeccionados no Sistema):** Toda a qualificação das partes, imóveis e cláusulas é preenchida nos campos do protocolo do **ORION TN**. O sistema utiliza modelos padronizados (ou modelos personalizados desenvolvidos pela equipe comercial/suporte mediante validação prévia) para gerar a minuta completa de forma automatizada.
2. No **Cenário 1 (Modelos Próprios)**, acesse a tela do protocolo em andamento através do menu **Notas > Protocolo**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Protocolo"**, porém na versão atual do Orion TN a tela fica em **"Notas > Protocolos"** (confiança: 88% — Equivalência de folha: "Protocolo" ≡ "Protocolos" (mesma chave de folha sob "Notas")). O texto do manual não foi alterado.
3. Clique no botão de edição do protocolo (ícone de **Caneta** ou botão **Editar**).
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Caneta"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Caneta"
4. No campo **Escrevente Assinante / Substituto**, selecione o escrevente ou substituto responsável por subscrever os atos notariais.
   * A definição antecipada do escrevente é indispensável para que os textos de encerramento do livro e do traslado façam menção correta à autoridade subscritora de forma automática na impressão.
5. Clique no botão **Salvar** para registrar a atribuição do escrevente no protocolo.

* **Cenário 1 (Modelos Próprios / Confecção Externa): Toda a qualificação das partes e do negócio jurídico é realizada em editor externo pelo cartório. O editor do **ORION TN** é utilizado para receber o texto minutado, adicionar automaticamente os cabeçalhos oficiais, cotas de emolumentos, traços de assinaturas e executar a impressão oficial do livro e do traslado.**
* **Cenário 2 (Modelos Confeccionados no Sistema): Toda a qualificação das partes, imóveis e cláusulas é preenchida nos campos do protocolo do **ORION TN**. O sistema utiliza modelos padronizados (ou modelos personalizados desenvolvidos pela equipe comercial/suporte mediante validação prévia) para gerar a minuta completa de forma automatizada.**
* **Observação: Caso o cartório opte por utilizar modelos confeccionados dentro do sistema (**Cenário 2**), é necessário enviar previamente os modelos de escrituras e procurações desejados para a equipe comercial ou adotar os modelos padrões do **ORION TN**, realizando a homologação e validação antes do uso em produção.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
