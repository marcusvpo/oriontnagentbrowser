---
id: M-52.0
titulo: 'Consultar Protocolos'
modulo: notas
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'D-3.8', 'V-3.1.1']
  prints_geradas: 2
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 1
        alvo_documentado: 'Notas > Consultas > Protocolos ou Notas > Consultas > Consultar protocolos'
        elemento_real: 'Notas > Consultas > Protocolos'
        camada: menu_path_resolution
        confianca: 1
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyhsou679aktf-29] | x=686, y=212, 327x21'
      - passo: 2
        alvo_documentado: 'Nº do Protocolo'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Parte / Participante'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 2
        alvo_documentado: 'Situação'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 2, a tela está sem dados (grade com 10 coluna(s) visível(is) (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente) e 0 linhas de dados; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios), "Imprimir" (Realize uma busca com resultados antes de prosseguir com a impressão)). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.8 — Fazer Digitalização em Lote de Livros e Folhas; V-3.1.1 — Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo.

#### Descrição:
Ferramenta de pesquisa avançada para rastrear e auditar protocolos de notas em qualquer fase de tramitação, permitindo consultas por partes qualificadas, número do ato, escrevente, intervalo de datas ou natureza jurídica.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.8 (Fazer Digitalização em Lote de Livros e Folhas) para criar o registro necessário.
3. Executar antes a rotina V-3.1.1 (Abertura, Validação de Campos Obrigatórios e Salvamento Inicial de Novo Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina M-52.0.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.8**, **V-3.1.1**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Consultas > Protocolos** (ou **Notas > Consultas > Consultar protocolos**).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Protocolos**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Notas > Consultas > Protocolos ou Notas > Consultas > Consultar protocolos"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Protocolos"** (confiança: 100% — Alternativa de menu inexistente (Notas > Consultas > Consultar protocolos) removida após comprovar "Notas > Consultas > Protocolos" na árvore real). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
2. No painel de filtros, preencha os critérios desejados:
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Período** · (2) **Natureza** · (3) **Espécie** · (4) **Escrevente**
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Nº do Protocolo"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Parte / Participante"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Situação"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** grade vazia (Protocolo, Nº Recibo, Livro, Folha inicial, Folha final, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Nº do Protocolo", "Parte / Participante", "Situação"
   * **Nº do Protocolo**: para localização direta do ato.
   * **Parte / Participante**: digite o nome completo ou CPF/CNPJ de qualquer comparecente.
   * **Período**: defina data inicial e final de abertura ou lavratura.
   * **Natureza** ou **Espécie**: filtre por Compra e Venda, Doação, Inventário ou Procuração.
   * **Escrevente**: selecione o responsável pelo atendimento.
   * **Situação**: filtre por status (ex: 'Em Andamento', 'Lavrado', 'Cancelado').
3. Clique no botão **Filtrar** (ou pressione **Enter**) para carregar os protocolos correspondentes.
4. Na linha do protocolo localizado, selecione a ação correspondente:
   * **Visualizar**: abre a consulta completa com dados das partes, imóveis e custas.
   * **Editar**: abre o ato para continuidade da lavratura (se o status permitir).
   * **Andamentos**: confere a linha do tempo e histórico de alterações do ato.
5. Utilize o botão **Imprimir** para exportar o relatório ou **Limpar** para reiniciar os filtros.

* **Observação: O escrevente pode consultar protocolos de qualquer ano arquivados na base histórica da serventia.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
