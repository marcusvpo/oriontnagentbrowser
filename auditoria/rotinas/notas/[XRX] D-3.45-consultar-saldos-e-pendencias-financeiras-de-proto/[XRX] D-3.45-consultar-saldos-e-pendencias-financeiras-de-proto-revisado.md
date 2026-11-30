---
id: D-3.45
titulo: 'Consultar Saldos e Pendências Financeiras de Protocolos (Caixa)'
modulo: notas
secao: D
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-3'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'D-3.52', 'D-3.8']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Apenas com Saldo Devedor']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 2
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: tela_com_erro
        - tipo: button
          rotulo: 'Mais filtros'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Consultas > Saldos e Pendências Financeiras'
        elemento_real: 'Notas > Consultas > Protocolos'
        camada: menu_path_resolution
        confianca: 0.86
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyfx8qucek8sl-29] | x=686, y=212, 327x21'
      - passo: 2
        alvo_documentado: 'Escrevente Específico'
        elemento_real: 'Escrevente'
        camada: a11y_fuzzy_match
        confianca: 0.82
        texto_alterado: false
        evidencia: 'dom-measured | text:escrevente | x=673, y=94, 154x40'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 10 coluna(s) visível(is) (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente) e 0 linhas de dados; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios), "Imprimir" (Realize uma busca com resultados antes de prosseguir com a impressão)). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.52 — Fazer Pagamento do Protocolo no Caixa; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas.

#### Descrição:
Esta consulta gerencial centraliza todos os protocolos de notas que possuem saldo a liquidar (diferença entre emolumentos calculados e valores efetivamente recolhidos). É uma ferramenta indispensável para controle de contas a receber e auditoria de balcão.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.52 (Fazer Pagamento do Protocolo no Caixa) para criar o registro necessário.
3. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
4. Reexecutar a auditoria da rotina D-3.45.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.52**, **D-3.8**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Consultas > Saldos e Pendências Financeiras**.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Consultas > Saldos e Pendências Financeiras"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Protocolos"** (confiança: 86% — Semântica fechada sobre o catálogo canônico (Camada 3, ADR-037): "Notas > Consultas > Protocolos" — folha "Protocolos": radicais [protocolo] no texto (cobertura 100%), Dice com o título 0.286, ancestrais 100%, bônus de módulo 1; margem 0.277 sobre "Notas > Consultas > Movimentação financeira por protocolo" (candidato a confirmar na árvore lida ao vivo)). O texto do manual não foi alterado.
   > [!NOTE] **Coerência pós-pouso (ADR-037):** a tela alcançada contém "Período de Recepção" (= "Período de recepção", exact).
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. Defina o **Período de Recepção** dos protocolos ou selecione um **Escrevente Específico**.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Período de Recepção** · (2) **Escrevente**
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Escrevente Específico"**, porém na tela atual do Orion TN o elemento se chama **"Escrevente"** (confiança: 82% — Rótulo visível na tela equivalente por inclusão de nome (82%)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
3. Selecione a faixa de saldo: marque **Apenas com Saldo Devedor**.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Apenas com Saldo Devedor] não localizado no DOM nem na Árvore de Acessibilidade, nem após 2 gatilho(s) revelador(es) seguro(s)
4. Clique no botão **Pesquisar**.
5. O sistema exibirá a tabela com número do protocolo, partes, valor total de custas, depósitos recebidos e o **Saldo Pendente**.
6. Clique sobre a linha para abrir a cobrança ou emitir notificação de pagamento para o apresentante.

* **Importante: Escrituras com saldos negativos exigem cobrança tempestiva antes da entrega do traslado definitivo.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
