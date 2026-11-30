---
id: V-1.1.1
titulo: 'Elaboração de Orçamento Rápido com Cálculo de Escrituras, ITBI e Registro de Imóveis'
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
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Forma do Cálculo', 'Custas integrais', 'Um terço (1/3)']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 3
        alvo_documentado: 'Forma do Cálculo'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 3
        alvo_documentado: 'Custas integrais'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 3
        alvo_documentado: 'Um terço (1/3)'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
  diagnostico_tela_att:
    passo: 3
    capturado_em: '2026-11-27T05:09:36.768Z'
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
      - rotulo: 'inputNomeOutrosServicos058bc'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'quantidadeOutrosServicos058bc'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'inputValorOutrosServicos058bc'
        tipo: 'text'
        secao: 'Dados do solicitante'
      - rotulo: 'orcamentoObservacao'
        tipo: 'textarea'
        secao: 'Dados do solicitante'
    botoes: ['Buscar', 'Gerar', 'Cancelar']
    alvos_do_passo: ['Forma do Cálculo']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Forma do Cálculo']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      pistas_consultivas:
        - alvo: 'Forma do Cálculo'
          tipo: 'table'
          rotulo: 'Cálculo'
          onde: 'root'
          em_subestado_nao_visitado: false
          similaridade: 0.57
        - alvo: 'Forma do Cálculo'
          tipo: 'table'
          rotulo: 'Cálculo'
          onde: 'grid_row'
          em_subestado_nao_visitado: true
          similaridade: 0.57
      alvos_em_subestados: ['Forma do Cálculo']
    sugestao_reescrita: 'Sugestão de reescrita: Forma do Cálculo não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-03.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 3, o manual cita "Forma do Cálculo", "Custas integrais", "Um terço (1/3)", que não foi localizado na tela auditada. A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Itens de nome relacionado existem em outro ponto da navegação: Configurações > Tabela de custas (apenas pista, não validados como equivalentes). Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 3: rota **#/inicio**, título **Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022** (modal aberto). Leitura ao vivo do DOM; nada foi acionado.
> * **Seções visíveis:** **Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 **, **Orçamento rápido**, **Dados do solicitante**, **Custas**, **R$ 362,98**, **Outros serviços**, **Total geral**.
> * **Campos:** **selectVigenciaModal** (Orçamento rápidoVigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 ), **CPF ou CIN/CNPJ** (Dados do solicitante), **Solicitante** (Dados do solicitante), **E-mail** (Dados do solicitante), **modalOrcamentoRapidocodItemServicoModal0** (Dados do solicitante), **modalOrcamentoRapidonomeServicoPagamentoModal0** (Dados do solicitante), **modalOrcamentoRapidoquantidadeOutorgantesModal0** (Dados do solicitante), **modalOrcamentoRapidoselectDivisorModal0** (Dados do solicitante), **modalOrcamentoRapidoinputValorBaseCalculoModal0** (Dados do solicitante), **modalOrcamentoRapidoinputUfAliquot0** (Dados do solicitante), **modalOrcamentoRapidoselectAliquotaCidadeModal0** (Dados do solicitante), **modalOrcamentoRapidoinputValorItbiModal0** (Dados do solicitante), **modalOrcamentoRapidoinputValorITBICalculoModal0** (Dados do solicitante), **modalOrcamentoRapidoinputValorRegistroImoveisModal0** (Dados do solicitante), **inputNomeOutrosServicos058bc** (Dados do solicitante), **quantidadeOutrosServicos058bc** (Dados do solicitante), **inputValorOutrosServicos058bc** (Dados do solicitante), **orcamentoObservacao** (Dados do solicitante).
> * **Botões:** **Buscar** (desabilitado), **Gerar** (desabilitado), **Cancelar**.
> * **Sem correspondência funcional na tela:** **Forma do Cálculo**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo** | pistas para alvos ausentes no recorte atual: "Forma do Cálculo" ~ tabela **Cálculo** em superfície principal (57%); "Forma do Cálculo" ~ tabela **Cálculo** em ações da grade (57%).
> * **Alvos em sub-estados não visitados (Catálogo Nível 2):** **Forma do Cálculo** (existem na tela sob aba/accordion/modal específico; o passo deve explicitar a abertura).
> * Sugestão de reescrita: **Forma do Cálculo** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-03.png (tela exata no momento do bloqueio).

#### Descrição:
Procedimento para realizar a simulação rápida de custas e emolumentos de escrituras e procurações dentro do **ORION TN**. A tela de Orçamento Rápido é voltada para consultas dinâmicas de balcão e atendimento telefônico, calculando automaticamente atos notariais, ITBI e Registro de Imóveis sem salvar o registro no banco de dados, disponibilizando visualização imediata e emissão de documento em PDF.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 3 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu superior e clique em **Notas > Orçamento Rápido**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Orçamento rápido**
2. No campo **Descrição**, verifique a natureza do ato carregada:
   [aqui vai a print "passo-02.png"]
   * O sistema traz por padrão a natureza de **escritura com valor declarado**.
   * Para alterar a natureza, clique no campo **Descrição** e role a barra de rolagem até a opção desejada, ou digite o nome da natureza para que o sistema filtre e liste as opções correspondentes para seleção.
3. No campo **Forma do Cálculo**, selecione a modalidade de cobrança desejada:
   [aqui vai a print "passo-03.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Forma do Cálculo"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Custas integrais"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Um terço (1/3)"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Forma do Cálculo", "Custas integrais", "Um terço (1/3)"
   * **Custas integrais**: mantém o cálculo integral padrão das custas.
   * **Diligência**: dobra o valor das custas notariais.
   * **Um terço (1/3)**: calcula um terço do valor das custas.
   * Selecione outras frações disponíveis conforme a regra aplicável ao ato.
4. No campo **Base de Cálculo**, digite o valor-base do imóvel ou do negócio jurídico. O sistema efetuará o cálculo automático das custas do ato notarial em tempo real com base no valor informado.
5. Na seção de **ITBI**, confira os valores sugeridos:
   * O sistema carrega automaticamente a **Cidade padrão** e a **Alíquota padrão** configuradas para o cartório.
   * Caso necessário, altere a alíquota digitando o novo percentual diretamente no campo para que o sistema recalcule o ITBI instantaneamente.
   * Se o cartório possuir cidades vinculadas a alíquotas cadastradas, basta digitar e selecionar a cidade desejada para carregar a respectiva alíquota padrão.
6. Na seção de **Registro de Imóveis**, confira o valor calculado automaticamente pelo sistema:
   * Caso o cálculo automático não contemple atos complementares necessários (como averbações, prenotações ou certidões apuradas externamente), apure os valores por fora.
   * Digite o valor total do registro manualmente sobre o campo; o sistema aceita a digitação manual e incorpora o montante à composição do valor total do orçamento.

* **Observação: Os orçamentos realizados nesta tela não ficam gravados no banco de dados do sistema, servindo estritamente para visualização imediata em tela e posterior geração de PDF.**
* **Observação: A digitação manual no campo de Registro de Imóveis substitui o valor calculado automaticamente, permitindo incluir custos extranotariais e taxas específicas da serventia registral.**
* **Dica / Caso Real do 0800: Evite o uso de aspas duplas, apóstrofos e quebras de linha manuais em campos de observações para comunicações com SISCOAF e CENSEC, prevenindo rejeições de schema XML.**
