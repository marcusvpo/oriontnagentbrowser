---
id: R-5.0
titulo: 'Controle Financeiro de Protocolos e Pedidos de Certidão'
modulo: notas
secao: R
auditoria_ui:
  data_execucao: '2026-11-27'
  status: dependencia_cruzada_rotina
  review_tags: ['XRX']
  carga: read_only
  worker_id: 'worker-1'
  versao_homologacao: 'WildFly 22 / Orion 06.04.01'
  ambiente: 'Produtos (homologacao interna Siplan)'
  tipo_bloqueio: 'Dependência Cruzada de Rotina'
  rotinas_pre_requisito: ['D-3.23', 'D-3.19', 'D-3.22']
  prints_geradas: 3
  dry_run_mutations: true
  sessao_usuario: 'marcus'
  sessao_perfil_pleno: true
  exploracao_investigativa:
    - passo: 3
      alvos_ausentes: ['Caixa']
      alvos_revelados: []
      resultado: gatilhos_esgotados
      gatilhos_na_tela: 1
      seletores_sem_afinidade_descartados: 0
      estado_restaurado: true
      gatilhos_testados:
        - tipo: button
          rotulo: 'Adicionar'
          deduzido_do_dom: false
          resultado: sem_efeito
  auto_cura:
    acionada: true
    divergencias_detectadas:
      - passo: 2
        alvo_documentado: 'Caixa > Administração > Consultas > Certidões e Serviços'
        elemento_real: 'Notas > Consultas > Certidões e serviços'
        camada: menu_path_resolution
        confianca: 0.85
        texto_alterado: false
        evidencia: 'menu-tree | [data-orion-audit-menu-mmwyihfxf9vela3-31] | x=686, y=254, 327x21'
---

> [!CAUTION]
> **ROTINA QUE REQUER REVISÃO HUMANA ([XRX]):**  
> A auditoria automática foi interrompida: **Dependência Cruzada de Rotina**.
>
> **Motivo Técnico:** No passo 3, a tela está sem dados (grade com 8 coluna(s) visível(is) (Data pedido, Previsão, Recibo, Pedido, Tipo de certidão, Escrevente) e 0 linhas de dados; mensagem da tela: "Não há nenhum registro carregado na tela."; controles inativos: "Filtrar" (Preencha os campos obrigatórios), "Imprimir" (Faça uma consulta que retorne resultados.)). Há botão "Adicionar" na tela, mas o auto-seed estava desligado nesta execução. Outra rotina do sistema gera esses registros: D-3.23 — Gerar Recibo de Protocolo; D-3.19 — Criar Protocolo de Nota; D-3.22 — Registrar Custas do Protocolo.

#### Descrição:
O Orion TN separa com precisão o controle financeiro de atos notariais complexos (escrituras com depósitos e saldos) da cobrança ágil de pedidos de certidões e serviços de balcão.

#### Roteiro Técnico para Execução Manual:
1. Executar antes a rotina D-3.23 (Gerar Recibo de Protocolo) para criar o registro necessário.
2. Executar antes a rotina D-3.19 (Criar Protocolo de Nota) para criar o registro necessário.
3. Executar antes a rotina D-3.22 (Registrar Custas do Protocolo) para criar o registro necessário.
4. Reexecutar a auditoria da rotina R-5.0.

* **Rotinas pré-requisito (executar antes):** **D-3.23**, **D-3.19**, **D-3.22**.

* **Regra da Evidência Estrita:** O passo a passo abaixo é o texto original do manual, preservado sem nenhuma alteração.

#### Passo a passo (texto original preservado):
1. **Para consultar saldos de escrituras (Notas):** Acesse **Notas > Consultas > Movimentação Financeira por Protocolo**, informe o número do protocolo e consulte o saldo pendente ou valor depositado.
   [aqui vai a print "passo-01.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Movimentação financeira por protocolo**
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não há nenhum registro carregado na tela."; grade vazia (Protocolo, Recibo, Recepção, Lavratura, Status, Escrevente).
2. **Para consultar pagamentos de certidões:** Acesse **Caixa > Administração > Consultas > Certidões e Serviços** para verificar se o pedido já foi quitado.
   [aqui vai a print "passo-02.png"]
   > [!NOTE] **Demarcações na print:** (1) **Notas** · (2) **Consultas** · (3) **Certidões e serviços**
   > [!NOTE] **Divergência de caminho de menu (Auto-Cura de Rota):** O manual documentava o caminho **"Caixa > Administração > Consultas > Certidões e Serviços"**, porém na versão atual do Orion TN a tela fica em **"Notas > Consultas > Certidões e serviços"** (confiança: 85% — Item "Certidões e serviços" localizado na árvore de navegação em outra rota (1 de 3 segmentos ancestrais coincidem)). O texto do manual não foi alterado.
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não há nenhum registro carregado na tela."; grade vazia (Data pedido, Previsão, Recibo, Pedido, Tipo de certidão, Escrevente).
3. **Para realizar o recebimento no Caixa:** Sempre efetue a quitação financeira diretamente pelo módulo **Caixa**, garantindo a conciliação bancária correta.
   [aqui vai a print "passo-03.png"]
   > [!NOTE] **Tela sem dados (Evidência de Tela):** mensagem da tela: "Não há nenhum registro carregado na tela."; grade vazia (Data pedido, Previsão, Recibo, Pedido, Tipo de certidão, Escrevente).
   > [!WARNING] **Bloqueio de auditoria neste passo:** Elemento visual [Caixa] não localizado no DOM nem na Árvore de Acessibilidade, nem após 1 gatilho(s) revelador(es) seguro(s)
4. **Lançamento Rápido:** Na tela de consulta de certidões, clique no ícone de **Cifrão ($)** para direcionar o atendimento imediatamente ao módulo de pagamento do Caixa.

* **Observação: O lançamento via módulo Caixa garante que os emolumentos entrem no fluxo contábil do Livro Caixa da serventia sem inconsistências.**
* **Dica / Caso Real do 0800: Caso o protocolo não seja localizado no Caixa, certifique-se de que o status do ato na triagem foi marcado como **Aguardando Pagamento** e verifique se o operador possui privilégios de movimentação financeira.**
