---
id: D-3.12
titulo: 'Fazer Orçamento Rápido'
modulo: notas
secao: D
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
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Natureza do Ato']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Orçamento > Orçamento Rápido'
        elemento_real: 'Notas > Orçamento rápido'
        camada: menu_path_resolution
        confianca: 0.88
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwydiw4x1qu1oz-22] | x=503, y=108, 183x21'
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
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
        motivo: 'No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Notas > Orçamentos** foi aberto (rota #/orcamento/cadastrar), mas a tela não tem a aba/seção "Orçamento Rápido" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma aba ou seção lida). '
      bloqueio_atual:
        passo: 2
        tipo: 'Defasagem Editorial do Manual (Recurso Inexistente na Tela)'
      curas_reaproveitadas:
        - passo: 1
          alvo: 'Notas > Orçamento > Orçamento Rápido'
          real: 'Notas > Orçamentos'
          confirmada_ao_vivo: false
          usada_como_dica: false
      notas_editoriais_reconfirmadas: 0
      notas_editoriais_nao_reconfirmadas: 0
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T02:41:21.366Z'
    rota: '#/inicio'
    titulo_painel: 'Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022'
    em_modal: true
    secoes: ['Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 ', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços', 'Total geral']
    abas: []
    campos:
      - rotulo: 'selectVigenciaModal'
        tipo: 'select'
        secao: 'Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 '
      - rotulo: 'CPF ou CIN/CNPJ'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'Solicitante'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'E-mail'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidocodItemServicoModal0'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidonomeServicoPagamentoModal0'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidoquantidadeOutorgantesModal0'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidoselectDivisorModal0'
        tipo: 'select'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidoinputValorBaseCalculoModal0'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidoinputUfAliquot0'
        tipo: 'select'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidoselectAliquotaCidadeModal0'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidoinputValorItbiModal0'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidoinputValorITBICalculoModal0'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'modalOrcamentoRapidoinputValorRegistroImoveisModal0'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'inputNomeOutrosServicos0ec89'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'quantidadeOutrosServicos0ec89'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'inputValorOutrosServicos0ec89'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'orcamentoObservacao'
        tipo: 'textarea'
        secao: 'Dados do solicitante'
    botoes: ['Buscar', 'Gerar', 'Cancelar']
    alvos_do_passo: ['Natureza do Ato']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Natureza do Ato']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Natureza do Ato']
    sugestao_reescrita: 'Sugestão de reescrita: Natureza do Ato não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Natureza do Ato", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Cadastros auxiliares > Natureza (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/inicio**, título **Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022** (modal aberto). Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 **, **Orçamento rápido**, **Dados do solicitante**, **Custas**, **R$ 362,98**, **Outros serviços**, **Total geral**.
> * **Campos:** **selectVigenciaModal** (Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 ), **CPF ou CIN/CNPJ** (Dados do solicitante), **Solicitante** (Dados do solicitante), **E-mail** (Dados do solicitante), **modalOrcamentoRapidocodItemServicoModal0** (Dados do solicitante), **modalOrcamentoRapidonomeServicoPagamentoModal0** (Dados do solicitante), **modalOrcamentoRapidoquantidadeOutorgantesModal0** (Dados do solicitante), **modalOrcamentoRapidoselectDivisorModal0** (Dados do solicitante), **modalOrcamentoRapidoinputValorBaseCalculoModal0** (Dados do solicitante), **modalOrcamentoRapidoinputUfAliquot0** (Dados do solicitante), **modalOrcamentoRapidoselectAliquotaCidadeModal0** (Dados do solicitante), **modalOrcamentoRapidoinputValorItbiModal0** (Dados do solicitante), **modalOrcamentoRapidoinputValorITBICalculoModal0** (Dados do solicitante), **modalOrcamentoRapidoinputValorRegistroImoveisModal0** (Dados do solicitante), **inputNomeOutrosServicos0ec89** (Dados do solicitante), **quantidadeOutrosServicos0ec89** (Dados do solicitante), **inputValorOutrosServicos0ec89** (Dados do solicitante), **orcamentoObservacao** (Dados do solicitante).
> * **Botões:** **Buscar**, **Gerar**, **Cancelar**.
> * **Sem correspondência funcional na tela:** **Natureza do Ato**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Natureza do Ato** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Natureza do Ato** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
A rotina de Orçamento Rápido permite calcular instantaneamente os emolumentos, fundos do Poder Judiciário, ISS e taxas incidentes sobre qualquer ato notarial. Não exige qualificação de partes nem gera prenotação, sendo ideal para atendimento ágil ao público.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Orçamento > Orçamento Rápido**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Orçamento rápido**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Orçamento > Orçamento Rápido"**, porém na versão atual do Orion TN a tela fica em **"Notas > Orçamento rápido"** (confiança: 88% — Segmento intermediário legado: "Orçamento" não existe sob "Notas" e a folha documentada "Orçamento Rápido" existe com o mesmo texto diretamente sob ele ("Notas > Orçamento rápido")). O texto do manual não foi alterado.
2. Selecione a **Natureza do Ato** (ex: Compra e Venda, Doação, Procuração ou Inventário).
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Natureza do Ato] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
3. Informe o **Valor Declarado/Econômico** do negócio jurídico.
4. Marque as opções adicionais se houver (número de traslados extras, certidões ou se envolve financiamento SFH).
5. Clique em **Calcular**.
6. O sistema apresentará a planilha discriminada com emolumentos líquidos, taxas estaduais, ISS e o **Valor Total do Ato**.

* **Observação: É possível imprimir a filipeta de orçamento para entregar ao apresentante ou converter o orçamento em protocolo definitivo.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**

#### Evolução da Reauditoria
* **Ambiente:** Produtos (homologacao interna Siplan) → Produtos (homologacao interna Siplan)
* **Status:** [ATT] atualizacao_editorial → [ATT] atualizacao_editorial
* **Bloqueio anterior:** passo não registrado — Defasagem Editorial do Manual (Recurso Inexistente na Tela): No passo 1, o manual cita um caminho de menu que não existe na versão atual. O caminho de menu real **Notas > Orçamentos** foi aberto (rota #/orcamento/cadastrar), mas a tela não tem a aba/seção "Orçamento Rápido" citada pelo manual. Abas e seções lidas ao vivo na tela: (nenhuma aba ou seção lida).  → **mantido** (agora: passo 2, Defasagem Editorial do Manual (Recurso Inexistente na Tela))
* **Cura reaproveitada (passo 1):** "Notas > Orçamento > Orçamento Rápido" → "Notas > Orçamentos" — não reconfirmada nesta execução (a dica não foi usada)
