---
id: D-1.23
titulo: 'Realizar Pagamento de Certidões'
modulo: caixa
secao: D
auditoria_ui:
  data_execucao: '2026-11-30'
  status: atualizacao_editorial
  review_tags: ['ATT']
  carga: mutation
  worker_id: 'worker-4'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Localizar Certidão']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Administração > Menu de Pagamentos > Certidões e Serviços'
        elemento_real: 'Administração > Pagamentos'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmx3tqfevamafj6-7] | x=776, y=67, 157x21'
  historico_reauditoria:
    - data: '2026-11-30'
      ambiente_anterior: 'Produtos (homologacao interna Siplan)'
      ambiente_atual: 'Produtos (homologacao interna Siplan)'
      status_anterior: 'dependencia_cruzada_rotina'
      tags_anteriores: ['XRX']
      status_atual: 'atualizacao_editorial'
      tags_atuais: ['ATT']
      bloqueio_superado: false
      bloqueio_anterior:
        passo: 2
        tipo: 'Dependência Cruzada de Rotina'
        motivo: 'No passo 2, a tela está sem dados (grade com 9 coluna(s) visível(is) (Pedido, Data de recepção, Recibo, Escrevente, Tipo certidão, Valor total) e 0 linhas de dados; controles inativos: "Filtrar" (Preencha os campos validos!), "Imprimir"). Não existe botão Adicionar/Novo na tela. Outra rotina do sist'
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Administração > Menu de Pagamentos > Certidões e Serviços'
          real: 'Administração > Consultas > Certidões e serviços'
          confirmada_ao_vivo: false
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-30T22:16:01.870Z'
    rota: '#/pagamentoGeral/cadastrar'
    titulo_painel: 'Caixa'
    em_modal: false
    secoes: ['Pagamentos']
    abas: []
    campos:
      - rotulo: 'Pedido'
        tipo: 'text'
      - rotulo: 'Senha SGA'
        tipo: 'text'
      - rotulo: 'Nº recibo'
        tipo: 'text'
      - rotulo: 'RPS'
        tipo: 'text'
      - rotulo: 'Solicitante'
        tipo: 'text'
      - rotulo: 'CPF ou CIN/CNPJ'
        tipo: 'text'
      - rotulo: 'E-mail'
        tipo: 'text'
      - rotulo: 'Data atual'
        tipo: 'radio'
      - rotulo: 'Data do pedido'
        tipo: 'radio'
      - rotulo: 'codServicoPagamento0'
        tipo: 'text'
      - rotulo: 'nomeServicoPagamento0'
        tipo: 'text'
      - rotulo: 'quantidadeServicoPagamento0'
        tipo: 'text'
      - rotulo: 'cbDivisorSelecaoServicoPagamento0'
        tipo: 'select'
      - rotulo: 'Outros Serviços'
        tipo: 'checkbox'
      - rotulo: 'inputNomeOutrosServicos550c'
        tipo: 'text'
      - rotulo: 'quantidadeOutrosServicos550c'
        tipo: 'text'
      - rotulo: 'inputValorOutrosServicos550c'
        tipo: 'text'
      - rotulo: 'Cód.'
        tipo: 'text'
      - rotulo: 'Tipo de pagamento'
        tipo: 'select'
      - rotulo: 'Valor recebido'
        tipo: 'text'
      - rotulo: 'Valor total pago'
        tipo: 'text'
    botoes: ['Buscar', 'Não há pedido carregado na tela', 'Preencha um serviço válido', 'Cadastrar outro serviço', 'Atualizar', 'Ação bloqueada, pois o valor total pago é maior ou igual o valor do pedido', 'Concluir', 'Limpar']
    alvos_do_passo: ['Localizar Certidão']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Localizar Certidão']
    sugestao_reescrita: 'Sugestão de reescrita: Localizar Certidão não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Localizar Certidão", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/pagamentoGeral/cadastrar**, título **Caixa**. Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Pagamentos**.
> * **Campos:** **Pedido**, **Senha SGA**, **Nº recibo**, **RPS**, **Solicitante**, **CPF ou CIN/CNPJ**, **E-mail**, **Data atual**, **Data do pedido**, **codServicoPagamento0**, **nomeServicoPagamento0**, **quantidadeServicoPagamento0**, **cbDivisorSelecaoServicoPagamento0**, **Outros Serviços**, **inputNomeOutrosServicos550c**, **quantidadeOutrosServicos550c**, **inputValorOutrosServicos550c**, **Cód.**, **Tipo de pagamento**, **Valor recebido**, **Valor total pago**.
> * **Botões:** **Buscar**, **Não há pedido carregado na tela** (desabilitado), **Preencha um serviço válido** (desabilitado), **Cadastrar outro serviço** (desabilitado), **Atualizar**, **Ação bloqueada, pois o valor total pago é maior ou igual o valor do pedido** (desabilitado), **Concluir** (desabilitado), **Limpar**.
> * **Sem correspondência funcional na tela:** **Localizar Certidão**.
> * Sugestão de reescrita: **Localizar Certidão** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Esta rotina é utilizada para liquidar pedidos de certidões lavradas no cartório. Ao consultar o pedido pelo número ou nome do solicitante, o sistema carrega os emolumentos calculados, permite selecionar a forma de pagamento e efetiva a baixa na movimentação financeira.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Administração > Menu de Pagamentos > Certidões e Serviços**.
   [aqui vai a print "passo-01.png"]
   [aqui vai a print "passo-01-b.png"]
   > [!NOTE] **Demarcações na print:** (1) **Administração** · (2) **Pagamentos** · (3) **Certidões e Serviços**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Administração > Menu de Pagamentos > Certidões e Serviços"**, porém na versão atual do Orion TN a tela fica em **"Administração > Pagamentos"** (confiança: 88% — "Menu de Pagamentos" ≡ "Pagamentos" (agrupamento genérico "Menu de"); "Administração > Pagamentos" existe na árvore real como folha sem filhos; "Certidões e Serviços" é seção/aba da tela alcançada). O texto do manual não foi alterado.
2. Clique em **Localizar Certidão** e informe o número do pedido ou período de emissão.
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Localizar Certidão] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Clique sobre o registro da certidão desejada para carregar os valores em tela.
4. Selecione a **Forma de Pagamento** (Dinheiro, PIX, Cartão ou Cheque) e confirme o valor apurado.
5. Se for o caso, marque **Pagamento Retroativo** e selecione a opção de **Imprimir Recibo**.
6. Clique no botão **Concluir Pagamento** para processar a baixa e imprimir o comprovante.

* **Importante: A baixa financeira atualiza imediatamente o status do pedido para 'Pago', liberando a certidão para entrega física ou envio digital.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [XRX] dependencia_cruzada_rotina → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo 2 — Dependência Cruzada de Rotina: No passo 2, a tela está sem dados (grade com 9 coluna(s) visível(is) (Pedido, Data de recepção, Recibo, Escrevente, Tipo certidão, Valor total) e 0 linhas de dados; controles inativos: "Filtrar" (Preencha os campos validos!), "Imprimir"). Não existe botão Adicionar/Novo na tela. Outra rotina do sist → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Administração > Menu de Pagamentos > Certidões e Serviços" → "Administração > Consultas > Certidões e serviços" — não reconfirmada nesta execução (a dica não foi usada)
