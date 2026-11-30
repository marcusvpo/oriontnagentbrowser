---
id: R-8.0
titulo: 'Gerar Orçamento Completo de Escrituras e Atos Notariais'
modulo: notas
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
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Concluir / Gerar Orçamento']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T05:04:16.771Z'
    rota: '#/orcamento/cadastrar'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: ['Cadastro de orçamento']
    abas: []
    campos:
      - rotulo: 'Espécie'
        tipo: 'select'
      - rotulo: 'Natureza'
        tipo: 'select'
      - rotulo: 'Escrevente'
        tipo: 'select'
      - rotulo: 'CPF ou CIN/CNPJ'
        tipo: 'text'
      - rotulo: 'Solicitante'
        tipo: 'text'
      - rotulo: 'Telefone'
        tipo: 'text'
      - rotulo: 'E-mail'
        tipo: 'text'
      - rotulo: 'Observações'
        tipo: 'textarea'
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
      - rotulo: 'UF'
        tipo: 'select'
      - rotulo: 'Cidade'
        tipo: 'text'
      - rotulo: 'Vigência'
        tipo: 'select'
      - rotulo: 'Item'
        tipo: 'text'
      - rotulo: 'inputNomeOutrosServicos04bd4'
        tipo: 'text'
      - rotulo: 'quantidadeOutrosServicos04bd4'
        tipo: 'text'
      - rotulo: 'inputValorOutrosServicos04bd4'
        tipo: 'text'
    botoes: ['Buscar', 'Abrir modal tipo endereço', 'Informações', 'Concluir', 'Voltar']
    alvos_do_passo: ['Concluir / Gerar Orçamento']
    correspondencias_sugeridas:
      - alvo: 'Concluir / Gerar Orçamento'
        elemento_real: 'Concluir'
        tipo: 'botão'
        similaridade: 0.49
    alvos_sem_correspondencia: []
    contexto_catalogo_nivel1:
      id_tela: '015'
      menu: 'Notas > Orçamento completo'
      rota: '#/orcamento/cadastrar'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Cadastro de orçamento']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Qtd. Cálculo', 'Cálculo', 'Valor venal', 'Valor do instrumento', 'Base de cálculo', 'Total', 'UF', 'Cidade', 'ITBI', 'Total ITBI', 'Reg. imóveis', 'Item', 'Descrição', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      pistas_consultivas:
        - alvo: 'Concluir / Gerar Orçamento'
          tipo: 'button'
          rotulo: 'Concluir'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.47
        - alvo: 'Concluir / Gerar Orçamento'
          tipo: 'button'
          rotulo: 'Concluir'
          onde: 'view:Informações'
          em_subestado_nao_visitado: true
          similaridade: 0.47
      alvos_em_subestados: ['Concluir / Gerar Orçamento']
    sugestao_reescrita: 'Sugestão de reescrita: no passo 3, substituir Concluir / Gerar Orçamento por Concluir (botão).'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Concluir / Gerar Orçamento", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Notas > Orçamento completo; Notas > Orçamento rápido (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/orcamento/cadastrar**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Cadastro de orçamento**.
> * **Campos:** **Espécie**, **Natureza**, **Escrevente**, **CPF ou CIN/CNPJ**, **Solicitante**, **Telefone**, **E-mail**, **Observações**, **Tipo de endereço**, **CEP**, **Logradouro**, **Número**, **Complemento**, **Bairro**, **UF**, **Cidade**, **Vigência**, **Item**, **inputNomeOutrosServicos04bd4**, **quantidadeOutrosServicos04bd4**, **inputValorOutrosServicos04bd4**.
> * **Botões:** **Buscar**, **Abrir modal tipo endereço**, **Informações**, **Concluir** (desabilitado), **Voltar**.
> * **Correspondência sugerida para "Concluir / Gerar Orçamento":** **Concluir** (botão, 49% — termo(s) em comum: concluir).
> * **Contexto do Catálogo Nível 2 (`015`, consultivo):** tela **Notas > Orçamento completo** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Qtd. Cálculo**, **Cálculo** | pistas para alvos ausentes no recorte atual: "Concluir / Gerar Orçamento" ~ botão **Concluir** em superfície principal (47%); "Concluir / Gerar Orçamento" ~ botão **Concluir** em modo/visão **Informações** (47%).
> * **Alvos em sub-estados não visitados (Catálogo Nível 2):** **Concluir / Gerar Orçamento** (existem na tela sob aba/accordion/modal específico; o passo deve explicitar a abertura).
> * Sugestão de reescrita: no passo 3, substituir **Concluir / Gerar Orçamento** por **Concluir** (botão). O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
O Orçamento Completo oferece parametrização avançada de custas por espécie e natureza do ato, viabilizando o envio automático da cotação ao cliente por canais digitais e a conversão direta em protocolo oficial com um clique.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Orçamento Completo**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Orçamento completo**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
2. Preencha os campos estruturais do ato, informando **Espécie**, **Natureza**, partes envolvidas e os itens da tabela de custas aplicáveis.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Espécie** · (2) **Natureza**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
3. Revise os valores calculados pelo sistema e clique no botão **Concluir / Gerar Orçamento**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Concluir / Gerar Orçamento] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
4. Na tela de conclusão, selecione a opção desejada:
   * **Enviar via WhatsApp:** Dispara mensagem com o link/detalhes diretamente para o telefone do cliente.
   * **Enviar por E-mail:** Transmite a proposta detalhada em anexo.
   * **Imprimir:** Emite a folha formal de orçamento.
5. Quando o cliente aprovar o orçamento, clique no botão **Gerar Protocolo** para que o sistema crie o protocolo de notas ativo sem necessidade de redigitar nenhuma informação.

* **Enviar via WhatsApp: Dispara mensagem com o link/detalhes diretamente para o telefone do cliente.**
* **Enviar por E-mail: Transmite a proposta detalhada em anexo.**
* **Imprimir: Emite a folha formal de orçamento.**
* **Importante: A conversão direta em protocolo aproveita todos os dados cadastrados, economizando tempo de atendimento.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
