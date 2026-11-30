---
id: M-45.0
titulo: 'Gerenciar Orçamentos'
modulo: notas
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.12', 'M-47.0', 'M-46.0']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 2
      alvos_ausentes: ['Número do Orçamento', 'Período', 'Status', 'Aberto', 'Convertido em Protocolo', 'Cancelado']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 0
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Orçamentos ou Administração > Financeiro > Orçamentos'
        elemento_real: 'Notas > Orçamentos'
        camada: menu_path_resolution
        confianca: 1
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyh57xm83hgo4-20] | x=503, y=88, 183x20'
      - passo: 2
        alvo_documentado: 'Número do Orçamento'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Período'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Status'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Aberto'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Convertido em Protocolo'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Cancelado'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 14 coluna(s) visível(is) (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal) e 0 linhas de dados; controles inativos: "Concluir" (Preencha os campos obrigatórios para liberar o botão)). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.12 — Fazer Orçamento Rápido; M-47.0 — Cadastrar Orçamento Rápido; M-46.0 — Cadastrar Orçamento Completo.

#### Descrição:
Centraliza a consulta e a gestão de orçamentos de atos notariais (completos e rápidos), permitindo acompanhar cotações abertas, reimprimir estimativas discriminadas e convertê-las instantaneamente em protocolos de escrituras.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.12 (Fazer Orçamento Rápido) para criar o registro necessário.
2. Executar antes a rotina M-47.0 (Cadastrar Orçamento Rápido) para criar o registro necessário.
3. Executar antes a rotina M-46.0 (Cadastrar Orçamento Completo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina M-45.0.

* **Rotinas pré-requisito (executar antes):** **D-3.12**, **M-47.0**, **M-46.0**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Orçamentos** (ou **Administração > Financeiro > Orçamentos**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Orçamentos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Orçamentos ou Administração > Financeiro > Orçamentos"**, porém na versão atual do Orion TN a tela fica em **"Notas > Orçamentos"** (confiança: 100% — Alternativa de menu inexistente (Administração > Financeiro > Orçamentos) removida após comprovar "Notas > Orçamentos" na árvore real). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
2. Na área de filtros, pesquise por **Número do Orçamento**, **Solicitante**, **Período**, **Espécie** ou **Status** (**Aberto**, **Convertido em Protocolo**, **Cancelado**).
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Solicitante** · (2) **Espécie**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Número do Orçamento"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Período"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Status"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Aberto"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Convertido em Protocolo"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Cancelado"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Item, Descrição, Qtd. Adicional, Qtd. Cálculo, Cálculo, Valor venal).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Número do Orçamento", "Período", "Status", "Aberto", "Convertido em Protocolo", "Cancelado"
3. Clique no botão **Filtrar** para carregar os orçamentos na tabela de resultados.
4. Na linha do orçamento localizado, utilize as ações disponíveis:
   * **Visualizar**: exibe a memória detalhada de cálculo das custas e emolumentos.
   * **Converter em Protocolo**: transforma o orçamento formal diretamente em um novo protocolo de notas, transferindo partes, valores e custas sem redigitação.
   * **Imprimir**: gera o espelho do orçamento para entrega ao interessado.
   * **Editar**: permite atualizar valores de avaliação, ITBI ou atos complementares.
   * **Cancelar**: encerra a cotação em caso de desistência comprovada.
5. Para emitir uma nova estimativa, utilize os botões **Adicionar Orçamento Completo** ou **Orçamento Rápido**.

* **Importante: A conversão em protocolo poupa tempo e previne erros de recálculo de custas e emolumentos previamente pactuados.**
* **Dica / Caso Real do 0800: Evite manter o mesmo protocolo aberto em mais de uma aba do Google Chrome para não gerar bloqueios automáticos de concorrência (*locks*) no banco de dados.**
