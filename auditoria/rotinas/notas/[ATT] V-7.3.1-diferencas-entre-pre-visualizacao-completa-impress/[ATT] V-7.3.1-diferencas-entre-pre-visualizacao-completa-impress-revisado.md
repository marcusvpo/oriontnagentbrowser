---
id: V-7.3.1
titulo: 'Diferenças entre Pré-visualização Completa, Impressão Prévia de Tela e Padronização de Formatação no Editor'
modulo: notas
secao: V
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
      alvos_ausentes: ['Central de Indisponibilidade (CNIB)']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  diagnostico_tela_att:
    passo: 2
    capturado_em: '2026-11-27T06:40:20.715Z'
    rota: '#/inicio'
    titulo_painel: 'OrionTN - Tabelionatos de Notas'
    em_modal: false
    secoes: []
    abas: []
    campos:
      - rotulo: 'Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B'
        tipo: 'text'
    botoes: ['Clique aqui para ativar agora']
    alvos_do_passo: ['Central de Indisponibilidade (CNIB)']
    correspondencias_sugeridas: []
    alvos_sem_correspondencia: ['Central de Indisponibilidade (CNIB)']
    contexto_catalogo_nivel1:
      id_tela: '016'
      menu: 'Notas > Orçamento rápido'
      rota: '#/inicio'
      nivel: 2
      estado_nivel2: 'explored'
      abas: []
      secoes: ['Orçamento rápido Vigência 08/01/2026 02/01/2026 08/01/2025 08/01/2024 11/02/2023 07/01/2022', 'Orçamento rápido', 'Dados do solicitante', 'Custas', 'R$ 362,98', 'Outros serviços']
      tabelas: ['Item', 'Descrição', 'Qtd. Adicional', 'Cálculo', 'Base de cálculo', 'UF', 'Cidade', '%ITBI', 'ITBI', 'Registro de Imóveis', 'Tabelião', 'Estado', 'SEFAZ', 'ISS', 'M. Público', 'Reg. Civil', 'T.J', 'Sta. Casa', 'Total', 'Serviço', 'Quantidade', 'Valor un.', 'Valor total']
      alvos_ausentes_nivel2: ['Central de Indisponibilidade (CNIB)']
    sugestao_reescrita: 'Sugestão de reescrita: Central de Indisponibilidade (CNIB) não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida.'
    print_contexto: 'passo-02.png'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([ATT]):**  
> A auditoria automática foi interrompida: **Defasagem Editorial do Manual (Recurso Inexistente na Tela)**.
>
> **Motivo Técnico:** No passo 2, o manual cita "Central de Indisponibilidade (CNIB)", que não foram localizados na tela auditada (nenhum dos elementos citados). A conta "marcus" é um perfil administrativo pleno (marcus) e a aplicação não marca o elemento como bloqueado ou oculto para o perfil; não é insuficiência de privilégio. A Exploração Investigativa varreu a tela e não encontrou gatilho revelador seguro a testar: nenhuma aba interna inativa, nenhum painel recolhido, nenhum botão de abertura (Alterar, Editar, Adicionar, Novo, Avançado, Filtros) e nenhum seletor condicional com afinidade ao elemento. O recurso não existe nesta tela na versão atual do Orion TN: defasagem editorial do manual. Pela Regra da Evidência Estrita, o texto original foi preservado e nada foi reescrito.

> [!TIP] **Raio-X da Tela Atual (Subsídio para Atualização do Manual):**
> Tela alcançada no passo 2: rota **#/inicio**, título **OrionTN - Tabelionatos de Notas**. Leitura ao vivo do DOM; nada foi acionado.
> * **Campos:** **Pesquise aqui o nome da tela que deseja acessar. Atalho: CTRL + B**.
> * **Botões:** **Clique aqui para ativar agora**.
> * **Sem correspondência funcional na tela:** **Central de Indisponibilidade (CNIB)**.
> * **Contexto do Catálogo Nível 2 (`016`, consultivo):** tela **Notas > Orçamento rápido** | tabelas: **Item**, **Descrição**, **Qtd. Adicional**, **Cálculo**, **Base de cálculo**.
> * **Ausentes em toda a tela (incluindo sub-estados L2):** **Central de Indisponibilidade (CNIB)** (candidatos fortes a remoção/renomeação no manual).
> * Sugestão de reescrita: **Central de Indisponibilidade (CNIB)** não tem correspondente funcional nesta tela; avaliar a remoção do trecho ou confirmar com Produtos onde a função foi movida. O texto original do manual foi preservado nesta rotina.
> * **Referência visual:** passo-02.png (tela exata no momento do bloqueio).

#### Descrição:
Orientações técnicas sobre a distinção entre a pré-visualização completa do ato e a impressão rápida do conteúdo de tela, os momentos processuais recomendados para a consulta da Central Nacional de Indisponibilidade de Bens (**CNIB**) e a padronização tipográfica da minuta no **ORION TN**.

#### Roteiro Técnico para Execução Manual:
1. Abrir a tela do passo 2 no ambiente de homologação e confirmar onde o recurso ficou na versão atual do Orion TN.
2. Reescrever o passo no manual com o caminho real e reexecutar a auditoria.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. No editor da minuta, identifique e selecione a modalidade de conferência ou formatação adequada à necessidade:
   [aqui vai a print "passo-01.png"]
   > [!NOTE] As opções **Pré-visualizar o Livro (Recomendado):**, **Impressão Prévia (Impressão Direta de Tela):**, **Formatar o Documento:** não estavam visíveis na tela durante a auditoria (dependem de um registro selecionado na listagem). Print sem demarcação.
   * **Pré-visualizar o Livro (Recomendado):** Monta a estrutura oficial completa do ato, incluindo o cabeçalho configurado para o cartório, o corpo da minuta, as cotas de emolumentos, a data provisória e os traços de assinatura com os nomes das partes e do escrevente. Permite o download de PDF integral com marca-d'água de prévia.
   * **Impressão Prévia (Impressão Direta de Tela):** Envia para impressão exclusivamente o texto bruto que está digitado na tela do editor no momento, aplicando uma tarja de segurança e marca-d'água. Não inclui o cabeçalho oficial de livro nem o bloco de encerramento/assinaturas.
   * **Formatar o Documento:** Executa uma rotina automática de varredura que converte todas as fontes, tamanhos e alinhamentos divergentes do texto para o padrão institucional homologado no cartório.
2. Quanto à utilização da **Central de Indisponibilidade (CNIB)** no editor:
   [aqui vai a print "passo-02.png"]
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Central de Indisponibilidade (CNIB), CNIB, Momento Recomendado:] não localizado no DOM nem na Árvore de Acessibilidade; a tela não tem gatilho revelador seguro a testar
   * O botão da central de indisponibilidade permite gerar os hashes de consulta da **CNIB** para todas as partes cadastradas no protocolo de forma automática, sem necessidade de acessar o portal externo.
   * **Momento Recomendado:** Evite acionar a consulta de indisponibilidade na fase preliminar de minuta. Deixe para realizar a consulta no momento da confecção do livro definitivo, quando as partes comparecerem ao cartório para a lavratura, assegurando a tempestividade jurídica do hash.
3. Finalizadas as conferências e padronizações da minuta, clique no botão **Concluir** na barra inferior do editor para salvar o documento de forma definitiva.

* **Pré-visualizar o Livro (Recomendado): Monta a estrutura oficial completa do ato, incluindo o cabeçalho configurado para o cartório, o corpo da minuta, as cotas de emolumentos, a data provisória e os traços de assinatura com os nomes das partes e do escrevente. Permite o download de PDF integral com marca-d'água de prévia.**
* **Impressão Prévia (Impressão Direta de Tela): Envia para impressão exclusivamente o texto bruto que está digitado na tela do editor no momento, aplicando uma tarja de segurança e marca-d'água. Não inclui o cabeçalho oficial de livro nem o bloco de encerramento/assinaturas.**
* **Formatar o Documento: Executa uma rotina automática de varredura que converte todas as fontes, tamanhos e alinhamentos divergentes do texto para o padrão institucional homologado no cartório.**
* **Momento Recomendado: Evite acionar a consulta de indisponibilidade na fase preliminar de minuta. Deixe para realizar a consulta no momento da confecção do livro definitivo, quando as partes comparecerem ao cartório para a lavratura, assegurando a tempestividade jurídica do hash.**
* **Observação: Para a apresentação e envio formal da minuta de conferência aos clientes, advogados ou partes intervenientes, utilize sempre a opção **Pré-visualizar o Livro**, pois ela reflete com fidelidade a paginação e o leiaute final do livro notarial.**
* **Dica / Caso Real do 0800: Sempre utilize **Ctrl + Shift + V** para colar textos copiados de fontes externas, garantindo que estilos de fonte estranhos (como fonte tamanho 2) não corrompam a estrutura do documento.**
