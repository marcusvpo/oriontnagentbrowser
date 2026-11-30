---
id: M-57.0
titulo: 'Consultar e Gerenciar Movimentação Financeira por Protocolo'
modulo: notas
secao: M
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: mutation
  worker_id: 'worker-2'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'M-39.0', 'D-3.19']
  prints_geradas: 5
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Nº do Protocolo'
        elemento_real: 'Protocolo'
        camada: a11y_fuzzy_match
        confianca: 0.95
        texto_alterado: false
        evidencia: 'dom-measured | text:protocolo | x=14, y=94, 107x40'
      - passo: 4
        alvo_documentado: 'Saldo Atual'
        elemento_real: 'Saldo '
        camada: a11y_fuzzy_match
        confianca: 0.77
        texto_alterado: false
        evidencia: 'dom-measured | @e659 | x=1342, y=301, 40x42'
      - passo: 5
        alvo_documentado: 'Novo Lançamento'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
      - passo: 5
        alvo_documentado: 'Devolução de Saldo'
        elemento_real: '(não localizado na tela)'
        camada: target_not_found
        confianca: 0
        texto_alterado: false
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 5, a tela está sem dados (grade com 9 coluna(s) visível(is) (Protocolo, Recibo, Recepção, Lavratura, Status, Escrevente) e 0 linhas de dados; mensagem da tela: "Não existem Situação do protocolo cadastrados."; controles inativos: "Filtrar" (Selecione um escrevente e preencha ao menos um dos filtros obrigatórios), "Imprimir" (Realize uma busca com resultados antes de prosseguir com a impressão)). Não existe botão Adicionar/Novo na tela. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; M-39.0 — Cadastrar Nova Situação de Protocolo; D-3.19 — Criar Protocolo de Nota.

#### Descrição:
Controla o fluxo contábil de entradas e saídas de recursos vinculados a determinado ato notarial, registrando depósitos prévios, custas consumidas, retenções tributárias e devoluções de saldo.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina M-39.0 (Cadastrar Nova Situação de Protocolo) para criar o registro necessário.
3. Executar antes a rotina D-3.19 (Criar Protocolo de Nota) para criar o registro necessário.
4. Reexecutar a auditoria da rotina M-57.0.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **M-39.0**, **D-3.19**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. Acesse o menu **Notas > Consultas > Movimentação financeira por protocolo** (ou clique no botão **Caixa** dentro do próprio protocolo).
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Movimentação financeira por protocolo**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem Situação do protocolo cadastrados."; grade vazia (Protocolo, Recibo, Recepção, Lavratura, Status, Escrevente).
2. No campo **Nº do Protocolo**, digite a numeração da escritura ou utilize os filtros por período e solicitante.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Nº do Protocolo"**, porém na tela atual do Orion TN o elemento se chama **"Protocolo"** (confiança: 95% — Rótulo visível na tela equivalente por inclusão de nome (95%)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem Situação do protocolo cadastrados."; grade vazia (Protocolo, Recibo, Recepção, Lavratura, Status, Escrevente).
3. Clique em **Filtrar** para abrir o extrato da conta corrente do ato notarial.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem Situação do protocolo cadastrados."; grade vazia (Protocolo, Recibo, Recepção, Lavratura, Status, Escrevente).
4. Analise as colunas contábeis: **Entradas / Depósitos Prévios**, **Saídas / Emolumentos Consumidos** e **Saldo Atual**.
   [aqui vai a print "passo-04.png"]
   > [!NOTE] **Divergência de rótulo (Auto-Cura SmartLocator, a11y_fuzzy_match):** O manual cita **"Saldo Atual"**, porém na tela atual do Orion TN o elemento se chama **"Saldo "** (confiança: 77% — Similaridade semântica na árvore de acessibilidade (77%)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem Situação do protocolo cadastrados."; grade vazia (Protocolo, Recibo, Recepção, Lavratura, Status, Escrevente).
5. Para registrar uma nova movimentação avulsa:
   [aqui vai a print "passo-05.png"]
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Novo Lançamento"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!WARNING] **Alvo sem evidência na tela:** O manual cita **"Devolução de Saldo"**, que não foi localizado na tela auditada do Orion TN. O texto do manual não foi alterado; revisar o nome do elemento.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não existem Situação do protocolo cadastrados."; grade vazia (Protocolo, Recibo, Recepção, Lavratura, Status, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Alvo(s) citados no manual sem evidência na tela auditada: "Novo Lançamento", "Devolução de Saldo"
   * Clique em **Novo Lançamento**: escolha **Crédito** (novo aporte) ou **Débito** (despesa de certidão externa).
   * Para restituir valores excedentes ao cliente, selecione a operação **Devolução de Saldo**.
6. Clique no botão **Imprimir** para emitir o extrato de prestação de contas com quitação recíproca.

* **Importante: A devolução de saldo remanescente encerra a custódia do depósito prévio e exige emissão de comprovante assinado pelo recebedor.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
