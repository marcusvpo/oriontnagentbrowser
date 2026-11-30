---
id: V-6.2.4
titulo: 'Consulta e Carregamento Rápido de Protocolos na Tela de Novo Protocolo'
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
  contexto_pressuposto:
    entidade: 'protocolo'
    passo: 1
    aberto: true
    listagem: '#/protocolo/cadastrar'
    acao_linha: 'Novo protocolo'
    rota: '#/protocolo/cadastrar'
    motivo: 'formulário de Novo protocolo aberto (tela de abertura/cadastro citada pelo manual); nada foi gravado'
  prints_geradas: 1
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 1
      alvos_ausentes: ['Novo Protocolo']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  historico_reauditoria:
    - data: '2026-11-27'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'atualizacao_editorial'
      tags_anteriores: ['ATT']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita "Novo Protocolo", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração'
      bloqueio_atual:
        passo: 1
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 1
    capturado_em: '2026-11-27T07:23:55.458Z'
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
    alvos_do_passo: ['Novo Protocolo']
    correspondencias_sugeridas:
      - alvo: 'Novo Protocolo'
        elemento_real: 'Protocolo'
        tipo: 'seção'
        similaridade: 0.76
    alvos_sem_correspondencia: []
    contexto_catalogo_nivel1:
      id_tela: '014'
      menu: 'Notas > Novo protocolo'
      rota: '#/protocolo/cadastrar'
      nivel: 2
      estado_nivel2: 'no_substates'
      abas: []
      secoes: ['Protocolo']
      tabelas: []
      pistas_consultivas:
        - alvo: 'Novo Protocolo'
          tipo: 'heading'
          rotulo: 'Protocolo'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.76
    sugestao_reescrita: 'Sugestão de reescrita: no passo 1, substituir Novo Protocolo por Protocolo (seção).'
    print_contexto: 'passo-01.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 1, o manual cita "Novo Protocolo", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Notas > Novo protocolo; Notas > Consultas > Movimentação financeira por protocolo; Relatórios > Livro Protocolo; Configurações > Cadastros auxiliares > Situação do protocolo (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 1: rota **#/protocolo/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Protocolo**.
> * **Campos:** **ckbToggleDadosProtocolo**, **Data recepção**, **Status**, **Situação**, **Recibo**, **Data recibo**, **Data 1ª lavratura**, **Escrevente**, **Espécie**, **Natureza**, **Data do contrato**, **Escrevente assinante (Substituto):**, **Auxiliar do escrevente:**, **Escrevente que colheu as assinaturas**, **Pessoa física**, **Pessoa jurídica**, **Mensalista**, **CPF ou CIN**, **Nome**, **Tomador**, **Informar intermediador**, **Tipo de endereço**, **CEP**, **Logradouro**, **Número** (+11).
> * **Correspondência sugerida para "Novo Protocolo":** **Protocolo** (seção, 76% — termo(s) em comum: protocolo).
> * **Contexto do Catálogo Nível 2 (`014`, consultivo):** tela **Notas > Novo protocolo** | pistas para alvos ausentes no recorte atual: "Novo Protocolo" ~ seção **Protocolo** em superfície principal (76%).
> * Sugestão de reescrita: no passo 1, substituir **Novo Protocolo** por **Protocolo** (seção). O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-01.png (tela exata no momento do bloqueio).

#### Descrição:
Na tela de elaboração de **Novo Protocolo** do **ORION TN**, o sistema disponibiliza uma barra superior de busca rápida ativada por um ícone de lupa. Essa ferramenta permite ao escrevente consultar e carregar minutas em andamento ou escrituras já lavradas diretamente durante o atendimento ao cliente, sem necessidade de retornar aos menus principais. A rotina exige atenção operacional para não confundir os campos de livro/folha da pesquisa com os campos de livro/folha do ato que está sendo lavrado no corpo do protocolo.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 1 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Estando na tela de **Novo Protocolo** (ou na tela principal de edição de qualquer protocolo ativo no sistema).
   [aqui vai a print "passo-01.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Novo Protocolo] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
2. Localizar o ícone de lupa (**Lupinha de Busca**) na barra de ferramentas superior da tela.
3. Clicar no ícone de lupa para exibir a barra retrátil de campos de busca rápida.
4. **Para carregamento direto por número:**
   * No campo de busca de protocolo da barra superior, digitar o número do protocolo desejado.
   * Pressionar a tecla **Enter**. O sistema carregará o protocolo pesquisado diretamente na tela de trabalho.
5. **Para busca por livro, folha ou outros critérios:**
   * Preencher os campos de pesquisa na barra superior: **Livro**, **Folha**, **Solicitante**, **Partes** ou **Recibo**.
   * **ALERTA OPERACIONAL IMPORTANTE:** Certifique-se de inserir os dados de livro e folha estritamente nos campos da **Barra Superior de Busca** (barra da lupinha) e **NÃO** nos campos de **Livro** e **Folha** do formulário do ato notarial em prática, evitando sobreposições indesejadas no cadastro do ato.
6. Clicar no botão **Filtrar**.
7. Na listagem de resultados exibida, clicar sobre o protocolo desejado para abri-lo e dar o devido andamento operacional.

* **ALERTA OPERACIONAL IMPORTANTE: Certifique-se de inserir os dados de livro e folha estritamente nos campos da **Barra Superior de Busca** (barra da lupinha) e **NÃO** nos campos de **Livro** e **Folha** do formulário do ato notarial em prática, evitando sobreposições indesejadas no cadastro do ato.**
* **Observação: Esta funcionalidade proporciona máxima produtividade no balcão, permitindo alternar rapidamente entre a abertura de novos atos e a consulta de escrituras correlatas.**
* **Observação: Caso não vá mais utilizar a pesquisa, clique novamente no ícone de lupa para ocultar a barra de busca superior.**
* **Dica / Caso Real do 0800: Ajuste o espaçamento entrelinhas para 1.15 e margens para 2.0 cm na configuração de página do traslado para eliminar páginas residuais e otimizar o consumo de folhas oficiais.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 1 — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita "Novo Protocolo", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração → **mantido** (agora: passo 1, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
